import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
export function needsWindrunnerFocusFire(choices) {
  return choices.some(
    c => c.hero?.id === 'windrunner' && c.item?.id?.startsWith('arcana:windrunner:') && c.item.slot === 'hero_base'
  );
}
export async function applyWindrunnerFocusFire(builder, choices, files, dir, executable) {
  if (!needsWindrunnerFocusFire(choices)) return false;
  const target = choices.find(c => c.hero?.id === 'windrunner' && c.item.slot === 'hero_base').hero.model,
    bytes = files.get(target);
  if (!bytes) throw Error('Windranger arcana body missing before Focus Fire patch');
  const stock = builder.store.read(target);
  if (!stock) throw Error('Windranger model missing in the installed game: ' + target);
  const caps = JSON.parse((await builder.run(executable, ['--capabilities'], { cwd: builder.root })).trim());
  if (!caps.windrunnerFocusFireV3) throw Error('Patcher lacks windrunnerFocusFireV3; rebuild/update patcher');
  const input = path.join(dir, 'windrunner-focusfire-in.vmdl_c'),
    output = path.join(dir, 'windrunner-focusfire-out.vmdl_c'),
    hero = path.join(dir, 'windrunner-focusfire-hero.vmdl_c'),
    manifest = path.join(dir, 'windrunner-focusfire.json');
  try {
    fs.writeFileSync(input, bytes);
    fs.writeFileSync(hero, stock);
    fs.writeFileSync(
      manifest,
      JSON.stringify({
        input,
        output,
        hero,
        template: fileURLToPath(new URL('./arcana-templates/windrunner-focusfire.vmdl_c', import.meta.url))
      })
    );
    await builder.run(executable, ['--windrunner-focusfire', manifest], { cwd: builder.root });
    const patched = fs.readFileSync(output);
    if (patched.length < 16) throw Error('Invalid Focus Fire patched model');
    files.set(target, patched);
    return true;
  } finally {
    for (const f of [input, output, hero, manifest]) fs.rmSync(f, { force: true });
  }
}
