import { publishCacheFile } from './publish-cache.mjs';
import { normalizeTerrorbladeIconStyles, terrorbladeIconPlan, terrorbladeImageGroup } from './terrorblade-icons.mjs';
import { nativeOverrides } from './native-overrides.mjs';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { Vpk, packVpk, AssetStore } from './vpk.mjs';
export function terrorbladeArcanaChoice(builder, row) {
  const hero = builder.catalog.heroes.find(h => h.id === row.heroId),
    options = row.arcana;
  if (
    hero?.id !== 'terrorblade' ||
    !options ||
    !['base', 'owned'].includes(options.mode) ||
    !Array.isArray(options.color) ||
    options.color.length !== 3 ||
    options.color.some(c => !Number.isInteger(c) || c < 0 || c > 255)
  )
    throw new Error('Invalid Terrorblade arcana mode or RGB');
  if (options.icons !== undefined && !['arcana', 'set'].includes(options.icons))
    throw new Error('Invalid Terrorblade icon choice');
  const iconStyles = normalizeTerrorbladeIconStyles(options.iconStyles);
  if (row.itemId || row.effectIds?.length) throw new Error('Arcana options must use a separate row');
  return {
    hero,
    item: {
      id: 'terrorblade-arcana',
      name: 'Fractal Horns of Inner Abysm',
      slot: 'arcana',
      model: 'models/heroes/terrorblade/horns.vmdl_c',
      effects: []
    },
    effect: { id: 'native-only', particle: null },
    effects: [],
    cosmeticsOnly: true,
    arcana: {
      mode: options.mode,
      color: [...options.color],
      ...(options.icons ? { icons: options.icons } : {}),
      ...(iconStyles ? { iconStyles } : {})
    }
  };
}
const styles = {
  'models/items/terrorblade/dreadhunt_armor/dreadhunt_armor.vmdl_c':
    'models/items/terrorblade/dreadhunt_armor_arcana_style/dreadhunt_armor_arcana_style.vmdl_c'
};
export function arcanaStyles(choices, arcana) {
  return choices.map(c => {
    if (!arcana || c.hero.id !== 'terrorblade') return c;
    const model = styles[c.item.model] ?? c.item.model;
    const replacesModel =
      c.item.slot === 'head' && arcana.arcana.mode === 'owned'
        ? 'models/heroes/terrorblade/horns_arcana.vmdl_c'
        : (c.item.replacesModel ?? c.hero.defaultSlotModels?.[c.item.slot]);
    const native = { ...(c.item.nativeOverrides ?? nativeOverrides(c.item.visuals)) };
    if (c.item.slot === 'head' && c.item.model === 'models/items/terrorblade/dreadhunt_head/dreadhunt_head.vmdl_c') {
      native.entries = [
        ...(native.entries ?? []).filter(
          e => e.target !== 'particles/units/heroes/hero_terrorblade/terrorblade_ambient_eyes.vpcf_c'
        ),
        {
          type: 'particle',
          target: 'particles/units/heroes/hero_terrorblade/terrorblade_ambient_eyes.vpcf_c',
          source: 'particles/error/null.vpcf_c'
        }
      ];
      native.particles = [
        ...new Set(
          (native.particles ?? [])
            .filter(p => p !== 'particles/econ/items/terrorblade/dreadhunt/dreadhunt_head_ambient.vpcf_c')
            .concat('particles/econ/items/terrorblade/dreadhunt/dreadhunt_arcana_head_ambient.vpcf_c')
        )
      ];
    }
    if (
      (c.item.slot === 'back' && native.particles?.some(p => p.includes('/terrorblade_back_ti8/'))) ||
      c.item.model === rictusHead
    )
      native.heroParticles = [...(native.particles ?? [])];
    return { ...c, item: { ...c.item, model, replacesModel, nativeOverrides: native } };
  });
}
const rictusHead = 'models/items/terrorblade/dreadhunt_head/dreadhunt_head.vmdl_c';
const baseBladeParticles = [
  'terrorblade_ambient_sword',
  'terrorblade_ambient_sword_blade',
  'terrorblade_ambient_sword_blade_2',
  'terrorblade_ambient_sword_l',
  'terrorblade_ambient_sword_r'
].map(n => 'particles/units/heroes/hero_terrorblade/' + n + '.vpcf_c');
// This server-side template is the supplied, game-tested Rictus head, including
// its morph texture. It is separate from the two arcana color templates.
export function terrorbladeHeadFiles(builder, selections) {
  if (!selections.some(c => c.hero.id === 'terrorblade' && c.item.slot === 'head' && c.item.model === rictusHead))
    return new Map();
  const file = path.join(builder.root, 'data', 'arcana-templates', 'terrorblade-rictus-head.vpk');
  if (!fs.existsSync(file))
    throw new Error('Install terrorblade-rictus-head.vpk in data/arcana-templates on the server.');
  const archive = new Vpk(file),
    head = archive.read('models/heroes/terrorblade/horns.vmdl_c');
  if (!head) throw new Error('Rictus head template has no replacement head');
  const files = new Map([...archive.entries.keys()].filter(n => n.endsWith('.vtex_c')).map(n => [n, archive.read(n)]));
  files.set(rictusHead, head);
  const empty = path.join(builder.root, 'samples', 'terrorblade-arcana-regression', 'null.vpcf_c'),
    canonical =
      builder.store?.read('particles/error/null.vpcf_c') ?? (fs.existsSync(empty) ? fs.readFileSync(empty) : null);
  if (canonical) files.set('particles/error/null.vpcf_c', canonical);
  return files;
}
export function suppressTerrorbladeBaseBlades(files, selections, store, root = null) {
  if (
    !selections.some(
      c =>
        c.hero.id === 'terrorblade' &&
        c.item.slot === 'weapon' &&
        !c.item.isDefault &&
        c.item.model !== 'models/heroes/terrorblade/weapon.vmdl_c' &&
        (c.item.nativeOverrides ?? nativeOverrides(c.item.visuals)).particles?.some(
          p =>
            p !== 'particles/error/null.vpcf_c' &&
            !p.startsWith('particles/units/heroes/hero_terrorblade/terrorblade_ambient_sword')
        )
    )
  )
    return;
  const fixture = root ? path.join(root, 'samples', 'terrorblade-arcana-regression', 'null.vpcf_c') : null;
  const empty =
    store.read('particles/error/null.vpcf_c') ??
    files.get('particles/error/null.vpcf_c') ??
    (fixture && fs.existsSync(fixture) ? fs.readFileSync(fixture) : null);
  if (!empty) throw new Error('Missing particles/error/null.vpcf_c for Terrorblade weapon replacement');
  const defaults = new Set([
    ...baseBladeParticles,
    ...[...files.keys()].filter(
      name =>
        name.startsWith('particles/units/heroes/hero_terrorblade/terrorblade_ambient_sword') && name.endsWith('.vpcf_c')
    )
  ]);
  for (const name of defaults) files.set(name, empty);
}
const footsteps = 'particles/units/heroes/hero_terrorblade/terrorblade_feet_effects.vpcf_c';
export function isTerrorWaveParticle(name) {
  return (
    name.endsWith('.vpcf_c') &&
    (name.startsWith('particles/units/heroes/hero_terrorblade/') ||
      name.startsWith('particles/econ/items/terrorblade/')) &&
    /fear|terror_?wave|terror_wave|scepter/i.test(name)
  );
}
export function arcanaSourceColor(name, templateResource = false) {
  if (templateResource || !/[.](vpcf|vtex)_c$/.test(name)) return null;
  // The Rictus demon's red skin is authored in its color texture. Effects and
  // detail maps still use the usual native cyan palette.
  return name.includes('/dreadhunt_demon/') && name.includes('_color_') && name.endsWith('.vtex_c')
    ? [255, 60, 40]
    : [84, 183, 196];
}
const bodyGlow =
  'particles/econ/items/terrorblade/terrorblade_horns_arcana/terrorblade_ambient_body_arcana_horns.vpcf_c';
const isTerrorbladeSurface = name =>
  /^materials\/models\/(?:heroes|items)\/terrorblade\/.+\.(?:vmat|vtex)_c$/.test(name);
const isMetamorphosisMaterialResource = name =>
  /^materials\/models\/(?:heroes\/terrorblade\/(?:demon(?:[\/_.])|terrorblade_demon(?:[\/_.]))|items\/terrorblade\/(?:dreadhunt_demon|marauders_demon)\/)/.test(
    name
  );
const isRictusSurface = name => name.startsWith('materials/models/items/terrorblade/dreadhunt_');
const isArcanaSurface = name =>
  /^materials\/models\/heroes\/terrorblade\/(?:head_arcana|terrorblade_arcana)(?:[\/_.])/.test(name);
// The same limit as ParticleRecolor.DarkLimit: at or below it the color counts as black.
const darkLimit = 48;
// The attribute token of $GemColor in a compiled material expression.
const gemColor = Buffer.from([0xe6, 0x16, 0x46, 0x51]);
const stockWeapon = 'models/heroes/terrorblade/weapon.vmdl_c';
export function hasTerrorbladeArcana(root) {
  return ['base', 'owned'].every(mode =>
    fs.existsSync(path.join(root, 'data', 'arcana-templates', 'terrorblade-arcana-' + mode + '.vpk'))
  );
}
export const rictusIcons = [
  ...Object.entries({
    terrorblade_reflection: 'reflection',
    terrorblade_conjure_image: 'conjureimage',
    terrorblade_metamorphosis: 'metamorphosis',
    terrorblade_sunder: 'sunder',
    terrorblade_terror_wave: 'terrorwave',
    terrorblade_demon_zeal: 'demonzeal'
  }).map(([name, suffix]) => ({
    target: 'panorama/images/spellicons/' + name + '_png.vtex_c',
    source: 'panorama/images/spellicons/terrorblade/dreadhunt/default/dreadhunt_' + suffix + '_png.vtex_c'
  })),
  ...['manta', 'skadi'].map(name => ({
    target: 'panorama/images/items/' + name + '_png.vtex_c',
    source: 'panorama/images/items/econ/heroes/terrorblade/dreadhunt/dreadhunt_' + name + '_png.vtex_c'
  }))
];
export function hasRictusSelection(selections) {
  return selections.some(
    c => c.hero.id === 'terrorblade' && c.item.model?.startsWith('models/items/terrorblade/dreadhunt_')
  );
}
export function applyTerrorbladeIcons(builder, packed, overlay, choices, arcana) {
  if (arcana.arcana.iconStyles) {
    for (const [name, bytes] of overlay.files) if (terrorbladeImageGroup(name)) packed.set(name, bytes);
    if (!arcana.arcana.icons || !hasRictusSelection(choices)) return;
  } else if (!arcana.arcana.icons || !hasRictusSelection(choices)) return;
  for (const entry of rictusIcons) {
    if (arcana.arcana.iconStyles && entry.target.startsWith('panorama/images/spellicons/')) continue;
    const source = arcana.arcana.icons === 'set' ? entry.source : entry.target;
    const bytes =
      arcana.arcana.icons === 'set'
        ? (overlay.files.get(source) ?? builder.store.read(source))
        : source.startsWith('panorama/images/spellicons/')
          ? (overlay.files.get(source) ?? builder.store.read(source))
          : builder.store.read(source);
    if (!bytes) throw new Error('Missing Terrorblade icon: ' + source);
    packed.set(entry.target, bytes);
  }
}
export async function finalizeTerrorbladeBindings(builder, packed, choices, arcana, directory) {
  const rows = choices.filter(c => c.hero.id === 'terrorblade'),
    head = rows.find(c => c.item.model === rictusHead),
    back = rows.find(c => c.item.slot === 'back'),
    heroName =
      arcana.arcana.mode === 'owned'
        ? 'models/heroes/terrorblade/terrorblade_arcana.vmdl_c'
        : 'models/heroes/terrorblade/terrorblade.vmdl_c';
  const particles = [...new Set(rows.flatMap(c => (c.item.nativeOverrides ?? {}).heroParticles ?? []))].map(name =>
    packed.has('harlord/' + name) ? 'harlord/' + name : name
  );
  // items_game hangs the body glow on the arcana item. In the base mode, and with the Rictus head in its place,
  // the game does not have that item on, so the hero carries the glow himself.
  if ((head || arcana.arcana.mode === 'base') && (packed.has(bodyGlow) || builder.store.read(bodyGlow)))
    particles.push(bodyGlow);
  if (!particles.length) return;
  const executable = path.resolve(builder.root, builder.config.patcher),
    caps = JSON.parse((await builder.run(executable, ['--capabilities'], { cwd: builder.root })).trim());
  if (!caps.terrorbladeBindingsV1) throw new Error('Rebuild patcher: terrorbladeBindingsV1 required');
  const inputs = [],
    requests = [];
  let index = 0;
  const input = (bytes, extension = '.vmdl_c') => {
    const file = path.join(directory, 'tb-binding-source-' + index++ + extension);
    fs.writeFileSync(file, bytes);
    inputs.push(file);
    return file;
  };
  const request = (name, options) => {
    const bytes = packed.get(name) ?? builder.store.read(name);
    if (!bytes) throw new Error('Missing Terrorblade binding resource: ' + name);
    const source = input(bytes, path.extname(name)),
      output = source + '.out';
    inputs.push(output);
    requests.push({ name, input: source, output, ...options });
  };
  const attachments = [];
  try {
    if (head) {
      const bytes = builder.store.read(rictusHead);
      if (!bytes) throw new Error('Missing original Rictus eye attachment');
      const donor = input(bytes);
      attachments.push({ input: donor, names: ['attach_eye'] });
      for (const name of ['models/heroes/terrorblade/horns.vmdl_c', 'models/heroes/terrorblade/horns_arcana.vmdl_c'])
        if (packed.has(name)) request(name, { attachments: [{ input: donor, names: ['attach_eye'] }] });
    }
    if (back && back.item.nativeOverrides?.heroParticles?.length) {
      const name = back.item.replacesModel ?? back.hero.defaultSlotModels?.back,
        bytes = packed.get(name);
      if (!bytes) throw new Error('Missing selected Terrorblade back');
      attachments.push({ input: input(bytes), names: ['attach_wing_l', 'attach_wing_r'] });
    }
    request(heroName, { particles: particles.map(p => p.replace(/_c$/, '')), attachments });
    for (const name of particles)
      if (name === bodyGlow || (head && name.includes('dreadhunt_arcana_head_ambient')))
        request(name, { selfBindings: true });
    const manifest = path.join(directory, 'tb-bindings.json');
    inputs.push(manifest);
    fs.writeFileSync(manifest, JSON.stringify({ files: requests.map(({ name, ...r }) => r) }));
    await builder.run(executable, ['--terrorblade-bindings', manifest], { cwd: builder.root });
    for (const row of requests) packed.set(row.name, fs.readFileSync(row.output));
  } finally {
    for (const file of inputs) fs.rmSync(file, { force: true });
  }
}
export async function prepareTerrorbladeArcana(builder, choice, selections = [], packed = new Map()) {
  if (
    (choice.arcana.iconStyles?.abilities === 'set' ||
      Object.values(choice.arcana.iconStyles?.abilityOverrides ?? {}).includes('set')) &&
    !hasRictusSelection(selections)
  )
    throw new Error('Rictus ability icons require a selected Rictus item');
  const { mode, color } = choice.arcana,
    template = path.join(builder.root, 'data', 'arcana-templates', 'terrorblade-arcana-' + mode + '.vpk'),
    exe = path.resolve(builder.root, builder.config.patcher);
  if (!fs.existsSync(template))
    throw new Error(
      'Terrorblade arcana template not found: ' +
        template +
        '. Install both VPK templates in data/arcana-templates and restart the server.'
    );
  const referenceTemplate = path.join(builder.root, 'data', 'arcana-templates', 'terrorblade-arcana-base.vpk'),
    referenceArchive = mode === 'owned' ? new Vpk(referenceTemplate) : null;
  const bytes = fs.readFileSync(template),
    archive = new Vpk(template),
    files = new Map([...archive.entries.keys()].map(name => [name, archive.read(name)])),
    templateNames = new Set(archive.entries.keys());
  const equipped = arcanaStyles(selections, choice).filter(row => row.hero.id === 'terrorblade');
  const modelFolders = [...(choice.hero?.items ?? []), ...equipped.map(row => row.item)]
    .filter(item => item.slot === 'demon' && item.model?.startsWith('models/items/terrorblade/'))
    .map(item => 'materials/' + item.model.slice(0, item.model.lastIndexOf('/') + 1));
  // The blades read $GemColor, which nobody wears here, so they would stay cyan
  // inside a recolored glow. Only the tint is set; their textures are the game's.
  const weaponMaterials = new Set();
  const weapons = equipped.filter(row => row.item.slot === 'weapon').map(row => row.item.model);
  for (const [name, data] of builder.store.closure(weapons.length ? weapons : [stockWeapon]).files)
    if (isTerrorbladeSurface(name) && name.endsWith('.vmat_c') && data.includes(gemColor)) weaponMaterials.add(name);
  // The game never repaints the arcana's own textures, a gem only tints the
  // material: the green of the horns stays. Black has to darken them as well.
  const dark = Math.max(...color) <= darkLimit;
  const takesGemColor = name =>
    isTerrorbladeSurface(name) &&
    ((isArcanaSurface(name) && (dark || name.endsWith('.vmat_c'))) ||
      weaponMaterials.has(name) ||
      isMetamorphosisMaterialResource(name) ||
      isRictusSurface(name) ||
      modelFolders.some(folder => name.startsWith(folder)));
  // The shipped templates also contain gem-enabled materials for ordinary
  // gear. Resolve those from the mounted game (or the user's own edit).
  for (const name of templateNames)
    if (isTerrorbladeSurface(name) && !takesGemColor(name)) {
      files.delete(name);
      templateNames.delete(name);
    }
  for (const name of weaponMaterials) files.set(name, builder.store.read(name));
  // The arcana body and horns are taken from the game, where their accents are the native cyan.
  for (const name of templateNames)
    if (isArcanaSurface(name)) {
      const stock = builder.store.read(name);
      if (!stock) continue;
      files.set(name, stock);
      templateNames.delete(name);
    }
  if (choice.arcana.icons === 'set' && hasRictusSelection(selections))
    for (const entry of rictusIcons) {
      const bytes = builder.store.read(entry.source);
      if (!bytes) throw new Error('Missing Rictus icon: ' + entry.source);
      files.set(entry.source, bytes);
    }
  if (mode === 'owned' && selections.some(c => c.item.model === rictusHead)) {
    for (const [name, data] of new AssetStore([referenceTemplate]).closure([
      'particles/units/heroes/hero_terrorblade/terrorblade_ambient_eyes.vpcf_c'
    ]).files)
      if (!files.has(name)) {
        files.set(name, data);
        templateNames.add(name);
      }
  }
  for (const [name, data] of terrorbladeHeadFiles(builder, selections)) files.set(name, data);
  // Ability roots that are selected by the engine rather than wearable metadata.
  // Other economy trees are loaded only for the selected items below.
  const names = new Set(builder.store.archives.flatMap(a => [...a.entries.keys()])),
    waveFiles = new Set();
  for (const name of names)
    if (isTerrorWaveParticle(name)) {
      const closure = builder.store.closure([name]);
      for (const [p, b] of closure.files) {
        if (!files.has(p)) files.set(p, b);
        if (isTerrorWaveParticle(name)) waveFiles.add(p);
      }
    }
  // Include complete selected native trees, not only the template's recolored leaves. An item's own root may
  // already sit under a name of ours (wearable-particles.mjs), which only the packed files know.
  const own = new Map([...packed].filter(([name]) => name.startsWith('harlord/particles/wearables/')));
  for (const row of equipped) {
    const native = row.item.nativeOverrides ?? nativeOverrides(row.item.visuals),
      roots = [row.item.model, ...(native.particles ?? []), ...native.entries.map(e => e.source)];
    for (const [name, data] of builder.store.closure(roots, own).files) {
      if (!files.has(name) || /\.(vpcf|vsnap)_c$/.test(name)) {
        files.set(name, data);
        if (/\.(vpcf|vsnap)_c$/.test(name)) templateNames.delete(name);
      }
    }
  }
  suppressTerrorbladeBaseBlades(files, selections, builder.store, builder.root);
  // The game starts the footprints by this path itself, so they take the chosen color like everything else.
  for (const [name, data] of builder.store.closure([footsteps]).files)
    if (/\.(vpcf|vsnap)_c$/.test(name)) {
      files.set(name, data);
      templateNames.delete(name);
    }
  const iconPlan = terrorbladeIconPlan(
    builder.store,
    new Map([...archive.entries.keys()].map(n => [n, archive.read(n)])),
    choice.arcana.iconStyles
  );
  const fixedIcons = new Set(iconPlan.filter(row => !row.recolor).map(row => row.target));
  for (const row of iconPlan) files.set(row.target, row.data);
  const tintMaterials = new Set([...files.keys()].filter(takesGemColor));
  const hash = crypto
    .createHash('sha256')
    .update(bytes)
    .update(JSON.stringify(color))
    .update(fs.readFileSync(exe))
    .update('tb-arcana-20-horns')
    .update(JSON.stringify([...tintMaterials]))
    .update(JSON.stringify(choice.arcana.iconStyles ?? null))
    .update(referenceArchive ? fs.readFileSync(referenceTemplate) : Buffer.alloc(0));
  for (const [name, data] of files) hash.update(name).update(data);
  const key = hash.digest('hex'),
    directory = path.join(builder.root, 'cache', 'terrorblade-arcana', key),
    output = path.join(directory, 'arcana.vpk');
  if (fs.existsSync(output)) {
    const cached = new Vpk(output);
    return {
      key,
      file: output,
      files: new Map([...cached.entries.keys()].map(n => [n, cached.read(n)])),
      tintMaterials
    };
  }
  builder.arcanaPending ??= new Map();
  if (builder.arcanaPending.has(key)) return builder.arcanaPending.get(key);
  const task = (async () => {
    const stage = directory + '.' + crypto.randomBytes(6).toString('hex') + '.tmp';
    fs.mkdirSync(stage, { recursive: true });
    try {
      const caps = JSON.parse((await builder.run(exe, ['--capabilities'], { cwd: builder.root })).trim());
      if (!caps.terrorbladeArcanaV4)
        throw new Error('Update the native patcher: terrorbladeArcanaV4 capability required');
      const requests = [];
      let index = 0;
      for (const [name, data] of files)
        if (
          !fixedIcons.has(name) &&
          (name.endsWith('.vpcf_c') ||
            tintMaterials.has(name) ||
            (name.endsWith('.vtex_c') && name.startsWith('panorama/')))
        ) {
          // Some materials carry the accent only in their texture.
          const optionalMaterial = name.endsWith('.vmat_c');
          const input = path.join(stage, 'input-' + index + path.extname(name)),
            out = path.join(stage, 'output-' + index + path.extname(name));
          index++;
          fs.writeFileSync(input, data);
          let referenceInput = null;
          if (templateNames.has(name) && referenceArchive?.entries.has(name) && name.endsWith('.vpcf_c')) {
            referenceInput = path.join(stage, 'reference-' + index + '.vpcf_c');
            fs.writeFileSync(referenceInput, referenceArchive.read(name));
          }
          requests.push({
            input,
            output: out,
            texture: name.endsWith('.vtex_c'),
            referenceInput,
            name,
            optionalMaterial,
            sourceColor:
              choice.arcana.iconStyles && terrorbladeImageGroup(name)
                ? null
                : waveFiles.has(name) && !templateNames.has(name)
                  ? null
                  : arcanaSourceColor(name, templateNames.has(name)),
            inferSourceColor: waveFiles.has(name) && !templateNames.has(name),
            excludedChildren:
              name === 'particles/units/heroes/hero_terrorblade/terrorblade_ambient_eyes.vpcf_c' &&
              selections.some(c => c.item.model === rictusHead)
                ? [
                    'particles/econ/items/terrorblade/terrorblade_horns_arcana/terrorblade_ambient_eye_arcana_horns.vpcf'
                  ]
                : null
          });
        }
      const manifest = path.join(stage, 'recolor.json');
      fs.writeFileSync(manifest, JSON.stringify({ files: requests, color }));
      await builder.run(exe, ['--terrorblade-arcana', manifest], { cwd: builder.root, timeout: 240000 });
      for (const row of requests) files.set(row.name, fs.readFileSync(row.output));
      fs.mkdirSync(directory, { recursive: true });
      const temporary = path.join(stage, 'arcana.vpk');
      fs.writeFileSync(temporary, packVpk(files));
      publishCacheFile(temporary, output);
      return { key, file: output, files, tintMaterials };
    } finally {
      fs.rmSync(stage, { recursive: true, force: true });
    }
  })();
  builder.arcanaPending.set(key, task);
  try {
    return await task;
  } finally {
    builder.arcanaPending.delete(key);
  }
}
export function mergeArcanaFiles(packed, overlay, choices, arcana = null) {
  const equipment = choices.filter(c => !c.item.isDefault);
  const demonTarget = 'models/heroes/terrorblade/demon.vmdl_c';
  const demonSelected =
    equipment.some(c => c.hero.id === 'terrorblade' && c.item.slot === 'demon') && packed.has(demonTarget);
  const headSelected = equipment.some(c => c.hero.id === 'terrorblade' && c.item.slot === 'head'),
    nativeTargets = new Set(
      equipment.flatMap(c => (c.item.nativeOverrides ?? nativeOverrides(c.item.visuals)).entries.map(e => e.target))
    );
  for (const [name, bytes] of overlay.files) {
    if (demonSelected && name === demonTarget) continue;
    if (name.startsWith('materials/') && !overlay.tintMaterials?.has(name)) {
      if (!packed.has(name)) packed.set(name, bytes);
      continue;
    }
    if (
      (headSelected &&
        ['models/heroes/terrorblade/horns.vmdl_c', 'models/heroes/terrorblade/horns_arcana.vmdl_c'].includes(name)) ||
      (nativeTargets.has(name) &&
        packed.has(name) &&
        !(arcana?.arcana.icons === 'arcana' && name.startsWith('panorama/images/spellicons/')))
    )
      continue;
    packed.set(name, bytes);
    if (packed.has('harlord/' + name)) packed.set('harlord/' + name, bytes);
  }
  const head = equipment.find(c => c.hero.id === 'terrorblade' && c.item.slot === 'head');
  const selected = head
    ? packed.get(head.item.replacesModel ?? head.hero.defaultSlotModels?.head)
    : packed.get('models/heroes/terrorblade/horns.vmdl_c');
  if (selected)
    for (const target of ['models/heroes/terrorblade/horns.vmdl_c', 'models/heroes/terrorblade/horns_arcana.vmdl_c'])
      packed.set(target, selected);
  // Native ability targets keep the selected particle structure, but use its
  // recolored source tree. Null replacements and native icons remain intact.
  for (const row of choices.filter(c => c.hero.id === 'terrorblade'))
    for (const entry of (row.item.nativeOverrides ?? nativeOverrides(row.item.visuals)).entries) {
      if (entry.type === 'particle' && overlay.files.has(entry.source) && packed.has(entry.target))
        packed.set(entry.target, overlay.files.get(entry.source));
    }
}

export function addTerrorbladeSetOptions(catalog, store) {
  const hero = catalog.heroes.find(h => h.id === 'terrorblade');
  if (!hero) return;
  const model = 'models/items/terrorblade/dreadhunt_demon/dreadhunt_demon.vmdl_c';
  if (!store.read(model)) return;
  hero.defaultSlotModels ??= {};
  hero.items ??= [];
  hero.defaultSlotModels.demon = 'models/heroes/terrorblade/demon.vmdl_c';
  // The current economy catalog exposes demon forms through ability3. Use one
  // shared slot with the existing dedicated demon preview.
  if (hero.entitySlots?.ability3?.target === 'models/heroes/terrorblade/demon.vmdl_c') {
    for (const item of hero.items)
      if (item.slot === 'ability3' && item.setEntity) {
        item.slot = 'demon';
        item.setEntity = false;
      }
    delete hero.entitySlots.ability3;
    delete hero.defaultSlotModels.ability3;
  }
  if (!hero.items.some(i => i.slot === 'demon' && i.model === model))
    hero.items.push({
      id: 'terrorblade-rictus-demon',
      name: 'Rictus Ripper — Demon',
      slot: 'demon',
      model,
      imageInventory: 'econ/items/terrorblade/dreadhunt_demon/dreadhunt_demon',
      effects: [],
      nativeOverrides: {
        entries: [
          {
            type: 'ability_icon',
            target: 'panorama/images/spellicons/terrorblade_metamorphosis_png.vtex_c',
            source: 'panorama/images/spellicons/terrorblade/dreadhunt/default/dreadhunt_metamorphosis_png.vtex_c'
          }
        ],
        particles: ['particles/econ/items/terrorblade/dreadhunt/dreadhunt_demon_ambient.vpcf_c'],
        unsupported: [],
        skin: 0
      }
    });
}

const heroModel = 'models/heroes/terrorblade/terrorblade.vmdl_c';
// items_game gives the arcana the activity modifier "abysm", and its model names every attack only with that modifier.
// Without the item the game never asks for it: the hero hit without moving. The base mode makes those the usual ones.
export async function applyTerrorbladeActivities(builder, packed, arcana, plan, dir, executable) {
  if (arcana.arcana.mode !== 'base' || !packed.has(heroModel)) return null;
  const input = path.join(dir, 'tb-activities.vmdl_c'),
    output = path.join(dir, 'tb-activities-out.vmdl_c'),
    manifest = path.join(dir, 'tb-activities.json'),
    report = output + '.activities.json';
  try {
    fs.writeFileSync(input, packed.get(heroModel));
    // The rules of the worn items went to the stock model that the arcana body has just replaced.
    const rules = [
      { asset: 'ALL', modifier: 'abysm' },
      ...(plan?.rules ?? []).map(rule => ({ ...rule, priority: (rule.priority ?? 0) + 1, required: false }))
    ];
    fs.writeFileSync(
      manifest,
      JSON.stringify({
        input,
        output,
        model: 'models/heroes/terrorblade/terrorblade_arcana.vmdl_c',
        rules,
        knownModifiers: [...new Set(['abysm', ...(plan?.knownModifiers ?? [])])]
      })
    );
    await builder.run(executable, ['--activity-rules', manifest], { cwd: builder.root });
    packed.set(heroModel, fs.readFileSync(output));
    return fs.existsSync(report) ? { model: heroModel, ...JSON.parse(fs.readFileSync(report)) } : null;
  } finally {
    for (const file of [input, output, manifest, report]) fs.rmSync(file, { force: true });
  }
}
