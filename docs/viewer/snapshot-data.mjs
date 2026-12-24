export function normalizeSnapshot(data) {
  const rows = data.skinning ?? data.skin;
  const skinning = Array.isArray(rows)
    ? rows.map(row => (Array.isArray(row) ? row : (row?.joints ?? []).map((name, i) => [name, row.weights?.[i] ?? 0])))
    : undefined;
  if (skinning?.some(row => row.some(([name, weight]) => name && weight > 0)))
    return { ...data, skinning, skin: skinning };
  // Some snapshots name the hitbox a point sits on instead of bone weights
  // (Anti-Mage's offhand Basher). A hitbox is called after its bone.
  const boxes = Array.isArray(data.hitbox) && data.hitbox.length === data.position?.length ? data.hitbox : [];
  if (boxes.length && boxes.every(name => typeof name === 'string' && name)) {
    const named = boxes.map(name => [[name, 1]]);
    return { ...data, skinning: named, skin: named, byHitbox: true };
  }
  return { ...data, ...(skinning ? { skinning, skin: skinning } : {}) };
}
