import { readFile } from 'node:fs/promises';
import test from 'node:test';
import assert from 'node:assert/strict';
import { eyePoints, ownColor, takesEyes } from '../public/particles/courier-eyes.mjs';
import { enableDarkBlend, forceParticleColor } from '../public/particles/recolor.mjs';
import { effectSource, SceneSource } from '../public/viewer/scene-source.mjs';
const fixture = () => ({
  m_Renderers: [
    {
      _class: 'C_OP_RenderSprites',
      m_flAddSelfAmount: 2,
      m_vecColorScale: { m_nType: 'PVEC_TYPE_LITERAL_COLOR', m_LiteralColor: [229, 54, 0] }
    }
  ],
  m_Initializers: [
    { _class: 'C_INIT_RandomColor', m_ColorMax: [255, 90, 0, 117] },
    { _class: 'C_INIT_RemapCPtoVector', m_nFieldOutput: 6, m_nCPInput: 15, m_vOutputMax: [1, 1, 1] }
  ],
  m_Operators: [
    { _class: 'C_OP_LerpVector', m_nFieldOutput: 6, m_vecOutput: [1, 0.1, 0.1] },
    { _class: 'C_INIT_InitialVelocityNoise', m_vecOutputMax: [120, 120, 0] },
    { _class: 'C_OP_SetVec', m_InputValue: { m_nType: 'PVEC_TYPE_LITERAL_COLOR', m_LiteralColor: [255, 60, 0] } }
  ]
});
test('recolor covers renderer tint, default random minimum, later vector operations and prismatic CPs', () => {
  const def = forceParticleColor(fixture(), [0, 203, 10]);
  assert.deepEqual(def.m_Renderers[0].m_vecColorScale.m_LiteralColor, [0, 203, 10]);
  assert.equal(def.m_Renderers[0].m_flAddSelfAmount, 0);
  assert.equal(def.m_Renderers[0].m_bStudioRecolor, true);
  assert.deepEqual(def.m_Initializers[0].m_ColorMin, [0, 203, 10, 255]);
  assert.deepEqual(def.m_Initializers[0].m_ColorMax, [0, 203, 10, 117]);
  assert.deepEqual(def.m_Initializers[1].m_vOutputMin, [0, 203 / 255, 10 / 255]);
  assert.deepEqual(def.m_Operators[0].m_vecOutput, [0, 203 / 255, 10 / 255]);
  assert.deepEqual(def.m_Operators[1].m_vecOutputMax, [120, 120, 0]);
  assert.deepEqual(def.m_Operators[2].m_InputValue.m_LiteralColor, [0, 203, 10]);
});
test('only colored effect copies receive neutral sprite textures and changed renderer settings', () => {
  const original = fixture(),
    packet = { root: 'a.vpcf', definitions: { 'a.vpcf_c': original } },
    data = effectSource(new SceneSource(), [{ packet, color: [0, 203 / 255, 10 / 255] }, { packet }]);
  assert.equal(data.systems['studio/0/a'].m_Renderers[0].m_bStudioRecolor, true);
  assert.equal(data.systems['studio/1/a'].m_Renderers[0].m_bStudioRecolor, undefined);
  assert.deepEqual(original.m_Renderers[0].m_vecColorScale.m_LiteralColor, [229, 54, 0]);
});

test('arcana RGB overrides late colors through the same explicit recolor path', () => {
  const packet = { root: 'a.vpcf', arcanaRgb: true, definitions: { 'a.vpcf_c': fixture() } },
    data = effectSource(new SceneSource(), [{ packet, color: [0, 1, 0] }]);
  assert.equal(data.systems['studio/0/a'].m_Renderers[0].m_bStudioRecolor, true);
  assert.equal(data.systems['studio/0/a'].m_Renderers[0].m_flAddSelfAmount, 0);
  assert.deepEqual(data.systems['studio/0/a'].m_Initializers[1].m_vOutputMin, [0, 1, 0]);
  assert.equal(packet.definitions['a.vpcf_c'].m_Renderers[0].m_flAddSelfAmount, 2);
});

test('black sprites darken the background in both recolor preview paths', () => {
  const original = fixture();
  original.m_Renderers[0].m_nOutputBlendMode = 'PARTICLE_OUTPUT_BLEND_MODE_ADD';
  original.m_Renderers[0].m_vecTexturesInput = [
    { m_hTexture: 'materials/particle/blueflare1.vtex' },
    { m_nTextureChannels: 'SPRITECARD_TEXTURE_CHANNEL_MIX_A' }
  ];
  const packet = { root: 'a.vpcf', definitions: { 'a.vpcf_c': original } };
  const data = effectSource(new SceneSource(), [
    { packet, color: [0, 0, 0] },
    { packet: { ...packet, arcanaRgb: true }, color: [0, 0, 0] },
    { packet }
  ]);
  for (const key of ['studio/0/a', 'studio/1/a']) {
    const renderer = data.systems[key].m_Renderers[0];
    assert.equal(renderer.m_nOutputBlendMode, undefined);
    assert.equal(renderer.m_flAddSelfAmount, 0);
    assert.equal(renderer.m_vecTexturesInput[0].m_nTextureChannels, 'SPRITECARD_TEXTURE_CHANNEL_MIX_A_RGBALPHA');
    assert.equal(renderer.m_vecTexturesInput[1].m_nTextureChannels, 'SPRITECARD_TEXTURE_CHANNEL_MIX_A');
    // Dense enough to read: a stronger alpha, and the card laid twice.
    assert.equal(renderer.m_flAlphaScale, 2.5);
    assert.deepEqual(data.systems[key].m_Renderers[1], renderer);
  }
  assert.equal(data.systems['studio/2/a'].m_Renderers[0].m_nOutputBlendMode, 'PARTICLE_OUTPUT_BLEND_MODE_ADD');
  assert.equal(data.systems['studio/2/a'].m_Renderers.length, 1);
});

test('dark grey covers, brighter colours keep glowing, authored smoke only gets denser', () => {
  const root = (mode, alpha) => ({
    m_Renderers: [
      {
        _class: 'C_OP_RenderSprites',
        ...(mode ? { m_nOutputBlendMode: 'PARTICLE_OUTPUT_BLEND_MODE_' + mode } : {}),
        ...(alpha === undefined ? {} : { m_flAlphaScale: alpha })
      }
    ]
  });
  for (const mode of ['ADD', 'HALF_BLEND_ADD', 'LIGHTEN']) {
    const def = root(mode);
    enableDarkBlend(def, [40, 40, 44]);
    assert.equal(def.m_Renderers[0].m_nOutputBlendMode, undefined);
    assert.equal(def.m_Renderers.length, 2);
  }
  const bright = root('ADD');
  enableDarkBlend(bright, [90, 90, 90]);
  assert.deepEqual(bright, root('ADD'));
  const smoke = root(null, { m_nType: 'PF_TYPE_LITERAL', m_flLiteralValue: 2 });
  enableDarkBlend(smoke, [0, 0, 0]);
  assert.equal(smoke.m_Renderers.length, 1);
  assert.equal(smoke.m_Renderers[0].m_flAlphaScale.m_flLiteralValue, 3.6);
});

test('a texture shaped by its alpha keeps it, and the patcher holds the same list', async () => {
  const texture = path => ({
    m_Renderers: [
      {
        _class: 'C_OP_RenderSprites',
        m_nOutputBlendMode: 'PARTICLE_OUTPUT_BLEND_MODE_ADD',
        m_vecTexturesInput: [{ m_hTexture: path }]
      }
    ]
  });
  for (const [path, channels] of [
    [undefined, undefined],
    ['materials/particle/softglow_tra.vtex', undefined],
    ['studio/3/materials/particle/softglow_tra.vtex', undefined],
    ['materials/particle/blueflare1.vtex', 'SPRITECARD_TEXTURE_CHANNEL_MIX_A_RGBALPHA']
  ]) {
    const def = texture(path);
    enableDarkBlend(def, [0, 0, 0]);
    assert.equal(def.m_Renderers[0].m_vecTexturesInput[0].m_nTextureChannels, channels, path);
  }
  const steam = texture('materials/particle/smoke/steam/steam.vtex'),
    flare = texture('materials/particle/particle_flares/aircraft_white.vtex');
  steam.m_Renderers[0].m_vecTexturesInput[0].m_nTextureChannels = 'SPRITECARD_TEXTURE_CHANNEL_MIX_RGB';
  flare.m_Renderers[0].m_flOverbrightFactor = { m_nType: 'PF_TYPE_LITERAL', m_flLiteralValue: 5 };
  for (const def of [steam, flare]) enableDarkBlend(def, [0, 0, 0]);
  assert.equal(
    steam.m_Renderers[0].m_vecTexturesInput[0].m_nTextureChannels,
    'SPRITECARD_TEXTURE_CHANNEL_MIX_RGBA',
    'a card cut out by its alpha must not show whole'
  );
  assert.equal(steam.m_Renderers.length, 2);
  assert.equal(flare.m_Renderers.length, 5, 'a faint shape taken from brightness comes in layers');
  const packed = async file =>
    (await readFile(new URL('../' + file, import.meta.url), 'utf8')).match(
      /[Pp](?:acked|ACKED) = ['"]([0-9a-f]+)['"]/
    )[1];
  assert.equal(await packed('patcher/ShapedAlpha.cs'), await packed('public/particles/shaped-alpha.mjs'));
});

test('eye gems sit in the eyes of the hero, and the Roshan effects leave their eye branch out', () => {
  const roshan = 'particles/econ/courier/courier_platinum_roshan/platinum_roshan_',
    glow = 'particles/econ/courier/courier_eye_glow_02/courier_eye_glow_02',
    system = (root, children, names, heroId) => {
      const scene = new SceneSource(),
        drivers = ['l', 'r'].map(eye => ({ m_attachmentName: 'attach_eye_' + eye }));
      if (heroId) scene.manifest.id = heroId;
      scene.manifest.attachments.hero = Object.fromEntries(names.map(n => [n, {}]));
      const definition = {
          ...fixture(),
          m_Children: children.map(m_ChildRef => ({ m_ChildRef })),
          m_controlPointConfigurations: [{ m_drivers: drivers }]
        },
        packet = { root: root + '.vpcf', definitions: { [root + '.vpcf_c']: definition } };
      const source = effectSource(scene, [{ packet, scope: 'hero' }]);
      return source.effects.length ? source.systems['studio/0/' + root] : null;
    },
    points = system => system.m_controlPointConfigurations[0].m_drivers.map(d => d.m_attachmentName);
  const body = system(roshan + 'ambient', [roshan + 'ambient_b.vpcf', roshan + 'eyes.vpcf'], ['attach_eye_l']);
  assert.equal(body.m_Children.length, 1);
  assert.match(body.m_Children[0].m_ChildRef, /ambient_b/);
  assert.deepEqual(points(system(glow, [], ['attach_eyeL', 'attach_eyeR'])), ['attach_eyeL', 'attach_eyeR']);
  assert.deepEqual(points(system(glow, [], ['attach_eyes'])), ['attach_eyes', 'attach_eyes']);
  assert.equal(eyePoints(['attach_hitloc']), null);
  assert.ok(takesEyes('particles/econ/courier/courier_trail_int_2012/courier_trail_international_2012.vpcf'));
  assert.ok(ownColor(glow + '.vpcf') && !ownColor(roshan + 'ambient.vpcf'));
  assert.equal(system(glow, [], ['attach_hitloc'], 'bane'), null);
  assert.deepEqual(points(system(glow, [], ['attach_hitloc'], 'juggernaut')), ['harlord_eye_l', 'harlord_eye_r']);
});
