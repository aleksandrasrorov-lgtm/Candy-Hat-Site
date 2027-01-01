/* Уютные интерьеры Конфетного королевства */
(()=>{
'use strict';

let room = null;
const originalDraw = draw;
const originalUpdate = update;
const originalInteract = interact;

const rooms = {
 '🏰 ПЛОЩАДЬ': {
  title:'Домик Арчи', wall:'#f6dfdf', floor:'#e9c6d1',
  rug:'#c7a6df', accent:'#d99db5',
  props:['🧁','🍓','📚','🫖']
 },
 '🥖 ПЕКАРНЯ': {
  title:'Пекарня Бруно', wall:'#f4dfbd', floor:'#d7ad83',
  rug:'#b86e52', accent:'#9e654c',
  props:['🥖','🍞','🧺','🫙']
 },
 '🌷 САД': {
  title:'Домик Люми', wall:'#e9e0fa', floor:'#c8d9b8',
  rug:'#b6a2df', accent:'#9b83ca',
  props:['🌷','🦋','🪴','✨']
 },
 '🍬 МАСТЕРСКАЯ': {
  title:'Мастерская Миры', wall:'#f8dce9', floor:'#e8c1d4',
  rug:'#d99aba', accent:'#a86d9b',
  props:['🍬','🎀','🍭','💎']
 },
 '🍯 ФЕРМА': {
  title:'Домик Томы', wall:'#f3e5b9', floor:'#d8c18c',
  rug:'#b4bd7b', accent:'#b48b45',
  props:['🍯','🌻','🧺','🌿']
 },
 '📚 БИБЛИОТЕКА': {
  title:'Библиотека Феликса', wall:'#dce7f3', floor:'#b7c8dc',
  rug:'#8da7c6', accent:'#6d83a6',
  props:['📚','🐱','🕯️','🗝️']
 }
};

const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));

function buildingAt(){
 return buildings.find(b=>
  state.x>b.x-24 && state.x<b.x+b.w+24 &&
  state.y>b.y-24 && state.y<b.y+b.h+24
 );
}

function enter(b){
 room={building:b,config:rooms[b.name]||rooms['🏰 ПЛОЩАДЬ']};
 toast('Добро пожаловать: '+room.config.title+'!');
}

function rounded(x,y,w,h,r,fill,stroke){
 ctx.fillStyle=fill;
 ctx.beginPath();
 ctx.roundRect(x,y,w,h,r);
 ctx.fill();

 if(stroke){
  ctx.strokeStyle=stroke;
  ctx.lineWidth=3;
  ctx.stroke();
 }
}

function drawInterior(){
 const w=view.w;
 const h=view.h;
 const c=room.config;
 const wallH=h*.61;

 ctx.clearRect(0,0,w,h);

 const grad=ctx.createLinearGradient(0,0,0,h);
 grad.addColorStop(0,c.wall);
 grad.addColorStop(1,c.floor);
 ctx.fillStyle=grad;
 ctx.fillRect(0,0,w,h);

 ctx.fillStyle=c.wall;
 ctx.fillRect(0,0,w,wallH);

 ctx.fillStyle='#fff7';
 ctx.fillRect(0,wallH-8,w,8);

 ctx.fillStyle=c.floor;
 ctx.fillRect(0,wallH,w,h-wallH);

 // Деревянные доски пола
 ctx.strokeStyle='#8c6b6b22';
 ctx.lineWidth=2;

 for(let y=wallH+30;y<h;y+=42){
  ctx.beginPath();
  ctx.moveTo(0,y);
  ctx.lineTo(w,y);
  ctx.stroke();
 }

 for(let x=-80;x<w+80;x+=110){
  ctx.beginPath();
  ctx.moveTo(x,wallH);
  ctx.lineTo(x-70,h);
  ctx.stroke();
 }

 // Декоративная отделка стен
 ctx.fillStyle=c.accent;
 ctx.fillRect(0,18,w,7);
 ctx.fillRect(0,wallH-13,w,6);

 // Окно
 const wx=w*.13,wy=h*.13;
 const ww=Math.min(115,w*.2);
 const wh=Math.min(125,h*.24);

 rounded(wx,wy,ww,wh,12,'#fff8e9','#fff');
 rounded(wx+8,wy+8,ww-16,wh-16,6,'#a9d8ed');

 ctx.fillStyle='#fff';
 ctx.fillRect(wx+ww/2-3,wy+8,6,wh-16);
 ctx.fillRect(wx+8,wy+wh/2-3,ww-16,6);

 ctx.fillStyle='#f6d5e4';
 ctx.fillRect(wx-8,wy+wh-4,ww+16,12);

 // Картина на стене
 rounded(w*.72,h*.13,Math.min(105,w*.18),82,7,'#b98569','#fff4');
 ctx.font='38px sans-serif';
 ctx.textAlign='center';
 ctx.fillText(c.props[0],w*.81,h*.13+53);

 // Полка
 rounded(w*.68,h*.34,w*.23,18,6,'#9b6c55');

 for(let i=0;i<3;i++){
  ctx.font='25px sans-serif';
  ctx.fillText(c.props[(i+1)%c.props.length],
   w*(.71+i*.075),h*.34-8);
 }

 // Мягкий ковёр
 ctx.save();
 ctx.translate(w*.5,h*.78);
 ctx.scale(1,.43);
 ctx.beginPath();
 ctx.ellipse(0,0,w*.31,85,0,0,Math.PI*2);
 ctx.fillStyle=c.rug;
 ctx.fill();
 ctx.strokeStyle='#fff9';
 ctx.lineWidth=5;
 ctx.stroke();
 ctx.restore();

 // Диван
 rounded(w*.11,h*.58,w*.29,h*.17,18,'#fff0e8','#d9b7a9');
 rounded(w*.13,h*.55,w*.25,h*.12,17,c.accent,'#fff8');
 rounded(w*.16,h*.57,w*.08,h*.07,10,'#fff1f4');
 rounded(w*.27,h*.57,w*.08,h*.07,10,'#fff1f4');

 // Стол
 rounded(w*.59,h*.62,w*.22,h*.09,13,'#a97556','#fff5');
 rounded(w*.62,h*.70,w*.025,h*.13,5,'#80543f');
 rounded(w*.76,h*.70,w*.025,h*.13,5,'#80543f');

 ctx.font='31px sans-serif';
 ctx.fillText(c.props[1],w*.70,h*.61);

 // Растение и лампа
 ctx.font='39px sans-serif';
 ctx.fillText('🪴',w*.91,h*.80);

 ctx.strokeStyle='#a87955';
 ctx.lineWidth=5;
 ctx.beginPath();
 ctx.moveTo(w*.53,h*.24);
 ctx.lineTo(w*.53,h*.48);
 ctx.stroke();

 ctx.fillStyle='#f8d98b';
 ctx.beginPath();
 ctx.moveTo(w*.46,h*.27);
 ctx.lineTo(w*.60,h*.27);
 ctx.lineTo(w*.57,h*.18);
 ctx.lineTo(w*.49,h*.18);
 ctx.closePath();
 ctx.fill();

 // Дверь
 rounded(w*.43,h*.53,w*.14,h*.31,12,'#91664e','#fff8');

 ctx.fillStyle='#e7c77a';
 ctx.beginPath();
 ctx.arc(w*.54,h*.69,4,0,Math.PI*2);
 ctx.fill();

 // Игрок
 ctx.font='45px sans-serif';
 ctx.textAlign='center';
 ctx.fillText('🧙',w*.5,h*.89);

 // Название комнаты
 rounded(12,12,Math.min(280,w-24),42,15,'#fffE');
 ctx.fillStyle='#624b68';
 ctx.font='bold 14px Nunito, sans-serif';
 ctx.textAlign='left';
 ctx.fillText('🏡 '+c.title,25,39);

 rounded(w*.5-115,h-48,230,34,17,'#fffE');
 ctx.fillStyle='#624b68';
 ctx.font='bold 12px Nunito, sans-serif';
 ctx.textAlign='center';
 ctx.fillText('E — выйти из домика',w*.5,h-26);
}

draw=function(){
 if(room){
  drawInterior();
  return;
 }
 originalDraw();
};

update=function(dt){
 if(!room){
  originalUpdate(dt);
  return;
 }

 let dx=0,dy=0;

 if(keys.ArrowUp||keys.w||keys.W||keys['ц'])dy--;
 if(keys.ArrowDown||keys.s||keys.S||keys['ы'])dy++;
 if(keys.ArrowLeft||keys.a||keys.A||keys['ф'])dx--;
 if(keys.ArrowRight||keys.d||keys.D||keys['в'])dx++;

 if(dx||dy){
  const len=Math.hypot(dx,dy);
  room.x=clamp((room.x||0)+dx/len*dt*.18,-1,1);
  room.y=clamp((room.y||0)+dy/len*dt*.18,-1,1);
 }
};

interact=function(){
 if(modalOpen)return;

 if(room){
  room=null;
  toast('Ты вышел обратно на улицу.');
  return;
 }

 const b=buildingAt();

 if(b){
  enter(b);
  return;
 }

 originalInteract();
};

})();
