import { wearableParticleDefinitions } from './wearable-particles.mjs';
import { viewerActivities } from './viewer-activities.mjs';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
const valid = p =>
  typeof p === 'string' && /^models\/[a-zA-Z0-9_./-]+\.vmdl_c$/.test(p) && !p.split('/').includes('..');
// Small sidecars let existing GLBs obtain authored bindings without geometry export.
export class ViewerMetadata {
  constructor(root, config, store, run) {
    this.root = root;
    this.config = config;
    this.store = store;
    this.run = run;
    this.inflight = new Map();
    this.keys = new Map();
  }
  async get(input, animationModels = [], preferred = [], normals = false) {
    if (
      !Array.isArray(animationModels) ||
      animationModels.length > 1 ||
      animationModels.some(p => !input?.includes(p)) ||
      !Array.isArray(preferred) ||
      preferred.length > 64 ||
      preferred.some(p => typeof p !== 'string' || p.length > 256)
    )
      throw Error('Invalid animation metadata request');
    if (!Array.isArray(input) || input.length > 32 || input.some(p => !valid(p)))
      throw Error('Invalid metadata models');
    const models = {},
      warnings = [];
    for (let start = 0; start < input.length; start += 8) {
      const result = await this.batch([...new Set(input.slice(start, start + 8))], animationModels, preferred, normals);
      Object.assign(models, result.models);
      warnings.push(...result.warnings);
    }
    for (const [model, data] of Object.entries(models))
      models[model] = { ...data, activities: viewerActivities(this.store, model) };
    let particleBindings = {};
    try {
      particleBindings = Object.fromEntries(
        wearableParticleDefinitions(this.store)
          .filter(row => typeof row.system === 'string')
          .map(row => [row.system.replace(/_c$/, ''), row])
      );
    } catch {}
    return { models, warnings, particleBindings };
  }
  async batch(paths, animationModels, preferred, normals) {
    const directory = path.join(this.root, 'cache/viewer-metadata'),
      models = {},
      warnings = [],
      missing = [];
    fs.mkdirSync(directory, { recursive: true });
    for (const model of paths) {
      const wantsAnimation = animationModels.includes(model),
        cacheKey =
          model +
          (wantsAnimation ? '|animations|' + JSON.stringify(preferred) : '|metadata') +
          (normals ? '|normals' : '');
      let key = this.keys.get(cacheKey);
      if (!key) {
        const bytes = this.store.read(model);
        if (!bytes) {
          warnings.push('No source model for metadata: ' + model);
          continue;
        }
        key = crypto
          .createHash('sha256')
          .update('viewer-metadata-v5-masks')
          .update(cacheKey)
          .update(bytes)
          .digest('hex');
        this.keys.set(cacheKey, key);
      }
      const file = path.join(directory, key + '.json');
      try {
        const value = JSON.parse(fs.readFileSync(file, 'utf8'));
        if (value.version !== 2) throw Error('Old metadata');
        models[model] = value;
      } catch {
        missing.push({ model, file, wantsAnimation });
      }
    }
    if (!missing.length) return { models, warnings };
    const key =
      missing
        .map(p => p.model + ':' + p.wantsAnimation)
        .sort()
        .join('\n') +
      '|' +
      JSON.stringify([preferred, normals]);
    let pending = this.inflight.get(key);
    if (!pending) {
      pending = this.export(missing, directory, preferred, normals);
      this.inflight.set(key, pending);
      pending.finally(() => this.inflight.delete(key)).catch(() => {});
    }
    const loaded = await pending;
    return { models: { ...models, ...loaded.models }, warnings: [...warnings, ...loaded.warnings] };
  }
  async export(missing, directory, preferred, normals) {
    const exe = path.resolve(this.root, this.config.assetBridge ?? 'asset-bridge/publish/DotaAssetBridge.exe');
    if (!fs.existsSync(exe)) throw Error('Обнови asset-bridge для загрузки точек крепления');
    const temporary = fs.mkdtempSync(path.join(directory, 'request-')),
      output = path.join(temporary, 'metadata.json'),
      request = path.join(temporary, 'request.json');
    try {
      fs.writeFileSync(
        request,
        JSON.stringify({
          model: missing[0].model,
          output,
          archives: this.config.archives.map(p => path.resolve(this.root, p)),
          assetDirectories: (this.config.assetDirectories ?? []).map(p => path.resolve(this.root, p)),
          materials: false,
          skipModel: true,
          metadataModels: missing.map(p => p.model),
          metadataNormals: normals,
          metadataAnimationModels: missing.filter(p => p.wantsAnimation).map(p => p.model),
          metadataPreferredAnimations: preferred,
          metadataActivityTags: [
            ...new Set(missing.flatMap(p => viewerActivities(this.store, p.model).map(([, tag]) => tag)))
          ]
        })
      );
      await this.run(exe, [request], { cwd: this.root, timeout: 60000 });
      const result = JSON.parse(fs.readFileSync(output, 'utf8'));
      if (!result.models) throw Error('Asset bridge does not support viewer metadata');
      for (const { model, file } of missing)
        if (result.models[model]?.version === 2) {
          const staged = file + '.' + crypto.randomBytes(6).toString('hex') + '.tmp';
          fs.writeFileSync(staged, JSON.stringify(result.models[model]));
          fs.renameSync(staged, file);
        }
      return { models: result.models, warnings: result.warnings ?? [] };
    } finally {
      fs.rmSync(temporary, { recursive: true, force: true });
    }
  }
}
