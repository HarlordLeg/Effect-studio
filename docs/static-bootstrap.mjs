import { installNativeDownloads } from './native-download.mjs';
import { startPageWorker } from './static-fallback.mjs';
const deadline = (promise, ms, message) => {
  let timer;
  return Promise.race([
    promise,
    new Promise((_, reject) => (timer = setTimeout(() => reject(Error(message)), ms)))
  ]).finally(() => clearTimeout(timer));
};
async function startServiceWorker(config) {
  const workers = navigator.serviceWorker;
  if (!workers) throw Error('No service worker support');
  await workers.register(new URL('./static-worker.mjs', import.meta.url), {
    type: 'module',
    scope: './',
    updateViaCache: 'none'
  });
  await workers.ready;
  if (!workers.controller)
    await new Promise(resolve => workers.addEventListener('controllerchange', resolve, { once: true }));
  await new Promise(resolve => {
    const channel = new MessageChannel();
    channel.port1.onmessage = resolve;
    workers.controller.postMessage({ type: 'des-config', config }, [channel.port2]);
  });
}
try {
  const response = await deadline(
    fetch('./site-config.json', { cache: 'no-store' }),
    20000,
    'Сайт отвечает слишком долго. Проверьте соединение и обновите страницу.'
  );
  if (!response.ok) throw Error('site-config.json unavailable');
  const config = await response.json();
  // A forced reload never gets a controller, so the wait is short.
  await deadline(startServiceWorker(config), 5000, 'Service worker timed out').catch(error => {
    console.warn('Running without a service worker: ' + error.message);
    return startPageWorker(config);
  });
  installNativeDownloads(config);
  document.addEventListener(
    'keydown',
    event => {
      if (event.ctrlKey && event.shiftKey && event.code === 'KeyA') {
        event.preventDefault();
        event.stopImmediatePropagation();
        location.href = new URL('/admin', config.serverUrl).href;
      }
    },
    true
  );
  document.querySelector('.brand')?.addEventListener(
    'dblclick',
    event => {
      event.preventDefault();
      event.stopImmediatePropagation();
      location.href = new URL('/admin', config.serverUrl).href;
    },
    true
  );
  await Promise.all([import('./branding.mjs'), import('./app.mjs')]);
} catch (error) {
  delete document.documentElement.dataset.appLoading;
  const node = document.getElementById('status') ?? document.body;
  node.hidden = false;
  const { translate } = await import('./i18n.mjs').catch(() => ({ translate: text => text }));
  let language = new URLSearchParams(location.search).get('lang');
  try {
    language ??= localStorage.getItem('des-language');
  } catch {}
  node.textContent = translate(error.message, language ?? 'en');
}
