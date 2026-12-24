// Shared by the public scene and admin scene. Authentication stays with api().
import { createModelMetadata } from './model-metadata.mjs';

// The published metadata places effects and items by itself; the server adds the native materials. A preview
// waits this long for them, not for a server that is away.
const SERVER_WAIT = 8000;
export function createViewerMetadataProvider(
  api,
  getHero,
  { published = createModelMetadata(), wait = SERVER_WAIT } = {}
) {
  const cache = new Map();
  let particleBindings = {};
  return async ({ heroId, models, preferred = [] }) => {
    const hero = getHero(heroId),
      rows = new Map();
    for (const info of models) {
      const partId = String(info.itemId ?? '').match(/^arcana:[^:]+:part:(\d+)$/)?.[1],
        item = hero?.items?.find(
          i => i.id === info.itemId || (partId && String(i.gameItemId ?? i.id.replace(/^game-/, '')) === partId)
        );
      const same = (a, b) => a && b && a.replace(/_c$/, '') === b.replace(/_c$/, '');
      // Legacy published GLBs are named after the replacement target. Native
      // attachments belong to the actual item, not to that base-slot filename.
      if (!info.modelExplicit && item?.model && (!info.model || same(info.model, hero?.defaultSlotModels?.[item.slot])))
        info.model = item.model;
      // The published arcana scenes name these parts after the stock models they replace.
      const part = info.modelExplicit ? null : await published.arcanaPart(info.itemId);
      if (part) info.model = part;
      if (!info.model)
        info.model =
          info.owner === 'hero'
            ? hero?.model
            : (item?.model ?? (String(info.itemId ?? '').startsWith('models/') ? info.itemId : null));
      if (!info.model?.startsWith('models/')) continue;
      const recovery = info.owner === 'hero' && info.hasSkeleton && !info.animations.length;
      const normals = !!info.blankNormals,
        key = info.model + '|' + JSON.stringify(recovery ? preferred : null) + (normals ? '|normals' : '');
      if (!(info.metadata?.materialVersion >= 2) || normals || info.metadata?.activities === undefined || recovery)
        rows.set(key, { model: info.model, recovery, normals });
    }
    const missing = [...rows].filter(([key]) => !cache.has(key));
    const own = {};
    for (const path of new Set(models.map(info => info.model).filter(Boolean))) {
      const row = await published.model(path);
      if (row) own[path] = row;
    }
    const ownParticles = await published.particles();
    let warnings = [];
    if (missing.length) {
      const request = api('/api/model-metadata', {
        models: missing.map(([, r]) => r.model),
        animationModels: missing.filter(([, r]) => r.recovery).map(([, r]) => r.model),
        preferred,
        normals: missing.some(([, r]) => r.normals)
      }).then(data => {
        warnings = data.warnings ?? [];
        particleBindings = data.particleBindings ?? particleBindings;
        for (const [key, row] of missing) if (data.models?.[row.model]) cache.set(key, data.models[row.model]);
        while (cache.size > 48) cache.delete(cache.keys().next().value);
      });
      // With no published row at all the server is the only source, and its error the viewer's to report.
      if (!Object.keys(own).length) await request;
      else {
        let timer;
        await Promise.race([
          request.catch(error => warnings.push('Метаданные креплений: ' + error.message)),
          new Promise(done => (timer = setTimeout(done, wait)))
        ]);
        clearTimeout(timer);
      }
    }
    return {
      particleBindings: { ...ownParticles, ...particleBindings },
      models: {
        ...own,
        ...Object.fromEntries(
          [...rows].filter(([key]) => cache.has(key)).map(([key, row]) => [row.model, cache.get(key)])
        )
      },
      warnings
    };
  };
}
