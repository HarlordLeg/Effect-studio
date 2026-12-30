import fs from 'node:fs';
import path from 'node:path';
import { digest } from './project-service.mjs';
import { editorDependencies } from './resource-pipeline.mjs';
const plain = n => n.replace(/_c$/, '');
export const paintsEffect = r => r.path.endsWith('.vpcf_c') && r.edits.some(e => e.op === 'color');
// The game multiplies the chosen colour by the texture, so a yellow flare never
// turns blue. The preview reads such textures as grey; the build gives the
// painted effects grey copies. The game's own files are shared and stay as is.
// Replaces the particles that need it in `files` and returns the new textures.
export async function neutralEffectTextures(builder, files, names, parent) {
  // Each item of a build has its own folder: an output left by another one is not a result.
  const dir = fs.mkdtempSync(path.join(parent, 'neutral-'));
  const paths = {},
    requests = [],
    textures = new Map();
  let index = 0;
  const add = (name, bytes, output) => {
    const file = path.join(dir, String(index++)),
      request = {
        input: file + path.extname(name),
        output: file + '-out' + path.extname(name),
        name: plain(name),
        target: output
      };
    fs.writeFileSync(request.input, bytes);
    requests.push(request);
  };
  for (const name of names) {
    const found = editorDependencies(files.get(name)).filter(n => n.endsWith('.vtex_c'));
    if (!found.length) continue;
    add(name, files.get(name), name);
    for (const texture of found) {
      if (textures.has(texture)) continue;
      const bytes = files.get(texture) ?? builder.store.read(texture);
      textures.set(texture, bytes);
      if (!bytes) continue;
      const target = 'harlord/neutral/' + digest(bytes).slice(0, 12) + '/' + texture;
      paths[plain(texture)] = plain(target);
      add(texture, bytes, target);
    }
  }
  const added = new Map();
  if (!Object.keys(paths).length) return added;
  const manifest = path.join(dir, 'neutral-textures.json');
  fs.writeFileSync(
    manifest,
    JSON.stringify({ paths, files: requests.map(({ target, ...file }) => file), neutralTextures: true })
  );
  await builder.run(path.resolve(builder.root, builder.config.patcher), ['--relocate', manifest], {
    cwd: builder.root,
    timeout: 240000
  });
  for (const { output, target } of requests) {
    if (!fs.existsSync(output)) continue;
    const bytes = fs.readFileSync(output);
    if (target.endsWith('.vpcf_c')) files.set(target, bytes);
    else added.set(target, bytes);
  }
  return added;
}
