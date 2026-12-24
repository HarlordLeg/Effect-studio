import * as THREE from 'three';
export function mergeWearableClips(clips,model,sequences,heroSequences,heroBones,boneKey,resolve,previewIdle){
 // The item brings the modifier that picks the hero's own variant (Rectifier's ti9 loadout) while its clip
 // stays a plain one: it plays under every variant the item has no clip of its own for.
 // Some items tag every clip of theirs with their own modifier (Mace of Aeons' "mace"): those are their plain ones.
 const acting=sequences.filter(s=>s.activity),own=new Set((acting[0]?.modifiers??[]).filter(m=>acting.every(s=>s.modifiers?.includes(m))));
 const plain=s=>!(s.modifiers??[]).some(m=>!own.has(m));
 const better=row=>row.modifiers?.length>0&&sequences.some(s=>s.activity===row.activity&&!plain(s)&&s.modifiers.some(m=>row.modifiers.includes(m)));
 const tracksOf=(clip,extraOnly)=>clip.tracks.flatMap(track=>{const parsed=THREE.PropertyBinding.parseTrackName(track.name),node=model.studioTrackNodes?.get(parsed.nodeName)||model.scene.getObjectByName(parsed.nodeName)||model.scene.getObjectByProperty('uuid',parsed.nodeName);if(!node||extraOnly&&heroBones.has(boneKey(node)))return [];const target=resolve(node);if(!target)return [];const copy=track.clone();copy.name=target.uuid+track.name.slice(track.name.lastIndexOf('.'));return [copy];});
 for(const clip of model.animations){
  const row=sequences.find(s=>s.name===clip.name),targets=new Set();if(clips.has(clip.name))targets.add(clip.name);
  if(row?.activity&&plain(row))for(const his of heroSequences)if(his.activity===row.activity&&clips.has(his.name)&&!better(his))targets.add(his.name);
  // Desktop exports the wearable's selected idle/loadout clip separately.
  // Its name need not match the hero's clip, and the packet may lack activity metadata.
  if (previewIdle && model.animations.length === 1
      && !/bind_?pose|^@/i.test(clip.name) && clips.has(previewIdle)) targets.add(previewIdle);
  const tracks=extraOnly=>tracksOf(clip,extraOnly);
  for(const name of targets){const existing=clips.get(name),names=new Set(existing.tracks.map(t=>t.name));existing.tracks.push(...tracks(true).filter(t=>!names.has(t.name)));existing.resetDuration();}
  if(!clips.has(clip.name)){const ownTracks=tracks(false);if(ownTracks.length)clips.set(clip.name,new THREE.AnimationClip(clip.name,clip.duration,ownTracks));}
 }
 // In an activity the item has no clip for (Rectifier's attack) it keeps its idle, as in the game: its
 // own bones would otherwise fall back to the bind pose, the saw off the arm.
 const stand=model.animations.find(clip=>sequences.some(s=>s.name===clip.name&&s.activity==='ACT_DOTA_IDLE'&&plain(s)));
 if(stand)for(const row of heroSequences){
  const existing=clips.get(row.name);
  if(!existing||row.additive||!row.activity||sequences.some(s=>s.name===row.name||s.activity===row.activity))continue;
  const names=new Set(existing.tracks.map(t=>t.name));
  existing.tracks.push(...tracksOf(stand,true).filter(t=>!names.has(t.name)).map(t=>t.trim(0,existing.duration)));
 }
}
