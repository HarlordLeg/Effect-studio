import test from 'node:test';
import assert from 'node:assert/strict';
import { Simulation, Library, THREE } from './helpers/viewer-test-runtime.bundle.mjs';
const near = (a, b, what) => assert.ok(Math.abs(a - b) < 1e-3, `${what ?? ''} ${a} is not ${b}`);
const particleNumber = { m_nType: 'PF_TYPE_PARTICLE_NUMBER_NORMALIZED', m_nMapType: 'PF_MAP_TYPE_DIRECT' };
function run(definition, { count = 5, steps = 1, move = null, end = null } = {}) {
  const lib = new Library({ systems: {}, textures: {}, snapshots: {}, url: p => p });
  const sim = new Simulation(
    {
      m_nBehaviorVersion: 12,
      m_nMaxParticles: 50,
      m_flConstantLifespan: 10,
      m_Emitters: [{ _class: 'C_OP_InstantaneousEmitter', m_nParticlesToEmit: count }],
      ...definition
    },
    lib
  );
  const point = {
    pos: new sim.constants.color.constructor(),
    quat: lib.group.quaternion.clone(),
    matrix() {
      return new THREE.Matrix4().makeTranslation(this.pos.x, this.pos.y, this.pos.z);
    }
  };
  sim.cps.set(0, point);
  if (end) sim.cps.set(3, { ...point, pos: new THREE.Vector3(...end) });
  for (let i = 0; i < steps; i++) {
    move?.(point.pos, i);
    sim.update(0.1);
  }
  assert.deepEqual([...lib.unsupported], []);
  return sim;
}
test('a particle knows its place among those born with it', () => {
  const init = [{ _class: 'C_INIT_InitFloat', m_nOutputField: 3, m_InputValue: particleNumber }];
  assert.deepEqual(
    run({ m_Initializers: init }).particles.map(p => p.radius),
    [0, 0.25, 0.5, 0.75, 1]
  );
  const old = run({ m_Initializers: init, m_nBehaviorVersion: 11 });
  near(old.particles[4].radius, 0.8);
});
test('notched and biased maps, and an angle read in degrees', () => {
  const value = extra => ({ ...particleNumber, ...extra });
  const radius = input =>
    run({ m_Initializers: [{ _class: 'C_INIT_InitFloat', m_nOutputField: 3, m_InputValue: input }] }).particles.map(
      p => p.radius
    );
  assert.deepEqual(
    radius(
      value({
        m_nMapType: 'PF_MAP_TYPE_NOTCHED',
        m_flNotchedRangeMin: 0.2,
        m_flNotchedRangeMax: 0.6,
        m_flNotchedOutputInside: 7,
        m_flNotchedOutputOutside: 2
      })
    ),
    [2, 7, 7, 2, 2]
  );
  const biased = radius(
    value({
      m_nMapType: 'PF_MAP_TYPE_REMAP_BIASED',
      m_flInput0: 0,
      m_flInput1: 1,
      m_flOutput0: 4,
      m_flOutput1: 8,
      m_flBiasParameter: 0
    })
  );
  near(biased[0], 4);
  near(biased[2], 6);
  near(biased[4], 8);
  const turned = run({
    m_Initializers: [
      { _class: 'C_INIT_InitFloat', m_nOutputField: 4, m_InputValue: 90 },
      {
        _class: 'C_INIT_InitFloat',
        m_nOutputField: 3,
        m_InputValue: { m_nType: 'PF_TYPE_PARTICLE_FLOAT', m_nMapType: 'PF_MAP_TYPE_DIRECT', m_nScalarAttribute: 4 }
      }
    ]
  });
  near(turned.particles[0].radius, 90);
});
test('noise stays between its two outputs', () => {
  const sim = run(
    {
      m_Initializers: [{ _class: 'C_INIT_CreateWithinSphereTransform', m_fRadiusMax: 200 }],
      m_Operators: [
        {
          _class: 'C_OP_SetFloat',
          m_nOutputField: 3,
          m_InputValue: {
            m_nType: 'PF_TYPE_PARTICLE_NOISE',
            m_nMapType: 'PF_MAP_TYPE_DIRECT',
            m_flNoiseOutputMin: 2,
            m_flNoiseOutputMax: 3,
            m_flNoiseScale: 1
          }
        }
      ]
    },
    { count: 40, steps: 3 }
  );
  const radii = sim.particles.map(p => p.radius);
  assert.ok(radii.every(r => r >= 2 && r <= 3));
  assert.ok(new Set(radii).size > 10);
});
test('expressions of vectors and scalars write their field', () => {
  const sim = run({
    m_Initializers: [
      {
        _class: 'C_INIT_SetAttributeToScalarExpression',
        m_nExpression: 'SCALAR_EXPRESSION_MUL',
        m_flInput1: 3,
        m_flInput2: 4
      }
    ],
    m_Operators: [
      {
        _class: 'C_OP_SetVectorAttributeToVectorExpression',
        m_nExpression: 'VECTOR_EXPRESSION_CROSSPRODUCT',
        m_vInput1: [1, 0, 0],
        m_vInput2: [0, 5, 0],
        m_bNormalizedOutput: true
      }
    ]
  });
  near(sim.particles[0].radius, 12);
  assert.deepEqual(sim.particles[0].normal.toArray(), [0, 0, 1]);
});
test('the speed of a control point is what it covered in the step', () => {
  const sim = run(
    {
      m_Operators: [
        {
          _class: 'C_OP_SetFloat',
          m_nOutputField: 3,
          m_InputValue: { m_nType: 'PF_TYPE_CONTROL_POINT_SPEED', m_nMapType: 'PF_MAP_TYPE_DIRECT', m_nControlPoint: 0 }
        }
      ]
    },
    { steps: 4, move: pos => (pos.x += 20) }
  );
  near(sim.particles[0].radius, 200);
});
test('hue is turned from the first colour, not from the last frame', () => {
  const turn = steps =>
    run(
      { m_ConstantColor: [255, 0, 0, 255], m_Operators: [{ _class: 'C_OP_ColorAdjustHSL', m_flHueAdjust: 120 }] },
      { steps }
    ).particles[0].color.toArray();
  for (const color of [turn(1), turn(5)]) [0, 1, 0].forEach((v, i) => near(color[i], v));
});
test('a full bias still starts from the first radius', () => {
  const sim = run({
    m_flConstantRadius: 10,
    m_Operators: [{ _class: 'C_OP_InterpolateRadius', m_flBias: 1, m_flStartScale: 0.6 }]
  });
  assert.ok(sim.particles.every(p => p.radius >= 6 && p.radius <= 10));
});
test('a cable is a tube through its particles; without its material it is reported', () => {
  const definition = {
    m_nMaxParticles: 5,
    m_flConstantRadius: 3,
    m_Emitters: [{ _class: 'C_OP_InstantaneousEmitter', m_nParticlesToEmit: 5 }],
    m_Renderers: [{ _class: 'C_OP_RenderCables', m_hMaterial: 'materials/cable.vmat' }]
  };
  const missing = new Library({ systems: {}, textures: {}, snapshots: {}, url: p => p });
  assert.equal(new Simulation(definition, missing).renderers.length, 0);
  assert.ok([...missing.unsupported].some(x => x.startsWith('C_OP_RenderCables')));
});
test('a particle sent to another point lives as long as the way takes', () => {
  const definition = {
    m_Initializers: [
      { _class: 'C_INIT_MoveBetweenPoints', m_flSpeedMin: 20, m_flSpeedMax: 20, m_nEndControlPointNumber: 3 }
    ],
    m_Operators: [{ _class: 'C_OP_BasicMovement' }, { _class: 'C_OP_Decay' }]
  };
  const sim = run(definition, { end: [0, 0, 10], steps: 3 });
  near(sim.particles[0].life, 0.5);
  assert.ok(sim.particles[0].pos.z > 3 && sim.particles[0].pos.z < 7, String(sim.particles[0].pos.z));
  assert.equal(run(definition, { end: [0, 0, 10], steps: 8 }).particles.length, 0);
});
test('a system that keeps a few particles loses the oldest', () => {
  const build = extra => ({
    m_Emitters: [{ _class: 'C_OP_ContinuousEmitter', m_flEmitRate: 40, m_flEmissionDuration: 0 }],
    m_Operators: [{ _class: 'C_OP_DecayMaintainCount', m_nParticlesToMaintain: 6, ...extra }]
  });
  const few = run(build(), { steps: 10 });
  assert.ok(few.particles.length <= 11, String(few.particles.length));
  assert.ok(Math.max(...few.particles.map(p => p.age)) < 0.5);
  const old = run(build({ m_bKillNewest: true }), { steps: 10 });
  assert.ok(Math.max(...old.particles.map(p => p.age)) > 0.5);
});
test('a point slows what comes near it and never throws it away', () => {
  const sim = run(
    {
      m_Initializers: [{ _class: 'C_INIT_VelocityRandom', m_fSpeedMin: 5, m_fSpeedMax: 5 }],
      m_Operators: [
        { _class: 'C_OP_BasicMovement' },
        { _class: 'C_OP_DampenToCP', m_nControlPointNumber: 0, m_flRange: 2.5, m_flScale: 50 }
      ]
    },
    { steps: 20 }
  );
  for (const p of sim.particles) assert.ok(p.pos.length() < 11, String(p.pos.length()));
});
