import fs from 'node:fs';
import path from 'node:path';
import { replacementTarget } from './replacement.mjs';
import { stagedMergeTarget } from './model-merge.mjs';
import { nativeOverrides } from './native-overrides.mjs';
const outputTarget = ({ hero, item }) =>
  item.mergeTarget ? stagedMergeTarget(hero, item) : replacementTarget(hero, item);
// Parts of the stock body that a set covers. The Widow of the Undermount Gloom carries no such rule in the
// game's own data since an update, so the stock blue mouth sticks out from under her head. Only these groups are
// switched: "base_triangle" of the body stays, it holds the hitboxes when the rest of the stock body is hidden.
const broodmother = 'models/heroes/broodmother/broodmother.vmdl_c';
const coveredBody = new Map([
  ['models/items/broodmother/strangling_gloom_head/strangling_gloom_head.vmdl_c', { host: broodmother, group: 'head' }],
  [
    'models/items/broodmother/strangling_gloom_misc/strangling_gloom_misc.vmdl_c',
    { host: broodmother, group: 'sternum' }
  ]
]);
export function modelMeshGroupPlans(choices) {
  const plans = new Map();
  const ensure = choice => {
    const target = outputTarget(choice);
    if (!plans.has(target)) plans.set(target, { target, model: choice.item.model.replace(/_c$/, ''), bodygroups: {} });
    return plans.get(target);
  };
  // This wearable defaults to the economy-controlled empty bodygroup. Lock its
  // authored visible state before the tester merges the selected geometry.
  for (const c of choices) {
    const group =
      c.item.meshGroupName ??
      (['shredder', 'timbersaw'].includes(c.hero.id) &&
      c.item.model === 'models/items/shredder/mad_destructor_armor/mad_destructor_armor.vmdl_c'
        ? 'default_@1_#&mad_destructor_armor'
        : undefined);
    if (group) ensure(c).group = group;
  }
  for (const c of choices)
    for (const entry of (c.item.nativeOverrides ?? nativeOverrides(c.item.visuals)).bodygroups ?? []) {
      // Both the economy source model and its base replacement alias may refer to
      // the same selected body. Never send the wearable's identity for that body.
      const owners = choices.filter(
        row =>
          row.hero.id === c.hero.id &&
          (row.item.model === entry.model || (row.item.slot === 'hero_base' && row.hero.model === entry.model))
      );
      const unique = new Map(owners.map(row => [outputTarget(row), row]));
      // Rules for an unequipped alternate model belong to the game's economy;
      // this pass only edits models explicitly selected in this build.
      if (!unique.size) continue;
      if (unique.size !== 1) throw Error('Bodygroup target is not a single selected model: ' + entry.model);
      const plan = ensure([...unique.values()][0]),
        previous = plan.bodygroups[entry.name];
      if (previous !== undefined && previous !== entry.value)
        throw Error('Conflicting bodygroup selection: ' + entry.name);
      plan.bodygroups[entry.name] = entry.value;
    }
  for (const c of choices) {
    const covered = c.item.isDefault ? undefined : coveredBody.get(c.item.model);
    if (!covered || c.hero.model !== covered.host) continue;
    if (!plans.has(covered.host))
      plans.set(covered.host, {
        target: covered.host,
        model: covered.host.replace(/_c$/, ''),
        bodygroups: {},
        stockBody: true
      });
    plans.get(covered.host).bodygroups[covered.group] = 1;
  }
  return [...plans.values()];
}
export async function applyModelMeshGroups(builder, choices, files, dir, executable) {
  for (const [index, plan] of modelMeshGroupPlans(choices).entries()) {
    const bytes = files.get(plan.target) ?? (plan.stockBody ? builder.store.read(plan.target) : null);
    if (!bytes) throw Error('Mesh-group model unavailable: ' + plan.target);
    const input = path.join(dir, 'mesh-group-' + index + '.vmdl_c'),
      output = input + '.out.vmdl_c',
      manifest = input + '.json';
    try {
      fs.writeFileSync(input, bytes);
      fs.writeFileSync(
        manifest,
        JSON.stringify({
          input,
          output,
          model: plan.model,
          ...(plan.group ? { group: plan.group } : {}),
          ...(Object.keys(plan.bodygroups).length ? { bodygroups: plan.bodygroups } : {})
        })
      );
      await builder.run(executable, ['--model-mesh-groups', manifest], { cwd: builder.root });
      files.set(plan.target, fs.readFileSync(output));
    } finally {
      for (const f of [input, output, manifest]) fs.rmSync(f, { force: true });
    }
  }
}
