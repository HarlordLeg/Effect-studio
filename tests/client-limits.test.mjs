import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';
import { Readable } from 'node:stream';
import { ClientLimits, clientAddress, requestKind } from '../lib/client-limits.mjs';
import { pipeFile, publicData, readJsonBody } from '../lib/safe-response.mjs';
import { ProcessGate } from '../lib/process-gate.mjs';
import { AdminAuth } from '../lib/admin.mjs';
import { startServer } from '../server.mjs';

const request = (remoteAddress, headers = {}) => ({ socket: { remoteAddress }, headers });
test('visitors are told apart by the tunnel header only on a loopback connection', () => {
  assert.equal(clientAddress(request('127.0.0.1', { 'cf-connecting-ip': '1.2.3.4' })), '1.2.3.4');
  assert.equal(clientAddress(request('9.9.9.9', { 'cf-connecting-ip': '1.2.3.4' })), '9.9.9.9');
  assert.equal(clientAddress(request('127.0.0.1')), null);
  assert.equal(clientAddress(request('::1', { 'cf-connecting-ip': 'nonsense' })), null);
  const v6 = value => clientAddress(request('::1', { 'cf-connecting-ip': value }));
  assert.equal(v6('2001:db8:1:2::5'), v6('2001:0db8:1:2:ffff:1:2:3'));
  assert.notEqual(v6('2001:db8:1:2::5'), v6('2001:db8:1:3::5'));
});
test('a visitor who used up a limit waits, others do not', () => {
  let now = 0;
  const limits = new ClientLimits({ build: { count: 2, seconds: 60 } }, () => now);
  limits.take('a', 'build');
  limits.take('a', 'build');
  assert.throws(
    () => limits.take('a', 'build'),
    e => e.statusCode === 429 && e.retryAfter === 60
  );
  limits.take('b', 'build');
  now = 60_000;
  limits.take('a', 'build');
  for (let i = 0; i < 10; i++) limits.take(null, 'build');
});
test('unfinished builds are limited per visitor and released when they end', () => {
  const limits = new ClientLimits({ activeBuilds: 2 }),
    jobs = [{ status: 'queued' }, { status: 'building' }];
  for (const job of jobs) limits.trackBuild('a', job);
  assert.throws(() => limits.checkBuilds('a'), /Дождитесь/);
  limits.checkBuilds('b');
  jobs[0].status = 'error';
  limits.checkBuilds('a');
});
test('expensive routes are recognised', () => {
  assert.equal(requestKind('POST', '/api/build'), 'build');
  assert.equal(requestKind('POST', '/api/recolor/build'), 'build');
  assert.equal(requestKind('POST', '/api/recolor/editor/texture'), 'heavy');
  assert.equal(requestKind('POST', '/api/admin/login'), 'login');
  assert.equal(requestKind('GET', '/api/build'), 'request');
  assert.equal(requestKind('OPTIONS', '/api/build'), null);
});
test('messages keep file names but not folders', () => {
  const data = publicData({
    error: 'CRC: C:\\Program Files (x86)\\Steam\\dota\\pak01_dir.vpk; at file:///D:/App/lib/build.mjs:10',
    warnings: ['D:\\App\\data\\x.json'],
    link: 'https://example.com/a/b'
  });
  assert.equal(data.error, 'CRC: pak01_dir.vpk; at file:///build.mjs:10');
  assert.deepEqual(data.warnings, ['x.json']);
  assert.equal(data.link, 'https://example.com/a/b');
  assert.equal(publicData({ error: 'see https://example.com/a/b' }).error, 'see https://example.com/a/b');
});
test('large bodies in progress share one memory budget and give it back', async () => {
  const body = () => Readable.from([Buffer.from('{"a":'), Buffer.from('1}')]);
  await assert.rejects(readJsonBody(body(), 100, 6), e => e.statusCode === 503);
  assert.deepEqual(await readJsonBody(body(), 100, 7), { a: 1 });
  await assert.rejects(readJsonBody(body(), 3), /Слишком большой/);
});
test('native programs run a few at a time and the queue has an end', async () => {
  const gate = new ProcessGate(2, 1);
  let running = 0,
    most = 0;
  const release = [];
  const work = () =>
    gate.run(async () => {
      most = Math.max(most, ++running);
      await new Promise(resolve => release.push(resolve));
      running--;
    });
  const jobs = [work(), work(), work()];
  await assert.rejects(work(), e => e.statusCode === 503);
  while (release.length < 2) await new Promise(setImmediate);
  release.splice(0).forEach(f => f());
  while (!release.length) await new Promise(setImmediate);
  release[0]();
  await Promise.all(jobs);
  assert.equal(most, 2);
  assert.equal(gate.active, 0);
});
test('a file that disappeared closes one response, not the server', async () => {
  const server = http.createServer((req, res) => {
    res.writeHead(200);
    pipeFile(res, path.join(os.tmpdir(), 'no-such-file-for-the-test'));
  });
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  try {
    const url = 'http://127.0.0.1:' + server.address().port;
    await assert.rejects(fetch(url).then(r => r.text()));
    await assert.rejects(fetch(url).then(r => r.text()));
  } finally {
    server.closeAllConnections();
    server.close();
  }
});
test('guessing the admin password does not lock the owner out', async () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'studio-login-'));
  try {
    const admin = new AdminAuth(root);
    for (let i = 0; i < 10; i++) await assert.rejects(admin.login('x', 'y', '6.6.6.6'), /не настроен/);
    await assert.rejects(admin.login('x', 'y', '6.6.6.6'), /Слишком много попыток/);
    await assert.rejects(admin.login('x', 'y', '1.1.1.1'), /не настроен/);
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});
test('the server answers 429 readable by the site, per visitor', async () => {
  const { server, url } = await startServer({ port: 0 });
  const login = ip =>
    fetch(url + '/api/admin/login', { method: 'POST', body: '{}', headers: { 'cf-connecting-ip': ip } });
  try {
    for (let i = 0; i < 10; i++) assert.equal((await login('6.6.6.6')).status, 401);
    const blocked = await login('6.6.6.6');
    assert.equal(blocked.status, 429);
    assert.equal(blocked.headers.get('access-control-allow-origin'), '*');
    assert.ok(Number(blocked.headers.get('retry-after')) > 0);
    assert.equal((await login('1.1.1.1')).status, 401);
    assert.equal((await fetch(url + '/api/health')).status, 200);
  } finally {
    await new Promise(resolve => server.close(resolve));
  }
});
