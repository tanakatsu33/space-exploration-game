import {plotJump,updateExpedition} from './world.js';
// Replays ordinary game actions through the same simulation used by the player.
export function replayExpedition(w,name){
 if(name==='start')return;
 w.mode='play';
 const path=name==='end'?[1,2,3,11,12,13,14,15,23,22,30,38,37,36,28,20,12,4,3,2,1,0]:[1,2,3,11];
 for(const id of path){
 if(w.at!==id){w.selected=id;plotJump(w);for(let i=0;i<90;i++)updateExpedition(w,1/60,new Set());}
 if(w.at!==id)throw new Error('Replay route failed at '+id);
 if(!w.systems[id].done&&w.mode==='play'){
 // Fly east with thrust until the probe enters the scan envelope.
 for(let i=0;i<90;i++)updateExpedition(w,1/60,new Set(['d']));
 for(let i=0;i<110;i++)updateExpedition(w,1/60,new Set([' ']));
 if(!w.systems[id].done)throw new Error('Replay scan failed at '+id);
 }
 if(w.fuel<55&&w.mode==='play'){
 // Supply purchase uses the same keyboard action's underlying function.
 replayRefuel(w);
 }
 w.surface=false;
 }
 if(name==='surface')w.surface=true;
 w.selected=name==='end'?0:19;
}
import {resupply as replayRefuel} from './world.js';
