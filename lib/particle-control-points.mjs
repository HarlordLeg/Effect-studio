export function previewControlPoints(packet, positions = []) {
  if (!positions.length) return packet;
  const result = structuredClone(packet),
    plain = p => String(p).replace(/_c$/, '');
  const definition = Object.entries(result.definitions ?? {}).find(([name]) => plain(name) === plain(result.root))?.[1];
  if (!definition) return result;
  const sets = (o, point) => o._class === 'C_OP_SetSingleControlPointPosition' && Number(o.m_nCP1 ?? 0) === point;
  const ops = definition.m_PreEmissionOperators ?? [],
    kept = positions.filter(p => p.keepAuthored && ops.some(o => sets(o, p.point)));
  for (const p of kept) ops.find(o => sets(o, p.point)).m_bUseWorldLocation = true;
  const applied = positions.filter(p => !kept.includes(p)),
    points = new Set(applied.map(p => p.point));
  definition.m_PreEmissionOperators = [
    ...applied.map(p => ({
      _class: 'C_OP_SetSingleControlPointPosition',
      m_nCP1: p.point,
      m_vecCP1Pos: [...p.position],
      m_bUseWorldLocation: true,
      m_bSetOnce: false
    })),
    ...ops.filter(o => o._class !== 'C_OP_SetSingleControlPointPosition' || !points.has(Number(o.m_nCP1 ?? 0)))
  ];
  return result;
}
