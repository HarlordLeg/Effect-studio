// The game's own material settings, as the exporter leaves them in a model (extras.vmat). They need no
// server: only the masks the export does not keep whole and the painted detail come from there.
const vector = (value, count, fallback) =>
  Array.isArray(value) && value.length >= count ? value.slice(0, count) : fallback;
const shared = (vmat, name) => {
  const file = String(vmat.TextureParams?.[name] ?? '')
    .split('/')
    .at(-1)
    .replace(/\.vtex(?:_c)?$/, '');
  return /^[\w.-]+$/.test(file) ? file : null;
};

export function nativeMaterial(vmat) {
  if (vmat?.ShaderName !== 'hero.vfx' || !vmat.FloatParams) return null;
  const f = vmat.FloatParams,
    v = vmat.VectorParams ?? {},
    on = name => !!vmat.IntParams?.[name];
  return {
    descriptor: {
      detailMode: vmat.IntParams?.F_DETAIL ?? 0,
      detailBlend: f.g_flDetailBlendFactor ?? 1,
      detailScale: vector(v.g_vDetailTexCoordScale, 2, [1, 1]),
      detailTint: vector(v.g_vDetail1ColorTint, 3, [1, 1, 1]),
      rimColor: vector(v.g_vRimLightColor, 3, [1, 1, 1]),
      rimScale: f.g_flRimLightScale ?? 0,
      specColor: vector(v.g_vSpecularColor, 3, [1, 1, 1]),
      specScale: f.g_flSpecularScale ?? 1,
      specExponent: f.g_flSpecularExponent ?? 16,
      cubeScale: f.g_flCubeMapScalar ?? 1,
      warpSelectsRow: on('g_bDiffuseWarpMaskSelectsWarpTopOrBottom'),
      warpBeforeShadow: on('g_bDiffuseWarpApplyShadowsAfterWarp'),
      cubeByMetalness: on('F_MASK_CUBE_MAP_BY_METALNESS'),
      additive: on('F_ADDITIVE_BLEND'),
      cloak: on('F_ENABLE_CLOAK') ? (f.g_flMaterialCloakFactor ?? 0) : 0
    },
    // Reflections and lighting ramps many materials share, published with the site (assets/materials).
    textures: {
      cube: on('F_SPECULAR_CUBE_MAP') ? shared(vmat, 'g_tCubeMap') : null,
      fresnel: shared(vmat, 'g_tFresnelWarp'),
      diffuseWarp: on('F_DIFFUSE_WARP') ? shared(vmat, 'g_tDiffuseWarp') : null
    }
  };
}

// WebP previews published before 2026-12-24 lost their normal maps: the compression emptied every pixel
// under a zero alpha, which is all of them, and a few bytes are left. Read as normals they turn every surface askew.
export const emptyImage = (mime, length) => mime === 'image/webp' && length < 256;
