// The studio shell: the mode switch moves into the side rail, saved builds fold into the cart dock.
// Existing nodes are moved, not rebuilt, so their listeners and ids keep working.
const header = document.querySelector('body > header');
const main = document.querySelector('main');

// Narrow screens keep the switch under the header, wide ones put it in the rail.
function rail() {
  const modes = document.querySelector('.studio-modes');
  if (!modes) return;
  const wide = matchMedia('(min-width: 1100px)');
  const place = () => {
    if (wide.matches) header.querySelector('.brand')?.after(modes);
    else main.querySelector(':scope > .app-loading')?.after(modes);
  };
  wide.addEventListener('change', place);
  place();
}

// The list keeps its own node and listeners; only a button with a summary is added around it.
function cart(basket) {
  const list = basket.querySelector(':scope > .shared-basket-list');
  const fold = document.createElement('details');
  fold.className = 'cart-fold';
  const summary = document.createElement('summary');
  const title = document.createElement('span');
  const thumbs = document.createElement('span');
  title.className = 'cart-title';
  thumbs.className = 'cart-thumbs';
  const label = document.createElement('span');
  const count = document.createElement('b');
  label.textContent = 'Корзина';
  title.append(label, ' ', count);
  summary.append(title, thumbs);
  list.before(fold);
  fold.append(summary, list);
  basket.querySelector(':scope > h2')?.remove();
  const refresh = () => {
    const rows = list.querySelectorAll('.shared-basket-item').length;
    if (count.textContent !== String(rows)) count.textContent = String(rows);
    const sources = [...list.querySelectorAll('.shared-basket-item > img')]
      .map(image => image.getAttribute('src'))
      .slice(0, 8);
    if (thumbs.dataset.sources === sources.join('|')) return;
    thumbs.dataset.sources = sources.join('|');
    thumbs.replaceChildren(
      ...sources.map(source => {
        const image = document.createElement('img');
        image.src = source;
        image.alt = '';
        return image;
      })
    );
  };
  new MutationObserver(refresh).observe(list, { childList: true, subtree: true });
  refresh();
  return fold;
}

function dock() {
  const basket = document.querySelector('.shared-basket');
  const saved = basket?.querySelector(':scope > .saved-builds');
  if (!saved) return false;
  const fold = document.createElement('details');
  fold.className = 'saved-fold';
  const summary = document.createElement('summary');
  summary.textContent = 'Сохранённые сборки';
  saved.before(fold);
  fold.append(summary, saved);
  const folds = [fold, cart(basket)];
  document.addEventListener('pointerdown', event => {
    for (const each of folds) if (each.open && !each.contains(event.target)) each.open = false;
  });
  return true;
}

if (header && window.self === window.top) {
  document.documentElement.dataset.shell = '';
  rail();
  if (!dock()) {
    const observer = new MutationObserver(() => dock() && observer.disconnect());
    observer.observe(document.body, { childList: true, subtree: true });
  }
}
