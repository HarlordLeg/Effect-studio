import { etherealGems } from '../public/ethereal-gems.mjs';
import { resolveGameEffects } from './effect-collections.mjs';
import { assetAvailable } from './asset-availability.mjs';
import { weatherItems, standardTerrain, validateWeatherTerrain, prepareWeather } from './cosmetic-weather.mjs';
import { hudPlan, buildAutomaticHud } from './cosmetic-hud.mjs';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { watermarkModels } from './watermark.mjs';
import { omitMountedMaterials } from './pack-optimization.mjs';
import { parseKv1, itemProperty } from './default-loadout.mjs';
import { itemStyleDefinitions } from './item-styles.mjs';
import { compiled, packVpk, Vpk } from './vpk.mjs';
import { readUnitDefinitions } from './set-entities.mjs';
import { readHeroDefinitions } from './game-catalog.mjs';
import { applyItemSounds } from './sound-overrides.mjs';
import { cosmeticClosure, cosmeticNative, privateParticles } from './cosmetic-resources.mjs';
import { terrainFile, prepareTerrain, finishCosmeticPackage } from './cosmetic-terrain.mjs';
export const cosmeticCategories = [
  ['ward', 'Варды'],
  ['courier', 'Курьеры'],
  ['hud_skin', 'HUD'],
  ['announcer', 'Комментаторы'],
  ['mega_kills', 'Серии убийств'],
  ['emblem', 'Эмблемы'],
  ['emblem_attack', 'Атаки эмблем'],
  ['versus_screen', 'Versus screens'],
  ['music', 'Музыка'],
  ['roshan', 'Roshan'],
  ['terrain', 'Ландшафты'],
  ['map_effect', 'Шейдеры карты'],
  ['weather', 'Погода']
].map(([id, name]) => ({ id, name }));
export const towerCategories = [
  { id: 'radiant_towers', name: 'Башни · Radiant' },
  { id: 'dire_towers', name: 'Башни · Dire' }
];
const isTower = category => towerCategories.some(c => c.id === category);
const publicCatalogs = new WeakMap();
function visibleCatalog(catalog, admin) {
  if (admin) return catalog;
  if (!publicCatalogs.has(catalog))
    publicCatalogs.set(catalog, {
      ...catalog,
      categories: catalog.categories.filter(c => !isTower(c.id)),
      items: catalog.items.filter(i => !isTower(i.category))
    });
  return publicCatalogs.get(catalog);
}
// Several tower entities share one mounted base model. Resolve only paths
// declared by installed unit definitions; never guess a replacement filename.
function towerUnit(units, asset) {
  if (typeof asset !== 'string') return null;
  const name = asset.startsWith('npc_') ? asset : 'npc_' + asset;
  return units[name] ?? units[name.replace(/_tower4_(?:top|bot)$/, '_tower4')];
}
const roshanParticles = { 10096: [47], 10374: [163], 10478: [206], 10479: [205] };
const hudTemplate = (builder, id) => path.join(builder.root, 'data', 'cosmetic-templates', 'hud', String(id) + '.vpk');
const caches = new WeakMap(),
  decode = b =>
    b?.[0] === 255 && b?.[1] === 254
      ? b.subarray(2).toString('utf16le')
      : (b?.toString('utf8').replace(/^\uFEFF/, '') ?? '');
const nodes = value =>
  !value || typeof value !== 'object'
    ? []
    : [
        ...(value.type ? [value] : []),
        ...Object.entries(value)
          .filter(([key]) => !['styles', 'alternate_icons'].includes(key))
          .flatMap(([, child]) => nodes(child))
      ];
const layout = value =>
  typeof value === 'string' && value.startsWith('file://{resources}/layout/')
    ? 'panorama/layout/' + value.slice('file://{resources}/layout/'.length).replace(/\.xml$/, '.vxml_c')
    : null;
const resource = value =>
  typeof value === 'string' &&
  /^(models|particles|materials|maps|soundevents)\/.+\.(vmdl|vpcf|vmat|vmap|vsndevts)(?:_c)?$/.test(value)
    ? compiled(value)
    : layout(value);
function schema(builder) {
  if (caches.has(builder)) return caches.get(builder);
  let game = {},
    units = {},
    heroes = {};
  const bytes = builder.store.read('scripts/items/items_game.txt');
  if (bytes) game = parseKv1(decode(bytes)).items_game ?? {};
  try {
    units = readUnitDefinitions(builder.store);
    const text = decode(builder.store.read('scripts/npc/npc_heroes.txt'));
    if (text) heroes = parseKv1(readHeroDefinitions(builder.store, text)).DOTAHeroes ?? {};
  } catch {}
  const state = { game, units, heroes };
  caches.set(builder, state);
  return state;
}
const matches = (v, entry) =>
  (v.ground_courier_only !== '1' || entry.kind === 'courier') &&
  (v.flying_courier_only !== '1' || entry.kind === 'courier_flying') &&
  (v.radiant_only !== '1' || entry.team === 'radiant') &&
  (v.dire_only !== '1' || entry.team === 'dire');
function hudStamp(builder) {
  const dir = path.join(builder.root, 'data', 'cosmetic-templates', 'hud');
  return fs.existsSync(dir)
    ? fs
        .readdirSync(dir)
        .filter(n => /^\d+\.vpk$/.test(n))
        .map(n => {
          const st = fs.statSync(path.join(dir, n));
          return n + ':' + st.size + ':' + st.mtimeMs;
        })
        .join('|')
    : '';
}
function wardrobeStyles(visuals, category) {
  const definitions = itemStyleDefinitions(visuals);
  if (category !== 'ward') return definitions;
  return definitions.flatMap(def => {
    const modifiers = nodes(visuals).filter(
        v => v.type === 'particle' && (v.style === undefined || String(v.style) === def.id)
      ),
      groups = new Map();
    for (const v of modifiers) {
      const a = groups.get(v.asset) ?? [];
      if (!a.includes(v.modifier)) a.push(v.modifier);
      groups.set(v.asset, a);
    }
    let rows = [{ ...def, sourceStyleId: def.id }];
    for (const [target, sources] of groups)
      if (sources.length > 1) {
        if (rows.length * sources.length > 16) return [def];
        rows = rows.flatMap(row =>
          sources.map((source, i) => ({
            ...row,
            id: row.id + ':fx' + i,
            data: {
              ...row.data,
              name:
                (row.data.name && !row.data.name.startsWith('#') ? row.data.name + ' · ' : '') + 'Эффект ' + (i + 1),
              particleVariants: { ...row.data.particleVariants, [target]: source }
            }
          }))
        );
      }
    return rows;
  });
}
export function cosmeticCatalog(builder, { admin = false } = {}) {
  const state = schema(builder),
    templateRoot = path.join(builder.root, 'data', 'cosmetic-templates', 'terrain'),
    templateStamp = fs.existsSync(templateRoot)
      ? fs
          .readdirSync(templateRoot)
          .map(id => {
            const p = path.join(templateRoot, id, 'maps', 'dota.vpk');
            if (!fs.existsSync(p)) return id;
            const st = fs.statSync(p);
            return id + ':' + st.size + ':' + st.mtimeMs;
          })
          .join('|')
      : '';
  if (state.catalog && state.templateStamp === templateStamp + hudStamp(builder))
    return visibleCatalog(state.catalog, admin);
  state.templateStamp = templateStamp + hudStamp(builder);
  const { game, units } = state,
    prefabs = game.prefabs ?? {},
    definitions = Object.entries(game.items ?? {}).map(([id, data]) => ({
      id,
      get: key => itemProperty(data, key, prefabs)
    }));
  const emblemImages = new Map();
  for (const d of definitions)
    if (d.get('item_slot') === 'emblem' && d.get('event_id') && d.get('event_id') !== 'EVENT_ID_NONE')
      emblemImages.set(d.get('event_id'), d.get('image_inventory'));
  const defaults = new Map();
  for (const d of definitions)
    if (String(d.get('baseitem')) === '1') defaults.set(d.get('item_slot'), nodes(d.get('visuals')));
  const known = new Set([...cosmeticCategories, ...towerCategories].map(c => c.id)),
    items = [],
    attacks = new Map();
  for (const d of definitions)
    for (const v of nodes(d.get('visuals')))
      if (
        v.type === 'particle' &&
        v.asset === 'particles/econ/attack/attack_modifier_empty.vpcf' &&
        resource(v.modifier)
      )
        attacks.set(d.id, {
          id: d.id + ':attack',
          category: 'emblem_attack',
          name:
            {
              17482: 'The International 2019 · TI9',
              17534: 'The International 10 · TI10',
              18571: 'Aghanim’s 2021',
              19006: 'Nemestice 2021',
              25599: 'The International 2023 · TI12'
            }[d.id] ??
            d.get('name') ??
            d.id,
          imageInventory: emblemImages.get(d.get('event_id')) ?? d.get('image_inventory') ?? null,
          entries: [],
          ambient: [],
          attacks: [resource(v.modifier)],
          soundEvents: [],
          needsHero: false,
          available: assetAvailable(builder.store, resource(v.modifier)),
          reason: assetAvailable(builder.store, resource(v.modifier)) ? '' : 'Не найдены партиклы атаки'
        });
  for (const d of definitions) {
    const category = d.get('item_slot');
    if (
      category === 'weather' ||
      !known.has(category) ||
      String(d.get('baseitem')) === '1' ||
      ['12148', '13791'].includes(d.id) ||
      ['The International 2017 Golden Mystery Courier', 'Battle Pass 2022 Versus Screen II'].includes(d.get('name'))
    )
      continue;
    const visuals = d.get('visuals') ?? {},
      definitionsStyle = wardrobeStyles(visuals, category),
      styles = [];
    for (const definition of definitionsStyle) {
      const styleId = definition.id,
        style = definition.data,
        visual = nodes(visuals).filter(
          v => v.style === undefined || String(v.style) === (definition.sourceStyleId ?? styleId)
        ),
        base = defaults.get(category) ?? [],
        entries = [],
        ambientRows = [],
        soundEvents = [],
        problems = [],
        notes = [];
      const add = (target, source, meta = {}) => {
        if (!target || !source || target === source) return;
        const prior = entries.find(e => e.target === target);
        if (prior && prior.source !== source) {
          problems.push(
            (isTower(category)
              ? 'Башни используют общую базовую модель, а комплект требует разных моделей: '
              : 'Разные ресурсы заменяют один путь: ') + target
          );
          return;
        }
        if (!prior) entries.push({ target, source, ...meta });
      };
      let soundBank = null,
        terrainAsset = null,
        hudSkin = null;
      for (const v of visual) {
        if (['entity_model', 'entity_clientside_model', 'courier', 'courier_flying'].includes(v.type)) {
          const original =
              base.find(b => b.type === v.type && b.asset === v.asset)?.modifier ??
              (isTower(category) ? towerUnit(units, v.asset) : units[v.asset])?.Model,
            target = resource(original),
            source = resource(v.modifier);
          if (target && source) add(target, source, { kind: v.type, team: v.asset });
          else problems.push('В Dota не найден базовый путь модели: ' + v.asset);
        } else if (v.type === 'hud_skin') hudSkin = v.modifier;
        else if (v.type === 'versus_screen') {
          const b = base.find(b => b.type === v.type && b.asset === v.asset);
          add(layout(b?.modifier), layout(v.modifier));
        } else if (v.type === 'map_override' && category === 'terrain' && v.asset === 'maps/dota.vmap')
          terrainAsset = v.modifier;
        else if (
          ['particle', 'material', 'npc_material_override', 'map_override'].includes(v.type) ||
          (isTower(category) && v.type === 'particle_clientside')
        ) {
          if (
            (!style.particleVariants?.[v.asset] || style.particleVariants[v.asset] === v.modifier) &&
            resource(v.asset) &&
            resource(v.modifier)
          )
            add(resource(v.asset), resource(v.modifier));
        } else if (v.type === 'map_effect') {
          const target =
            v.asset === 'map_shader'
              ? 'materials/dev/deferred_post_process.vmat_c'
              : v.asset === 'portrait_shader'
                ? 'materials/dev/deferred_post_process_ui.vmat_c'
                : null;
          if (target && assetAvailable(builder.store, target)) add(target, resource(v.modifier));
          else if (v.asset === 'map_shader') problems.push('Не найден исходный материал ' + v.asset);
          else
            notes.push(
              v.asset === 'portrait_shader'
                ? 'Шейдер портрета оставлен стандартным: не найден исходный материал'
                : 'Дополнительный постэффект оставлен стандартным: нет подтверждённого пути замены'
            );
        } else if (
          (v.type === 'sound' || (isTower(category) && v.type === 'sound_clientside')) &&
          v.asset &&
          v.modifier &&
          !v.asset.endsWith('.')
        )
          soundEvents.push({ target: v.asset, source: v.modifier, type: 'sound' });
        else if (isTower(category) && v.type === 'entity_scale' && Number(v.scale_size) !== 1)
          problems.push('Этот вариант требует изменения масштаба башни');
        else if (v.type === 'announcer') soundBank = resource(v.modifier);
        else if (
          v.type === 'particle_create' &&
          !v.asset?.includes('loadout') &&
          String(v.spawn_in_loadout_only ?? '0') !== '1'
        ) {
          const p = resource(v.modifier);
          if (p) ambientRows.push({ ...v, path: p });
        }
      }
      if (category === 'courier')
        for (const id of roshanParticles[d.id] ?? []) {
          const binding = game.attribute_controlled_attached_particles?.[id],
            p = resource(binding?.system);
          if (p && !ambientRows.some(v => v.path === p)) ambientRows.push({ path: p });
        }
      const ambient = [...new Set(ambientRows.map(v => v.path))];
      for (const entry of entries)
        if (entry.target.endsWith('.vmdl_c'))
          entry.particles = [...new Set(ambientRows.filter(v => matches(v, entry)).map(v => v.path))];
      if (isTower(category)) {
        notes.push('Экспериментально: проверь атаку и разрушение башен в игре.');
        if (!entries.some(e => e.target.endsWith('.vmdl_c')))
          problems.push('В установленной Dota не найдены пути замены башен');
      }
      if (Object.keys(style.body_groups ?? {}).length) problems.push('Этот стиль пока недоступен');
      if (category === 'hud_skin' && !fs.existsSync(hudTemplate(builder, d.id))) {
        const plan = hudPlan(builder.store, hudSkin);
        if (!plan.available) problems.push(plan.reason);
      }
      if (category === 'ancient')
        problems.push('Этот предмет использует события Древних; прямой замены модели в items_game нет');
      if (category === 'announcer' || category === 'mega_kills') {
        const target =
          'soundevents/voscripts/game_sounds_vo_' +
          (category === 'mega_kills' ? 'announcer_killing_spree' : 'announcer') +
          '.vsndevts_c';
        if (soundBank) add(target, soundBank, { kind: 'soundPack' });
        else problems.push('Не найден звуковой банк');
      }
      if (category === 'terrain' && !terrainFile(builder, d.id, terrainAsset))
        problems.push('Не найден архив ландшафта maps/*.vpk');
      if (!['emblem', 'terrain', 'hud_skin'].includes(category) && !entries.length && !soundEvents.length)
        problems.push('Нет подтверждённых путей замены');
      if (category === 'emblem' && !ambient.length) problems.push('Не найден эффект эмблемы');
      for (const name of new Set([...entries.flatMap(e => [e.source, e.target]), ...ambient]))
        if (!assetAvailable(builder.store, name)) problems.push('Нет ресурса Dota: ' + name);
      const imageInventory =
        visuals.alternate_icons?.[String(style.alternate_icon ?? '')]?.icon_path ?? d.get('image_inventory') ?? null;
      styles.push({
        id: styleId,
        name: style.name && !style.name.startsWith('#') ? style.name : 'Стиль ' + (Number(styleId) + 1),
        imageInventory,
        entries,
        ambient,
        soundEvents,
        notes,
        hudSkin,
        skin: Number(style.skin ?? visuals.skin ?? 0),
        terrainAsset,
        available: !problems.length,
        reason: [...new Set(problems)].join('; ')
      });
    }
    const first = styles[0],
      item = {
        id: d.id,
        category,
        imageInventory: first.imageInventory,
        styles,
        ...first,
        id: d.id,
        name: d.get('name') ?? d.id,
        styleId: first.id,
        needsHero: false,
        available: styles.some(s => s.available),
        reason: styles.some(s => s.available) ? '' : first.reason
      };
    items.push(item);
    if (category === 'emblem') {
      const visual = nodes(visuals),
        paths = visual
          .filter(v => v.type === 'diretide_effect' && v.asset === 'emblem_attack_effect')
          .map(v => resource(v.modifier))
          .filter(Boolean);
      if (paths.length)
        attacks.set(d.id, {
          ...item,
          id: d.id + ':attack',
          category: 'emblem_attack',
          styles: [],
          entries: [],
          ambient: [],
          attacks: paths,
          soundEvents: [],
          needsHero: false,
          available: paths.every(p => assetAvailable(builder.store, p)),
          reason: paths.every(p => assetAvailable(builder.store, p)) ? '' : 'Не найдены партиклы атаки'
        });
    }
  }
  items.push(...attacks.values(), standardTerrain(builder), ...weatherItems(builder));
  state.catalog = {
    categories: [...cosmeticCategories, ...towerCategories],
    items,
    courierEffects: resolveGameEffects(
      [
        ...new Map(
          [...etherealGems, ...(builder.catalog.effects ?? [])].filter(e => e.ethereal || e.courier).map(e => [e.id, e])
        ).values()
      ],
      game
    )
      .filter(e => e.particle && !['self_made', 'self_made_aura', 'self-made-aura'].includes(e.id))
      .map(e => ({
        ...e,
        available: assetAvailable(builder.store, compiled(e.particle)),
        reason: assetAvailable(builder.store, compiled(e.particle))
          ? ''
          : 'Файл эффекта не найден в подключённых ресурсах Dota'
      }))
  };
  return visibleCatalog(state.catalog, admin);
}
const browserCatalogs = new WeakMap();
export function browserCosmeticCatalog(builder, options = {}) {
  const catalog = cosmeticCatalog(builder, options);
  if (browserCatalogs.has(catalog)) return browserCatalogs.get(catalog);
  const pick = (row, keys) =>
    Object.fromEntries(keys.filter(key => row[key] !== undefined).map(key => [key, row[key]]));
  const fields = ['id', 'category', 'name', 'nameEn', 'available', 'reason', 'imageInventory', 'styleId'];
  const result = {
    categories: catalog.categories,
    items: catalog.items.map(item => ({
      ...pick(item, fields),
      styles: (item.styles ?? []).map(style => pick(style, ['id', 'name', 'available', 'reason', 'imageInventory']))
    })),
    courierEffects: catalog.courierEffects.map(effect =>
      pick(effect, ['id', 'name', 'ethereal', 'available', 'reason'])
    )
  };
  browserCatalogs.set(catalog, result);
  return result;
}
export function cosmeticChoices(builder, input = [], { admin = false } = {}) {
  if (!Array.isArray(input) || input.length > cosmeticCategories.length + (admin ? towerCategories.length : 0))
    throw new Error('Choose at most one cosmetic per category');
  const catalog = cosmeticCatalog(builder, { admin }),
    seen = new Set();
  validateWeatherTerrain(catalog, input);
  return input.map(row => {
    if (!row || typeof row.id !== 'string') throw new Error('Invalid cosmetic');
    const item = catalog.items.find(i => i.id === row.id);
    if (!item?.available) throw new Error(item?.reason ?? 'Unknown cosmetic');
    if (seen.has(item.category)) throw new Error('Duplicate cosmetic category');
    seen.add(item.category);
    const style = (item.styles ?? []).find(s => s.id === String(row.styleId ?? item.styleId ?? '0'));
    if (item.styles?.length && !style) throw new Error('Unknown cosmetic style');
    if (style && !style.available) throw new Error(style.reason);
    if (row.effectIds !== undefined && !Array.isArray(row.effectIds)) throw new Error('Invalid courier effects');
    const effectIds = [...new Set(row.effectIds ?? [])];
    if (
      effectIds.length > 16 ||
      effectIds.some(
        id =>
          !['courier', 'ward'].includes(item.category) || !catalog.courierEffects.some(e => e.id === id && e.available)
      )
    )
      throw new Error('Unavailable cosmetic effect');
    const courierColor = row.courierColor ?? null;
    if (
      courierColor !== null &&
      (!['courier', 'ward'].includes(item.category) ||
        !Array.isArray(courierColor) ||
        courierColor.length !== 3 ||
        courierColor.some(c => !Number.isInteger(c) || c < 0 || c > 255))
    )
      throw new Error('Invalid courier RGB');
    const effectColors = row.effectColors ?? {};
    if (
      typeof effectColors !== 'object' ||
      Array.isArray(effectColors) ||
      Object.entries(effectColors).some(
        ([id, rgb]) =>
          !effectIds.includes(id) ||
          !Array.isArray(rgb) ||
          rgb.length !== 3 ||
          rgb.some(c => !Number.isInteger(c) || c < 0 || c > 255)
      )
    )
      throw new Error('Invalid courier RGB');
    const color = row.color ?? null;
    if (
      color !== null &&
      (!(item.category === 'emblem_attack' || (item.category === 'map_effect' && item.id === '18713')) ||
        !Array.isArray(color) ||
        color.length !== 3 ||
        color.some(c => !Number.isInteger(c) || c < 0 || c > 255))
    )
      throw new Error('Invalid cosmetic RGB');
    return {
      ...item,
      ...style,
      id: item.id,
      terrainId: item.category === 'weather' ? row.terrainId : null,
      color,
      courierColor,
      effectColors,
      styleId: style?.id ?? '0',
      effects: effectIds.map(id => catalog.courierEffects.find(e => e.id === id)),
      heroIds: []
    };
  });
}
// The game's response rules for a voice bank: which event plays which line.
export const voiceRules = bank =>
  bank.replace('soundevents/voscripts/game_sounds_vo_', 'scripts/talker/response_rules_').replace('.vsndevts_c', '.vrr_c');
export async function applyCosmetics(builder, choices, packed, dir, executable, job) {
  const attacks = choices.filter(c => c.category === 'emblem_attack');
  if (attacks.length && !job.attackLayer) {
    const attackDir = path.join(dir, 'attack-layer');
    fs.mkdirSync(attackDir, { recursive: true });
    const attackFiles = new Map(),
      attackJob = { attackLayer: true, warnings: [] };
    await applyCosmetics(builder, attacks, attackFiles, attackDir, executable, attackJob);
    job._attackVpk = path.join(attackDir, 'attacks.vpk');
    fs.writeFileSync(job._attackVpk, packVpk(attackFiles));
    job.attackParticleCount = attackJob.attackParticleCount;
    job.warnings = [...(job.warnings ?? []), ...attackJob.warnings];
    choices = choices.filter(c => c.category !== 'emblem_attack');
  }

  const weather = choices.find(c => c.category === 'weather');
  if (weather) {
    const terrain = cosmeticCatalog(builder).items.find(c => c.category === 'terrain' && c.id === weather.terrainId);
    if (!terrain?.available) throw Error('Карта для погоды недоступна');
    job._terrain = await prepareWeather(builder, weather, terrain, executable, dir);
    job._weatherDetails = [
      '',
      'Погода: ' + weather.name + ' / ' + (weather.nameEn ?? weather.id),
      'Карта: ' + terrain.name + ' / ' + terrain.id,
      'Эффект: ' + weather.particle,
      'Для проверки выберите стандартную погоду в снаряжении Dota. Уберите другие замены карты, закройте Dota и замените maps/dota.vpk перед запуском.',
      ''
    ];
  }
  const initialPaths = new Set(packed.keys()),
    replacementPaths = new Set(choices.flatMap(c => c.entries.map(e => e.target))),
    warnings = (job.warnings ??= []);
  const add = (name, bytes) => {
    const previous = packed.get(name);
    if (previous && !previous.equals(bytes) && !previous.equals(builder.store.read(name) ?? Buffer.alloc(0)))
      throw new Error('Конфликт косметики: ' + name);
    packed.set(name, bytes);
  };
  const include = roots => {
    for (const [name, bytes] of cosmeticClosure(builder, roots, packed, warnings))
      if (!packed.has(name)) packed.set(name, bytes);
  };
  let index = 0;
  const sounds = [],
    models = [],
    nativeSounds = [],
    particleRequests = [];
  const stage = (prefix, bytes, extension) => {
    const file = path.join(dir, prefix + '-' + index++ + extension);
    fs.writeFileSync(file, bytes);
    return file;
  };
  for (const choice of choices) {
    warnings.push(...(choice.notes ?? []));
    if (choice.category === 'hud_skin') {
      const file = hudTemplate(builder, choice.id);
      if (!fs.existsSync(file)) {
        for (const [name, bytes] of await buildAutomaticHud(builder, choice, dir, executable)) {
          add(name, bytes);
          replacementPaths.add(name);
        }
        continue;
      }
      const archive = new Vpk(file);
      if (!archive.entries.size) throw new Error('Пустой VPK-шаблон HUD');
      for (const name of archive.entries.keys()) {
        if (!/^(panorama|materials|models|particles|resource)\//.test(name))
          throw new Error('Недопустимый ресурс в HUD: ' + name);
        add(name, archive.read(name));
        replacementPaths.add(name);
      }
      continue;
    }
    if (choice.category === 'weather') continue;
    if (choice.category === 'terrain') {
      if (!choices.some(c => c.category === 'weather'))
        job._terrain = await prepareTerrain(builder, choice, executable, dir);
      continue;
    }
    const dependencies = choice.entries.filter(e => e.kind !== 'soundPack').map(e => e.source);
    if (isTower(choice.category))
      for (const [name, bytes] of cosmeticClosure(builder, dependencies, packed, warnings)) {
        if (/\.(vanim|vagrp|vseq)_c$/.test(name)) replacementPaths.add(name);
        if (!packed.has(name)) packed.set(name, bytes);
      }
    else include(dependencies);
    for (const entry of choice.entries) {
      if (entry.kind === 'soundPack') {
        const input = stage('voice-default', builder.store.read(entry.target), '.vsndevts_c'),
          source = stage('voice-source', builder.store.read(entry.source), '.vsndevts_c'),
          output = input + '.out';
        const rules = [entry.target, entry.source].map(voiceRules);
        const known = rules.every(name => builder.store.has(name));
        nativeSounds.push({
          input,
          source,
          output,
          kind: choice.category,
          name: entry.target,
          ...(known && {
            rules: stage('voice-rules', builder.store.read(rules[0]), '.vrr_c'),
            sourceRules: stage('voice-source-rules', builder.store.read(rules[1]), '.vrr_c')
          })
        });
        continue;
      }
      add(entry.target, builder.store.read(entry.source));
    }
    if (choice.category === 'map_effect' && choice.id === '18713' && choice.color) {
      const caps = JSON.parse((await builder.run(executable, ['--capabilities'], { cwd: builder.root })).trim());
      if (!caps.cosmeticShaderRgbV1) throw new Error('Обнови патчер: требуется cosmeticShaderRgbV1');
      const rows = choice.entries
        .filter(e => e.target.endsWith('.vmat_c'))
        .map(e => {
          const input = stage('shader', packed.get(e.target), '.vmat_c');
          return { input, output: input + '.out', color: choice.color, name: e.target };
        });
      const manifest = stage('shader-rgb', JSON.stringify({ files: rows }), '.json');
      await builder.run(executable, ['--cosmetic-shader-rgb', manifest], { cwd: builder.root, timeout: 240000 });
      for (const row of rows) packed.set(row.name, fs.readFileSync(row.output));
    }
    // Effects of the same colour are copied together; each colour gets its own particle folder.
    const tints = new Map();
    for (const effect of choice.effects ?? []) {
      const color = choice.effectColors?.[effect.id] ?? choice.courierColor,
        key = color ? color.join('_') : '';
      if (!tints.has(key)) tints.set(key, { color, particles: [] });
      tints.get(key).particles.push(compiled(effect.particle));
    }
    const extra = [];
    for (const { color, particles } of tints.values())
      extra.push(...(await privateParticles(builder, particles, packed, dir, executable, warnings, color)));
    const replacements = Object.fromEntries(
      choice.entries
        .filter(e => e.target.endsWith('.vpcf_c'))
        .map(e => [e.target.replace(/_c$/, ''), e.source.replace(/_c$/, '')])
    );
    const replacementFile = Object.keys(replacements).length
      ? stage('particle-variants', JSON.stringify(replacements), '.json')
      : null;
    const authored = new Map();
    if (['courier', 'ward'].includes(choice.category) && choice.ambient.length) {
      const roots = await privateParticles(builder, choice.ambient, packed, dir, executable, warnings),
        definitions = Object.values(schema(builder).game.attribute_controlled_attached_particles ?? {});
      choice.ambient.forEach((original, i) => {
        const name = roots[i],
          binding = definitions.find(d => compiled(d.system ?? '') === original);
        authored.set(original, name);
        const input = stage('courier-binding', packed.get(name), '.vpcf_c'),
          output = input + '.out';
        particleRequests.push({ input, output, binding: binding ?? {}, name });
      });
    }
    for (const entry of choice.entries.filter(e => e.target.endsWith('.vmdl_c'))) {
      const particles = [...new Set([...(entry.particles ?? choice.ambient).map(p => authored.get(p) ?? p), ...extra])];
      if (!particles.length && !choice.skin && !replacementFile) continue;
      include(entry.particles ?? choice.ambient);
      const input = stage('model', packed.get(entry.target), '.vmdl_c'),
        output = input + '.out';
      models.push({
        input,
        output,
        particles: particles.map(p => p.replace(/_c$/, '')),
        skin: choice.skin ?? 0,
        replacements: replacementFile,
        name: entry.target
      });
    }
    if (choice.category === 'emblem') {
      const name = 'particles/ui_mouseactions/selected_ring.vpcf_c',
        bytes = packed.get(name) ?? builder.store.read(name);
      if (!bytes) throw new Error('Не найдено кольцо выделения Dota: ' + name);
      include(choice.ambient);
      const input = stage('emblem-ring', bytes, '.vpcf_c'),
        output = input + '.out';
      particleRequests.push({ input, output, appendChildren: choice.ambient.map(p => p.replace(/_c$/, '')), name });
      replacementPaths.add(name);
    }
    if (choice.category === 'emblem_attack') {
      const effects = await privateParticles(builder, choice.attacks, packed, dir, executable, warnings, choice.color),
        effect = effects[0];
      const metadata = JSON.parse(
          fs.readFileSync(path.join(path.dirname(fileURLToPath(import.meta.url)), 'cosmetic-attack-targets.json'))
        ),
        targets = new Map(metadata.map(r => [r.path, r.controlPoint]));
      for (const hero of Object.values(schema(builder).heroes))
        if (resource(hero.ProjectileModel)) targets.set(resource(hero.ProjectileModel), 1);
      const roots = new Map();
      for (const cp of new Set(targets.values())) {
        const name =
            'harlord/particles/cosmetics/attacks/' + choice.id.replace(/[^a-z0-9_-]/gi, '_') + '-cp' + cp + '.vpcf_c',
          input = stage('attack-effect', packed.get(effect), '.vpcf_c'),
          output = input + '.out';
        particleRequests.push({ input, output, controlPoint: cp, name });
        roots.set(cp, name);
      }
      const available = [...targets]
          .map(([name, cp]) => ({ name, cp, bytes: packed.get(name) ?? builder.store.read(name) }))
          .filter(r => r.bytes),
        originalPaths = Object.fromEntries(
          available.map(r => [
            r.name.replace(/_c$/, ''),
            'harlord/particles/cosmetics/original_attacks/' + r.name.replace(/_c$/, '')
          ])
        ),
        originalFiles = [];
      let wrapped = 0;
      for (const { name, cp, bytes } of available) {
        const original = originalPaths[name.replace(/_c$/, '')] + '_c',
          sourceInput = stage('projectile-original', bytes, '.vpcf_c'),
          sourceOutput = sourceInput + '.out';
        originalFiles.push({ input: sourceInput, output: sourceOutput, name: original });
        const input = stage('attack-original', bytes, '.vpcf_c'),
          output = input + '.out';
        particleRequests.push({
          input,
          output,
          original: original.replace(/_c$/, ''),
          effect: roots.get(cp).replace(/_c$/, ''),
          name
        });
        replacementPaths.add(name);
        wrapped++;
      }
      if (originalFiles.length) {
        const manifest = stage(
          'original-projectiles',
          JSON.stringify({ paths: originalPaths, files: originalFiles }),
          '.json'
        );
        await builder.run(executable, ['--relocate', manifest], { cwd: builder.root, timeout: 240000 });
        for (const row of originalFiles) packed.set(row.name, fs.readFileSync(row.output));
      }
      const empty = 'particles/econ/attack/attack_modifier_empty.vpcf_c';
      if (builder.store.read(empty)) {
        packed.set(empty, packed.get(effect));
        replacementPaths.add(empty);
      }
      if (!wrapped && !builder.store.read(empty)) throw new Error('Не найдены базовые партиклы атак');
      job.attackParticleCount = wrapped;
    }
    if (choice.soundEvents.length)
      sounds.push({
        hero: { id: 'global' },
        item: {
          id: choice.id,
          name: choice.name,
          nativeOverrides: {
            entries: [],
            particles: [],
            unsupported: [],
            soundEvents: choice.soundEvents,
            responseCriteria: []
          }
        }
      });
  }
  if (models.length || nativeSounds.length || particleRequests.length) {
    const caps = JSON.parse((await builder.run(executable, ['--capabilities'], { cwd: builder.root })).trim());
    if (nativeSounds.length && !caps.announcerRulesV1)
      throw new Error('Обнови патчер: требуется announcerRulesV1');
    if (!caps.globalCosmeticsV1) throw new Error('Обнови патчер: требуется globalCosmeticsV1');
    const report = await cosmeticNative(builder, executable, dir, 'global-cosmetics', {
      models,
      sounds: nativeSounds,
      particles: particleRequests
    });
    for (const row of [...models, ...nativeSounds, ...particleRequests])
      packed.set(row.name, fs.readFileSync(row.output));
    if (report.warnings?.length) warnings.push(...report.warnings);
    if (report.unmatchedSoundEvents?.length)
      warnings.push('Сохранены стандартные реплики без аналога: ' + report.unmatchedSoundEvents.length);
    job.soundEventsReplaced = report.matchedSoundEvents ?? 0;
  }
  if (sounds.length) await applyItemSounds(builder, sounds, packed, dir, executable, job);
  job.cosmeticCount = choices.length + (!job.attackLayer && attacks.length ? attacks.length : 0);
  for (const [name, bytes] of packed)
    if (
      !initialPaths.has(name) &&
      !replacementPaths.has(name) &&
      bytes.equals(builder.store.read(name) ?? Buffer.alloc(0))
    )
      packed.delete(name);
  omitMountedMaterials(packed, builder.store);
  job.warnings = [...new Set(warnings)];
}
export async function buildCosmeticsOnly(builder, choices, job) {
  const dir = path.join(builder.root, 'output', job.id);
  fs.mkdirSync(dir, { recursive: true });
  const packed = new Map();
  job.status = 'patching';
  await applyCosmetics(builder, choices, packed, dir, path.resolve(builder.root, builder.config.patcher), job);
  job.watermarkedModels = await watermarkModels(
    builder,
    packed,
    dir,
    path.resolve(builder.root, builder.config.patcher),
    []
  );
  job.status = 'packing';
  job.file = path.join(dir, job.filename);
  fs.writeFileSync(job.file, packVpk(packed));
  job.bytes = fs.statSync(job.file).size;
  job.fileCount = packed.size;
  const terrain = job._terrain;
  delete job._terrain;
  job._emptyMain = !packed.size;
  finishCosmeticPackage(job, terrain);
  for (const name of fs.readdirSync(dir)) {
    const file = path.join(dir, name);
    if (file !== job.file) fs.rmSync(file, { recursive: true, force: true });
  }
  job.status = 'ready';
}
