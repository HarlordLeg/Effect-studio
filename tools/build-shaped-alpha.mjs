// Writes the list of particle textures whose shape lies in their alpha while their empty part still holds
// some light. A black recolour takes a sprite's shape from its brightness (public/particles/recolor.mjs,
// patcher/ParticleRecolor.cs); on these textures that brightness is a visible square, so they keep their alpha.
//   node tools/build-shaped-alpha.mjs <list.json>     a JSON array of "materials/particle/....vtex"
import { readFile, writeFile } from 'node:fs/promises';
import { textureKey } from '../public/particles/shaped-alpha.mjs';

const names = JSON.parse(await readFile(process.argv[2], 'utf8'));
const packed = [...new Set(names.map(textureKey))].sort().join('');
for (const file of ['public/particles/shaped-alpha.mjs', 'docs/particles/shaped-alpha.mjs']) {
  const source = await readFile(new URL('../public/particles/shaped-alpha.mjs', import.meta.url), 'utf8');
  await writeFile(new URL('../' + file, import.meta.url), source.replace(/PACKED = '[^']*'/, `PACKED = '${packed}'`));
}
const cs = new URL('../patcher/ShapedAlpha.cs', import.meta.url);
const source = await readFile(cs, 'utf8');
await writeFile(cs, source.replace(/Packed =\s*"[^"]*"/, `Packed = "${packed}"`));
console.log(packed.length / 8 + ' textures');
