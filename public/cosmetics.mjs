import { etherealInfoButton } from './ethereal-info.mjs';
import './color-picker.mjs';
import {
  chooseCosmetic,
  requestCosmetic,
  requestWeather,
  cosmeticBasket,
  sharedBuildPayload
} from './cosmetics-store.mjs';
// Where the ready-made terrain maps come from.
const terrainSourceUrl = 'https://github.com/h6rd/Dota2PornFx/releases/tag/terrains';
const githubIcon =
  '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 0c4.42 0 8 3.58 8 8a8.013 8.013 0 0 1-5.45 7.59c-.4.08-.55-.17-.55-.38 0-.27.01-1.13.01-2.2 0-.75-.25-1.23-.54-1.48 1.78-.2 3.65-.88 3.65-3.95 0-.88-.31-1.59-.82-2.15.08-.2.36-1.02-.08-2.12 0 0-.67-.22-2.2.82-.64-.18-1.32-.27-2-.27-.68 0-1.36.09-2 .27-1.53-1.03-2.2-.82-2.2-.82-.44 1.1-.16 1.92-.08 2.12-.51.56-.82 1.28-.82 2.15 0 3.06 1.86 3.75 3.64 3.95-.23.2-.44.55-.51 1.07-.46.21-1.61.55-2.33-.66-.15-.24-.6-.83-1.23-.82-.67.01-.27.38.01.53.34.19.73.9.82 1.13.16.45.68 1.31 2.69.94 0 .67.01 1.3.01 1.49 0 .21-.15.45-.55.38A7.995 7.995 0 0 1 0 8c0-4.42 3.58-8 8-8Z"/></svg>';
function sourcePlate(doc, className, content) {
  const link = doc.createElement('a');
  link.className = className;
  link.href = terrainSourceUrl;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  link.innerHTML = githubIcon + content + '<i aria-hidden="true">↗</i>';
  return link;
}
export function initCosmetics(catalog, { api, token, onEnter, adminMode = false, resourceUrl = url => url }) {
  const doc = document,
    tab = doc.getElementById(adminMode ? 'admin-cosmetics-tab' : 'mode-cosmetics'),
    root = doc.getElementById('cosmetics-studio');
  if (!tab || !root) return;
  root.classList.toggle('has-shared-basket', !adminMode);
  const weatherTab = adminMode ? null : doc.getElementById('mode-weather');
  let weatherOnly = false;
  let active = true,
    data = null,
    category = 'ward',
    query = '',
    working = false,
    loading = null;
  const drafts = new Map();
  let effectQuery = '';
  root.innerHTML =
    '<div class="cosmetics-layout"><aside class="cosmetics-categories"></aside><section class="cosmetics-browser"><h2></h2><input type="search" placeholder="Поиск косметики" aria-label="Поиск косметики"><div class="cosmetics-courier-effects" hidden></div><div class="cosmetics-grid"></div><div class="cosmetics-source-slot"></div></section><aside class="cosmetics-basket"><h2>Корзина</h2><div class="cosmetics-selected"></div><label>Номер VPK <input class="cosmetics-number" type="number" min="1" max="99" value="1"></label><button class="primary cosmetics-build">Собрать VPK</button><p class="cosmetics-status" role="status"></p></aside></div>';
  const find = s => root.querySelector(s),
    say = text => {
      if (active) find('.cosmetics-status').textContent = text;
    };

  function draft(item) {
    let value = drafts.get(item.id);
    if (!value) {
      const current = cosmeticBasket().find(i => i.id === item.id),
        first = item.styles?.find(s => s.available) ?? item.styles?.[0];
      value = {
        styleId: current?.styleId ?? first?.id ?? '0',
        effectIds: [...(current?.effectIds ?? [])],
        courierColor: null,
        // A saved build with one shared colour becomes the same colour on each of its effects.
        effectColors: current?.courierColor
          ? Object.fromEntries((current.effectIds ?? []).map(id => [id, current.courierColor]))
          : { ...current?.effectColors },
        color: current?.color ?? null
      };
      drafts.set(item.id, value);
    }
    return value;
  }
  const mapDialog = doc.createElement('dialog');
  mapDialog.className = 'hero-picker weather-map-picker';
  mapDialog.innerHTML =
    '<div class="hero-picker-top"><h2>Карта для погоды</h2><button type="button" class="secondary" aria-label="Закрыть">×</button></div><input class="hero-picker-search" type="search" placeholder="Поиск карты"><div class="weather-map-grid"></div>';
  doc.body.append(mapDialog);
  let pendingWeather = null;
  mapDialog.querySelector('button').onclick = () => mapDialog.close();
  mapDialog.addEventListener('click', e => {
    if (e.target === mapDialog) {
      const b = mapDialog.getBoundingClientRect();
      if (e.clientX < b.left || e.clientX > b.right || e.clientY < b.top || e.clientY > b.bottom) mapDialog.close();
    }
  });
  function drawMaps() {
    const q = mapDialog.querySelector('input').value.toLowerCase(),
      grid = mapDialog.querySelector('.weather-map-grid');
    grid.replaceChildren();
    for (const terrain of data.items.filter(i => i.category === 'terrain' && i.name.toLowerCase().includes(q))) {
      const button = doc.createElement('button');
      button.type = 'button';
      button.className = 'weather-map-card';
      button.disabled = !terrain.available;
      const image = doc.createElement('img'),
        name = doc.createElement('span');
      image.loading = 'lazy';
      image.decoding = 'async';
      image.alt = terrain.name;
      const params = new URLSearchParams({ id: terrain.id });
      if (token) params.set('token', token);
      image.src = (adminMode ? '/api/admin/cosmetic-icon?' : '/api/cosmetic-icon?') + params;
      image.onerror = () => {
        image.hidden = true;
      };
      name.textContent = terrain.name;
      button.append(image, name);
      if (!terrain.available) {
        const note = doc.createElement('small');
        note.textContent = terrain.reason;
        button.append(note);
      }
      button.onclick = async () => {
        const item = { ...pendingWeather, ...draft(pendingWeather) };
        mapDialog.close();
        await requestWeather(item, terrain);
      };
      grid.append(button);
    }
  }
  mapDialog.querySelector('input').oninput = drawMaps;
  function pickMap(item) {
    pendingWeather = item;
    mapDialog.querySelector('input').value = '';
    drawMaps();
    mapDialog.showModal();
    mapDialog.querySelector('input').focus();
  }
  // Each chosen effect has its own colour; without one it keeps the colour from the game.
  function tintControl(effect, current, options) {
    const box = doc.createElement('div'),
      own = options.effectColors[effect.id],
      apply = rgb => {
        if (rgb) options.effectColors[effect.id] = rgb;
        else delete options.effectColors[effect.id];
        chooseCosmetic(category, { ...current, ...options });
      };
    box.className = 'effect-tint';
    if (!own) {
      const add = doc.createElement('button');
      add.type = 'button';
      add.className = 'secondary';
      add.textContent = 'Свой цвет';
      add.disabled = working;
      add.onclick = () => apply([255, 120, 50]);
      box.append(add);
      return box;
    }
    const color = doc.createElement('input'),
      reset = doc.createElement('button');
    color.type = 'color';
    color.value = '#' + own.map(v => v.toString(16).padStart(2, '0')).join('');
    color.disabled = working;
    color.setAttribute('aria-label', 'Цвет ' + effect.name);
    color.onchange = () => apply(color.value.match(/[0-9a-f]{2}/gi).map(v => parseInt(v, 16)));
    reset.type = 'button';
    reset.className = 'secondary';
    reset.textContent = 'Исходный цвет';
    reset.disabled = working;
    reset.onclick = () => apply(null);
    box.append(color, reset);
    return box;
  }
  function courierEffects() {
    const area = find('.cosmetics-courier-effects'),
      current = cosmeticBasket().find(i => i.category === category),
      extra = ['courier', 'ward'].includes(category),
      tint = category === 'emblem_attack' || (category === 'map_effect' && current?.id === '18713');
    const scroll = area.scrollTop;
    area.replaceChildren();
    area.hidden = !extra && !tint;
    if (area.hidden) return;
    const title = doc.createElement('b');
    title.textContent = extra
      ? category === 'ward'
        ? 'Дополнительные эффекты варда'
        : 'Дополнительные эффекты курьера'
      : 'Цвет эффекта';
    area.append(title);
    if (!current) {
      const hint = doc.createElement('small');
      hint.textContent = 'Сначала выбери предмет';
      area.append(hint);
      return;
    }
    const head = doc.createElement('div'),
      picture = doc.createElement('img'),
      name = doc.createElement('b'),
      remove = doc.createElement('button'),
      params = new URLSearchParams({ id: current.id });
    head.className = 'effects-item';
    if (current.styles?.some(style => String(style.id) === String(current.styleId)))
      params.set('styleId', current.styleId);
    if (token) params.set('token', token);
    picture.src = (adminMode ? '/api/admin/cosmetic-icon?' : '/api/cosmetic-icon?') + params;
    picture.alt = current.name;
    name.textContent = current.name;
    remove.type = 'button';
    remove.className = 'secondary';
    remove.textContent = 'Убрать';
    remove.disabled = working;
    remove.onclick = () => requestCosmetic(category, null);
    head.append(picture, name, remove);
    area.prepend(head);
    const options = draft(current);
    const filter = row => {
      row.hidden = !row.dataset.name.includes(effectQuery.trim().toLowerCase());
    };
    if (extra) {
      const search = doc.createElement('input');
      search.type = 'search';
      search.className = 'ethereal-search';
      search.placeholder = 'Поиск эффектов';
      search.setAttribute('aria-label', 'Поиск эффектов');
      search.value = effectQuery;
      search.oninput = () => {
        effectQuery = search.value;
        for (const row of area.querySelectorAll('.effect-choice')) filter(row);
      };
      area.append(search);
    }
    if (extra)
      for (const effect of data.courierEffects ?? []) {
        const label = doc.createElement('label'),
          input = doc.createElement('input');
        input.type = 'checkbox';
        input.checked = options.effectIds.includes(effect.id);
        input.disabled = working || effect.available === false;
        label.title = effect.reason ?? '';
        input.onchange = () => {
          const selected = new Set(options.effectIds);
          input.checked ? selected.add(effect.id) : selected.delete(effect.id);
          if (!input.checked) delete options.effectColors[effect.id];
          options.effectIds = [...selected];
          chooseCosmetic(category, { ...current, ...options });
        };
        label.append(input, doc.createTextNode(effect.name));
        const row = doc.createElement('div');
        row.className = 'effect-choice';
        row.dataset.name = effect.name.toLowerCase();
        filter(row);
        row.append(label);
        const info = etherealInfoButton(effect, { document: doc, resourceUrl });
        if (info) row.append(info);
        if (input.checked) row.append(tintControl(effect, current, options));
        area.append(row);
      }
    if (!tint) {
      area.scrollTop = scroll;
      return;
    }
    const field = 'color',
      colorLabel = doc.createElement('label'),
      enabled = doc.createElement('input'),
      color = doc.createElement('input');
    enabled.type = 'checkbox';
    enabled.checked = !!options[field];
    enabled.disabled = working;
    color.type = 'color';
    color.value = options[field] ? '#' + options[field].map(v => v.toString(16).padStart(2, '0')).join('') : '#ff7832';
    color.disabled = working || !enabled.checked;
    enabled.onchange = color.onchange = () => {
      color.disabled = working || !enabled.checked;
      options[field] = enabled.checked ? color.value.match(/[0-9a-f]{2}/gi).map(v => parseInt(v, 16)) : null;
      chooseCosmetic(category, { ...current, ...options });
    };
    colorLabel.append(enabled, doc.createTextNode('Свой цвет RGB'));
    color.setAttribute('aria-label', 'Цвет ' + current.name);
    area.append(colorLabel, color);
    area.scrollTop = scroll;
  }

  let categoryMode = null;
  function drawCategories() {
    const area = find('.cosmetics-categories'),
      mode = adminMode ? 'admin' : weatherOnly ? 'weather' : 'cosmetics';
    if (categoryMode !== mode) {
      categoryMode = mode;
      area.replaceChildren(
        ...data.categories
          .filter(c => (adminMode || weatherOnly ? adminMode || c.id === 'weather' : c.id !== 'weather'))
          .map(c => {
            const button = doc.createElement('button');
            button.className = 'secondary';
            button.dataset.category = c.id;
            button.textContent = c.name;
            button.onclick = () => {
              category = c.id;
              draw();
            };
            return button;
          })
      );
    }
    for (const button of area.children)
      button.setAttribute('aria-pressed', String(category === button.dataset.category));
  }
  function draw() {
    if (!active || !data) return;
    drawCategories();
    find('h2').textContent = data.categories.find(c => c.id === category)?.name ?? category;
    courierEffects();
    const current = cosmeticBasket().find(i => i.category === category),
      items = data.items.filter(i => i.category === category && i.name.toLowerCase().includes(query));
    find('.cosmetics-grid').replaceChildren(
      ...items.map(item => {
        const options = draft(item),
          card = doc.createElement('article');
        card.className = current?.id === item.id ? 'cosmetic-card selected' : 'cosmetic-card';
        const image = doc.createElement('img');
        image.loading = 'lazy';
        image.decoding = 'async';
        image.alt = item.name;
        const updateImage = () => {
          const q = new URLSearchParams({ id: item.id });
          if (item.styles?.some(style => String(style.id) === String(options.styleId)))
            q.set('styleId', options.styleId);
          if (token) q.set('token', token);
          image.hidden = false;
          image.style.visibility = '';
          image.src = (adminMode ? '/api/admin/cosmetic-icon?' : '/api/cosmetic-icon?') + q;
        };
        image.onerror = () => {
          image.style.visibility = 'hidden';
        };
        updateImage();
        const name = doc.createElement('b');
        name.textContent = item.name;
        const button = doc.createElement('button');
        button.className = 'secondary';
        const note = doc.createElement('small');
        const refresh = () => {
          const style = item.styles?.find(s => s.id === options.styleId);
          button.disabled = working || !(style?.available ?? item.available);
          button.textContent =
            item.category === 'weather'
              ? current?.id === item.id
                ? 'Изменить карту'
                : 'Выбрать карту'
              : current?.id === item.id
                ? 'Убрать'
                : 'Выбрать';
          const reason = style?.reason ?? item.reason ?? '';
          note.textContent = reason.startsWith('Нет ресурсов HUD:')
            ? 'Этот HUD использует отдельные панели Panorama.'
            : reason;
          note.title = reason;
          note.hidden = !note.textContent;
        };
        button.onclick = () =>
          item.category === 'weather'
            ? pickMap(item)
            : requestCosmetic(category, current?.id === item.id ? null : { ...item, ...options });
        card.append(image, name);
        if (item.styles?.length > 1 && item.category !== 'terrain') {
          const label = doc.createElement('label'),
            select = doc.createElement('select');
          label.textContent = 'Стиль';
          select.setAttribute('aria-label', 'Стиль ' + item.name);
          for (const style of item.styles) {
            const option = doc.createElement('option');
            option.value = style.id;
            option.textContent = style.name;
            option.disabled = !style.available;
            select.append(option);
          }
          select.value = options.styleId;
          select.disabled = working;
          select.onchange = () => {
            options.styleId = select.value;
            updateImage();
            refresh();
            if (current?.id === item.id) chooseCosmetic(category, { ...item, ...options });
          };
          label.append(select);
          card.append(label);
        }
        card.append(button, note);
        if (item.category === 'terrain' && item.id !== 'terrain-standard') card.append(sourcePlate(doc, 'cosmetic-source', '<span>Dota2PornFx</span>'));
        refresh();
        return card;
      })
    );
    if (!items.length) {
      const empty = doc.createElement('p');
      empty.textContent = 'В подключённых файлах Dota ничего не найдено';
      find('.cosmetics-grid').append(empty);
    }
    find('.cosmetics-source-slot').replaceChildren(
      ...(category === 'weather'
        ? [
            sourcePlate(doc, 'cosmetic-source source-banner', '<span><b>Источник карт: Dota2PornFx</b><small>Карты обновляются из релиза на GitHub автоматически</small></span>')
          ]
        : [])
    );
    drawBasket();
  }
  globalThis.addEventListener('build-restored', () => {
    drafts.clear();
    draw();
  });
  function drawBasket() {
    if (!active) return;
    const payload = sharedBuildPayload(),
      basket = find('.cosmetics-selected');
    basket.replaceChildren();
    for (const item of cosmeticBasket()) {
      const row = doc.createElement('div'),
        name = doc.createElement('span'),
        remove = doc.createElement('button'),
        style = item.styles?.find(s => s.id === item.styleId);
      name.textContent =
        item.name +
        (item.terrainName ? ' · ' + item.terrainName : '') +
        (item.styles?.length > 1 && item.category !== 'terrain' ? ' · ' + style?.name : '') +
        (item.effectIds?.length ? ' · ' + item.effectIds.length + ' FX' : '');
      remove.textContent = '×';
      remove.setAttribute('aria-label', 'Убрать ' + item.name);
      remove.disabled = working;
      remove.onclick = () => chooseCosmetic(item.category, null);
      row.append(name, remove);
      basket.append(row);
    }
    find('.cosmetics-build').disabled = working || !payload.cosmetics.length;
  }
  find('input[type=search]').oninput = e => {
    query = e.target.value.toLowerCase();
    draw();
  };
  find('.cosmetics-build').onclick = async () => {
    if (working) return;
    working = true;
    draw();
    try {
      let job = await api('/api/build', {
        ...sharedBuildPayload(),
        vpkNumber: Number(find('.cosmetics-number').value)
      });
      say('Собираем VPK…');
      for (;;) {
        job = await api('/api/jobs/' + job.id);
        if (!active) return;
        if (job.status === 'error') throw new Error(job.error);
        if (job.status === 'ready') break;
        await new Promise(r => setTimeout(r, 500));
      }
      const link = doc.createElement('a');
      link.href =
        (adminMode ? '/api/admin/jobs/' : '/api/jobs/') +
        job.id +
        '/download' +
        (token ? '?token=' + encodeURIComponent(token) : '');
      link.textContent = job.packageType?.endsWith('-zip') ? 'Скачать ZIP' : 'Скачать VPK';
      find('.cosmetics-status').replaceChildren(link);
      for (const warning of job.warnings ?? []) {
        const note = doc.createElement('small');
        note.textContent = warning;
        find('.cosmetics-status').append(doc.createElement('br'), note);
      }
      link.click();
    } catch (error) {
      say(error.message);
    } finally {
      working = false;
      if (active) draw();
    }
  };
  const enter = async (weather = false) => {
    weatherOnly = weather;
    category = weather ? 'weather' : category === 'weather' ? 'ward' : category;
    query = '';
    find('input[type=search]').value = '';
    if (adminMode) {
      doc.getElementById('statistics').hidden = true;
      doc.getElementById('admin-statistics-tab').setAttribute('aria-pressed', 'false');
    }
    onEnter?.();
    root.hidden = false;
    if (!adminMode) doc.querySelector('main > .workspace').hidden = true;
    doc.getElementById('mode-effects')?.setAttribute('aria-pressed', 'false');
    doc.getElementById('mode-set')?.setAttribute('aria-pressed', 'false');
    tab.setAttribute('aria-pressed', String(!weather));
    weatherTab?.setAttribute('aria-pressed', String(weather));
    if (!adminMode) doc.getElementById('mode-title').textContent = weather ? 'Твоя погода.' : 'Твоя косметика.';
    if (!data) {
      try {
        find('.cosmetics-grid').textContent = 'Загружаем каталог…';
        loading ??= api('/api/cosmetics?view=browser');
        data = await loading;
        if (!active) return;
        draw();
      } catch (error) {
        loading = null;
        find('.cosmetics-grid').textContent = error.message;
        say(error.message);
      }
    } else draw();
  };
  tab.onclick = () => enter(false);
  if (weatherTab) weatherTab.onclick = () => enter(true);
  const hide = () => {
      root.hidden = true;
      tab.setAttribute('aria-pressed', 'false');
      weatherTab?.setAttribute('aria-pressed', 'false');
    },
    modeButtons = (adminMode ? ['admin-statistics-tab'] : ['mode-effects', 'mode-set'])
      .map(id => doc.getElementById(id))
      .filter(Boolean);
  for (const button of modeButtons) button.addEventListener('click', hide);
  globalThis.addEventListener('cosmetics-change', draw);
  return () => {
    active = false;
    mapDialog.remove();
    tab.onclick = null;
    if (weatherTab) weatherTab.onclick = null;
    for (const button of modeButtons) button.removeEventListener('click', hide);
    globalThis.removeEventListener('cosmetics-change', draw);
    for (const item of cosmeticBasket()) chooseCosmetic(item.category, null);
    root.hidden = true;
  };
}
