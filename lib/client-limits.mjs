import net from 'node:net';
// The widget key is public and Origin is easy to forge outside a browser, so a
// session says nothing about who is asking. These limits belong to one visitor.
export const DEFAULT_CLIENT_LIMITS = {
  login: { count: 10, seconds: 600 },
  session: { count: 120, seconds: 600 },
  build: { count: 20, seconds: 600 },
  heavy: { count: 240, seconds: 60 },
  statistics: { count: 120, seconds: 600 },
  request: { count: 3000, seconds: 60 },
  activeBuilds: 3
};
const MAX_CLIENTS = 50_000;
const loopback = address => /^(127\.|::1$|::ffff:127\.)/.test(address ?? '');
// The header is trusted only when the proxy itself set it, on a loopback connection. Without it there is nothing to
// tell visitors apart: another proxy must not lock everybody out at once.
export function clientAddress(req) {
  const remote = req.socket?.remoteAddress,
    value = loopback(remote) ? req.headers['cf-connecting-ip'] : remote;
  if (typeof value !== 'string') return null;
  const mapped = /^::ffff:(\d+\.\d+\.\d+\.\d+)$/i.exec(value)?.[1] ?? value;
  if (net.isIPv4(mapped)) return mapped;
  if (!net.isIPv6(mapped)) return null;
  // One IPv6 household owns a whole /64.
  const [head, tail] = mapped.split('%')[0].toLowerCase().split('::'),
    left = head ? head.split(':') : [],
    right = tail ? tail.split(':') : [],
    full =
      tail === undefined ? left : [...left, ...Array(Math.max(0, 8 - left.length - right.length)).fill('0'), ...right];
  return (
    full
      .slice(0, 4)
      .map(part => parseInt(part, 16).toString(16))
      .join(':') + '::/64'
  );
}
export function requestKind(method, pathname) {
  if (method === 'OPTIONS') return null;
  if (pathname === '/api/admin/login' || /^\/api\/tester\/auth\/(login|callback)$/.test(pathname)) return 'login';
  if (method === 'POST') {
    if (pathname === '/api/widget/session') return 'session';
    if (pathname === '/api/build' || pathname === '/api/recolor/build') return 'build';
    if (pathname === '/api/visit' || pathname === '/api/preview-view') return 'statistics';
    if (/^\/api\/(inspect|preview|model-metadata|recolor\/.+)$/.test(pathname)) return 'heavy';
  }
  if (/^\/api\/previews\/[a-f0-9]{32}\/diagnostics$/.test(pathname)) return 'heavy';
  return 'request';
}
export class ClientLimits {
  constructor(limits = {}, now = Date.now) {
    this.limits = { ...DEFAULT_CLIENT_LIMITS, ...limits };
    this.now = now;
    this.windows = new Map();
    this.builds = new Map();
  }
  take(client, kind) {
    if (!client || !kind) return;
    const { count, seconds } = this.limits[kind],
      now = this.now(),
      key = kind + ' ' + client;
    let window = this.windows.get(key);
    if (!window || window.ends <= now) {
      if (this.windows.size >= MAX_CLIENTS) this.prune(now);
      window = { used: 0, ends: now + seconds * 1000 };
      this.windows.delete(key);
      this.windows.set(key, window);
    }
    if (window.used >= count) throw limited('Слишком много запросов. Подождите немного', window.ends - now);
    window.used++;
  }
  prune(now) {
    for (const [key, window] of this.windows) if (window.ends <= now) this.windows.delete(key);
    while (this.windows.size >= MAX_CLIENTS) this.windows.delete(this.windows.keys().next().value);
  }
  // A visitor waits for their own builds instead of filling the common queue.
  checkBuilds(client) {
    if (!client) return;
    const active = (this.builds.get(client) ?? []).filter(job => !['ready', 'error'].includes(job.status));
    if (active.length) this.builds.set(client, active);
    else this.builds.delete(client);
    if (active.length >= this.limits.activeBuilds) throw limited('Дождитесь окончания предыдущих сборок', 15_000);
  }
  trackBuild(client, job) {
    if (!client) return job;
    if (this.builds.size >= MAX_CLIENTS) this.builds.delete(this.builds.keys().next().value);
    this.builds.set(client, [...(this.builds.get(client) ?? []), job]);
    return job;
  }
}
function limited(message, wait) {
  return Object.assign(new Error(message), {
    statusCode: 429,
    code: 'RATE_LIMIT',
    retryAfter: Math.max(1, Math.ceil(wait / 1000))
  });
}
