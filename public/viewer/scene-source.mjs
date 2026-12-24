import { dropsEyes, eyePoints, isCourierEyes, takesEyes } from '../particles/courier-eyes.mjs';
import { EYE_POINTS, measuredEyes } from '../particles/hero-eyes.mjs';
import { enableDarkBlend, forceParticleColor } from '../particles/recolor.mjs';
import { calibratePreviewMaterial } from './material-calibration.mjs';
import { emptyImage, nativeMaterial } from './native-material.mjs';
import { normalizeSnapshot } from './snapshot-data.mjs';
import { sceneAnimations, sourceModel } from './scene-animations.mjs';
const enc = new TextEncoder(),
  dec = new TextDecoder();
const compiled = p => String(p ?? '').replace(/_c$/, '');
const systemKey = p => compiled(p).replace(/\.vpcf$/, '');
const materialStem = n =>
  String(n)
    .toLowerCase()
    .replaceAll('\\', '/')
    .split('/')
    .at(-1)
    .replace(/\.vmat(?:_c)?$/, '');
const finite = (v, d = 0) => (Number.isFinite(Number(v)) ? Number(v) : d);
export function readGlb(bytes) {
  const array = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes),
    view = new DataView(array.buffer, array.byteOffset, array.byteLength);
  if (
    array.byteLength < 20 ||
    view.getUint32(0, true) !== 0x46546c67 ||
    view.getUint32(4, true) !== 2 ||
    view.getUint32(8, true) !== array.length
  )
    throw Error('Invalid GLB');
  let json,
    bin = new Uint8Array();
  const extra = [];
  for (let at = 12; at < array.length;) {
    if (at + 8 > array.length) throw Error('Truncated GLB chunk');
    const length = view.getUint32(at, true),
      type = view.getUint32(at + 4, true);
    at += 8;
    if (at + length > array.length) throw Error('Truncated GLB payload');
    const chunk = array.subarray(at, at + length);
    if (type === 0x4e4f534a) json = JSON.parse(dec.decode(chunk).replace(/[\u0000 ]+$/, ''));
    else if (type === 0x004e4942) bin = chunk;
    else extra.push({ type, bytes: chunk });
    at += length;
  }
  if (!json) throw Error('GLB JSON missing');
  return { json, bin, extra };
}
export function writeGlb({ json, bin, extra = [] }) {
  let text = enc.encode(JSON.stringify(json)),
    pad = (4 - (text.length % 4)) % 4,
    j = new Uint8Array(text.length + pad);
  j.fill(32);
  j.set(text);
  const chunks = [{ type: 0x4e4f534a, bytes: j }, ...(bin.length ? [{ type: 0x004e4942, bytes: bin }] : []), ...extra];
  const size = 12 + chunks.reduce((n, c) => n + 8 + c.bytes.length, 0),
    out = new Uint8Array(size),
    v = new DataView(out.buffer);
  v.setUint32(0, 0x46546c67, true);
  v.setUint32(4, 2, true);
  v.setUint32(8, size, true);
  let at = 12;
  for (const c of chunks) {
    v.setUint32(at, c.bytes.length, true);
    v.setUint32(at + 4, c.type, true);
    out.set(c.bytes, at + 8);
    at += 8 + c.bytes.length;
  }
  return out;
}
const mimeOf = s => (/webp/i.test(s) ? 'image/webp' : 'image/png');
const rgba = c => Array.from(c ?? [1, 1, 1, 1], v => finite(v, 1));
export function normalizeAttachment(row) {
  const v = row?.value ?? row,
    k = Math.max(1, Math.min(4, Number(v?.m_nInfluences ?? v?.bones?.length ?? 1)));
  if (!v) return null;
  const bones = (v.bones ?? v.m_influenceNames ?? []).slice(0, k);
  if (!bones.length) return null;
  return {
    bones,
    offsets: (v.offsets ?? v.m_vInfluenceOffsets ?? bones.map(() => [0, 0, 0])).slice(0, k),
    rotations: (v.rotations ?? v.m_vInfluenceRotations ?? bones.map(() => [0, 0, 0, 1])).slice(0, k),
    weights: (v.weights ?? v.m_influenceWeights ?? bones.map((_, i) => (i ? 0 : 1))).slice(0, k),
    ignoreRotation: !!(v.ignoreRotation ?? v.m_bIgnoreRotation)
  };
}
export class SceneSource {
  constructor({ createUrl = b => URL.createObjectURL(b), revokeUrl = u => URL.revokeObjectURL(u) } = {}) {
    this.createUrl = createUrl;
    this.revokeUrl = revokeUrl;
    this.urls = new Set();
    this.files = new Map();
    this.owners = new Map();
    this.materialMetadata = new Map();
    this.modelMetadata = new Map();
    this.warnings = [];
    this.manifest = {
      id: 'effect-studio',
      name: { en: 'Effect Studio' },
      models: {},
      materials: {},
      attachments: {},
      systems: {},
      textures: {},
      snapshots: {},
      effects: [],
      fxModels: {}
    };
  }
  blob(bytes, mime) {
    const url = this.createUrl(new Blob([bytes], { type: mime }));
    this.urls.add(url);
    return url;
  }
  url = path => {
    if (this.files.has(path)) return this.files.get(path);
    if (/^(?:blob:|data:|https?:)/.test(path)) return path;
    throw Error('Unknown scene resource: ' + path);
  };
  sanitizeMaterial(value, fallback = {}) {
    const next = { ...value };
    for (const field of [
      'color',
      'normal',
      'opacity',
      'masks',
      'specular',
      'detail',
      'fresnel',
      'exponent',
      'metal',
      'diffuseWarp',
      'cube'
    ])
      if (typeof next[field] === 'string' && !this.files.has('textures/' + next[field])) {
        const old = fallback[field];
        next[field] = typeof old === 'string' && this.files.has('textures/' + old) ? old : null;
        const message = 'Material texture unavailable: ' + value[field];
        if (!this.warnings.includes(message)) this.warnings.push(message);
      }
    return next;
  }
  source() {
    return { manifest: this.manifest, url: this.url };
  }
  addGlb(bytes, { key, owner = 'hero', itemId = null, register = true, model = null } = {}) {
    const oldUrls = new Set(this.urls),
      oldFiles = new Set(this.files.keys()),
      oldMaterials = new Set(Object.keys(this.manifest.materials));
    const glb = readGlb(bytes),
      meta = glb.json.extras?.dotaStudio ?? {},
      json = structuredClone({ ...glb.json, extras: { ...glb.json.extras, dotaStudio: undefined } }),
      images = new Map(),
      prefix = key ?? 'model-' + Object.keys(this.manifest.models).length;
    let fallback;
    for (const mesh of json.meshes ?? [])
      for (const primitive of mesh.primitives ?? [])
        if (primitive.material === undefined) {
          json.materials ??= [];
          fallback ??=
            json.materials.push({
              name: 'studio-geometry-fallback',
              pbrMetallicRoughness: { baseColorFactor: [0.55, 0.58, 0.65, 1], metallicFactor: 0, roughnessFactor: 1 }
            }) - 1;
          primitive.material = fallback;
        }
    const image = index => {
      if (images.has(index)) return images.get(index);
      const img = json.images?.[index];
      if (!img) return null;
      let uri = img.uri;
      if (!uri && Number.isInteger(img.bufferView)) {
        const b = json.bufferViews?.[img.bufferView];
        if (!b) throw Error('Invalid GLB image');
        uri = this.blob(
          glb.bin.subarray(b.byteOffset ?? 0, (b.byteOffset ?? 0) + b.byteLength),
          img.mimeType ?? 'image/png'
        );
      }
      if (uri && !/^(?:blob:|data:)/.test(uri)) throw Error('GLB must contain embedded textures');
      const name = prefix + '-image-' + index;
      this.files.set('textures/' + name, uri);
      images.set(index, name);
      return name;
    };
    const sourceOf = info => {
      const tex = json.textures?.[info?.index];
      return tex?.extensions?.EXT_texture_webp?.source ?? tex?.source;
    };
    const texture = info => (Number.isInteger(info?.index) ? image(sourceOf(info)) : null);
    let blankNormals = false;
    const materialByName = meta.materials ?? {};
    for (const [i, m] of (json.materials ?? []).entries()) {
      const original = m.name ?? 'material-' + i,
        id = prefix + '::' + i,
        base = m.pbrMetallicRoughness ?? {},
        native =
          materialByName[original] ??
          materialByName[compiled(original)] ??
          Object.entries(materialByName).find(([n]) => materialStem(n) === materialStem(original))?.[1];
      const normalView = json.bufferViews?.[json.images?.[sourceOf(m.normalTexture)]?.bufferView],
        blank = !!normalView && emptyImage(json.images[sourceOf(m.normalTexture)].mimeType, normalView.byteLength),
        authored = register ? nativeMaterial(m.extras?.vmat) : null,
        embedded = { color: texture(base.baseColorTexture), normal: blank ? null : texture(m.normalTexture) },
        descriptor = {
          ...embedded,
          previewLighting: register && owner !== 'pedestal',
          alphaTest: m.alphaMode === 'MASK' ? (m.alphaCutoff ?? 0.5) : 0,
          translucent: m.alphaMode === 'BLEND',
          specScale: base.roughnessFactor === undefined ? 0.2 : 0.2 * (1 - base.roughnessFactor),
          rimScale: 0.15,
          baseColor: rgba(base.baseColorFactor),
          ...authored?.descriptor,
          ...(native?.descriptor ?? {})
        };
      blankNormals ||= blank && register;
      if (authored) {
        for (const [field, file] of Object.entries(authored.textures))
          if (file) {
            this.files.set('textures/' + file, new URL('./assets/materials/' + file + '.webp', import.meta.url).href);
            descriptor[field] = file;
          }
        // The masks the export keeps, one to a picture; the whole ones replace them when the server answers.
        const glow = texture(m.emissiveTexture),
          specular = texture(m.extensions?.KHR_materials_specular?.specularTexture);
        if (glow && specular)
          Object.assign(descriptor, {
            masks: glow,
            specular,
            metal: texture(base.metallicRoughnessTexture),
            partialMasks: true
          });
      }
      // The export may already hold the cutout in the base colour's alpha while the native flags are unset.
      if (!descriptor.alphaTest && m.alphaMode === 'MASK') descriptor.alphaTest = m.alphaCutoff ?? 0.5;
      if (m.alphaMode === 'BLEND') descriptor.translucent = true;
      // The game draws the back of a face only where the material asks for it. A shell turned inside out
      // (the glow around the ball of Automaton Oracle) covers what is in it when both sides are drawn.
      const params = m.extras?.vmat?.IntParams;
      if (params && !params.F_RENDER_BACKFACES && !m.doubleSided) descriptor.oneSided = true;
      // Models drawn by particles carry no descriptor, only the game's own flags. Without them a wind
      // swirl that should add light is drawn as a solid white sheet.
      const flags = native?.descriptor ? null : m.extras?.vmat?.IntParams;
      if (flags?.F_ADDITIVE_BLEND) descriptor.additive = true;
      if (flags?.F_TRANSLUCENT) descriptor.translucent = true;
      if (descriptor.opacity && !descriptor.translucent && !descriptor.additive && !descriptor.alphaTest)
        descriptor.alphaTest = 0.5;
      if (materialStem(original) === 'arc_warden_base_additive') {
        const legacyImage = pattern => image((json.images ?? []).findIndex(row => pattern.test(row.name ?? '')));
        descriptor.masks ??= legacyImage(/arc_warden_base_additive_vmat_g_tmasks1/i);
        descriptor.detail ??= legacyImage(/arc_warden_detail_psd/i);
      }
      // Older Arc Warden wearables have the metal mask but no cube map to reflect.
      if (
        register &&
        String(meta.sourceModel ?? model ?? '')
          .replaceAll('\\', '/')
          .toLowerCase()
          .startsWith('models/items/arc_warden/') &&
        descriptor.specular
      ) {
        descriptor.expectsReflectionCube = true;
        descriptor.metalnessWithoutCube = 0.3;
      }
      if (
        !embedded.color &&
        native?.images?.color?.data &&
        descriptor.baseColor?.slice(0, 3).every(value => value === 0)
      )
        descriptor.baseColor = [1, 1, 1, descriptor.baseColor[3]];
      for (const [field, info] of Object.entries(native?.images ?? {})) {
        if (info?.data) {
          const name = id + '-' + field;
          this.files.set('textures/' + name, 'data:' + (info.mime ?? 'image/png') + ';base64,' + info.data);
          descriptor[field] = name;
        }
      }
      if (native?.images?.masks?.data) descriptor.partialMasks = false;
      if (!register && !native && !descriptor.color) {
        json.materials[i] = { name: id };
        this.warnings.push('Particle model material unavailable: ' + original);
        continue;
      }
      this.manifest.materials[id] = this.sanitizeMaterial(calibratePreviewMaterial(descriptor, original), embedded);
      this.materialMetadata.set(id, {
        name: original,
        materialPath: Object.entries(materialByName).find(([, v]) => v === native)?.[0] ?? original,
        owner,
        itemId
      });
      // The host shader loads these textures. GLTFLoader must not decode them a
      // second time for its temporary PBR materials. Binary views stay untouched.
      json.materials[i] = {
        name: id,
        pbrMetallicRoughness: { baseColorFactor: base.baseColorFactor ?? [1, 1, 1, 1] },
        doubleSided: !!m.doubleSided,
        alphaMode: m.alphaMode ?? 'OPAQUE'
      };
    }
    for (const node of json.nodes ?? []) {
      const original = node.name;
      node.extras = {
        ...(node.extras ?? {}),
        studioOwner: owner,
        studioPart: itemId ?? prefix,
        ...(original ? { studioSourceName: original } : {})
      };
      if (original?.includes('/') || original?.includes('\\'))
        node.name = original
          .replaceAll('\\', '/')
          .split('/')
          .at(-1)
          .replace(/\.vmdl_c.*/, '');
    }
    if (register)
      this.modelMetadata.set(owner, {
        owner,
        itemId,
        hasSkeleton: !!json.skins?.some(s => s.joints?.length),
        model: model ?? sourceModel(glb.json),
        modelExplicit: !!(model || meta.sourceModel),
        blankNormals,
        animations: (json.animations ?? []).map(a => ({ name: a.name })),
        metadata: meta
      });
    const attachments = {};
    for (const [name, row] of Object.entries(meta.attachments ?? {})) {
      const a = normalizeAttachment(row);
      if (a) attachments[name] = a;
    }
    if (register) this.manifest.attachments[owner] = attachments;
    // All material images are now owned by the host shader, not GLTFLoader.
    delete json.images;
    delete json.textures;
    const file = 'models/' + prefix + '.glb';
    this.files.set(file, this.blob(writeGlb({ json, bin: glb.bin, extra: glb.extra }), 'model/gltf-binary'));
    if (register) {
      this.manifest.models[owner] = file;
      if (itemId) this.owners.set(itemId, owner);
    }
    if (owner === 'hero')
      this.manifest.animations = sceneAnimations(
        json.animations ?? [],
        meta.sequences ?? [],
        [],
        meta.composedAdditiveAnimations === true
      );
    if (!register) {
      this.effectResources ??= { urls: [], files: [], materials: [] };
      this.effectResources.urls.push(...[...this.urls].filter(u => !oldUrls.has(u)));
      this.effectResources.files.push(...[...this.files.keys()].filter(k => !oldFiles.has(k)));
      this.effectResources.materials.push(...Object.keys(this.manifest.materials).filter(k => !oldMaterials.has(k)));
    }
    return file;
  }
  applyMetadata(results, preferred = []) {
    this.particleBindings = results?.particleBindings ?? {};
    for (const [owner, info] of this.modelMetadata) {
      const data = results?.models?.[info.model] ?? info.metadata;
      const attachments = {};
      for (const [name, row] of Object.entries({ ...data.attachments, ...info.metadata.attachments })) {
        const a = normalizeAttachment(row);
        if (a) attachments[name] = a;
      }
      if (Object.keys(attachments).length) this.manifest.attachments[owner] = attachments;
      // Materials exported before version 2 hold no masks.
      this.applyMaterials(
        owner,
        info.metadata.materialVersion >= 2
          ? { ...data.materials, ...info.metadata.materials }
          : { ...info.metadata.materials, ...data.materials }
      );
      (this.manifest.wearableSequences ??= {})[owner] = data.sequences ?? info.metadata.sequences ?? [];
      if (owner === 'hero') {
        let clips = info.animations,
          composed = info.metadata.composedAdditiveAnimations === true;
        if (!clips.length && data.animationGlb && info.hasSkeleton) {
          this.addGlb(bytes64(data.animationGlb), { key: 'animation-source', owner: 'animation-source' });
          const recovery = this.modelMetadata.get('animation-source');
          clips = recovery.animations;
          composed = recovery.metadata.composedAdditiveAnimations === true;
        }
        this.manifest.animations = sceneAnimations(clips, data.sequences ?? [], preferred, composed);
      }
      this.manifest.animations ??= {};
      (this.manifest.animations.defaults ??= {})[owner] = data.activities ?? [];
    }
    this.warnings.push(...(results?.warnings ?? []));
  }
  applyMaterials(owner, rows) {
    for (const [id, info] of this.materialMetadata) {
      if (info.owner !== owner) continue;
      const base = n =>
        String(n)
          .split('/')
          .at(-1)
          .replace(/\.vmat(?:_c)?$/, '');
      const entry =
        Object.entries(rows).find(([name]) => name === info.name) ??
        Object.entries(rows).find(([name]) => base(name) === base(info.name));
      if (!entry) continue;
      const native = entry[1],
        fallback = { ...this.manifest.materials[id] },
        descriptor = { ...fallback, ...native.descriptor };
      info.materialPath = entry[0];
      for (const [field, image] of Object.entries(native.images ?? {}))
        if (image?.data) {
          const name = id + '-native-' + field;
          this.files.set('textures/' + name, 'data:' + (image.mime ?? 'image/png') + ';base64,' + image.data);
          descriptor[field] = name;
        }
      if (native.images?.masks?.data) descriptor.partialMasks = false;
      this.manifest.materials[id] = this.sanitizeMaterial(calibratePreviewMaterial(descriptor, info.name), fallback);
    }
  }

  clearEffects() {
    const r = this.effectResources;
    if (!r) return;
    for (const u of r.urls) {
      this.revokeUrl(u);
      this.urls.delete(u);
    }
    for (const k of r.files) this.files.delete(k);
    for (const k of r.materials) {
      delete this.manifest.materials[k];
      this.materialMetadata.delete(k);
    }
    this.effectResources = null;
  }
  dispose() {
    for (const u of this.urls) this.revokeUrl(u);
    this.urls.clear();
    this.files.clear();
  }
}
function normalized(value, map) {
  if (typeof value === 'string') {
    const v = compiled(value);
    return map.get(v) ?? v;
  }
  if (Array.isArray(value)) return value.map(v => normalized(v, map));
  if (value && typeof value === 'object')
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, normalized(v, map)]));
  return value;
}
const bytes64 = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
export function effectSource(scene, entries, { glow = null } = {}) {
  const sourcePaths = {},
    systems = {},
    textures = {},
    snapshots = {},
    effects = [],
    fxModels = {},
    materials = {},
    bindings = [],
    warnings = [];
  for (const [index, entry] of entries.entries()) {
    const packet = entry.packet ?? {};
    if (packet.error) {
      warnings.push((entry.effectId ?? index) + ': ' + packet.error);
      continue;
    }
    warnings.push(...(packet.missing ?? []).map(p => 'Missing particle resource: ' + p));
    const prefix = 'studio/' + (entry.namespace ?? index) + '/',
      remap = new Map();
    for (const path of Object.keys(packet.definitions ?? {})) remap.set(compiled(path), prefix + systemKey(path));
    for (const path of Object.keys(packet.textures ?? {})) remap.set(compiled(path), prefix + compiled(path));
    for (const path of Object.keys(packet.snapshots ?? {})) remap.set(compiled(path), prefix + compiled(path));
    for (const path of Object.keys(packet.models ?? {})) remap.set(compiled(path), prefix + compiled(path));
    for (const path of Object.keys(packet.materials ?? {})) remap.set(compiled(path), prefix + compiled(path));
    for (const [path, value] of Object.entries(packet.materials ?? {}))
      materials[remap.get(compiled(path))] = normalized(value, remap);
    for (const [path, value] of Object.entries(packet.definitions ?? {})) {
      const id = remap.get(compiled(path)),
        def = normalized(value, remap);
      def.m_nMaxParticles = Math.min(
        4000,
        finite(def.m_nMaxParticles, 1000) > 0 ? finite(def.m_nMaxParticles, 1000) : 1000
      );
      if (entry.color) {
        const rgb = entry.color.map(n => Math.round(n * 255));
        forceParticleColor(def, rgb);
        enableDarkBlend(def, rgb);
      }
      sourcePaths[id] = path;
      systems[id] = def;
    }
    for (const [path, t] of Object.entries(packet.textures ?? {})) {
      const id = remap.get(compiled(path)),
        file = t.data ? 'data:' + (t.mime ?? 'image/png') + ';base64,' + t.data : t.url;
      if (!file) continue;
      textures[id] = {
        file,
        sequences: (t.sequences ?? []).map(seq => ({
          clamp: !!seq.clamp,
          frames: (seq.frames ?? []).map(frame => {
            const im = frame.images?.[0];
            return {
              time: finite(frame.time ?? frame.duration, 0.033),
              uv: frame.uv ?? (im ? [im.min[0], im.min[1], im.max[0], im.max[1]] : [0, 0, 1, 1]),
              ...(frame.crop ? { crop: frame.crop } : im?.cropMin ? { crop: [...im.cropMin, ...im.cropMax] } : {})
            };
          })
        }))
      };
    }
    for (const [path, data] of Object.entries(packet.snapshots ?? {})) {
      const id = remap.get(compiled(path));
      snapshots[id] = normalizeSnapshot(data);
    }
    for (const [path, m] of Object.entries(packet.models ?? {}))
      if (m.data) {
        const id = remap.get(compiled(path)),
          bytes = bytes64(m.data),
          json = readGlb(bytes).json,
          clips = particleModelClips(json, m.clips);
        const file = scene.addGlb(bytes, {
          key: 'fx-' + index + '-' + Object.keys(fxModels).length,
          owner: 'fx',
          register: false
        });
        const attachments = {};
        for (const row of m.attachments ?? []) {
          const a = normalizeAttachment(row);
          if (a && row.name) attachments[row.name] = a;
        }
        fxModels[id] = { file, clips, attachments };
      }
    const root = remap.get(compiled(packet.root));
    if (!root || !systems[root]) {
      warnings.push((entry.effectId ?? index) + ': корневой партикл отсутствует');
      continue;
    }
    const owner = entry.scope === 'hero' ? 'hero' : (scene.owners.get(entry.itemId) ?? 'hero'),
      id = 'effect-' + index;
    if (entry.scope === 'hero' && takesEyes(packet.root)) {
      const own = (scene.manifest.attachments.hero ??= {}),
        placed = measuredEyes(scene.manifest.id);
      for (const { name, bone, position, rotation } of placed ?? [])
        own[name] = normalizeAttachment({ bones: [bone], offsets: [position], rotations: [rotation] });
      const points = placed ? EYE_POINTS : eyePoints(Object.keys(own));
      if (!points) {
        warnings.push((entry.effectId ?? id) + ': у героя нет глаз');
        continue;
      }
      for (const config of systems[root].m_controlPointConfigurations ?? [])
        for (const driver of config.m_drivers ?? [])
          driver.m_attachmentName = points[driver.m_attachmentName] ?? driver.m_attachmentName;
    }
    if (entry.scope === 'hero' && dropsEyes(packet.root) && systems[root].m_Children)
      systems[root].m_Children = systems[root].m_Children.filter(
        child => !isCourierEyes(systemKey(String(child.m_ChildRef).replace(prefix, '')) + '.vpcf')
      );
    for (const config of systems[root].m_controlPointConfigurations ?? [])
      for (const driver of config.m_drivers ?? []) {
        const name = driver.m_attachmentName;
        if (
          name &&
          /POINT/.test(String(driver.m_iAttachType)) &&
          !Object.values(scene.manifest.attachments).some(group => Object.hasOwn(group, name))
        )
          warnings.push((entry.effectId ?? id) + ': отсутствует точка крепления ' + name);
      }
    applyParticleBinding(
      systems[root],
      entry.binding ?? scene.particleBindings?.[String(packet.root).replace(/_c$/, '')]
    );
    bindings.push({
      id,
      system: root,
      owner,
      effectId: entry.effectId ?? id,
      itemId: entry.itemId ?? null,
      color: entry.color ?? null,
      ghost: !!entry.ghost
    });
    effects.push({ system: root, owner, color: entry.color ?? null });
  }
  if (glow)
    for (const path of [
      'materials/particle/particle_glow_05.vtex',
      'materials/particle/particle_glow_01.vtex',
      'materials/particle/smoke1/smoke1.vtex'
    ])
      textures[path] ??= { file: glow };
  return { systems, sourcePaths, textures, snapshots, effects, fxModels, materials, bindings, warnings };
}

// An effect that looks through everything the hero wears names its points itself.
const sameAttachment = (a, b) =>
  a.m_entityName === 'self_with_wearables' ||
  (String(a.m_attachmentName ?? '').toLowerCase() === b.m_attachmentName.toLowerCase() &&
    (a.m_entityName ?? 'self') === b.m_entityName);

export function applyParticleBinding(def, binding) {
  if (!binding || (!binding.attach_type && !binding.control_points)) return;
  const points = Object.entries(binding.control_points ?? {}),
    drivers = [];
  const add = (index, row) => {
    const cp = Number(row.control_point_index ?? index);
    if (!Number.isInteger(cp) || cp < 0 || cp > 63) return;
    const type = String(row.attach_type ?? 'absorigin_follow').toUpperCase();
    drivers.push({
      m_iControlPoint: cp,
      m_iAttachType: type.startsWith('PATTACH_') ? type : 'PATTACH_' + type,
      m_entityName: row.attach_entity ?? binding.attach_entity ?? 'self',
      ...(row.attachment ? { m_attachmentName: row.attachment } : {})
    });
  };
  if (!points.some(([i, p]) => Number(p.control_point_index ?? i) === 0)) add(0, binding);
  for (const [i, row] of points) add(i, row);
  const configs = (def.m_controlPointConfigurations ??= []),
    preview = configs.find(c => c.m_name === 'preview');
  // items_game says where the game attaches an item's effect; what a row leaves out (many describe CP 0
  // only) stays as the effect authored it, its constant offsets too.
  const authored = preview ?? configs[0],
    merged = [...(authored?.m_drivers ?? [])],
    named = new Set(points.map(([i, row]) => Number(row.control_point_index ?? i)));
  for (const driver of drivers) {
    const cp = driver.m_iControlPoint,
      at = merged.findIndex(d => Number(d.m_iControlPoint ?? 0) === cp),
      old = merged[at];
    if (!old) merged.push(driver);
    // An unnamed point (CP 0 taken from the row's own attach type) only fills a gap.
    else if (named.has(cp) && driver.m_attachmentName && !sameAttachment(old, driver)) merged[at] = driver;
  }
  if (preview) preview.m_drivers = merged;
  else configs.unshift({ m_name: 'preview', m_drivers: merged });
}

export function particleModelClips(json, authored = {}) {
  const usable = (json.animations ?? []).filter(a => a.name && !a.name.startsWith('@') && a.name !== 'bindPose'),
    names = new Set(usable.map(a => a.name)),
    clips = Object.fromEntries(Object.entries(authored ?? {}).filter(([, name]) => names.has(name)));
  for (const row of json.extras?.dotaStudio?.sequences ?? [])
    if (row.activity && names.has(row.name) && !clips[row.activity] && !row.modifiers?.length)
      clips[row.activity] = row.name;
  clips.ACT_DOTA_IDLE ??= usable.find(a => /(^|[_/])(idle|loop)([_/]|$)/i.test(a.name))?.name ?? usable[0]?.name;
  return clips;
}
