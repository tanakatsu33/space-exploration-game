import {createExpedition,updateExpedition} from './world.js';
import {createRenderer} from './render.js';
import {createFlightControls} from './input.js';
import {replayExpedition} from './shots.js';
const canvas=document.getElementById('game');
const world=createExpedition(4137);
const renderer=createRenderer(canvas);
function restart(){Object.assign(world,createExpedition(4137));world.mode='play';}
const keys=createFlightControls(canvas,world,restart);
const shot=new URLSearchParams(location.search).get('shot');
if(shot){replayExpedition(world,shot);renderer.draw(world);window.__shotReady=true;}
else {
 let last=performance.now(),accumulator=0;
 function pause(){if(world.mode==='play'){world.mode='paused';keys.clear();}}
 window.addEventListener('blur',pause);
 document.addEventListener('visibilitychange',()=>{if(document.hidden)pause();});
 window.addEventListener('keydown',e=>{if(e.key.toLowerCase()==='p'&&!e.repeat){if(world.mode==='paused')world.mode='play';else pause();}});
 function frame(now){
  accumulator+=Math.min((now-last)/1000,.1);last=now;
  while(accumulator>=1/60){updateExpedition(world,1/60,keys);accumulator-=1/60;}
  renderer.draw(world);requestAnimationFrame(frame);
 }
 requestAnimationFrame(frame);
}
// Useful for local playtesting; no state changes are performed by the capture tool.
window.expedition=world;
