import {createRandom} from './random.js';
import {NAMES,FINDS} from './config.js';
export function createExpedition(seed=4137){
 const rng=createRandom(seed), systems=[];
 for(let i=0;i<40;i++){const col=i%8,row=Math.floor(i/8);systems.push({id:i,name:NAMES[i],x:70+col*82+rng()*28,y:205+row*91+rng()*26,type:i%5,relic:[11,23,38].includes(i),port:i%7===0,done:false});}
 return {systems,at:0,selected:1,fuel:100,credits:60,day:1,surveyed:0,relics:0,range:200,mode:'title',surface:false,log:[{title:'The Quiet Atlas',text:'Forty signals. Three lost memories. One way home.',day:1}],route:[0],ship:{x:110,y:168,vx:0,vy:0,angle:0},scan:0,scanning:false,transit:null,toast:'Welcome aboard the survey vessel PETREL.',pulse:0,upgraded:false};
}
export function recordDiscovery(w,title,text){w.log.unshift({title,text,day:w.day});w.toast=title;document.getElementById('status').textContent=title+'. '+text;}
export function jumpCost(w,id){const a=w.systems[w.at],b=w.systems[id];return Math.ceil(Math.hypot(a.x-b.x,a.y-b.y)*.085)+4;}
export function plotJump(w){
 if(w.mode!=='play'||w.transit||w.surface)return;
 const a=w.systems[w.at],b=w.systems[w.selected],d=Math.hypot(a.x-b.x,a.y-b.y),cost=jumpCost(w,b.id);
 if(a===b){w.toast='Already in orbit. Approach the planet and hold SPACE.';return;}
 if(d>w.range){w.toast='Beyond drive range. Chart a shorter route.';return;}
 if(cost>w.fuel){w.toast='Insufficient fuel. Refuel [R], or request rescue [X].';return;}
 w.fuel-=cost;w.day++;w.transit={from:w.at,to:b.id,t:0};w.surface=false;w.scanning=false;w.scan=0;
}
export function finishSurvey(w){
 const s=w.systems[w.at];if(s.done)return;s.done=true;w.surveyed++;w.credits+=35+(s.relic?45:0);w.day++;
 let [title,text]=FINDS[s.type];
 if(s.relic){w.relics++;w.range+=25;title=['','The First Memory','The Second Memory','The Last Memory'][w.relics];text='A levitating archive unfolds into a new star lane. Drive range +25. '+(w.relics===3?'All memories recovered. Return to Hearth.':'Its echo points deeper into the Quiet Atlas.');}
 if(s.type===2){w.fuel=Math.min(100,w.fuel+30);text+=' +30 fuel.';}
 recordDiscovery(w,s.name+' / '+title,text);w.surface=true;w.scanning=false;w.scan=0;
}
export function resupply(w){if(w.mode!=='play')return;const s=w.systems[w.at],price=s.port?15:30;if(w.credits<price){w.toast='Not enough credits for a fuel cache.';return;}if(w.fuel>=100){w.toast='Fuel tanks already full.';return;}w.credits-=price;w.fuel=Math.min(100,w.fuel+40);recordDiscovery(w,'Supply drone rendezvous','Transferred 40 fuel for '+price+' credits. '+(s.port?'Colony discount applied.':'Deep-space delivery premium.'));}
export function updateExpedition(w,dt,keys){
 w.pulse+=dt;if(w.mode!=='play')return;
 if(w.transit){w.transit.t+=dt/1.4;if(w.transit.t>=1){w.at=w.transit.to;w.route.push(w.at);w.transit=null;w.ship={x:90,y:165,vx:0,vy:0,angle:0};w.toast='Orbit established at '+w.systems[w.at].name+'. Fly toward the planet; hold SPACE to survey.';if(w.at===0&&w.relics===3){w.mode='won';recordDiscovery(w,'The Atlas is awake','Three memories reunited. The silent stars are answering.');}}return;}
 if(w.surface)return;
 let x=(keys.has('d')||keys.has('ArrowRight')?1:0)-(keys.has('a')||keys.has('ArrowLeft')?1:0),y=(keys.has('s')||keys.has('ArrowDown')?1:0)-(keys.has('w')||keys.has('ArrowUp')?1:0);
 const p=w.ship;p.vx+=x*130*dt;p.vy+=y*130*dt;p.vx*=Math.pow(.5,dt);p.vy*=Math.pow(.5,dt);p.x=Math.max(20,Math.min(405,p.x+p.vx*dt));p.y=Math.max(50,Math.min(265,p.y+p.vy*dt));if(x||y)p.angle=Math.atan2(y,x);
 const near=Math.hypot(p.x-290,p.y-155)<100;
 w.scanning=near&&keys.has(' ')&&!w.systems[w.at].done;
 if(w.scanning){w.scan+=dt/1.6;if(w.scan>=1)finishSurvey(w);}else w.scan=Math.max(0,w.scan-dt*.35);
}
