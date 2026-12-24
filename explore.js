/* Habib's Dev World — original side-scrolling portfolio game. */
(() => {
'use strict';
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const canvas=$('#game-canvas'),view=$('#game-view'),ctx=canvas.getContext('2d');
const A=window.PixelArt;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const WHEIGHT=300,GROUND=232,WORLD=6070;
const ZONES=[
  {
    "id": "home",
    "name": "Welcome Plaza",
    "sub": "Start your journey",
    "start": 0,
    "end": 366,
    "color": "#d29a58",
    "sky": "#edac74",
    "bottom": "#ffedbd",
    "title": "#713818",
    "travel": 203
  },
  {
    "id": "ai",
    "name": "AI Research Lab",
    "sub": "Computer vision",
    "start": 366,
    "end": 1670,
    "color": "#bf6231",
    "sky": "#efaf79",
    "bottom": "#ffedc4",
    "title": "#713818",
    "travel": 508
  },
  {
    "id": "web",
    "name": "Website",
    "sub": "IoT & web apps",
    "start": 1670,
    "end": 3870,
    "color": "#ab592f",
    "sky": "#ed9969",
    "bottom": "#fff2c9",
    "title": "#713818",
    "travel": 1820
  },
  {
    "id": "mobile",
    "name": "Mobile App",
    "sub": "Flutter & Android",
    "start": 3870,
    "end": 4620,
    "color": "#984a2c",
    "sky": "#dfa072",
    "bottom": "#ffedc0",
    "title": "#713818",
    "travel": 4030
  },
  {
    "id": "game",
    "name": "Game Arcade",
    "sub": "Game development",
    "start": 4620,
    "end": 6070,
    "color": "#94422e",
    "sky": "#d38a75",
    "bottom": "#ffddb0",
    "title": "#713818",
    "travel": 4770
  }
];
const stationX=[568, 875, 1182, 1487, 1880, 2180, 2480, 2780, 3080, 3380, 3680, 4090, 4410, 4830, 5160, 5490, 5820];
const STATIONS=PROJECTS.map(({id,zone,label},i)=>({id,zone,label,x:stationX[i]}));
const state={x:203,y:GROUND,vx:0,vy:0,dir:1,grounded:true,cam:0,W:640,clock:0,anim:0,last:0,near:null,zone:null,target:null,jump:false,reduced:window.matchMedia('(prefers-reduced-motion: reduce)').matches,discovered:new Set(),step:0};
const keys=new Set(),touch=new Set();
let dialogOpener=null,sound=false,audio=null,musicTimer=null,musicStep=0;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),approach=(v,t,n)=>v<t?Math.min(t,v+n):Math.max(t,v-n);
const zoneAt=x=>ZONES.find(z=>x>=z.start&&x<z.end)||ZONES[ZONES.length-1];
const zoneBy=id=>ZONES.find(z=>z.id===id);
const projectBy=id=>PROJECTS.find(p=>p.id===id);
const hash=n=>{const v=Math.sin(n*127.1+19.19)*43758.5453;return v-Math.floor(v)};
const blend=(a,b,t)=>{const av=[1,3,5].map(i=>parseInt(a.slice(i,i+2),16)),bv=[1,3,5].map(i=>parseInt(b.slice(i,i+2),16));return '#'+av.map((v,i)=>Math.round(v+(bv[i]-v)*t).toString(16).padStart(2,'0')).join('')};
const R=(x,y,w,h,color)=>A.rect(ctx,x,y,w,h,color),L=(x1,y1,x2,y2,color,s=1)=>A.line(ctx,x1,y1,x2,y2,color,s),P=(points,color)=>A.poly(ctx,points,color),D=(x,y,r,col)=>A.disk(ctx,x,y,r,col),O=(x,y,w,h,col,edge='#617e72',hi=null)=>A.outline(ctx,x,y,w,h,col,edge,hi);
function announce(text){$('#live-status').textContent=text}
function resize(){
 if(!ctx)return;
 const b=view.getBoundingClientRect(); state.W=clamp(Math.round(WHEIGHT*(b.width/Math.max(1,b.height))),180,1600);
 canvas.width=state.W;canvas.height=WHEIGHT;ctx.imageSmoothingEnabled=false;
 state.cam=clamp(state.x-state.W*.43,0,Math.max(0,WORLD-state.W));
 render();
}
// Sky, old town and garden layers are painted at different scroll rates.
function sky(){
 const {W,clock,cam}=state,z=zoneAt(state.x);
 let start=z.sky,end=z.bottom;
 const i=ZONES.indexOf(z),prev=ZONES[i-1];
 if(prev&&state.x-z.start<190){const mix=(state.x-z.start)/190;start=blend(prev.sky,start,mix);end=blend(prev.bottom,end,mix)}
 for(let y=0;y<232;y+=4)R(0,y,W,4,blend(start,end,Math.min(y/158,1)));
 const sun=Math.round(W*.69-16*Math.sin(cam*.002));
 D(sun,84,52,'#ffe2a044');D(sun,84,42,'#ffedb352');D(sun,84,34,'#fff1ba');D(sun,83,32,'#fff8d8');
 for(let i=0;i<3;i++)R(sun-48,96+i*6,87-i*7,1,'#e9ac7866');
 for(let i=0;i<2;i++){
   const drift=clock*(i?2.5:1),off=cam*(i?.09:.04)-drift;
   for(let k=Math.floor(off/168)-1;k<Math.ceil((off+W)/168)+1;k++){
     const x=Math.round(k*168-off+hash(k)*50),y=Math.round(32+i*36+hash(k+i+40)*28);
     const col=i?'#ffe0ab':'#ffedc3';
     for(let j=0;j<5;j++){const h=Math.round(3+hash(k+j)*10);R(x+j*12,y-h,19,h,col);R(x+j*12+4,y-h-3,11,3,col)}
     R(x-12,y-4,97,5,col);R(x-18,y,110,2,'#fff3cb');R(x+26,y+5,44,1,'#ffefd0');R(x+83,y-6,17,1,'#ffedc3');
   }
 }
 for(let i=0;i<5;i++){const x=Math.round(((i*21+clock*8-cam*.05+W*.39)%(W+95)+(W+95))%(W+95)-30),y=57+Math.floor(hash(i+46)*26),d=Math.round(Math.sin(clock*3+i)*1.6);L(x-4,y+d,x,y+2,'#975839');L(x,y+2,x+4,y+d,'#975839')}
 // Layered distant ridges
 for(let layer=0;layer<2;layer++){
   const col=layer?'#cf8965':'#e3a774',off=cam*(.1+.065*layer);
   for(let n=0;n<W;n+=3){let u=n+off+layer*240;let y=Math.floor(124+layer*25+13*Math.sin(u/47)+8*Math.sin(u/22)+4*Math.cos(u/10)+hash(Math.floor(u/5))*3);R(n,y,3,222-y,col)}
 }
}
function skyline(x){
 // A distant pair of spires and a communications tower.
 for(let dx of [-12,12]){
   let u=x+dx;
   for(let i=0;i<5;i++){const w=9-i*1.6;R(u-w,139-11*i,w*2,35,'#b77454');R(u-w,139-11*i,w,33,'#c88661')}
   R(u-1,77,2,24,'#ad694d');R(u-2,88,4,10,'#aa694f');R(u,72,1,14,'#ad694d');
   for(let y=102;y<162;y+=5)R(u-(y>127?6:3),y,y>127?13:7,1,'#dfa27a')
 }
 R(x-8,129,16,4,'#b77555');R(x+51,106,5,56,'#ae694d');R(x+45,101,17,8,'#bc7652');R(x+48,97,11,5,'#ae694d');R(x+53,76,1,25,'#a76b51');
}
function scenery(){
 const {cam,W}=state;
 const off=Math.round(cam*.24);
 for(let k=Math.floor(off/33)-1;k<Math.ceil((W+off)/33);k++){
   const x=k*33-off,w=18+Math.floor(hash(k+2)*17),h=14+Math.floor(hash(k*6+7)*34),y=174-h;
   R(x,y,w,h,'#be7d59');R(x+4,y-4,w-10,5,'#be7d59');R(x+3,y+2,w-5,3,'#cf926a');
   for(let j=0;j<4;j++)for(let a=3;a<w-2;a+=5)R(x+a,y+8+j*6,2,3,hash(k+j+a)>.7?'#f2be87':'#a6654c')
 }
 for(let i=Math.floor(off/552)-1;i<Math.ceil((W+off)/552);i++)skyline(552*i+Math.round(Math.min(366,W*.52))-off);
 R(0,167,W,49,'#dda574');for(let n=0;n<Math.ceil(W/4);n++){R(n*4,170+(n*19)%27,3+hash(n)*12,1,n%3?'#f9cf91':'#b97455')}
 // A row of terraced shop houses. Change rooflines with each district.
 const offset=Math.floor(cam*.56),z=zoneAt(state.x);
 for(let k=Math.floor(offset/73)-1;k<=Math.ceil((offset+W)/73);k++){
   const x=k*73-offset,y=161+Math.floor(hash(k)*19),h=227-y;
   R(x+1,y,70,h,'#c6885c');R(x+5,y+4,62,h-4,'#e0a672');R(x+55,y+4,12,h-4,'#c3865b');
   P([[x-4,y],[x+6,y-13],[x+60,y-13],[x+74,y]],'#a95e42');R(x-3,y,77,4,'#94503b');
   for(let i=0;i<4;i++)R(x+6-i*2,y-12+i*3,54+i*4,1,'#c67550');
   if(z.id==='web'||z.id==='home'){P([[x+10,y-8],[x+33,y-25],[x+54,y-8]],'#ab6043');P([[x+16,y-9],[x+33,y-21],[x+48,y-9]],'#dfa678');R(x+28,y-17,9,7,'#92543f')}
   if(z.id==='mobile'||z.id==='ai'){R(x+8,y-17,20,5,'#a56851');R(x+10,y-20,15,4,'#d19b72');R(x+35,y-24,1,14,'#965c43');R(x+31,y-21,10,1,'#965c43')}
   for(let j=0;j<4;j++){let u=x+9+j*14;R(u,y+10,9,15,'#8e5547');R(u+1,y+11,6,10,'#ffd390');R(u+3,y+10,1,12,'#b77a52');R(u,y+16,9,1,'#9f6344');R(u-1,y+24,11,2,'#aa6443')}
   R(x,y+30,70,4,'#a3674a');for(let j=0;j<5;j++){R(x+4+j*13,y+34,10,22,'#9c614d');R(x+5+j*13,y+35,8,10,'#edb16f')}
 }
 // Foreground rail, vegetation and a textured verge
 for(let n=0;n<W+24;n+=24){let x=n-(Math.round(cam)%24);R(x,201,4,26,'#855034');R(x,201,3,2,'#f4c787');R(x,205,24,4,'#844328');R(x,205,24,1,'#f1b774');R(x,216,24,3,'#864932')}
 for(let k=Math.floor(cam/19)-1;k<(cam+W)/19+1;k++){
  const x=k*19-Math.round(cam),h=4+Math.floor(hash(k+47)*11);
  R(x-2,226-h,23,h+7,'#695335');R(x+1,222-h,14,h,'#8d7739');R(x+5,220-h,9,4,'#ce9c46');
  R(x-2,225-h,6,2,'#ae923e');R(x+12,229-h,4,3,'#57402b');R(x,229-h,2,3,'#eac263')
 }
}
function tree(x,y,z,seed,s=1){
 const radius=Math.round(25*s),top=y-Math.round(82*s),warm=hash(seed)>.4;
 const palette=warm?['#673626','#9a4924','#c7692c','#e18a32','#ffc65a']:['#513722','#72542a','#937231','#b49543','#ecc75d'];
 R(x-4,top+11,10,y-top-11,'#543321');R(x-2,top+18,3,y-top-18,'#915437');R(x-7,y-4,16,4,'#543321');
 for(let i=0;i<3;i++){const d=i%2?-1:1;L(x,top+49+i*9,x+d*20,top+24+i*8,'#5f3523',4)}
 for(let i=0;i<13;i++){
   const px=x+Math.round(Math.sin(i*23)*radius),py=top+Math.round(hash(i+seed)*27)-6,r=11+Math.round(hash(i*214+seed)*9);
   for(let j=0;j<4;j++){
    const rr=r-j*2,xx=px-j,yy=py-j*3;
    R(xx-rr,yy-rr*.48,rr*2,rr, palette[j]);R(xx-rr*.68,yy-rr*.78,rr*1.36,rr*1.54,palette[j]);
   }
   for(let a=0;a<9;a++){const xx=px+hash(seed+a)*r*1.4-r,yy=py+hash(seed+a*5)*r-1.1*r;R(xx,yy,3+a%3,2,a%2?palette[4]:palette[2])}
 }
}
function lamp(x,y){
 R(x-2,y-63,5,63,'#4d3022');R(x-1,y-62,1,60,'#b67342');R(x-5,y-8,11,8,'#573324');
 R(x-6,y-76,13,16,'#472e25');R(x-4,y-74,9,12,'#ffbe4e');R(x-3,y-73,6,9,'#fff4af');R(x,y-74,1,12,'#91502b');
 P([[x-10,y-76],[x,y-86],[x+10,y-76]],'#61351e');R(x-9,y-77,19,2,'#44291d');R(x-1,y-86,3,4,'#4b2d23');D(x,y-68,13,'#ffe88623')
}
function ground(){
 const {cam,W}=state;
 R(0,232,W,68,'#613928');R(0,232,W,3,'#ffd589');R(0,235,W,12,'#bc7742');R(0,247,W,3,'#714024');R(0,250,W,4,'#91502d');
 for(let row=0;row<4;row++){
  const step=row?30:23,offset=(Math.round(cam)+row*11)%step;
  for(let n=-1;n<W/step+1;n++){
   const x=n*step-offset,y=row?254+(row-1)*16:235,k=Math.floor((x+cam)/step)+row*14;
   const fill=row?['#77412d','#854931','#6b3929','#80452e'][Math.floor(hash(k)*4)]:'#d69756';
   R(x,y,step-1,row?14:10,fill);R(x+2,y,step-4,2,row?'#95583b':'#ecb875');R(x+3,y+4,5,1,row?'#603726':'#b47743');R(x+11,y+7,6,2,row?'#713e2d':'#be8249');
   if(row===1&&hash(k)>.56){R(x,249,4,7,'#c28535');R(x+4,250,9,3,'#e1a847');R(x+6,251,2,9,'#75442b')}
  }
 }
}
function gateway(z,x){
 const y=GROUND;
 for(const dx of [-54,48]){O(x+dx,y-93,7,93,'#ab6740','#553427','#e49e61');R(x+dx-2,y-10,11,10,'#653622')}
 R(x-63,y-96,126,6,'#573322');R(x-60,y-97,121,3,'#b36834');
 A.sign(ctx,x-51,y-91,102,19,'#ffdfae',z.name.toUpperCase(),'#5a3321');
 for(let dx of [-42,42]){R(x+dx,y-72,1,6,'#542e21');R(x+dx-3,y-66,8,11,'#8c3921');R(x+dx-2,y-65,6,8,'#ed9343');R(x+dx,y-66,2,10,'#ffd58d')}
}
function startPlaza(x){
 const y=GROUND;
 // Timber studio with tiled roof, glowing upstairs windows and shop awning.
 const left=x-75,beam='#4c281c';
 R(left,118,145,114,beam);R(left+4,121,137,108,'#c67c43');
 for(let i=0;i<13;i++)R(left+4,124+i*8,137,1,'#9c562f');
 R(left+107,75,19,48,beam);R(left+109,77,14,38,'#a0482b');R(left+105,73,23,5,'#743522');
 for(let n=0;n<3;n++){const f=(state.clock*7+n*13)%39;R(left+111+Math.sin(f*.22)*5,71-f,6+f/5,5+f/8,'#fff4dc88')}
 P([[left-12,123],[left+9,87],[left+132,87],[left+156,123]],beam);
 for(let i=0;i<6;i++){
    let u=left+10-i*3,v=90+i*5;R(u,v,122+i*6,5,'#8e3d25');R(u,v,122+i*6,2,'#dc7140');
    for(let j=0;j<11;j++){R(u+(j+.35)*(11+i*.53),v,3,4,'#b84d26')}
 }
 R(left-12,121,169,6,beam);R(left-9,121,160,1,'#ffbd65');
 for(let i=0;i<3;i++){let u=left+12+i*42;O(u,129,34,27,'#693621',beam);R(u+3,132,28,20,'#ffbe63');R(u+4,133,24,5,'#ffedac');R(u+16,131,3,23,beam);R(u,141,33,2,beam);R(u-2,154,38,3,beam)}
 R(left+3,175,137,57,'#482c26');O(left+9,186,32,45,'#b66b3b',beam);R(left+13,189,24,27,'#fac575');R(left+24,189,2,29,beam);R(left+13,203,24,2,beam);R(left+33,219,4,3,'#ffcf79');

 for(let i=0;i<3;i++){let u=left+50+i*28;R(u,187,23,27,'#ed9147');R(u,187,23,13,'#ffcd78');R(u+3,191,1,16,'#fff0bd');R(u+13,191,3,10,'#ffedac')}
 R(left+47,213,88,4,'#c17a42');R(left+46,217,90,15,'#825131');
 for(let i=0;i<15;i++){let u=left-3+i*10;R(u,159,10,19,beam);R(u,160,10,14,i%2?'#ffe1a4':'#be4d24');R(u+1,174,8,6,i%2?'#e7b373':'#973415')}
 A.sign(ctx,left+32,148,83,14,'#ffe5b6','HABIB STUDIO',beam);
 // Rooftop triangular flag and a bench.
 R(left+39,55,2,35,beam);
 for(let i=0;i<6;i++)R(left+41+i*4,55+Math.round(1.5*Math.sin(state.clock*3+i)),4,14-i*2,'#ba4926');
 A.plant(ctx,left+127,214);A.plant(ctx,left-6,231);A.plant(ctx,left+46,231);
}
function robot(x,y,z,t){
 const by=y-18+Math.round(Math.sin(t*3)*2);R(x-7,y-2,14,2,'#60302177');
 O(x-6,by-8,13,14,'#eeba74','#482b21');O(x-9,by-15,19,12,'#ffd39b','#482b21');R(x-6,by-12,13,6,'#472d2c');
 for(const dx of [-3,3])R(x+dx,by-11,2,3,'#ffeb99');R(x,by-19,1,4,'#64311e');R(x-1,by-21,3,3,'#d25226');R(x-3,by+6,7,1,'#ffdc7c')
}
function smallProps(){
 const {cam,W,clock}=state;
 for(const z of ZONES.slice(1)){const x=Math.round(z.start+53-cam);if(x>-70&&x<W+70)gateway(z,x)}
 const u=100-Math.round(cam);
 if(u> -189){
  tree(u-92,232,ZONES[0],32,1.58);startPlaza(u);lamp(u+80,232);tree(u+213,232,ZONES[0],5,1.52);
  R(u+137,180,5,52,'#603827');A.sign(ctx,u+107,166,63,15,'#ffe4af','AI LAB  >','#593221');
  robot(u+164,156,ZONES[0],clock);
 }
 for(let i=0;i<STATIONS.length;i++){
   const s=STATIONS[i],x=Math.round(s.x-cam+139);
   if(x< -70||x>W+70)continue;
   if(i%3===0)tree(x,232,zoneAt(s.x),i+3,1.20);else if(i%3===1)lamp(x,232);else robot(x,228,zoneAt(s.x),clock)
 }
 for(let i=0;i<13;i++){
  const x=(i*101+clock*8+Math.round(cam)*.23)%(W+24)-12, y=100+((i*31+clock*6)%121);
  R(x+Math.sin(i+clock)*9,y,2,1,i%3?'#fff6b9':'#ffd18a')
 }
}

function stationBounds(s){
 const sprite=A.getStation(s.id);
 return {x:s.x-sprite.width/2,y:GROUND-sprite.height+1,w:sprite.width,h:sprite.height}
}
function drawLabel(s,x,y,active){
 ctx.font='bold 9px monospace';ctx.textAlign='center';ctx.textBaseline='middle';
 const w=Math.max(46,Math.ceil(ctx.measureText(s.label).width)+12),z=zoneBy(s.zone);
 const left=Math.round(x-w/2),top=y-18;
 R(left+2,top+2,w,15,'#49635525');
 A.bevel(ctx,left,top,w,14,active?'#ffe1a8':'#fff0d4',active?z.title:'#8c5d37','#fff9ed','#d19b6f');
 ctx.fillStyle=active?z.title:'#62371f';ctx.fillText(s.label,Math.round(x),top+7);
 if(active){P([[x-4,top+15],[x+4,top+15],[x,top+20]],z.title)}
 if(state.discovered.has(s.id)){R(left-8,top+4,6,6,'#548e69');L(left-7,top+6,left-5,top+8,'#edf6db');L(left-5,top+8,left-3,top+5,'#edf6db')}
}
function stations(){
 const W=state.W,cam=state.cam;
 for(const s of STATIONS){
   const b=stationBounds(s),x=Math.round(b.x-cam),y=b.y;
   if(x+b.w< -25||x>W+25)continue;
   const near=state.near===s.id,zone=zoneBy(s.zone);
   if(near){R(x+4,GROUND-2,b.w-8,4,blend(zone.color,'#f3f4d7',.3));R(x+8,GROUND+2,b.w-16,2,zone.color)}
   const sprite=A.getStation(s.id);ctx.drawImage(sprite,x,y);
   A.animation(ctx,s.id,x,y,state.clock,state.reduced);
   drawLabel(s,Math.round(s.x-cam),y,near);
 }
}
function drawPlayer(){
 const x=Math.round(state.x-state.cam),y=Math.round(state.y);
 R(x-12,GROUND-1,24,2,'#405c4938');
 const mode=!state.grounded?(state.vy<0?'jump':'fall'):Math.abs(state.vx)>153?'run':Math.abs(state.vx)>7?'walk':'idle';
 A.character(ctx,x,y,state.dir,mode,state.anim,state.reduced);
}
function render(){
 if(!ctx)return;ctx.imageSmoothingEnabled=false;
 sky();scenery();ground();smallProps();stations();drawPlayer();
 // Small dust motes around the player's feet while running.
 if(!state.reduced&&state.grounded&&Math.abs(state.vx)>160){
   let x=state.x-state.cam-state.dir*12;for(let i=0;i<4;i++){const phase=(state.clock*19+i*5)%17;R(x-state.dir*phase,GROUND-2-(i%2)*2,2,1,'#e8e2c7')}
 }
}
function updateZone(){
 const z=zoneAt(state.x);
 if(state.zone!==z.id){
  state.zone=z.id;$('#zone-dot').style.backgroundColor=z.color;$('#location-label').textContent=z.name;$('#location-subtitle').textContent=z.sub;
  $$('.map-zone').forEach(b=>{b.classList.toggle('active',b.dataset.zone===z.id);if(b.dataset.zone===z.id)b.setAttribute('aria-current','location');else b.removeAttribute('aria-current')});
  announce(z.name);
 }
}
function nearest(){
 let best=null,dist=75;
 for(const s of STATIONS){const d=Math.abs(state.x-s.x);if(d<dist){dist=d;best=s}}
 return best;
}
function updateNearby(){
 const s=nearest(),id=s?.id||null;
 if(state.near!==id){state.near=id;const prompt=$('#interact-prompt');prompt.hidden=!s;if(s)$('#interact-title').textContent=projectBy(s.id).title;const open=$('[data-control="interact"]');if(open)open.disabled=!s;}
}
function updateProgress(){
 $('#project-total').textContent=STATIONS.length;
 $('#discovered-count').textContent=state.discovered.size+' / '+STATIONS.length;
 $('#progress-fill').style.width=(state.discovered.size/STATIONS.length*100)+'%';
 for(const z of ZONES.slice(1)){const group=STATIONS.filter(s=>s.zone===z.id);$('#zone-count-'+z.id).textContent=group.filter(s=>state.discovered.has(s.id)).length+' / '+group.length+' discovered'}
}
function hideTutorial(){if(!$('#tutorial').hidden)$('#tutorial').hidden=true}
function held(k){return keys.has(k)||touch.has(k)}
function anyDialog(){return !!document.querySelector('dialog[open]')}
function stopMovement(){keys.clear();touch.clear();state.target=null;state.jump=false;state.vx=0;$$('.pressed').forEach(b=>b.classList.remove('pressed'))}
function update(dt){
 if(anyDialog())return;
 let direction=(held('right')?1:0)-(held('left')?1:0);
 if(direction){state.target=null;hideTutorial()}
 let targetSpeed=0;
 if(direction){targetSpeed=direction*(held('run')?218:124);state.dir=direction}
 else if(state.target){
  const dx=state.target.x-state.x;
  if(Math.abs(dx)<=7){
   const pending=state.target.open;state.x=state.target.x;state.target=null;state.vx=0;
   if(pending){openProject(pending,canvas);return}
  }else{state.dir=Math.sign(dx);targetSpeed=Math.sign(dx)*Math.min(194,Math.max(65,Math.abs(dx)*8))}
 }
 state.vx=approach(state.vx,targetSpeed,dt*(targetSpeed===0?930:1080));
 if(state.jump){state.jump=false;if(state.grounded){state.grounded=false;state.vy=-225;playTone(280,.11,.035,'triangle');hideTutorial()}}
 state.vy+=dt*650;state.x=clamp(state.x+state.vx*dt,20,WORLD-20);
 state.y+=state.vy*dt;if(state.y>=GROUND){state.y=GROUND;state.vy=0;state.grounded=true}else state.grounded=false;
 if(state.x===20||state.x===WORLD-20)state.vx=0;
 const targetCam=clamp(state.x-state.W*.43,0,Math.max(0,WORLD-state.W));
 if(state.reduced)state.cam=targetCam;else state.cam+=(targetCam-state.cam)*Math.min(1,dt*7.5);
 state.anim+=dt*(Math.abs(state.vx)>150?1.24:1);
 if(state.grounded&&Math.abs(state.vx)>12){state.step+=dt;if(state.step>(Math.abs(state.vx)>150?.15:.24)){state.step=0;playTone(79+Math.random()*28,.038,.018,'triangle')}}
 updateZone();updateNearby();
}
function tick(t){
 if(state.last&&t-state.last<15){window.requestAnimationFrame(tick);return}
 const dt=state.last?Math.min((t-state.last)/1000,.05):0;state.last=t;
 if(!state.reduced&&!anyDialog())state.clock+=dt;
 if(!anyDialog()){update(dt);render()}window.requestAnimationFrame(tick);
}
// Keep a complete station in view on narrow screens.
function approachOffset(){return Math.max(0,Math.min(60,Math.round(state.W*.57)-99))}
function travel(id,anchor){
 const z=zoneBy(id);if(!z)return;
 stopMovement();state.x=anchor??(id==='home'?z.travel:STATIONS.find(s=>s.zone===id).x-approachOffset());state.y=GROUND;state.vy=0;state.grounded=true;state.dir=1;
 state.cam=clamp(state.x-state.W*.43,0,Math.max(0,WORLD-state.W));
 hideTutorial();updateZone();updateNearby();render();canvas.focus({preventScroll:true});playTone(520,.07,.025,'triangle');
}
function interact(){
 const s=nearest();if(s){openProject(s.id,canvas)}else announce('Move closer to a project station.');
}
function appendStationCanvas(parent,id){
 const sprite=A.getStation(id),preview=document.createElement('canvas');preview.width=sprite.width;preview.height=sprite.height;
 const c=preview.getContext('2d');c.imageSmoothingEnabled=false;c.drawImage(sprite,0,0);parent.appendChild(preview);
}
function optionalLink(url,label){
 if(typeof url!=='string'||!/^https?:\/\//i.test(url))return '';
 return '<a href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">'+label+'</a>';
}
function openProject(id,opener){
 const p=projectBy(id),station=STATIONS.find(s=>s.id===id);if(!p||!station)return;
 stopMovement();hideTutorial();
 if($('#project-directory').open)$('#project-directory').close();
 if($('#help-dialog').open)$('#help-dialog').close();
 dialogOpener=opener?.isConnected?keyFocus(opener):canvas;
 state.discovered.add(id);try{localStorage.setItem('habib.visits.v4',JSON.stringify([...state.discovered]))}catch{}updateProgress();announce(p.title+' discovered. '+state.discovered.size+' of '+STATIONS.length+' projects.');
 $('#project-zone').textContent=zoneBy(station.zone).name;$('#project-title').textContent=p.title;
 $('#project-detail').innerHTML='<div class="project-detail"><div class="project-detail-grid"><div><div class="project-art" id="project-art" style="background:'+esc(p.tone)+'"></div><p class="project-art-label" id="project-art-label"></p></div><div class="project-intro"><p class="project-status">'+esc(p.category)+' · '+esc(p.status)+'</p><p>'+esc(p.overview)+'</p></div></div><h3>My contributions</h3><ul>'+p.contributions.map(v=>'<li>'+esc(v)+'</li>').join('')+'</ul><h3>Tools &amp; technologies</h3><div class="tech-tags">'+p.stack.map(v=>'<span>'+esc(v)+'</span>').join('')+'</div><h3>Project context</h3><p class="note">'+esc(p.note)+'</p><div class="detail-actions"><button type="button" id="visit-station">Go to station</button>'+optionalLink(p.github,'GitHub repository')+optionalLink(p.demo,'Live demo')+'</div></div>';
 const art=$('#project-art');
 const media=renderProjectGallery(p);if(media){if(p.video&&!p.image)$('#project-detail .project-detail-grid').after(media);else $('#project-detail').appendChild(media);}
 if(p.image){const img=document.createElement('img');img.alt=p.title+' screenshot';img.addEventListener('load',()=>{if(art.isConnected)$('#project-art-label').textContent='Click image to enlarge'},{once:true});img.addEventListener('error',()=>{img.remove();appendStationCanvas(art,id)},{once:true});img.src=p.image;art.appendChild(img);art.tabIndex=0;art.setAttribute('role','button');art.setAttribute('aria-label','Enlarge '+p.title+' screenshot');const show=()=>showProjectScreenshot(p,[p.image,...(p.gallery||[])],p.galleryCaptions||[],0,art);art.addEventListener('click',show);art.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();show()}})}else appendStationCanvas(art,id);
 $('#visit-station').addEventListener('click',()=>{dialogOpener=canvas;$('#project-dialog').close();travel(station.zone,station.x-approachOffset())});
 const next=STATIONS[(STATIONS.indexOf(station)+1)%STATIONS.length];
 const nextButton=document.createElement('button');nextButton.type='button';nextButton.textContent='Next: '+next.label;
 nextButton.addEventListener('click',()=>openProject(next.id,dialogOpener));
 $('#project-detail').querySelector('.detail-actions').appendChild(nextButton);
 const dialog=$('#project-dialog');if(!dialog.open)dialog.showModal();dialog.scrollTop=0;dialog.querySelector('.dialog-close').focus();playTone(670,.09,.035,'triangle');
}
function keyFocus(button){return button.closest&&button.closest('#project-directory')?$('#directory-button'):button}
function openDirectory(){
 if(anyDialog())return;stopMovement();hideTutorial();const dialog=$('#project-directory');
 const list=$('#directory-list');list.innerHTML=STATIONS.map(s=>{const p=projectBy(s.id),z=zoneBy(s.zone);return '<button type="button" class="directory-item" data-project="'+esc(s.id)+'"><span class="directory-thumbnail" style="--tone:'+esc(p.tone)+'"></span><span><strong>'+esc(p.title)+'</strong><small>'+(s.zone==='web'?esc(p.category):esc(z.name))+(state.discovered.has(s.id)?' · Discovered':'')+'</small></span></button>'}).join('');
 list.querySelectorAll('[data-project]').forEach(b=>{appendStationCanvas(b.querySelector('.directory-thumbnail'),b.dataset.project);b.addEventListener('click',()=>openProject(b.dataset.project,b))});
 filterDirectory('all');dialogOpener=$('#directory-button');dialog.showModal();dialog.scrollTop=0;dialog.querySelector('.dialog-close').focus();
}
function showHelp(){
 if(anyDialog())return;stopMovement();hideTutorial();dialogOpener=$('#help-button');$('#motion-toggle').checked=state.reduced;$('#help-dialog').showModal();$('#help-dialog').querySelector('.dialog-close').focus();
}
function filterDirectory(zone){
 const list=$('#directory-list');
 for(const b of list.querySelectorAll('[data-project]'))b.hidden=zone!=='all'&&!projectBy(b.dataset.project).filters.includes(zone);
 for(const b of $$('[data-scope]'))b.setAttribute('aria-pressed',String(b.dataset.scope===zone));
}
for(const b of $$('[data-scope]'))b.addEventListener('click',()=>filterDirectory(b.dataset.scope));
for(const dialog of $$('dialog')){
 dialog.querySelector('.dialog-close').addEventListener('click',()=>dialog.close());
 dialog.addEventListener('click',e=>{if(e.target!==dialog)return;const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()});
 dialog.addEventListener('close',()=>{dialog.querySelectorAll('video').forEach(v=>v.pause());stopMovement();if(!anyDialog()){if(dialogOpener?.isConnected)dialogOpener.focus({preventScroll:true});else canvas.focus({preventScroll:true});dialogOpener=null;}});
}
$('#directory-button').addEventListener('click',openDirectory);
$('#skip-projects').addEventListener('click',e=>{e.preventDefault();openDirectory()});
$('#help-button').addEventListener('click',showHelp);
$('#motion-toggle').addEventListener('change',e=>{state.reduced=e.target.checked;render()});
$('#close-tutorial').addEventListener('click',()=>{hideTutorial();canvas.focus({preventScroll:true})});
$('#interact-prompt').addEventListener('click',interact);
$('#home-button').addEventListener('click',()=>travel('home'));
$$('[data-zone]').forEach(b=>b.addEventListener('click',()=>travel(b.dataset.zone)));
function keyName(key){return {a:'left',arrowleft:'left',d:'right',arrowright:'right',shift:'run',' ':'jump',w:'jump',arrowup:'jump',e:'interact'}[key.toLowerCase()]}
window.addEventListener('keydown',e=>{
 if(anyDialog()||e.ctrlKey||e.altKey||e.metaKey)return;const k=keyName(e.key);if(!k)return;
 if(document.activeElement!==canvas&&document.activeElement!==document.body&&document.activeElement?.closest('a,button,input,select,textarea'))return;
 e.preventDefault();if(k==='interact'){if(!e.repeat)interact()}else if(k==='jump'){if(!e.repeat)state.jump=true}else keys.add(k);
});
window.addEventListener('keyup',e=>{const k=keyName(e.key);if(k)keys.delete(k)});
window.addEventListener('blur',stopMovement);
document.addEventListener('visibilitychange',()=>{if(document.hidden)stopMovement()});
$$('[data-control]').forEach(button=>{
 const k=button.dataset.control;
 button.addEventListener('pointerdown',e=>{
  e.preventDefault();if(button.disabled)return;
  if(k==='jump')state.jump=true;else if(k==='interact')interact();else touch.add(k);
  button.setPointerCapture(e.pointerId);button.classList.add('pressed');hideTutorial();
 });
 const release=()=>{touch.delete(k);button.classList.remove('pressed')};
 button.addEventListener('pointerup',release);button.addEventListener('pointercancel',release);button.addEventListener('lostpointercapture',release);
 button.addEventListener('click',e=>{if(e.detail!==0)return;if(k==='jump')state.jump=true;else if(k==='interact')interact();else if(k==='left'||k==='right'){state.target={x:clamp(state.x+(k==='left'?-1:1)*55,20,WORLD-20),open:null}}else if(k==='run'){if(touch.has('run'))touch.delete('run');else touch.add('run')}});
});
canvas.addEventListener('pointermove',e=>{
 const b=canvas.getBoundingClientRect(),wx=(e.clientX-b.left)*state.W/b.width+state.cam,wy=(e.clientY-b.top)*WHEIGHT/b.height;
 canvas.style.cursor=STATIONS.some(s=>{const a=stationBounds(s);return wx>=a.x&&wx<=a.x+a.w&&wy>=a.y-21&&wy<=GROUND+6})?'pointer':'default';
});
canvas.addEventListener('click',e=>{
 if(anyDialog())return;const b=canvas.getBoundingClientRect();const wx=(e.clientX-b.left)*state.W/b.width+state.cam,wy=(e.clientY-b.top)*WHEIGHT/b.height;
 canvas.focus({preventScroll:true});hideTutorial();
 const station=STATIONS.find(s=>{const a=stationBounds(s);return wx>=a.x-3&&wx<=a.x+a.w+3&&wy>=a.y-21&&wy<=GROUND+6});
 if(station){if(Math.abs(state.x-station.x)<74)openProject(station.id,canvas);else state.target={x:station.x-12,open:station.id}}
 else if(wy>130)state.target={x:clamp(wx,20,WORLD-20),open:null};
});
// Original synthesized audio. It stays muted until an explicit user action.
function playTone(freq,duration,volume=.03,type='sine'){
 if(!sound||!audio||audio.state!=='running')return;
 const now=audio.currentTime,o=audio.createOscillator(),g=audio.createGain();o.type=type;o.frequency.setValueAtTime(freq,now);g.gain.setValueAtTime(.0001,now);g.gain.exponentialRampToValueAtTime(volume,now+.009);g.gain.exponentialRampToValueAtTime(.0001,now+duration);o.connect(g);g.connect(audio.destination);o.start(now);o.stop(now+duration+.02);
}
const melody=[261.63,329.63,392,329.63,293.66,349.23,440,392,261.63,329.63,523.25,392,220,261.63,349.23,293.66];
function playMusic(){if(!sound||document.hidden)return;const note=melody[musicStep%melody.length];playTone(note,.42,.018,'triangle');if(musicStep%4===0)playTone(note/2,.64,.009,'sine');musicStep++}
$('#sound-button').addEventListener('click',async()=>{
 canvas.focus({preventScroll:true});if(sound){sound=false;clearInterval(musicTimer);musicTimer=null;$('#sound-label').textContent='Sound off';$('#sound-button').setAttribute('aria-pressed','false');return}
 try{const Audio=window.AudioContext||window.webkitAudioContext;if(!Audio)throw Error('Audio unavailable');audio=audio||new Audio();await audio.resume();sound=true;$('#sound-label').textContent='Sound on';$('#sound-button').setAttribute('aria-pressed','true');playMusic();musicTimer=setInterval(playMusic,620)}catch{announce('Audio is unavailable in this browser.')}
});
try{
 if(!ctx)throw Error('Canvas unavailable');
 try{const seen=JSON.parse(localStorage.getItem('habib.visits.v4')||'[]');for(const item of seen)if(projectBy(item))state.discovered.add(item)}catch{}
 A.warmup();resize();updateZone();updateNearby();updateProgress();$('#loading-screen').hidden=true;
 if('ResizeObserver'in window)new ResizeObserver(resize).observe(view);else window.addEventListener('resize',resize);
 window.requestAnimationFrame(tick);
}catch(error){
 console.error(error);$('#loading-screen').hidden=true;$('#tutorial').hidden=true;announce('The world could not render. Use All projects to view the case studies.');
}
})();
