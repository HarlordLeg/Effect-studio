import { publishKineticMedia } from '../lib/static-media.mjs';
import { terrorbladeArcanaChoice } from '../lib/terrorblade-arcana.mjs';
import { techiesArcanaChoice } from '../lib/techies-arcana.mjs';
import { heroBodyReplacement } from '../lib/activity-corrections.mjs';
import { resolveDefaultLoadout } from '../lib/default-loadout.mjs';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { Builder } from '../lib/build.mjs';
import { PreviewService } from '../lib/preview.mjs';
import { ItemIcons } from '../lib/item-icons.mjs';
import { browserCosmeticCatalog } from '../lib/global-cosmetics.mjs';
import { hasTerrorbladeArcana } from '../lib/terrorblade-arcana.mjs';
import { hasTechiesArcana } from '../lib/techies-arcana.mjs';
import { heroStances } from '../lib/hero-stances.mjs';
import { abilityCatalog } from '../lib/ability-catalog.mjs';
import { writeStaticFile, atomicJson, publishCatalogIndex } from '../lib/static-viewer.mjs';
export async function exportPublishedChoice(service, choice, job) {
  if (choice.item.setEntity) return service.exportStandalone({ ...choice, partsOnly: true }, job, choice.item, choice);
  return service.export({ ...choice, selections: [choice], partsOnly: true }, job, null);
}
export async function publishStaticViewer(
  root,
  config,
  {
    heroId = null,
    missingOnly = false,
    arcanaOnly = false,
    companionsOnly = false,
    effectsOnly = false,
    additionsTo = null,
    onProgress = console.log,
    stop = () => false
  } = {}
) {
  if ([companionsOnly, arcanaOnly, effectsOnly].filter(Boolean).length > 1)
    throw Error('Choose one of companions-only, arcana-only or effects-only');
  const directory = path.resolve(root, config.staticViewerDirectory ?? 'cache/static-viewer'),
    builder = new Builder(root, config),
    service = new PreviewService(root, config, builder),
    icons = new ItemIcons(root, config, builder.store),
    base = (config.staticViewerBaseUrl ?? '/static-viewer/').replace(/\/?$/, '/');
  fs.mkdirSync(directory, { recursive: true });
  let manifest = { version: 1, heroes: {}, effects: {}, stances: {}, icons: {} };
  try {
    manifest = JSON.parse(fs.readFileSync(path.join(directory, 'manifest.json'), 'utf8'));
  } catch {}
  // Additions to a published viewer: what its manifest names stays as it is, and only what it lacks
  // is built here, so the directory holds just the files left to upload.
  const published = additionsTo ? await publishedViewer(additionsTo) : null;
  if (published) {
    missingOnly = true;
    if (!fs.existsSync(path.join(directory, 'manifest.json'))) manifest = published.manifest;
  }
  const present = url => !!url && (!!published || fs.existsSync(path.join(directory, url)));
  const readPublished = async url => {
    const file = path.join(directory, url);
    if (published && !fs.existsSync(file)) return published.json(url);
    return JSON.parse(fs.readFileSync(file, 'utf8'));
  };
  const errors = [];
  const optimizedModels = new Map();
  const blob = (value, ext = 'json') => {
    let bytes;
    if (ext === 'json') bytes = JSON.stringify(value);
    else if (ext === 'glb' && config.staticTextureOptimization !== false) {
      const digest = crypto
        .createHash('sha256')
        .update(fs.readFileSync(value))
        .update(fs.readFileSync(path.join(root, 'tools/optimize-static-glb.py')))
        .digest('hex');
      let file = optimizedModels.get(digest) ?? path.join(root, 'cache', 'static-webp', digest + '.glb');
      if (!fs.existsSync(file)) {
        fs.mkdirSync(path.dirname(file), { recursive: true });
        const staged = file + '.' + process.pid + '.tmp';
        try {
          execFileSync(
            config.python ?? (process.platform === 'win32' ? 'py' : 'python3'),
            [
              ...(process.platform === 'win32' && !config.python ? ['-3'] : []),
              path.join(root, 'tools/optimize-static-glb.py'),
              value,
              staged
            ],
            { stdio: 'pipe', timeout: 180000 }
          );
          fs.renameSync(staged, file);
        } finally {
          fs.rmSync(staged, { force: true });
        }
      }
      optimizedModels.set(digest, file);
      bytes = fs.readFileSync(file);
    } else bytes = fs.readFileSync(value);
    return writeStaticFile(directory, bytes, ext).url;
  };
  const icon = async (url, item, fallbacks = []) => {
    if (missingOnly && present(manifest.icons[url])) return;
    try {
      let file, last;
      for (const candidate of [item, ...fallbacks]) {
        try {
          file = await icons.get(candidate);
          break;
        } catch (error) {
          last = error;
        }
      }
      if (!file) throw last ?? Error('Inventory image not found');
      manifest.icons[url] = blob(file, 'png');
    } catch (error) {
      errors.push({ url, error: error.message });
    }
  };
  const normalizedIcon = (route, params) =>
    route +
    '?' +
    [...new URLSearchParams(params)]
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([k, v]) => encodeURIComponent(k) + '=' + encodeURIComponent(v))
      .join('&');
  try {
    for (const hero of builder.catalog.heroes.filter(
      h =>
        !effectsOnly &&
        !arcanaOnly &&
        (!heroId || h.id === heroId) &&
        (!companionsOnly || h.items.some(i => i.arcanaCompanion))
    )) {
      if (stop()) break;
      let recipes = { items: {} };
      if (manifest.heroes[hero.id])
        try {
          recipes = await readPublished(manifest.heroes[hero.id]);
        } catch (error) {
          if (published) throw error;
        }
      if (hero.isPersona) {
        const url = '/images/personas/' + hero.id + '.png?';
        if (!(missingOnly && present(manifest.icons[url]))) {
          try {
            const texture = 'panorama/images/heroes/' + hero.personaNpcName + '_png.vtex_c';
            let file;
            try {
              file = await icons.getTexture(texture, { model: hero.model });
            } catch {
              file = await icons.get({ model: hero.model, imageInventory: hero.personaInventoryImage });
            }
            manifest.icons[url] = blob(file, 'png');
          } catch (error) {
            errors.push({ url, error: error.message });
          }
        }
      }
      let completed = 0;
      const choices = companionsOnly ? hero.items.filter(i => i.arcanaCompanion) : [...hero.items];
      for (const slot of companionsOnly ? [] : Object.keys(hero.defaultSlotModels ?? {}))
        if (!choices.some(i => i.id === 'default:' + slot))
          choices.push({ id: 'default:' + slot, slot, isDefault: true });
      // A hero that is all one model (Io) or has no items yet: its own body.
      if (!companionsOnly && !choices.some(i => i.isDefault))
        choices.push({ id: 'default:hero_base', slot: 'hero_base', isDefault: true });
      let added = 0;
      for (const item of choices) {
        if (stop()) break;
        const recipe = recipes.items[item.id];
        // An item with its own body published before the site knew of such bodies is built again.
        if (
          missingOnly &&
          recipe?.parts?.every(p => present(p.url)) &&
          !!recipe.ownBody === !!heroBodyReplacement(hero, item)
        ) {
          completed++;
          continue;
        }
        const job = { id: crypto.randomBytes(16).toString('hex'), owner: 'static-publish' };
        try {
          let choice;
          try {
            choice = builder.cosmeticChoice(hero.id, item.id.startsWith('default:') ? null : item.id, item.slot);
          } catch (error) {
            if (item.isDefault) throw error;
            choice = { hero, item, effect: { id: 'native-only', particle: null }, effects: [], cosmeticsOnly: true };
          }
          await exportPublishedChoice(service, choice, job);
          const loadout = resolveDefaultLoadout(builder.store, choice.hero, choice.item);
          const parts = job.parts.map((p, i) => {
            const url = blob(job.partFiles[i], 'glb'),
              key = path.basename(url, '.glb'),
              bytes = fs.statSync(path.join(directory, url)).size;
            return {
              ...p,
              key,
              bytes,
              url,
              slot:
                p.role === 'default'
                  ? (loadout.parts.find(part => part.model === p.id)?.slot ??
                    Object.entries(hero.defaultSlotModels ?? {}).find(([, model]) => model === p.id)?.[0])
                  : choice.item.slot
            };
          });
          const effectFile = path.join(job.directory, 'effect.json'),
            packet = fs.existsSync(effectFile) ? JSON.parse(fs.readFileSync(effectFile, 'utf8')) : { effects: [] };
          recipes.items[item.id] = {
            entity: !!choice.item.setEntity,
            slot: choice.item.slot,
            name: choice.item.name,
            replaces: choice.item.replacesModel ?? hero.defaultSlotModels?.[choice.item.slot],
            complexMerge: !!(choice.item.mergeTarget || choice.item.mergeDefault),
            ...(heroBodyReplacement(choice.hero, choice.item) ? { ownBody: true } : {}),
            parts,
            native: blob(packet)
          };
          added++;
          if (item.imageInventory)
            await icon(normalizedIcon('/api/item-icon', { heroId: hero.id, itemId: item.id }), item);
        } catch (error) {
          errors.push({ hero: hero.id, item: item.id, error: error.message });
        } finally {
          if (job.directory) fs.rmSync(job.directory, { recursive: true, force: true });
        }
        onProgress(`${hero.id} ${++completed}/${choices.length} | errors ${errors.length}`);
      }
      for (const set of hero.sets ?? [])
        await icon(
          normalizedIcon('/api/set-icon', { heroId: hero.id, setId: set.id }),
          { model: hero.model, imageInventory: set.imageInventory },
          (set.items ?? []).map(row => hero.items.find(i => i.id === row.itemId)).filter(Boolean)
        );
      if (!published || added || !manifest.heroes[hero.id]) manifest.heroes[hero.id] = blob(recipes);
      if (!companionsOnly && !(published && !added && manifest.stances[hero.id]))
        try {
          const options = await heroStances(builder, hero.id);
          manifest.stances[hero.id] = blob({
            options: options.options,
            abilities: abilityCatalog(builder, hero.id, options.options)
          });
        } catch (error) {
          errors.push({ hero: hero.id, error: error.message });
        }
      atomicJson(path.join(directory, 'publish-progress.json'), manifest);
    }
    // Export each unusual particle tree once, independently of wearer and RGB.
    const hero = builder.catalog.heroes.find(h => h.items.some(i => i.model)),
      item = hero?.items.find(i => i.model);
    for (const effect of builder.catalog.effects.filter(e => !arcanaOnly && !companionsOnly && e.particle)) {
      if (stop()) break;
      if (missingOnly && present(manifest.effects[effect.id])) continue;
      try {
        const job = { id: crypto.randomBytes(16).toString('hex'), owner: 'static-effects' };
        try {
          await service.export({ hero, item, effect, partsOnly: true }, job, null);
          const packet = JSON.parse(fs.readFileSync(path.join(job.directory, 'effect.json'), 'utf8'));
          const pure = packet.effects?.find(e => e.effectId === effect.id)?.packet ?? packet;
          if (pure.error) throw Error(pure.error);
          manifest.effects[effect.id] = blob(pure);
        } finally {
          if (job.directory) fs.rmSync(job.directory, { recursive: true, force: true });
        }
      } catch (error) {
        errors.push({ effect: effect.id, error: error.message });
      }
    }
    manifest.arcanas ??= {};
    for (const id of ['terrorblade', 'techies']) {
      if (
        published ||
        effectsOnly ||
        companionsOnly ||
        (heroId && heroId !== id) ||
        stop() ||
        !(id === 'techies' ? hasTechiesArcana(root) : hasTerrorbladeArcana(root))
      )
        continue;
      manifest.arcanas[id] ??= {};
      for (const mode of id === 'techies' ? ['base'] : ['base', 'owned'])
        for (const form of id === 'techies' ? ['normal'] : ['normal', 'demon']) {
          const name = mode + ':' + form,
            previous = manifest.arcanas[id][name];
          if (missingOnly && previous) {
            try {
              const old = JSON.parse(fs.readFileSync(path.join(directory, previous), 'utf8'));
              if (old.parts.every(p => fs.existsSync(path.join(directory, p.url)))) continue;
            } catch {}
          }
          const job = { id: crypto.randomBytes(16).toString('hex'), owner: 'static-arcana' };
          try {
            const seed = { heroId: id, arcana: { mode, color: [0, 255, 0], customColor: false, voice: 'arcana' } },
              choice = id === 'techies' ? techiesArcanaChoice(builder, seed) : terrorbladeArcanaChoice(builder, seed);
            await service.export({ ...choice, selections: [choice], partsOnly: true, previewForm: form }, job);
            const baselineSlot =
              id === 'techies'
                ? (Object.entries(choice.hero.defaultSlotModels ?? {}).find(
                    ([, model]) => model === 'models/heroes/techies/techies_cart.vmdl_c'
                  )?.[0] ?? 'mount')
                : form === 'demon'
                  ? 'demon'
                  : 'head';
            const loadout = resolveDefaultLoadout(builder.store, choice.hero, choice.item);
            const parts = job.parts.map((p, i) => {
              const url = blob(job.partFiles[i], 'glb');
              return {
                ...p,
                url,
                key: path.basename(url, '.glb'),
                bytes: fs.statSync(path.join(directory, url)).size,
                role: p.role === 'item' ? 'default' : p.role,
                slot:
                  p.role === 'item'
                    ? baselineSlot
                    : (loadout.parts.find(row => row.model === p.id)?.slot ??
                      Object.entries(choice.hero.defaultSlotModels ?? {}).find(([, model]) => model === p.id)?.[0])
              };
            });
            const packetFile = path.join(job.directory, 'effect.json'),
              packet = fs.existsSync(packetFile) ? JSON.parse(fs.readFileSync(packetFile, 'utf8')) : { effects: [] };
            manifest.arcanas[id][name] = blob({
              name: choice.item.name,
              slot: 'arcana',
              parts,
              native: blob(packet),
              referenceColor: id === 'terrorblade' ? [0, 255, 0] : null
            });
            onProgress('arcana ' + id + ' ' + name + ' exported');
          } catch (error) {
            errors.push({ arcana: id, mode, form, error: error.message });
          } finally {
            if (job.directory) fs.rmSync(job.directory, { recursive: true, force: true });
          }
        }
    }
    if (!effectsOnly && !companionsOnly) {
      if (!published) {
        const kineticMedia = publishKineticMedia(root, directory);
        manifest.kineticMedia = kineticMedia.ref;
        onProgress('Kinetic previews: ' + kineticMedia.files + ' files, ' + kineticMedia.missing + ' missing');
      }
      const cosmetics = browserCosmeticCatalog(builder);
      manifest.cosmetics = blob(cosmetics);
      for (const item of arcanaOnly ? [] : cosmetics.items) {
        if (stop()) break;
        await icon(normalizedIcon('/api/cosmetic-icon', { id: item.id }), {
          model: 'models/heroes/techies/techies.vmdl_c',
          imageInventory: item.imageInventory
        });
        for (const style of item.styles ?? [])
          await icon(normalizedIcon('/api/cosmetic-icon', { id: item.id, styleId: style.id }), {
            model: 'models/heroes/techies/techies.vmdl_c',
            imageInventory: style.imageInventory ?? item.imageInventory
          });
      }
    }
    manifest.catalog = blob({
      ...builder.catalog,
      mode: 'static',
      patcherReady: true,
      assetBridgeReady: true,
      staticPreview: { manifest: base + 'manifest.json' },
      webParticles: true,
      rubickArcana: true,
      linaArcana: true,
      monkeyKingArcana: true,
      drowArcana: true,
      terrorbladeArcana: !!published || hasTerrorbladeArcana(root),
      techiesArcana: !!published || hasTechiesArcana(root)
    });
    Object.assign(
      manifest,
      publishCatalogIndex(directory, JSON.parse(fs.readFileSync(path.join(directory, manifest.catalog), 'utf8')))
    );
    manifest.updated = new Date().toISOString();
    if (companionsOnly) manifest.companionErrors = errors.length;
    else if (effectsOnly) manifest.effectErrors = errors.length;
    else manifest.errors = errors.length;
    atomicJson(
      path.join(
        directory,
        companionsOnly
          ? 'companion-publish-errors.json'
          : effectsOnly
            ? 'effect-publish-errors.json'
            : 'publish-errors.json'
      ),
      errors
    );
    atomicJson(path.join(directory, 'manifest.json'), manifest);
    return {
      directory,
      heroes: Object.keys(manifest.heroes).length,
      effects: Object.keys(manifest.effects).length,
      errors: errors.length,
      stopped: stop()
    };
  } finally {
    service.dispose();
  }
}
async function publishedViewer(base) {
  const root = String(base).replace(/\/?$/, '/');
  const json = async url => {
    const response = await fetch(root + url);
    if (!response.ok) throw Error('Published viewer: ' + url + ' ' + response.status);
    return response.json();
  };
  const manifest = await json('manifest.json');
  if (manifest.version !== 1 || !manifest.catalog) throw Error('Unsupported published viewer');
  return { manifest, json };
}
async function main() {
  const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'),
    args = process.argv.slice(2);
  const missingOnly = args.includes('--missing'),
    arcanaOnly = args.includes('--arcana-only'),
    companionsOnly = args.includes('--companions-only'),
    effectsOnly = args.includes('--effects-only');
  const additions = args.indexOf('--additions-to'),
    additionsTo = additions < 0 ? null : args.splice(additions, 2)[1];
  if (additions >= 0 && !/^https:\/\//.test(additionsTo ?? '')) throw Error('--additions-to needs the viewer URL');
  const filtered = args.filter(a => !['--missing', '--arcana-only', '--companions-only', '--effects-only'].includes(a));
  if (filtered.length && !(filtered.length === 2 && filtered[0] === '--hero'))
    throw Error(
      'Usage: publish-static-viewer [--hero HERO_ID] [--missing] [--arcana-only] [--companions-only] [--effects-only] [--additions-to URL]'
    );
  const config = JSON.parse(fs.readFileSync(path.join(root, 'config.json'), 'utf8').replace(/^\uFEFF/, ''));
  let stop = false;
  const interrupt = () => {
    stop = true;
    console.log('Finishing current resource…');
  };
  process.on('SIGINT', interrupt);
  const lock = path.join(root, 'cache/static-publish.lock');
  fs.mkdirSync(path.dirname(lock), { recursive: true });
  let fd;
  try {
    fd = fs.openSync(lock, 'wx');
    fs.writeSync(fd, String(process.pid));
    const result = await publishStaticViewer(root, config, {
      heroId: filtered[1],
      missingOnly,
      arcanaOnly,
      companionsOnly,
      effectsOnly,
      additionsTo,
      stop: () => stop
    });
    console.log(JSON.stringify(result));
    if ((companionsOnly || effectsOnly) && result.errors) process.exitCode = 2;
  } finally {
    if (fd !== undefined) {
      fs.closeSync(fd);
      fs.rmSync(lock, { force: true });
    }
    process.off('SIGINT', interrupt);
  }
}
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url))
  main().catch(e => {
    console.error(e.message);
    process.exitCode = 1;
  });
