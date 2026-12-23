import fs from 'node:fs';
import { pipeline } from 'node:stream';
// createReadStream().pipe() stops the whole process when the file is gone and
// keeps the file open when the visitor disconnects.
export function pipeFile(res, file) {
  pipeline(fs.createReadStream(file), res, error => {
    if (error && !res.destroyed) res.destroy();
  });
}
// Native tools and Node name files by their full path.
export function withoutServerPaths(text) {
  return text.replace(/(?<![A-Za-z])[A-Za-z]:[\\/]+(?:[^\\/:*?"<>|\r\n]+[\\/]+)*/g, '');
}
export function publicData(data) {
  if (!data || typeof data !== 'object' || Array.isArray(data)) return data;
  const clean = value =>
    typeof value === 'string' ? withoutServerPaths(value) : Array.isArray(value) ? value.map(clean) : value;
  const result = { ...data };
  for (const key of ['error', 'warnings', 'log']) if (result[key]) result[key] = clean(result[key]);
  return result;
}
const MAX_PENDING_BYTES = 192 * 1024 * 1024;
let pendingBytes = 0;
export async function readJsonBody(req, maxBytes = 16384, budget = MAX_PENDING_BYTES) {
  const chunks = [];
  let bytes = 0;
  try {
    for await (const chunk of req) {
      bytes += chunk.length;
      pendingBytes += chunk.length;
      if (bytes > maxBytes) throw Error('Слишком большой запрос');
      if (pendingBytes > budget)
        throw Object.assign(Error('Сервер занят, повторите через минуту'), { statusCode: 503, retryAfter: 30 });
      chunks.push(chunk);
    }
    return JSON.parse(Buffer.concat(chunks).toString('utf8') || '{}');
  } finally {
    pendingBytes -= bytes;
  }
}
