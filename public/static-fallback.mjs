// The site without a service worker: private windows, browsers that switch them off and in-app
// browsers refuse to register one, and a forced reload leaves the page without a controller.
// The same static-worker.mjs then runs inside the page, and the page's own requests go through it.
const IMAGE_ROUTE = /^\/(api|images)\//;

/** Runs the worker's source with a stand-in for its global scope. Answers null for requests it leaves alone. */
export function createPageWorker(source, { scope, fetcher }) {
  const handlers = {};
  const self = {
    registration: { scope },
    clients: { claim: async () => {} },
    skipWaiting: async () => {},
    addEventListener: (name, handler) => (handlers[name] = handler)
  };
  new Function('self', 'fetch', source)(self, fetcher);
  return {
    configure: config => handlers.message({ data: { type: 'des-config', config }, ports: [] }),
    request(request) {
      let answer = null;
      handlers.fetch({ request, respondWith: value => (answer = value), waitUntil: () => {} });
      return answer;
    }
  };
}

/** Sends the page's fetches and pictures through the worker. */
export function installPageWorker(worker, view = globalThis) {
  const { document } = view,
    nativeFetch = view.fetch.bind(view),
    home = new URL(document.baseURI).origin;
  view.fetch = (input, init) => {
    const url = new URL(typeof input === 'object' && 'url' in input ? input.url : input, document.baseURI);
    if (url.origin !== home) return nativeFetch(input, init);
    const request = new view.Request(typeof input === 'object' && 'url' in input ? input : url, init);
    return worker.request(request) ?? nativeFetch(input, init);
  };
  // Pictures: the address is swapped for a blob of the answer. Equal addresses share one blob.
  const blobs = new Map(),
    wanted = new WeakMap(),
    property = Object.getOwnPropertyDescriptor(view.HTMLImageElement.prototype, 'src');
  const load = address => {
    if (!blobs.has(address))
      blobs.set(
        address,
        Promise.resolve(worker.request(new view.Request(address)))
          .then(response => {
            if (!response?.ok) throw Error('Picture unavailable');
            return response.blob();
          })
          .then(blob => view.URL.createObjectURL(blob))
          .catch(error => {
            blobs.delete(address);
            throw error;
          })
      );
    return blobs.get(address);
  };
  const route = value => {
    const url = new URL(String(value), document.baseURI);
    return url.origin === home && IMAGE_ROUTE.test(url.pathname) ? url.href : null;
  };
  const show = (image, address) => {
    if (wanted.get(image) === address) return;
    wanted.set(image, address);
    load(address).then(
      blob => wanted.get(image) === address && property.set.call(image, blob),
      () => {
        if (wanted.get(image) !== address) return;
        wanted.delete(image);
        image.dispatchEvent(new view.Event('error'));
      }
    );
  };
  Object.defineProperty(view.HTMLImageElement.prototype, 'src', {
    ...property,
    set(value) {
      const address = route(value);
      if (address) return show(this, address);
      wanted.delete(this);
      property.set.call(this, value);
    }
  });
  // Pictures written as HTML never pass the setter.
  const scan = node => {
    if (node.nodeType !== 1) return;
    for (const image of [...(node.matches('img') ? [node] : []), ...node.querySelectorAll('img')]) {
      const value = image.getAttribute('src'),
        address = value && route(value);
      if (address) show(image, address);
    }
  };
  new view.MutationObserver(changes => {
    for (const change of changes)
      if (change.type === 'attributes') scan(change.target);
      else change.addedNodes.forEach(scan);
  }).observe(document.documentElement, { subtree: true, childList: true, attributes: true, attributeFilter: ['src'] });
  scan(document.documentElement);
  // The browser's own try at such an address fails before the blob is there: that is no failed picture.
  document.addEventListener(
    'error',
    event => {
      if (event.isTrusted && event.target instanceof view.HTMLImageElement && wanted.has(event.target))
        event.stopImmediatePropagation();
    },
    true
  );
}

export async function startPageWorker(config, view = globalThis) {
  const response = await view.fetch(new URL('./static-worker.mjs', import.meta.url), { cache: 'no-cache' });
  if (!response.ok) throw Error('static-worker.mjs unavailable');
  const worker = createPageWorker(await response.text(), {
    scope: new URL('./', view.document.baseURI).href,
    fetcher: view.fetch.bind(view)
  });
  worker.configure(config);
  installPageWorker(worker, view);
}
