import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { emptyImage, nativeMaterial } from '../public/viewer/native-material.mjs';
import { assembleStaticPreview } from '../public/static-preview.mjs';

const vmat = {
  ShaderName: 'hero.vfx',
  IntParams: { F_DETAIL: 2, F_SPECULAR_CUBE_MAP: 1, F_MASK_CUBE_MAP_BY_METALNESS: 1 },
  FloatParams: { g_flSpecularScale: 3, g_flSpecularExponent: 40, g_flCubeMapScalar: 0.5 },
  VectorParams: { g_vRimLightColor: [1, 0.5, 0.25, 0] },
  TextureParams: {
    g_tCubeMap: 'materials/env/default_cube_pfm_1f1d8ea7.vtex',
    g_tFresnelWarp: 'materials/default/default_fresnelwarprim_tga_d9279d65.vtex',
    g_tDiffuseWarp: 'materials/default/ramp_tga_1.vtex'
  }
};
test('a published model gives its own material settings without the server', () => {
  const { descriptor, textures } = nativeMaterial(vmat);
  assert.equal(descriptor.detailMode, 2);
  assert.equal(descriptor.specScale, 3);
  assert.equal(descriptor.specExponent, 40);
  assert.equal(descriptor.cubeByMetalness, true);
  assert.deepEqual(descriptor.rimColor, [1, 0.5, 0.25]);
  // the ramp is there, but the shader does not take it unless its switch is on
  assert.deepEqual(textures, {
    cube: 'default_cube_pfm_1f1d8ea7',
    fresnel: 'default_fresnelwarprim_tga_d9279d65',
    diffuseWarp: null
  });
  assert.equal(nativeMaterial({ ...vmat, ShaderName: 'spritecard.vfx' }), null);
  assert.equal(nativeMaterial(undefined), null);
});
test('a texture name never leaves the folder of shared textures', () => {
  const at = name => nativeMaterial({ ...vmat, TextureParams: { g_tFresnelWarp: name } }).textures.fresnel;
  assert.equal(at('materials/a b.vtex'), null);
  assert.equal(at(undefined), null);
});
test('the usual lighting ramp is published with the site', () => {
  assert.ok(
    fs.existsSync(
      new URL('../public/viewer/assets/materials/default_fresnelwarprim_tga_d9279d65.webp', import.meta.url)
    )
  );
});
test('an emptied WebP normal map is told from a drawn one', () => {
  assert.equal(emptyImage('image/webp', 44), true);
  assert.equal(emptyImage('image/webp', 90000), false);
  assert.equal(emptyImage('image/png', 44), false);
});
test('a hero published without his own gear alone is still shown (Morphling)', async () => {
  const body = { role: 'hero', key: 'body' },
    recipes = {
      items: {
        a: { slot: 'arms', complexMerge: true, parts: [{ role: 'hero', key: 'baked' }, { role: 'item', key: 'a' }] },
        b: { slot: 'back', complexMerge: true, parts: [body, { role: 'item', key: 'b' }] },
        c: { slot: 'head', complexMerge: true, parts: [body, { role: 'item', key: 'c' }] }
      }
    },
    job = await assembleStaticPreview(
      { selections: [{ heroId: 'morphling', itemId: null, slot: 'arms' }] },
      { heroes: [{ id: 'morphling', items: [] }], effects: [] },
      { heroes: { morphling: 'm.json' }, effects: {} },
      async () => recipes
    );
  assert.deepEqual(
    job.parts.map(p => p.key),
    ['body']
  );
});
