import {plotJump,resupply,recordDiscovery} from './world.js';
export function createFlightControls(canvas,w,restart){
 const keys=new Set();
 function action(k){
 if(k==='Enter'&&(w.mode==='title'||w.mode==='lost'||w.mode==='won')){restart();return;}
 if(w.mode!=='play')return;
 if(k==='Escape'){w.surface=false;return;}
 if(k==='j'||k==='Enter')plotJump(w);
 if(k==='r')resupply(w);
 if(k==='u'&&!w.upgraded&&w.credits>=60){w.credits-=60;w.range+=55;w.upgraded=true;recordDiscovery(w,'Long-range drive installed','Range +55. The outer systems are within reach.');}
 if(k==='x'){w.mode='lost';recordDiscovery(w,'Emergency beacon deployed','The expedition was recovered, but the Quiet Atlas remains unfinished.');}
 }
 window.addEventListener('keydown',e=>{if([' ','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.key))e.preventDefault();keys.add(e.key);if(!e.repeat)action(e.key);});window.addEventListener('keyup',e=>keys.delete(e.key));window.addEventListener('blur',()=>keys.clear());
 canvas.addEventListener('click',e=>{const r=canvas.getBoundingClientRect(),scale=Math.min(r.width/1280,r.height/800),x=(e.clientX-r.left-(r.width-1280*scale)/2)/scale,y=(e.clientY-r.top-(r.height-800*scale)/2)/scale;
 if(w.mode==='paused'){w.mode='play';return;}
 if(w.mode!=='play'){restart();return;}
 if(x<790&&y>170&&y<675){let s=w.systems.find(s=>Math.hypot(s.x-x,s.y-y)<23);if(s)w.selected=s.id;}
 if(y>714&&y<755){if(x<240)plotJump(w);else if(x<475)resupply(w);else if(x<740)action('u');}
 if(x>810&&y>150&&y<440&&w.surface)w.surface=false;
 });return keys;
}
