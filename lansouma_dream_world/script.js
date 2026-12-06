const pages = [...document.querySelectorAll('.page')];
function showPage(id){
  pages.forEach(p=>p.classList.toggle('active',p.id===id));
  document.querySelectorAll('.nav-btn').forEach(b=>b.classList.toggle('active',b.dataset.page===id));
  window.scrollTo({top:0,behavior:'smooth'});
}
document.querySelectorAll('[data-page]').forEach(btn=>btn.addEventListener('click',()=>showPage(btn.dataset.page)));
document.querySelector('.mini-logo').addEventListener('click',e=>{e.preventDefault();showPage('home')});

// A gentle, original music-box-like loop. Browsers require a user click before audio can start.
let audioCtx=null, master=null, timer=null, step=0, playing=false;
const melody=[
  [523.25,659.25,783.99,659.25,587.33,698.46,880,698.46],
  [587.33,698.46,880,783.99,659.25,783.99,987.77,783.99],
  [523.25,659.25,698.46,880,783.99,698.46,659.25,587.33],
  [659.25,783.99,987.77,880,783.99,698.46,783.99,659.25]
];
const bass=[261.63,293.66,220,246.94];
function note(freq,start,duration,volume,type='sine'){
  const osc=audioCtx.createOscillator(), gain=audioCtx.createGain();
  osc.type=type;osc.frequency.setValueAtTime(freq,start);
  gain.gain.setValueAtTime(0,start);
  gain.gain.linearRampToValueAtTime(volume,start+.025);
  gain.gain.exponentialRampToValueAtTime(.001,start+duration);
  osc.connect(gain);gain.connect(master);osc.start(start);osc.stop(start+duration+.03);
}
function playStep(){
  const now=audioCtx.currentTime, phrase=melody[Math.floor(step/8)%melody.length], n=step%8;
  note(phrase[n],now,.48,.085,'sine');
  note(phrase[n]*2,now,.28,.018,'triangle');
  if(n===0||n===4)note(bass[Math.floor(step/16)%bass.length],now,.9,.035,'triangle');
  if(n===2||n===6)note(phrase[n]*1.5,now+.02,.35,.012,'sine');
  step++;
}
async function toggleMusic(){
  const button=document.getElementById('musicToggle');
  if(!audioCtx){audioCtx=new (window.AudioContext||window.webkitAudioContext)();master=audioCtx.createGain();master.gain.value=.48;master.connect(audioCtx.destination);}
  if(!playing){await audioCtx.resume();playStep();timer=setInterval(playStep,430);playing=true;button.textContent='♫ 暫停音樂';}
  else{clearInterval(timer);timer=null;await audioCtx.suspend();playing=false;button.textContent='♫ 播放音樂';}
}
document.getElementById('musicToggle').addEventListener('click',toggleMusic);
