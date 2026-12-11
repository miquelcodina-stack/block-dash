(() => {
const canvas=document.getElementById("game"),ctx=canvas.getContext("2d");
const $=id=>document.getElementById(id);
const W=960,H=420,GROUND=330,PLAYER_X=145,UNIT=48;
let state="ready",player,obstacles=[],generator,world=0,speed=6,passed=0,attempts=0,lastTime=0,particles=[],soundOn=false,audio;
const save=BlockSave.get();$("best").innerHTML=save.best+' <em>bloques</em>';$("bestTop").textContent=save.best;$("attempts").textContent=save.attempts;
function reset(){player={y:GROUND-34,vy:0,size:34,rotation:0,grounded:true};obstacles=[];generator=new BlockGenerator();generator.reset();world=0;speed=6;passed=0;particles=[];generator.fill(0,speed)}
function beep(freq=420,duration=.06){if(!soundOn)return;try{audio=audio||new(window.AudioContext||window.webkitAudioContext)();const o=audio.createOscillator(),g=audio.createGain();o.frequency.value=freq;g.gain.value=.035;o.connect(g);g.connect(audio.destination);o.start();g.gain.exponentialRampToValueAtTime(.001,audio.currentTime+duration);o.stop(audio.currentTime+duration)}catch{}}
function start(){reset();state="running";BlockSave.attempt();$("overlay").classList.add("hidden");$("pauseIndicator").classList.remove("show");$("attempts").textContent=BlockSave.get().attempts;lastTime=performance.now()}
function jump(){if(state==="ready"||state==="dead"){start();return}if(state!=="running")return;if(player.grounded){player.vy=-14.4;player.grounded=false;beep(540,.07)}}
function pause(){if(state==="running"){state="paused";$("pauseIndicator").classList.add("show")}else if(state==="paused"){state="running";$("pauseIndicator").classList.remove("show");lastTime=performance.now()}}
function die(){if(state!=="running")return;state="dead";beep(130,.2);const d=BlockSave.finish(world);$("best").innerHTML=d.best+' <em>bloques</em>';$("bestTop").textContent=d.best;$("overlayEyebrow").textContent=world>=d.best?"¡NUEVO RÉCORD!":"FIN DE PARTIDA";$("overlayTitle").innerHTML="HAS LLEGADO<br>A "+Math.floor(world);$("overlayText").textContent="bloques recorridos · "+passed+" estructuras superadas";$("playBtn").innerHTML='VOLVER A JUGAR <span>↻</span>';$("overlay").classList.remove("hidden")}
function rect(x,y,w,h,color){ctx.fillStyle=color;ctx.fillRect(x,y,w,h)}
function drawBackground(){
 ctx.fillStyle="#0a0e20";ctx.fillRect(0,0,W,H);
 const grad=ctx.createLinearGradient(0,0,0,GROUND);grad.addColorStop(0,"#111833");grad.addColorStop(1,"#0c1125");ctx.fillStyle=grad;ctx.fillRect(0,0,W,GROUND);
 ctx.strokeStyle="#252d4a";ctx.lineWidth=1;
 const offset=(world*UNIT*.55)%48;
 for(let x=-offset;x<W;x+=48){ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,GROUND);ctx.stroke()}
 for(let y=30;y<GROUND;y+=48){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(W,y);ctx.stroke()}
 for(let i=0;i<8;i++){const x=((i*157-world*3)%1100+1100)%1100;ctx.fillStyle="#6b64b5";ctx.globalAlpha=.12;ctx.fillRect(x,55+(i%3)*52,2,2)}ctx.globalAlpha=1;
 rect(0,GROUND,W,5,"#5ce6df");rect(0,GROUND+5,W,H-GROUND,"#11182d");
 ctx.strokeStyle="#273454";for(let x=-(world*UNIT)%UNIT;x<W;x+=UNIT){ctx.beginPath();ctx.moveTo(x,GROUND+5);ctx.lineTo(x-25,H);ctx.stroke()}
}
function drawPlayer(){
 ctx.save();ctx.translate(PLAYER_X,player.y+17);ctx.rotate(player.rotation);
 ctx.shadowBlur=22;ctx.shadowColor="#9b7bff";ctx.fillStyle="#9b7bff";ctx.fillRect(-17,-17,34,34);
 ctx.shadowBlur=0;ctx.strokeStyle="#d8ceff";ctx.lineWidth=2;ctx.strokeRect(-11,-11,22,22);
 ctx.fillStyle="#fff";ctx.fillRect(-6,-6,5,5);ctx.fillRect(3,-6,5,5);ctx.restore();
}
function drawObstacles(){
 for(const o of obstacles){const x=o.x;
  if(o.type==="spike"){ctx.save();ctx.shadowBlur=15;ctx.shadowColor="#ff668e";ctx.fillStyle="#ff668e";ctx.beginPath();ctx.moveTo(x,GROUND);ctx.lineTo(x+24,GROUND-43);ctx.lineTo(x+48,GROUND);ctx.closePath();ctx.fill();ctx.strokeStyle="#ffc0d0";ctx.lineWidth=2;ctx.stroke();ctx.restore()}
  if(o.type==="block"){ctx.save();ctx.shadowBlur=13;ctx.shadowColor="#57c9ff";ctx.fillStyle="#247ca9";ctx.fillRect(x,GROUND-o.h,UNIT,o.h);ctx.strokeStyle="#7be3ff";ctx.lineWidth=2;ctx.strokeRect(x+1,GROUND-o.h+1,UNIT-2,o.h-2);ctx.fillStyle="#ffffff22";ctx.fillRect(x+6,GROUND-o.h+6,8,o.h-12);ctx.restore()}
 }
}
function collide(){const px=PLAYER_X+5,py=player.y+5,pw=24,ph=24;
 for(const o of obstacles){if(o.type==="spike"){const left=o.x+8,right=o.x+40,top=GROUND-37;if(px+pw>left&&px<right&&py+ph>top+7&&py+ph>GROUND-((px+pw/2-o.x)/48)*43)return true}
 else if(o.type==="block"&&px+pw>o.x+3&&px<o.x+UNIT-3&&py+ph>GROUND-o.h+3)return true}
 return false}
function update(dt){
 if(state!=="running")return;
 const frame=dt/16.667;speed=Math.min(12.5,6+world/850);world+=speed*frame/UNIT;const move=speed*frame;
 player.vy+=.72*frame;player.y+=player.vy*frame;if(player.y>=GROUND-player.size){player.y=GROUND-player.size;player.vy=0;player.grounded=true;player.rotation=Math.round(player.rotation/(Math.PI/2))*(Math.PI/2)}else player.rotation+=.11*frame;
 generator.nextX-=move;
 for(const o of generator.queue)o.x-=move;
 generator.fill(world,speed);
 for(let i=generator.queue.length-1;i>=0;i--){const o=generator.queue[i];if(o.x<1100){obstacles.push(o);generator.queue.splice(i,1)}}
 for(const o of obstacles)o.x-=move;
 obstacles=obstacles.filter(o=>o.x>-70);
 for(const o of obstacles){if(!o.counted&&o.x+UNIT<PLAYER_X){o.counted=true;passed++;}}
 if(collide())die();
 $("distance").textContent=Math.floor(world);$("speed").textContent=(speed/6).toFixed(1)+"x";$("passed").textContent=passed;
}
function render(){
 drawBackground();drawObstacles();drawPlayer();
 // línea de referencia de salto
 if(state==="running"){ctx.globalAlpha=.12;ctx.strokeStyle="#9b7bff";ctx.setLineDash([4,8]);ctx.beginPath();ctx.moveTo(PLAYER_X,GROUND);ctx.lineTo(PLAYER_X,H-10);ctx.stroke();ctx.setLineDash([]);ctx.globalAlpha=1}
}
function loop(now){const dt=Math.min(34,now-lastTime||16.667);lastTime=now;update(dt);render();requestAnimationFrame(loop)}
$("playBtn").addEventListener("click",start);$("soundBtn").addEventListener("click",()=>{soundOn=!soundOn;$("soundBtn").textContent=soundOn?"♫":"♪";beep()});
canvas.addEventListener("pointerdown",e=>{e.preventDefault();jump()});
window.addEventListener("keydown",e=>{if(["Space","ArrowUp","KeyW"].includes(e.code)){e.preventDefault();if(!e.repeat)jump()}if(e.code==="Escape")pause()});
window.addEventListener("blur",()=>{if(state==="running")pause()});
reset();render();requestAnimationFrame(loop);
})();