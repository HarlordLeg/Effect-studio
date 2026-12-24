import { initViewportLayout } from './viewport-layout.mjs';
import { initNotifications } from './notifications.mjs';
export const HARLORD_URL = 'https://t.me/harlord_mods';
// The AGPL asks a hosted copy to offer its users the source.
export const SOURCE_URL = 'https://github.com/HarlordLeg/Effect-studio';
export function applyBranding() {
  const header = document.querySelector?.('header');

  if (header && !header.querySelector('[data-harlord-telegram]')) {
    const link = document.createElement('a');
    link.dataset.harlordTelegram = '';
    link.className = 'header-telegram';
    link.style.cssText =
      'display:inline-flex;align-items:center;justify-content:center;gap:7px;flex:0 0 auto;margin-left:auto;padding:7px 10px;max-height:36px;box-sizing:border-box;border:1px solid #31516a;border-radius:8px;color:#69c9f1;text-decoration:none;font:500 13px/20px sans-serif';
    link.href = HARLORD_URL;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.setAttribute('aria-label', 'Telegram · Harlord Mods');
    link.title = 'Telegram · Harlord Mods';
    link.innerHTML =
      '<svg width="18" height="18" style="display:block;width:18px;height:18px;flex:0 0 18px" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M21.5 3.6 18.2 20c-.2 1.2-.9 1.5-1.9.9l-5-3.7-2.4 2.3c-.3.3-.5.5-1 .5l.4-5.1 9.3-8.4c.4-.4-.1-.6-.6-.2L5.5 13.5.6 12c-1.1-.3-1.1-1.1.2-1.6L20 3c.9-.3 1.7.2 1.5.6Z"/></svg><span>Telegram</span>';
    header.insertBefore(link, header.querySelector('#language'));
  }

  if (header && !header.querySelector('[data-source-code]')) {
    const link = document.createElement('a');
    link.dataset.sourceCode = '';
    link.className = 'header-source';
    link.style.cssText =
      'display:inline-flex;align-items:center;justify-content:center;flex:0 0 36px;width:36px;height:36px;box-sizing:border-box;border:1px solid var(--border,#34414b);border-radius:8px;color:inherit;text-decoration:none';
    link.href = SOURCE_URL;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.setAttribute('aria-label', 'GitHub · AGPL-3.0');
    link.title = 'GitHub · AGPL-3.0';
    link.innerHTML =
      '<svg width="18" height="18" viewBox="0 0 16 16" aria-hidden="true"><path fill="currentColor" d="M8 0a8 8 0 0 0-2.53 15.59c.4.07.55-.17.55-.38v-1.49c-2.23.48-2.7-.95-2.7-.95-.36-.92-.89-1.17-.89-1.17-.73-.5.05-.49.05-.49.8.06 1.23.83 1.23.83.72 1.22 1.88.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.65-.89-3.65-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82a7.6 7.6 0 0 1 4 0c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48v2.2c0 .21.15.46.55.38A8 8 0 0 0 8 0Z"/></svg>';
    header.insertBefore(link, header.querySelector('#language'));
  }

  if (header) {
    header.querySelector('.version')?.remove();
    let actions = header.querySelector('.header-actions');
    if (!actions) {
      actions = document.createElement('div');
      actions.className = 'header-actions';
      header.append(actions);
    }
    for (const node of [
      header.querySelector('[data-harlord-telegram]'),
      header.querySelector('[data-source-code]'),
      header.querySelector('[data-notifications]'),
      header.querySelector('#language')
    ])
      if (node) actions.append(node);
    initNotifications(actions);
  }

  initViewportLayout();
  for (const element of document.querySelectorAll('[data-harlord-credit]')) {
    element.textContent = 'Powered by Harlord';
    element.href = HARLORD_URL;
    element.target = '_blank';
    element.rel = 'noopener noreferrer';
  }
}
if (typeof document !== 'undefined') applyBranding();
