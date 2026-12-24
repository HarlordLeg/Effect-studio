// Two kinds of courier gems on a hero. The eye glows (Piercing Beams and the like) belong in the eyes, and heroes
// name those points in their own ways, so the hero's own points are looked up. The Roshan effects cover the body and
// carry an eye branch for Roshan's three eyes: on a hero it is always left out.
// The build (lib/hero-eyes.mjs) and the viewer share these rules.
const glows =
    /^(?:harlord\/)?particles\/econ\/courier\/(?:courier_eye_glow_|courier_trail_int_2012\/courier_trail_international_2012\.)/i,
  roshans =
    /^(?:harlord\/)?particles\/econ\/courier\/courier_(?:golden_roshan|platinum_roshan|roshan_frost|roshan_lava)\//i,
  branch =
    /^(?:harlord\/)?particles\/econ\/courier\/courier_[a-z_]*roshan[a-z_]*\/[a-z_]*roshan[a-z_]*_eyes\.vpcf(?:_c)?$/i,
  both = [/^attach_eyes?$/i],
  left = [/^attach_(?:eye_?l|left_eye|human_eye_l|fire_eye_l)$/i, ...both],
  right = [/^attach_(?:eye_?r|right_eye|human_eye_r|ice_eye_r)$/i, ...both];
// These take their color from control point 2, which the game sets for a courier only: on a hero they would be black.
// Without a chosen color the build drops that link, and the color written in the effect stays.
const tinted = /^(?:harlord\/)?particles\/econ\/courier\/courier_(?:eye_glow_|trail_0[23]\/)/i;
export const ownColor = particle => tinted.test(particle ?? '');

export const NO_EFFECT = 'particles/error/null.vpcf';
export const takesEyes = particle => glows.test(particle ?? '');
export const dropsEyes = particle => roshans.test(particle ?? '');
export const isCourierEyes = name => branch.test(name ?? '');
// Which of the hero's points stands for each of the courier's, or null for a hero without eyes.
export function eyePoints(names) {
  const find = patterns => {
      for (const pattern of patterns) {
        const name = names.find(n => pattern.test(n));
        if (name) return name;
      }
      return null;
    },
    l = names.find(n => n === 'attach_eye_l') ?? find(left),
    r = names.find(n => n === 'attach_eye_r') ?? find(right);
  if (!l && !r) return null;
  return { attach_eye_l: l ?? r, attach_eye_r: r ?? l };
}
