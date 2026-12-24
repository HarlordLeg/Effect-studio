import { hasShapedAlpha } from './shaped-alpha.mjs';

const rgbAlpha = 'SPRITECARD_TEXTURE_CHANNEL_MIX_A_RGBALPHA';
export function usesRgbAlpha(channels) {
  return (
    channels == null ||
    channels === 'SPRITECARD_TEXTURE_CHANNEL_MIX_RGB' ||
    channels === 'SPRITECARD_TEXTURE_CHANNEL_MIX_RGBA'
  );
}
// A colour this dark gives no light of its own: it has to cover what lies behind it instead.
export const DARK_LIMIT = 48;
const spriteRenderers = ['C_OP_RenderSprites', 'C_OP_RenderTrails', 'C_OP_RenderRopes'],
  glowModes = ['ADD', 'HALF_BLEND_ADD', 'LIGHTEN'].map(mode => 'PARTICLE_OUTPUT_BLEND_MODE_' + mode);
function scaleAlpha(renderer, factor) {
  const old = renderer.m_flAlphaScale;
  if (old == null) renderer.m_flAlphaScale = factor;
  else if (typeof old === 'number') renderer.m_flAlphaScale = old * factor;
  else if (old.m_nType === 'PF_TYPE_LITERAL')
    renderer.m_flAlphaScale = { ...old, m_flLiteralValue: (old.m_flLiteralValue ?? 1) * factor };
}
// The game holds a card's opacity at 1, so past that only more cards make the cover denser.
// A texture's own alpha is dense enough for two. A shape taken from brightness is several times fainter,
// and a glow made louder by m_flOverbrightFactor loses that loudness in black: both come back in layers.
function extraLayers(renderer, glow, ownAlpha) {
  if (ownAlpha) return glow ? 1 : 0;
  const old = renderer.m_flOverbrightFactor,
    bright = Number((typeof old === 'object' ? old?.m_flLiteralValue : old) ?? 1);
  return (glow ? 2 : 1) + Math.min(2, Math.max(0, Math.floor(bright + 0.5) - 1));
}
// The same steps as ParticleRecolor.EnableDarkBlend of the patcher.
export function enableDarkBlend(root, rgb) {
  if (Math.max(...rgb) > DARK_LIMIT) return;
  const layers = [];
  for (const renderer of root.m_Renderers ?? []) {
    if (
      !spriteRenderers.includes(renderer._class) ||
      renderer.m_nOutputBlendMode === 'PARTICLE_OUTPUT_BLEND_MODE_MOD2X'
    )
      continue;
    const glow = glowModes.includes(renderer.m_nOutputBlendMode);
    let ownAlpha = true;
    if (glow) delete renderer.m_nOutputBlendMode;
    if (glow || Object.hasOwn(renderer, 'm_flAddSelfAmount')) {
      for (const texture of renderer.m_vecTexturesInput ?? [])
        if (usesRgbAlpha(texture.m_nTextureChannels)) {
          if (hasShapedAlpha(texture.m_hTexture)) {
            // MIX_RGB leaves the alpha out, and the card would show whole.
            if (texture.m_nTextureChannels) texture.m_nTextureChannels = 'SPRITECARD_TEXTURE_CHANNEL_MIX_RGBA';
            continue;
          }
          texture.m_nTextureChannels = rgbAlpha;
          ownAlpha = false;
        }
    }
    if (Object.hasOwn(renderer, 'm_flAddSelfAmount')) renderer.m_flAddSelfAmount = 0;
    // Glows pile up light out of faint cards. As cover, faint cards leave a grey haze: make them denser.
    scaleAlpha(renderer, glow ? 2.5 : 1.8);
    for (let left = extraLayers(renderer, glow, ownAlpha); left > 0; left--) layers.push(structuredClone(renderer));
  }
  root.m_Renderers?.push(...layers);
}

// Explicit RGB recolor must include later color operators and renderer constants.
export function forceParticleColor(root, rgb) {
  const bytes = old => [...rgb, ...(Array.isArray(old) && old.length > 3 ? [old[3]] : [])],
    vector = (old, scale = null) => rgb.map(c => (c / 255) * (scale ?? Math.max(...old.slice(0, 3).map(Math.abs))));
  const colorKeys = new Set([
      'm_ConstantColor',
      'm_ColorMin',
      'm_ColorMax',
      'm_ColorFade',
      'm_Color',
      'm_LiteralColor'
    ]),
    vectorKeys = new Set([
      'm_vecOutput',
      'm_vecOutputMin',
      'm_vecOutputMax',
      'm_vOutputMin',
      'm_vOutputMax',
      'm_vecMin',
      'm_vecMax'
    ]);
  function visit(node) {
    if (Array.isArray(node)) {
      node.forEach(visit);
      return;
    }
    if (!node || typeof node !== 'object') return;
    const field = node.m_nFieldOutput ?? node.m_nOutputField,
      isColor =
        [6, 22].includes(field) ||
        (typeof field === 'string' && /TINT_RGB|GLOW_RGB/.test(field)) ||
        (field == null && ['C_INIT_InitVec', 'C_OP_SetVec'].includes(node._class));
    for (const [key, value] of Object.entries(node)) {
      if (colorKeys.has(key) && Array.isArray(value) && value.length >= 3) node[key] = bytes(value);
      else if (isColor && vectorKeys.has(key) && Array.isArray(value) && value.length >= 3) node[key] = vector(value);
      else if (isColor && key === 'm_InputValue')
        node[key] = { m_nType: 'PVEC_TYPE_LITERAL_COLOR', m_LiteralColor: [...rgb] };
      else if (key !== 'm_Children') visit(value);
    }
    if (node._class === 'C_INIT_RandomColor') {
      node.m_ColorMin = bytes(node.m_ColorMin ?? [0, 0, 0, 255]);
      node.m_ColorMax = bytes(node.m_ColorMax ?? [0, 0, 0, 255]);
    }
    if (isColor && (node.m_nCPInput === 15 || /RemapCPtoVector$/.test(node._class ?? ''))) {
      node.m_vOutputMin = vector(rgb, 1);
      node.m_vOutputMax = vector(rgb, 1);
      node.m_nSetMethod = 'PARTICLE_SET_REPLACE_VALUE';
      node.m_flOpStrength = { m_nType: 'PF_TYPE_LITERAL', m_flLiteralValue: 1 };
    }
    if (/^C_OP_Render/.test(node._class ?? '') && Object.hasOwn(node, 'm_flAddSelfAmount')) node.m_flAddSelfAmount = 0;
  }
  visit(root);
  root.m_ConstantColor = [...rgb, 255];
  for (const renderer of root.m_Renderers ?? [])
    if (spriteRenderers.includes(renderer._class)) renderer.m_bStudioRecolor = true;
  return root;
}
