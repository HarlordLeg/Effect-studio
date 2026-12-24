import { arcanaOccupiedSlots } from './expanded-arcana-definitions.mjs';
import { publicArcanaDefinitions } from './public-arcana-controls.mjs';
import { effectColor } from './prismatic-colors.mjs';
import { previewColor } from './particles/style.mjs';
const readCache = new Map();
let catalogData = null;
async function read(url) {
  if (!readCache.has(url))
    readCache.set(
      url,
      fetch(url, { cache: 'default', signal: AbortSignal.timeout(30000) })
        .then(async response => {
          if (!response.ok) throw Error('Static preview resource unavailable: ' + response.status);
          return response.json();
        })
        .catch(error => {
          readCache.delete(url);
          throw error;
        })
    );
  while (readCache.size > 96) readCache.delete(readCache.keys().next().value);
  return readCache.get(url);
}
export function configureStaticPreview(catalog) {
  catalogData = catalog;
  client = null;
}
// The hero in his own gear, for one published without such a scene (Morphling): an item's scene without
// the item, and the stock part it stood in for from the scene of another slot.
function stockRecipe(items) {
  const body = r => r.parts?.find(p => p.role === 'hero')?.key,
    scenes = Object.values(items).filter(r => !r.entity && r.slot && body(r)),
    count = new Map();
  if (!scenes.length) return null;
  // a body may have an item baked in: the one most scenes share is his own
  for (const r of scenes) count.set(body(r), (count.get(body(r)) ?? 0) + 1);
  const common = [...count].sort((a, b) => b[1] - a[1])[0][0],
    rows = scenes.filter(r => body(r) === common);
  const parts = rows[0].parts.filter(p => p.role !== 'item'),
    known = new Set(parts.map(p => p.key)),
    other = rows.find(r => r.slot !== rows[0].slot);
  for (const part of other?.parts ?? [])
    if (part.role === 'default' && !known.has(part.key)) {
      known.add(part.key);
      parts.push(part);
    }
  return { parts };
}
export async function assembleStaticPreview(data, catalog, manifest, load) {
  const inputRows = data.selections ?? [
      {
        heroId: data.heroId,
        itemId: data.itemId,
        styleId: data.styleId,
        effectIds: data.effectIds ?? [data.effectId],
        courierColor: data.courierColor,
        effectColors: data.effectColors
      }
    ],
    heroId = inputRows[0]?.heroId;
  if (!heroId || inputRows.some(r => r.heroId !== heroId)) throw Error('Preview supports one hero at a time');
  const entitySlot = data.previewForm?.startsWith('entity:') ? data.previewForm.slice(7) : null;
  const arcanaRow = inputRows.find(r => r.arcana);
  if (arcanaRow && entitySlot)
    throw Error('Arcana summon previews have not been prepublished. VPK building remains available.');
  if (
    data.previewForm &&
    data.previewForm !== 'normal' &&
    !entitySlot &&
    !(arcanaRow && data.previewForm === 'demon' && heroId === 'terrorblade')
  )
    throw Error('This custom arcana/form preview has not been prepublished. VPK building remains available.');
  let rows = inputRows.filter(
    r =>
      !(r.slot === 'hero_base' && r.itemId == null) &&
      !r.stanceId &&
      !r.arcana &&
      !(heroId === 'drow_ranger' && arcanaRow && r.slot === 'weapon') &&
      !(
        publicArcanaDefinitions[heroId] &&
        arcanaRow &&
        arcanaOccupiedSlots(publicArcanaDefinitions[heroId]).includes(r.slot)
      )
  );
  const stanceRow = inputRows.find(r => r.stanceId),
    preferredAnimations = [];
  if (stanceRow) {
    if (!manifest.stances?.[heroId]) throw Error('Kinetic preview metadata has not been prepublished');
    const options = (await load(manifest.stances[heroId])).options ?? [],
      selection = stanceRow.stanceId;
    const ids = typeof selection === 'string' ? [selection] : (selection.ids ?? []);
    const priority = typeof selection === 'object' ? selection.priorities?.ACT_DOTA_LOADOUT : null;
    const selected =
      priority ??
      ids.find(id =>
        options.find(o => o.id === id)?.rules?.some(r => ['ALL', 'ACT_DOTA_LOADOUT'].includes(r.asset ?? r.Asset))
      ) ??
      ids[0];
    const option = options.find(o => o.id === selected);
    if (option?.available === false) throw Error('This kinetic is unavailable');
    preferredAnimations.push(...(option?.animations ?? []));
  }
  let arcanaRecipe = null,
    arcanaColor = null;
  if (arcanaRow) {
    const a = arcanaRow.arcana,
      ref =
        manifest.arcanas?.[heroId]?.[
          publicArcanaDefinitions[heroId]
            ? String(a.style)
            : heroId === 'drow_ranger'
              ? a.style + ':' + a.weaponId
              : (a.mode ?? 'base') + ':' + (data.previewForm === 'demon' ? 'demon' : 'normal')
        ];
    if (!ref)
      throw Error(
        publicArcanaDefinitions[heroId]
          ? 'Arcana 3D has not been published yet. Run tools/publish-public-arcanas.mjs and upload to R2.'
          : heroId === 'drow_ranger'
            ? 'Drow arcana 3D has not been published yet. Run tools/publish-drow-arcana.mjs and upload to R2.'
            : 'This arcana preview has not been prepublished. Run publish-static-viewer --arcana-only and upload to R2.'
      );
    if (
      !publicArcanaDefinitions[heroId] &&
      heroId !== 'drow_ranger' &&
      (!Array.isArray(a.color) || a.color.length !== 3 || a.color.some(n => !Number.isInteger(n) || n < 0 || n > 255))
    )
      throw Error('Invalid arcana RGB');
    arcanaRecipe = await load(ref);
    arcanaColor =
      !!publicArcanaDefinitions[heroId] || heroId === 'drow_ranger' || (heroId === 'techies' && !a.customColor)
        ? null
        : a.color.map(n => n / 255);
  }
  const hero = catalog.heroes.find(h => h.id === heroId);
  if (!hero) throw Error('Unknown hero');
  const reference = manifest.heroes[heroId];
  if (!reference) throw Error('This hero has not been prepublished yet.');
  const recipes = await load(reference),
    selected = [];
  if (!rows.length && !arcanaRecipe) {
    const id = Object.keys(recipes.items).find(id => id.startsWith('default:'));
    if (!id && !stockRecipe(recipes.items)) throw Error('Base hero preview has not been prepublished');
    rows = [{ heroId, itemId: id ?? null }];
  }
  if (arcanaRow && data.previewForm === 'demon') {
    if (rows.some(row => row.slot === 'demon' && row.itemId))
      throw Error('This custom arcana demon model has not been prepublished. VPK building remains available.');
    rows = [];
  }
  if (entitySlot) {
    const selected = rows.find(r => recipes.items[r.itemId]?.entity && recipes.items[r.itemId]?.slot === entitySlot);
    rows = [selected ?? { heroId, itemId: 'default:' + entitySlot }];
  }
  for (const original of rows) {
    const row = { ...original };
    if (row.styleId != null) {
      const item = hero.items?.find(i => i.id === row.itemId),
        variant = hero.items?.find(
          i =>
            (i.styleGroupId ?? i.id) === (item?.styleGroupId ?? item?.id) &&
            String(i.styleId ?? '0') === String(row.styleId)
        );
      if (item && !variant) throw Error('Unavailable item style');
      if (variant) row.itemId = variant.id;
    }
    if (arcanaRecipe?.unpublishedItems?.includes(row.itemId) && !arcanaRecipe.items?.[row.itemId])
      throw Error('This item needs an arcana refit that has not been prepublished. VPK building remains available.');
    let recipe = arcanaRecipe?.items?.[row.itemId] ?? recipes.items[row.itemId ?? 'default:' + row.slot];
    if (row.styleId != null && recipe?.styles?.[row.styleId]) recipe = recipe.styles[row.styleId];
    if (!recipe && row.itemId == null) recipe = stockRecipe(recipes.items);
    if (!recipe) throw Error('This item has not been prepublished yet. VPK building remains available.');
    selected.push({ row, recipe });
  }
  if (entitySlot && selected.some(s => !s.recipe.entity || s.recipe.slot !== entitySlot))
    throw Error('This summon preview has not been prepublished yet.');
  if (!entitySlot && selected.length > 1 && selected.some(s => s.recipe.entity)) {
    const gear = selected.filter(s => !s.recipe.entity);
    if (!gear.length) throw Error('Choose a summon preview form');
    selected.splice(0, selected.length, ...gear);
  }
  // Persona recipes from older publishers include default wearables as item
  // parts. Treat those as defaults rather than attaching them once per selection.
  const classify = (part, selection) => {
    const item = hero.items?.find(item => item.id === part.id);
    const legacyDefault = String(part.id ?? '').startsWith('default:');
    // Such a part is filed under the slot of the item chosen, its own slot is in its name.
    const slot = item?.slot ?? (legacyDefault ? part.id.slice(8) : part.slot);
    const implicitDefault =
      part.role === 'item' && (item?.isDefault || legacyDefault) && slot !== selection.recipe.slot;
    return { ...part, slot, role: implicitDefault ? 'default' : part.role };
  };
  const baseSelection = arcanaRecipe
    ? { row: { itemId: 'arcana:' + heroId }, recipe: arcanaRecipe }
    : (selected.find(s => s.recipe.complexMerge) ?? selected[0]);
  const arcanaMerged = arcanaRow
    ? selected.find(
        s => s.recipe.complexMerge && s.recipe.arcanaHero === heroId && s.recipe.arcanaStyle === arcanaRow.arcana.style
      )
    : null;
  // An item with its own body (Ringmaster's Cosmic King) puts it under all the others.
  const ownBody = arcanaRecipe ? null : selected.find(s => s.recipe.ownBody);
  const body = (arcanaMerged ?? ownBody ?? baseSelection).recipe.parts.find(p => p.role === 'hero');
  if (!body) throw Error('Published hero geometry is missing');
  // A profile can contain baked-in gear. Do not mix unrelated baked bodies:
  // ordinary merge wearables and persona parts share one common hero GLB.
  const bodies = selected
    .filter(s => s.recipe.complexMerge)
    .map(s => s.recipe.parts.find(p => p.role === 'hero')?.key)
    .filter(Boolean);
  if (new Set(bodies).size > 1)
    throw Error('These baked body variants need a shared published base. VPK building remains available.');
  const replaced = new Set(selected.map(s => s.recipe.replaces).filter(Boolean)),
    slots = new Set(selected.map(s => s.recipe.slot));
  const embeddedBodyOnly =
    !hero.isPersona &&
    !hero.defaultModels?.length &&
    hero.defaultSlotModels &&
    Object.keys(hero.defaultSlotModels).length === 0 &&
    hero.embeddedWearableSlots?.length > 0;
  const parts = [body],
    defaultKeys = new Set();
  for (const part of baseSelection.recipe.parts) {
    const p = classify(part, baseSelection);
    if (
      (embeddedBodyOnly && !p.slot?.startsWith('merge-base:')) ||
      p.role !== 'default' ||
      slots.has(p.slot) ||
      replaced.has(p.id) ||
      defaultKeys.has(p.key)
    )
      continue;
    defaultKeys.add(p.key);
    parts.push(p);
  }
  const effects = [],
    seen = new Set();
  if (arcanaRecipe?.native) {
    const packet = await load(arcanaRecipe.native);
    for (const [index, entry] of (packet.effects ?? []).entries()) {
      if ((heroId === 'drow_ranger' || publicArcanaDefinitions[heroId]) && slots.has(entry.slot)) continue;
      effects.push({
        ...entry,
        itemId: heroId === 'drow_ranger' || publicArcanaDefinitions[heroId] ? entry.itemId : 'arcana:' + heroId,
        effectId: 'arcana-native-' + index,
        scope: heroId === 'drow_ranger' || publicArcanaDefinitions[heroId] ? entry.scope : 'hero',
        color: arcanaColor,
        ...(arcanaColor ? { packet: { ...entry.packet, arcanaRgb: true } } : {})
      });
    }
  }

  for (const { row, recipe } of selected) {
    const groupId = row.itemId ?? 'default:' + recipe.slot;
    for (const part of recipe.parts) {
      const p = classify(part, { row, recipe });
      if (p.role === 'item') parts.push({ ...p, id: groupId });
    }
    if (recipe.native) {
      const packet = await load(recipe.native);
      for (const entry of packet.effects ?? []) {
        const owner = classify({ id: entry.itemId, role: 'item' }, { row, recipe }),
          itemId = owner.role === 'default' ? entry.itemId : groupId;
        if (owner.role === 'default' && slots.has(owner.slot)) continue;
        const nativeKey = itemId + ':' + entry.effectId;
        if (seen.has(nativeKey)) continue;
        seen.add(nativeKey);
        effects.push({
          ...entry,
          itemId,
          ...(arcanaColor ? { color: arcanaColor, packet: { ...entry.packet, arcanaRgb: true } } : {})
        });
      }
    }
    for (const id of row.effectIds ?? []) {
      if (!id) continue;
      const e = catalog.effects.find(e => e.id === id);
      if (!e) continue;
      const color = effectColor(e, row),
        key = (e.scope === 'hero' ? id : groupId + ':' + id) + ':' + JSON.stringify(color);
      if (seen.has(key)) continue;
      seen.add(key);
      if (!manifest.effects[id]) throw Error('Effect has not been prepublished: ' + id);
      effects.push({
        itemId: groupId,
        effectId: id,
        scope: e.scope ?? 'item',
        ghost: !!e.ghost,
        color: previewColor(e, color),
        defaultColor: previewColor(e),
        packet: await load(manifest.effects[id])
      });
    }
  }
  if (heroId === 'legion_commander' && arcanaRow && !preferredAnimations.length)
    preferredAnimations.push('lc_questidle', 'ARCANA_dualwield_legion_commander_loadout');
  return {
    heroId,
    ...(arcanaColor && arcanaRecipe?.referenceColor && (heroId !== 'terrorblade' || data.previewForm === 'demon')
      ? {
          arcanaTint: {
            source: arcanaRecipe.referenceColor.map(n => n / 255),
            color: arcanaColor,
            keys: arcanaRecipe.parts
              .filter(p => heroId !== 'terrorblade' || p.role === 'hero' || p.slot === 'demon')
              .map(p => p.key)
          }
        }
      : {}),
    parts: parts.map((p, index) => ({ ...p, index })),
    character: true,
    partsOnly: true,
    status: 'ready',
    selectedItems: selected.map(({ row, recipe }) => ({ id: row.itemId, name: recipe.name, slot: recipe.slot })),
    preferredAnimations,
    effects
  };
}
export class StaticPreviewClient {
  constructor(catalog, { onView = () => {} } = {}) {
    this.catalog = catalog;
    this.onView = onView;
    this.jobs = new Map();
    this.manifest = null;
    this.lastManifestRefresh = 0;
    this.base = new URL(catalog.staticPreview.manifest);
  }
  async preview(data) {
    this.manifest ??= await read(this.base.href);
    const arcana = (data.selections ?? []).find(r => r.arcana),
      now = Date.now();
    if (
      arcana &&
      publicArcanaDefinitions[arcana.heroId] &&
      !this.manifest.arcanas?.[arcana.heroId]?.[String(arcana.arcana.style)] &&
      now - this.lastManifestRefresh > 30000
    ) {
      this.lastManifestRefresh = now;
      this.manifest = await read(this.base.href + (this.base.search ? '&' : '?') + 'refresh=' + now);
    }
    const directory = new URL('./', this.base);
    const job = await assembleStaticPreview(data, this.catalog, this.manifest, ref =>
      read(new URL(ref, directory).href)
    );
    job.parts = job.parts.map(p => ({ ...p, url: new URL(p.url, directory).href }));
    job.id = crypto.randomUUID().replaceAll('-', '');
    job.static = true;
    this.jobs.set(job.id, job);
    while (this.jobs.size > 12) this.jobs.delete(this.jobs.keys().next().value);
    Promise.resolve()
      .then(() => this.onView(data))
      .catch(() => {});
    return job;
  }
  get(id) {
    const job = this.jobs.get(id);
    if (!job) throw Error('Static preview expired');
    return job;
  }
}
let client = null;
export async function staticPreviewApi(url, data) {
  if (!catalogData?.staticPreview) return { handled: false };
  client ??= new StaticPreviewClient(catalogData, {
    onView: data =>
      fetch('/api/preview-view', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(new URLSearchParams(location.search).get('token')
            ? { Authorization: 'Bearer ' + new URLSearchParams(location.search).get('token') }
            : {})
        },
        body: JSON.stringify(data)
      })
  });
  if (url === '/api/preview' && data) return { handled: true, value: await client.preview(data) };
  const match = url.match(/^\/api\/previews\/([a-f0-9]{32})(\/effect)?$/);
  if (match && client.jobs.has(match[1])) {
    const job = client.get(match[1]);
    return { handled: true, value: match[2] ? { effects: job.effects } : job };
  }
  return { handled: false };
}
