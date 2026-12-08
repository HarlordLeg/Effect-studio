import { showBuildError } from './build-error.mjs';
import { translate } from './i18n.mjs';
import { buildLibrary, prepareSavedBuild } from './saved-builds.mjs';
import { heroImage } from './hero-picker.mjs';
import {
  configureBasketVariants,
  basketRows,
  removeBasketRow,
  cosmeticBasket,
  chooseCosmetic,
  sharedBuildPayload,
  restoreBuild
} from './cosmetics-store.mjs';
export function initSharedBasket(catalog, { api, token, resourceUrl = url => url }) {
  configureBasketVariants(catalog.heroes);
  document.documentElement.dataset.sharedBasket = 'true';
  const basket = document.createElement('aside');
  basket.className = 'panel shared-basket';
  basket.innerHTML =
    '<h2>Корзина</h2><div class="shared-basket-list"></div><label>Имя VPK<select aria-label="Номер VPK"></select></label><button class="primary">Собрать VPK</button><p role="status"></p>';
  document.querySelector('main').append(basket);
  const list = basket.querySelector('div'),
    number = basket.querySelector('select'),
    build = basket.querySelector('button'),
    status = basket.querySelector('p');
  for (let n = 1; n <= 99; n++) {
    const option = document.createElement('option');
    option.value = n;
    option.textContent = 'pak' + String(n).padStart(2, '0') + '_dir.vpk';
    number.append(option);
  }
  let working = false;

  const presets = document.createElement('section');
  presets.className = 'saved-builds';
  presets.innerHTML =
    '<h3>Сохранённые сборки</h3><select aria-label="Saved builds"><option value="">Новая сборка</option></select><input aria-label="Build name" placeholder="Название сборки" maxlength="80"><div><button class="secondary" data-action="save">Сохранить</button><button class="secondary" data-action="copy">Сохранить копию</button><button class="secondary" data-action="load">Загрузить</button><button class="secondary" data-action="delete">Удалить</button></div><small role="status"></small>';
  basket.prepend(presets);
  const picker = presets.querySelector('select'),
    name = presets.querySelector('input'),
    message = presets.querySelector('small');
  let library,
    presetBusy = false;
  function refreshPresets(id = picker.value) {
    const entries = library.list();
    picker.replaceChildren(new Option('Новая сборка', ''), ...entries.map(b => new Option(b.name, b.id)));
    picker.value = id;
  }
  try {
    library = buildLibrary(globalThis.localStorage);
    refreshPresets();
  } catch (error) {
    message.textContent = 'Не удалось прочитать сохранения: ' + error.message;
  }
  picker.onchange = () => {
    try {
      name.value = library.list().find(b => b.id === picker.value)?.name ?? '';
      if (picker.value) void handlePreset('load');
    } catch (error) {
      message.textContent = error.message;
    }
  };
  async function handlePreset(action) {
    if (!action || working || presetBusy) return;
    presetBusy = true;
    draw();
    try {
      if (!library) throw new Error('Browser storage unavailable');
      if (action === 'save' || action === 'copy') {
        const payload = sharedBuildPayload();
        if (!payload.ready) throw new Error('Сначала выбери приоритеты эффектов');
        const entry = library.save(
          name.value,
          { selections: payload.selections, cosmetics: payload.cosmetics, vpkNumber: Number(number.value) },
          action === 'save' ? picker.value || null : null
        );
        refreshPresets(entry.id);
        message.textContent = 'Сохранено в этом браузере';
      }
      if (action === 'delete' && picker.value) {
        if (!confirm(translate('Удалить сохранённую сборку?', document.documentElement.lang))) return;
        library.remove(picker.value);
        refreshPresets('');
        name.value = '';
        message.textContent = 'Сохранение удалено';
      }
      if (action === 'load') {
        const entry = library.list().find(b => b.id === picker.value);
        if (!entry) return;
        await Promise.all(
          [...new Set(entry.payload.selections.map(row => row.heroId))]
            .filter(id => catalog.heroes.some(h => h.id === id))
            .map(id => catalog.ensureHero?.(id))
        );
        const data = entry.payload.cosmetics.length ? await api('/api/cosmetics?view=browser') : { items: [] };
        const result = prepareSavedBuild(entry.payload, catalog, data.items);
        restoreBuild(result.payload, data.items);
        number.value = result.payload.vpkNumber;
        message.textContent = result.warnings.length
          ? 'Загружено. Недоступные предметы пропущены: ' + result.warnings.join(', ')
          : 'Сборка загружена. Можно менять и собирать VPK.';
      }
    } catch (error) {
      message.textContent = error.message;
    } finally {
      presetBusy = false;
      draw();
    }
  }
  presets.addEventListener('click', event => void handlePreset(event.target.dataset.action));
  const expanded = new Map();
  function draw() {
    for (const control of presets.querySelectorAll('button,select,input')) control.disabled = working || presetBusy;
    list.replaceChildren();
    const rows = basketRows(),
      groups = new Map();
    function group(key, name, count, src) {
      const details = document.createElement('details'),
        summary = document.createElement('summary'),
        label = document.createElement('span'),
        badge = document.createElement('span'),
        body = document.createElement('div');
      details.className = 'basket-group';
      details.open = expanded.get(key) ?? true;
      details.ontoggle = () => expanded.set(key, details.open);
      label.textContent = name;
      badge.className = 'basket-count';
      badge.textContent = String(count);
      body.className = 'basket-group-items';
      if (src) {
        const img = document.createElement('img');
        img.src = src;
        img.alt = '';
        img.loading = 'lazy';
        img.onerror = () => img.remove();
        summary.append(img);
      }
      summary.append(label, badge);
      details.append(summary, body);
      list.append(details);
      return body;
    }
    function itemIcon(heroId, itemId) {
      if (!itemId) return null;
      const query = new URLSearchParams({ heroId, itemId });
      if (token) query.set('token', token);
      return '/api/item-icon?' + query;
    }
    function line(parent, text, remove, src) {
      const row = document.createElement('div'),
        label = document.createElement('span'),
        button = document.createElement('button');
      row.className = 'shared-basket-item';
      label.textContent = text;
      button.type = 'button';
      button.textContent = '×';
      button.className = 'secondary';
      button.setAttribute('aria-label', 'Убрать ' + text);
      button.disabled = working;
      button.onclick = remove;
      if (src) {
        const img = document.createElement('img');
        img.src = src;
        img.alt = '';
        img.loading = 'lazy';
        img.onerror = () => img.remove();
        row.append(img);
      }
      row.append(label, button);
      parent.append(row);
    }
    for (const entry of rows) {
      const id = entry.row.heroId;
      if (!groups.has(id)) groups.set(id, []);
      groups.get(id).push(entry);
    }
    for (const [id, entries] of groups) {
      const hero = catalog.heroes.find(h => h.id === id),
        body = group('hero:' + id, hero?.name ?? id, entries.length, heroImage(hero ?? { id }));
      for (const entry of entries) {
        const row = entry.row,
          item = hero?.items.find(i => i.id === row.itemId),
          effects = (row.effectIds ?? []).map(id => catalog.effects.find(e => e.id === id)?.name ?? id);
        line(
          body,
          (row.arcana ? 'Аркана' : row.stanceId ? 'Кинетический самоцвет' : (item?.name ?? row.slot)) +
            (effects.length ? ' · ' + effects.join(', ') : ''),
          () => removeBasketRow(entry),
          itemIcon(id, row.itemId)
        );
      }
    }
    const cosmetics = cosmeticBasket();
    if (cosmetics.length) {
      const body = group('cosmetics', 'Косметика', cosmetics.length);
      for (const item of cosmetics) {
        const query = new URLSearchParams({ id: item.id, styleId: item.styleId ?? '0' });
        if (token) query.set('token', token);
        line(
          body,
          item.name +
            (item.terrainName ? ' · ' + item.terrainName : '') +
            (item.effectIds?.length ? ' · ' + item.effectIds.length + ' FX' : '') +
            (item.category === 'emblem_attack' ? ' · отдельный VPK' : ''),
          () => chooseCosmetic(item.category, null),
          '/api/cosmetic-icon?' + query
        );
      }
    }
    if (!rows.length && !cosmetics.length) list.textContent = 'Добавь предметы или косметику.';
    build.disabled = working || presetBusy || !sharedBuildPayload().ready || (!rows.length && !cosmetics.length);
  }

  build.onclick = async () => {
    if (working) return;
    try {
      const payload = sharedBuildPayload();
      if (!payload.ready) throw new Error('Выбери приоритет конфликтующих эффектов');
      working = true;
      draw();
      status.textContent = 'Собираем VPK…';
      let job = await api('/api/build', { ...payload, vpkNumber: Number(number.value) });
      for (;;) {
        job = await api('/api/jobs/' + job.id);
        if (job.status === 'error') throw new Error(job.error);
        if (job.status === 'ready') break;
        await new Promise(r => setTimeout(r, 500));
      }
      const a = document.createElement('a');
      a.className = 'download';
      a.textContent = job.packageType?.endsWith('-zip') ? 'Скачать ZIP' : 'Скачать VPK';
      a.href = resourceUrl('/api/jobs/' + job.id + '/download' + (token ? '?token=' + encodeURIComponent(token) : ''));
      status.replaceChildren(a);
    } catch (error) {
      showBuildError(status, error);
    } finally {
      working = false;
      draw();
    }
  };
  globalThis.addEventListener('basket-change', draw);
  globalThis.addEventListener('cosmetics-change', draw);
  draw();
}
