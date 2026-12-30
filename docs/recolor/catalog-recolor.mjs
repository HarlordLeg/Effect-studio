import { coatItemPixels, detailItemPixels, itemPreviewSlot, restoreItemTexturePreview } from './item-color.mjs';
import { liveColorPicker } from './live-color.mjs';
import { RecolorPreview } from './recolor-preview.mjs';
import {
  plain,
  hexRgb,
  particleTargets,
  particleRecords,
  paintWithItem,
  clearWithItem,
  materialTintEdits,
  castOptions,
  selectCast,
  mergeResources
} from './recolor-plan.mjs';
import { textureRole } from './texture-tools.mjs';
import { editorMaterialPreview } from './selection-state.mjs';
const base = p => String(p ?? '').replace(/_c$/, '');
// Hero base lists ability groups ("group:...") whose members are root systems.
const groupOf = (inventory, target) => inventory?.particleGroups?.find(g => g.id === target);
function recolorTargets(inventory, target, children) {
  const g = groupOf(inventory, target);
  return g
    ? [...new Set(g.paths.flatMap(p => particleTargets(inventory, p, true)))]
    : particleTargets(inventory, target, children);
}
const el = (tag, cls, text) => {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (text !== undefined) n.textContent = text;
  return n;
};
export function createCatalogRecolor({ api, request, getStudio, catalog, onError = null }) {
  const dialog = el('dialog', 'tr-dialog');
  dialog.innerHTML = `<header><div><small>ПЕРЕКРАСКА ПРЕДМЕТА</small><h2 data-title></h2></div><button data-close aria-label="Закрыть перекраску">×</button></header><div class="tr-body"><section class="tr-view"><div data-stage></div><div class="tr-play"><select data-animation aria-label="Анимация каста"></select><button data-cast>▶ Показать каст</button><label><input data-repeat type="checkbox"> Повторять</label><button data-original aria-pressed="false">Сравнить с оригиналом</button></div><p data-preview-note></p></section><aside><nav aria-label="Что перекрасить"><button data-tab="item" aria-pressed="true">Предмет</button><button data-tab="particle">Эффекты</button><button data-tab="ability">Способность</button><button data-tab="icon">Иконка</button></nav><p data-purpose></p><div data-targets></div><div data-icon-preview></div><div data-color></div><label data-mode-label>Как красить<select data-mode><option value="coat">Покрасить всю поверхность</option><option value="detail">Сохранить детали</option><option value="tint">Тонировать</option></select></label><label data-effects-label><input data-effects type="checkbox"> Вместе с эффектами</label><label data-child-label><input data-children type="checkbox" checked> Включая связанные части</label><label>Яркость <input data-brightness type="range" min="0" max="4" step="0.05" value="1"><output data-brightness-value>1×</output></label><p class="tr-live">Цвет меняется сразу. Подтверждать не нужно.</p><button data-reset>Вернуть оригинал в этом разделе</button></aside></div><footer><p data-status role="status" aria-live="polite"></p><button data-done>Вернуться в каталог</button></footer>`;
  document.body.append(dialog);
  const css = el('link');
  css.rel = 'stylesheet';
  css.href = new URL('./catalog-recolor.css', import.meta.url).href;
  document.head.append(css);
  const $ = s => dialog.querySelector(s),
    player = new RecolorPreview(),
    cache = new Map();
  let studio,
    row,
    snapshot,
    inventory,
    state,
    tab = 'item',
    target = 'all',
    stage,
    home,
    viewer,
    baseline,
    revision = 0,
    sceneRevision = 0,
    timer,
    frame,
    busy = false,
    committing = false,
    pending = false,
    closed = true,
    compare = false,
    dirty = false,
    commitError = null,
    iconPreview,
    plans = new Map(),
    loadedPacket = null;
  const say = (text, error = false) => {
    $('[data-status]').textContent = text;
    dialog.classList.toggle('has-error', error);
  };
  const guard =
    fn =>
    async (...args) => {
      try {
        return await fn(...args);
      } catch (e) {
        if (e.name !== 'AbortError') {
          onError?.(e);
          say(
            String(e.message).replace(/(?:materials|particles|models|panorama)\/[a-zA-Z0-9_./-]+/g, 'ресурс предмета'),
            true
          );
        }
      }
    };
  const picker = liveColorPicker($('[data-color]'), hex => change({ hex }));
  const current = () => (tab === 'item' ? state.item : tab === 'icon' ? state.icons[target] : state.particles[target]);
  const selectedColor = () => current() ?? { hex: '#ffffff', brightness: 1, mode: 'detail' };
  function setPalette() {
    const c = selectedColor();
    picker.set(c.hex);
    $('[data-brightness]').value = c.brightness ?? 1;
    $('[data-brightness-value]').textContent = (c.brightness ?? 1) + '×';
    $('[data-mode]').value = c.mode ?? 'detail';
  }
  function project(resources = []) {
    return { schemaVersion: 1, selections: snapshot.payload.selections.map(({ recolor, ...r }) => r), resources };
  }
  function updateTabs() {
    for (const b of dialog.querySelectorAll('[data-tab]'))
      b.setAttribute('aria-pressed', String(b.dataset.tab === tab));
    $('[data-animation]').hidden =
      $('[data-cast]').hidden =
      $('[data-repeat]').parentElement.hidden =
        tab !== 'ability';
    $('[data-mode-label]').hidden = !['item', 'icon'].includes(tab);
    $('[data-child-label]').hidden = !['particle', 'ability'].includes(tab);
    $('[data-effects-label]').hidden = tab !== 'item' || !inventory?.particles.length;
    $('[data-icon-preview]').hidden = tab !== 'icon';
    $('[data-purpose]').textContent = {
      item: 'Цвет самой вещи и её эффектов. Отдельный цвет эффекта задаётся на вкладке «Эффекты».',
      particle: 'Каждый эффект может иметь свой цвет. Выберите строку или сразу все эффекты.',
      ability: 'Каст героя и эффект способности в одном просмотре.',
      icon: 'Картинка предмета или изменённой им способности.'
    }[tab];
  }
  async function texture(path, layer = 0, face = 0) {
    const key = path + '|' + layer + '|' + face;
    if (!cache.has(key))
      cache.set(
        key,
        (async () => {
          const info = await request('editor/texture', { path, layer, face }),
            image = new Image();
          image.src = 'data:image/png;base64,' + info.png;
          await image.decode();
          const canvas = document.createElement('canvas');
          canvas.width = image.naturalWidth;
          canvas.height = image.naturalHeight;
          const ctx = canvas.getContext('2d', { willReadFrequently: true });
          ctx.drawImage(image, 0, 0);
          return {
            ...info,
            image,
            width: canvas.width,
            height: canvas.height,
            pixels: ctx.getImageData(0, 0, canvas.width, canvas.height).data
          };
        })().catch(e => {
          cache.delete(key);
          throw e;
        })
      );
    return cache.get(key);
  }
  async function material(path) {
    const key = 'material:' + path;
    if (!cache.has(key)) cache.set(key, request('editor/resource', { path }));
    return cache.get(key);
  }
  function colorImage(info, c, small = false) {
    const canvas = document.createElement('canvas'),
      limit = small ? Math.min(1, 256 / Math.max(info.width, info.height)) : 1;
    canvas.width = Math.max(1, Math.round(info.width * limit));
    canvas.height = Math.max(1, Math.round(info.height * limit));
    const ctx = canvas.getContext('2d');
    ctx.drawImage(info.image, 0, 0, canvas.width, canvas.height);
    const pixels = ctx.getImageData(0, 0, canvas.width, canvas.height),
      rgb = hexRgb(c.hex),
      brightness = c.brightness ?? 1;
    if (c.mode === 'tint') {
      for (let i = 0; i < pixels.data.length; i += 4)
        for (let k = 0; k < 3; k++) pixels.data[i + k] *= (rgb[k] / 255) * brightness;
    } else
      pixels.data.set(
        c.mode === 'coat'
          ? coatItemPixels(pixels.data, rgb, brightness)
          : detailItemPixels(pixels.data, rgb, brightness)
      );
    ctx.putImageData(pixels, 0, 0);
    return canvas.toDataURL('image/png');
  }
  async function textureRecord(path, c, bindings = []) {
    const first = await texture(path),
      surfaces = [];
    for (let layer = 0; layer < (first.layers ?? 1); layer++)
      for (let face = 0; face < (first.faces ?? 1); face++) {
        const image = await texture(path, layer, face),
          png = colorImage(image, c).split(',')[1];
        surfaces.push({ format: 'png', data: png, layer, face });
      }
    return {
      path,
      sha256: first.sha256,
      edits: [],
      texture: {
        ...surfaces[0],
        surfaces,
        role: 'color',
        material: bindings[0]?.material,
        slot: bindings[0]?.slot,
        bindings
      }
    };
  }
  async function prepareItem() {
    const textures = new Map(),
      descriptions = [];
    for (const r of inventory?.itemMaterials ?? []) {
      const desc = await material(r.path);
      descriptions.push(desc);
      for (const t of plain(desc.tree).m_textureParams ?? []) {
        let path = t.m_pValue ?? t.m_value;
        if (textureRole(t.m_name) !== 'color' || typeof path !== 'string' || !path.match(/\.vtex(?:_c)?$/)) continue;
        path = path.endsWith('_c') ? path : path + '_c';
        const bindings = textures.get(path) ?? [];
        bindings.push({ material: r.path, slot: t.m_name });
        textures.set(path, bindings);
      }
    }
    return { descriptions, textures };
  }
  async function liveItem() {
    if (!inventory || !viewer?.source || !state.item || compare) return;
    const c = structuredClone(state.item),
      rgb = hexRgb(c.hex),
      ticket = revision,
      { textures } = await prepareItem();
    if (ticket !== revision || closed || compare) return;
    const textured = new Set(
      [...textures.values()]
        .flat()
        .filter(b => itemPreviewSlot(b.slot))
        .map(b => base(b.material))
    );
    player.tintMaterials(
      (inventory?.itemMaterials ?? []).filter(r => !textured.has(base(r.path))).map(r => r.path),
      rgb,
      c.brightness
    );
    for (const [path, bindings] of textures) {
      const info = await texture(path);
      if (ticket !== revision || closed || !viewer?.source || compare) return;
      const png = colorImage(info, c);
      for (const binding of bindings.filter(b => itemPreviewSlot(b.slot)))
        for (const [id, meta] of viewer.source.materialMetadata) {
          if (base(meta.materialPath ?? meta.name) !== base(binding.material)) continue;
          const key = 'tester-recolor-' + id;
          viewer.source.files.set('textures/' + key, png);
          viewer.applyScenePatch({ kind: 'material', id, value: { color: key, baseColor: [1, 1, 1, 1] } });
        }
    }
  }
  function liveParticles() {
    if (compare) return;
    const colors = Object.fromEntries(
      Object.entries(state.particles).map(([p, c]) => [p, { rgb: hexRgb(c.hex), brightness: c.brightness }])
    );
    player.tintParticles(colors);
  }
  async function liveIcon() {
    const c = compare ? null : state.icons[target],
      info = await texture(target);
    if (closed || tab !== 'icon') return;
    const png = c ? colorImage(info, c, true) : 'data:image/png;base64,' + info.png;
    const image = el('img');
    image.src = png;
    image.alt = 'Предпросмотр иконки';
    $('[data-icon-preview]').replaceChildren(image);
    if (inventory.icons.find(i => i.path === target)?.label === 'Иконка предмета' && c) iconPreview = png;
  }
  function change(patch) {
    if (closed || !inventory) return;
    revision++;
    dirty = true;
    commitError = null;
    compare = false;
    $('[data-original]').setAttribute('aria-pressed', 'false');
    const old = selectedColor(),
      c = { ...old, ...patch, mode: $('[data-mode]').value, brightness: Number($('[data-brightness]').value) };
    if (tab === 'item') {
      state.item = c;
      if ($('[data-effects]').checked) state.particles = paintWithItem(inventory, state.particles, c);
    } else if (tab === 'icon') state.icons[target] = c;
    else
      for (const path of recolorTargets(inventory, target, $('[data-children]').checked))
        state.particles[path] = { hex: c.hex, brightness: c.brightness, mode: c.mode };
    $('[data-brightness-value]').textContent = c.brightness + '×';
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => {
      if (tab === 'item') {
        void guard(liveItem)();
        liveParticles();
      } else if (tab === 'icon') void guard(liveIcon)();
      else liveParticles();
    });
    clearTimeout(timer);
    timer = setTimeout(() => void guard(commit)(), 250);
    say('Изменения показаны в предпросмотре…');
  }
  async function commit() {
    if (!dirty || !state || !inventory) return;
    if (committing) {
      pending = true;
      return;
    }
    committing = true;
    const ticket = revision;
    try {
      const next = [];
      if (state.item) {
        const { descriptions, textures } = await prepareItem();
        for (const desc of descriptions) {
          const edits = materialTintEdits(desc, [255, 255, 255]);
          if (edits.length) next.push({ path: desc.path, sha256: desc.sha256, edits });
        }
        for (const [path, bindings] of textures) next.push(await textureRecord(path, state.item, bindings));
        if (!textures.size) {
          for (const desc of descriptions) {
            const edits = materialTintEdits(desc, hexRgb(state.item.hex), state.item.brightness);
            if (edits.length) next.push({ path: desc.path, sha256: desc.sha256, edits });
          }
          if (!next.length && !Object.keys(state.particles).length)
            throw Error('Для этой вещи нет доступной цветовой карты. Эффекты и иконки можно менять отдельно.');
        }
      }
      next.push(...particleRecords(inventory, state.particles));
      for (const [path, c] of Object.entries(state.icons)) next.push(await textureRecord(path, c));
      if (ticket !== revision || (closed && pending)) {
        pending = true;
        return;
      }
      const resources = mergeResources(next);
      plans.set('resources', resources);
      studio.setRecolor(row, { version: 1, state: structuredClone(state), resources, iconPreview });
      dirty = false;
      commitError = null;
      say(
        resources.length ? 'Перекраска сохранена в корзине. Можно собирать VPK.' : 'Оригинальные цвета восстановлены.'
      );
    } catch (error) {
      commitError = error;
      throw error;
    } finally {
      committing = false;
      if (pending) {
        pending = false;
        void guard(commit)();
      }
    }
  }
  async function showParticle(path, ability = false) {
    if (!viewer?.source) {
      say('Дождитесь загрузки 3D-модели');
      return;
    }
    path = groupOf(inventory, path)?.paths[0] ?? path;
    const scene = inventory.scenes.find(s => s.path === path),
      root = path === 'all' ? (inventory.particleRoots[0] ?? inventory.particles[0]?.path) : path;
    if (!root) return;
    const ticket = sceneRevision;
    const roots =
        path === 'all' ? [...new Set([...inventory.particleRoots, ...inventory.scenes.map(s => s.path)])] : [root],
      entries = [];
    for (const p of roots) {
      const { packet } = await request('editor/particle-preview', {
        path: p,
        includeChildren: true,
        project: project([])
      });
      if (closed || ticket !== sceneRevision) return;
      entries.push({
        effectId: 'tester-' + entries.length,
        scope: ability ? 'hero' : 'item',
        itemId: row.itemId,
        packet
      });
    }
    await viewer.effectQueue;
    if (closed || ticket !== sceneRevision) return;
    loadedPacket = entries[0]?.packet;
    if (ability) {
      await player.cast(loadedPacket, scene, {
        animation:
          $('[data-animation]').value !== '' && Number.isInteger(Number($('[data-animation]').value))
            ? Number($('[data-animation]').value)
            : undefined,
        repeat: $('[data-repeat]').checked,
        colors: () =>
          compare
            ? {}
            : Object.fromEntries(
                Object.entries(state.particles).map(([p, c]) => [p, { rgb: hexRgb(c.hex), brightness: c.brightness }])
              )
      });
      $('[data-preview-note]').textContent =
        'Каст и эффект запущены вместе. Это предпросмотр, без игровой логики попаданий.';
    } else {
      await viewer.setEffects(entries);
      player.base.systems = structuredClone(viewer.getSceneDocument().systems);
      viewer.effectsEnabled = true;
      viewer.viewer.paused = false;
      liveParticles();
    }
  }
  async function chooseTab(value) {
    if (!inventory) return;
    sceneRevision++;
    player.stop();
    tab = value;
    target =
      value === 'item'
        ? 'all'
        : value === 'icon'
          ? inventory.icons[0]?.path
          : value === 'ability'
            ? inventory.scenes[0]?.path
            : 'all';
    updateTabs();
    drawTargets();
    setPalette();
    if (tab === 'icon' && target) await liveIcon();
    if (tab === 'particle' && inventory.particles.length) await showParticle(target);
    if (tab === 'ability' && target) await showParticle(target, true);
    if (tab === 'item') {
      await viewer?.setEffects(player.entries);
      if (viewer?.source) player.base.systems = structuredClone(viewer.getSceneDocument().systems);
      liveParticles();
      await liveItem();
    }
  }
  function drawTargets() {
    if (!inventory) return;
    const box = $('[data-targets]');
    box.replaceChildren();
    const rows =
      tab === 'icon'
        ? inventory.icons
        : tab === 'ability'
          ? inventory.scenes
          : tab === 'particle'
            ? [
                { path: 'all', label: 'Все эффекты' },
                ...(inventory.particleGroups ?? []).map(g => ({ path: g.id, label: g.label })),
                ...inventory.particles.filter(p => !p.hidden)
              ]
            : [];
    for (const part of rows) {
      const b = el('button', 'tr-target', part.label);
      b.type = 'button';
      b.setAttribute('aria-pressed', String(part.path === target));
      const c =
        state.particles[part.path] ??
        state.icons[part.path] ??
        state.particles[groupOf(inventory, part.path)?.paths[0]];
      if (c) {
        const dot = el('i');
        dot.style.background = c.hex;
        b.prepend(dot);
      }
      b.onclick = guard(async () => {
        sceneRevision++;
        target = part.path;
        drawTargets();
        setPalette();
        if (tab === 'icon') await liveIcon();
        else {
          if (tab === 'ability') fillAnimations();
          await showParticle(target, tab === 'ability');
        }
      });
      box.append(b);
    }
    if (tab !== 'item' && !rows.length) box.append(el('p', 'tr-muted', 'У этой вещи нет такого изменения.'));
    const available = tab === 'item' ? inventory.itemMaterials?.length || inventory.particles.length : rows.length;
    for (const n of [$('[data-color]'), $('[data-brightness]'), $('[data-mode]'), $('[data-reset]')])
      n.inert = !available;
    $('[data-cast]').disabled = tab !== 'ability' || !rows.length;
  }
  async function restoreStored() {
    if (!viewer?.source || !snapshot) return;
    const active = viewer,
      generation = viewer.generation;
    for (const selection of snapshot.payload.selections) {
      for (const r of selection.recolor?.resources ?? []) {
        if (r.path.endsWith('.vmat_c')) {
          const desc = await request('editor/resource', { path: r.path, edits: r.edits });
          if (viewer !== active || viewer.generation !== generation) return;
          for (const [id, m] of viewer.source.materialMetadata)
            if (base(m.materialPath ?? m.name) === base(r.path))
              viewer.applyScenePatch({ kind: 'material', id, value: editorMaterialPreview(plain(desc.tree)) });
        } else if (r.texture?.bindings?.length) {
          restoreItemTexturePreview(viewer, r);
        }
      }
      const colors = selection.recolor?.state?.particles;
      if (colors) {
        state ??= { particles: {} };
        const old = state.particles;
        state.particles = colors;
        liveParticles();
        state.particles = old;
      }
    }
  }
  async function close() {
    if (closed) return;
    clearTimeout(timer);
    cancelAnimationFrame(frame);
    await commit();
    while (committing) await new Promise(r => setTimeout(r, 20));
    closed = true;
    revision++;
    sceneRevision++;
    player.stop();
    if (home && stage) {
      home.replaceWith(stage);
      home = null;
    }
    dialog.close();
    await player.restore();
    snapshot = studio.getSelection();
    await restoreStored();
  }
  async function ready(info) {
    revision++;
    sceneRevision++;
    viewer = info.preview;
    baseline = info;
    player.attach(viewer);
    if (!closed && inventory) {
      fillAnimations();
      if (state.item) await liveItem();
      else if (tab === 'particle' || tab === 'ability') await showParticle(target, tab === 'ability');
    } else {
      snapshot = getStudio()?.getSelection();
      await restoreStored();
    }
  }
  function fillAnimations() {
    const options = castOptions(viewer?.asset?.json.animations ?? []),
      select = $('[data-animation]');
    select.replaceChildren();
    for (const c of options) {
      const o = el('option', '', c.label);
      o.value = c.index;
      select.append(o);
    }
    if (!options.length) {
      select.append(el('option', '', 'В модели нет анимаций каста'));
      $('[data-cast]').disabled = true;
    } else {
      const index = selectCast(
        viewer.asset.json.animations,
        inventory?.scenes.find(s => s.path === target)
      );
      select.value = String(options.some(o => o.index === index) ? index : options[0].index);
    }
  }
  async function open(item) {
    if (!closed) await close();
    cache.clear();
    studio = getStudio();
    snapshot = studio.getSelection();
    if (!snapshot) throw Error('Сначала выберите героя');
    row = { heroId: snapshot.heroId, slot: item.slot, itemId: item.itemId ?? null };
    snapshot = structuredClone(snapshot);
    snapshot.payload.selections = snapshot.payload.selections
      .filter(r => r.slot !== row.slot)
      .concat({ ...snapshot.payload.selections.find(r => r.slot === row.slot), ...row });
    const saved = snapshot.payload.selections.find(r => r.slot === row.slot && r.itemId === row.itemId)?.recolor;
    state = structuredClone(saved?.state ?? { item: null, particles: {}, icons: {} });
    plans.clear();
    plans.set('resources', saved?.resources ?? []);
    iconPreview = saved?.iconPreview;
    closed = false;
    sceneRevision++;
    inventory = null;
    dirty = false;
    commitError = null;
    revision++;
    tab = 'item';
    target = 'all';
    $('[data-title]').textContent = item.name;
    stage = studio.getStage();
    if (stage) {
      home = document.createComment('tester-recolor-stage');
      stage.before(home);
      $('[data-stage]').append(stage);
    }
    dialog.showModal();
    say('Загружаем доступные варианты перекраски…');
    inventory = await api('/api/recolor/inventory', { selections: snapshot.payload.selections, focus: row });
    if (closed) return;
    // On the hero itself the effects are all of its abilities: only on request.
    const linked = Object.values(state.particles).some(c => c.withItem);
    $('[data-effects]').checked = linked || (!state.item && row.slot !== 'hero_base');
    viewer = studio.getViewer();
    if (viewer?.source) player.attach(viewer);
    fillAnimations();
    updateTabs();
    drawTargets();
    setPalette();
    say('Выберите цвет — результат появится в 3D сразу.');
    void guard(prepareItem)();
    liveParticles();
    if (state.item) await liveItem();
  }
  for (const b of dialog.querySelectorAll('[data-tab]')) b.onclick = guard(() => chooseTab(b.dataset.tab));
  $('[data-close]').onclick = $('[data-done]').onclick = guard(close);
  dialog.addEventListener('cancel', e => {
    e.preventDefault();
    void guard(close)();
  });
  $('[data-brightness]').oninput = () => change({});
  $('[data-mode]').onchange = () => change({});
  $('[data-cast]').onclick = guard(() => showParticle(target, true));
  $('[data-repeat]').onchange = guard(() => showParticle(target, true));
  $('[data-effects]').onchange = guard(async () => {
    if (closed || !inventory) return;
    if ($('[data-effects]').checked) {
      if (state.item) change({});
      return;
    }
    state.particles = clearWithItem(state.particles);
    await player.restore();
    if (closed) return;
    if (state.item) change({});
    else liveParticles();
  });
  $('[data-original]').onclick = guard(async () => {
    compare = !compare;
    $('[data-original]').setAttribute('aria-pressed', String(compare));
    if (compare) {
      if (tab === 'particle' || tab === 'ability') await showParticle(target, tab === 'ability');
      else await player.restore();
      if (tab === 'icon') await liveIcon();
    } else {
      if (tab === 'icon') await liveIcon();
      else if (tab === 'item') {
        liveParticles();
        await liveItem();
      } else if (tab === 'particle' || tab === 'ability') await showParticle(target, tab === 'ability');
    }
  });
  $('[data-reset]').onclick = guard(async () => {
    revision++;
    dirty = true;
    if (tab === 'item') {
      state.item = null;
      state.particles = clearWithItem(state.particles);
    } else if (tab === 'icon') delete state.icons[target];
    else if (target === 'all') state.particles = {};
    else for (const p of recolorTargets(inventory, target, $('[data-children]').checked)) delete state.particles[p];
    await player.restore();
    liveParticles();
    setPalette();
    drawTargets();
    await commit();
    if (tab === 'icon') await liveIcon();
    else if (tab === 'particle' || tab === 'ability') await showParticle(target, tab === 'ability');
  });
  return {
    open: guard(open),
    ready: guard(ready),
    decorateBuild(payload) {
      const latest = getStudio()?.getBuildPayload()?.selections ?? [],
        key = r => JSON.stringify([r.heroId, r.slot, r.itemId ?? null]),
        byKey = new Map(latest.map(r => [key(r), r])),
        selections = payload.selections.map(r => ({ ...r, recolor: byKey.get(key(r))?.recolor ?? r.recolor }));
      for (const r of latest)
        if (r.recolor?.resources?.length && !selections.some(s => s.heroId === r.heroId && s.slot === r.slot))
          selections.push(r);
      return { ...payload, selections };
    },
    async flush() {
      clearTimeout(timer);
      await commit();
      while (committing) await new Promise(r => setTimeout(r, 20));
      if (commitError) throw commitError;
    },
    dispose() {
      player.stop();
      clearTimeout(timer);
      cancelAnimationFrame(frame);
      if (home && stage) home.replaceWith(stage);
      dialog.remove();
      css.remove();
    }
  };
}
