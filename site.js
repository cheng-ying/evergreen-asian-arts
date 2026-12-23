const $=s=>document.querySelector(s);
const menu=$('#menu'), nav=$('#nav'), lang=$('#language');
function toggleMenu(open){
  nav.classList.toggle('open',open);
  menu.setAttribute('aria-expanded',String(open));
  menu.querySelector('path').setAttribute('d',open?'M4 4l18 18M22 4L4 22':'M2 6h22M2 13h22M2 20h22');
}
menu.onclick=()=>toggleMenu(!nav.classList.contains('open'));
document.addEventListener('click',e=>{if(!menu.contains(e.target))toggleMenu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){toggleMenu(false);menu.focus()}});
const translations=[...document.querySelectorAll('[data-zh]')].map(el=>[el,el.textContent]);
let zh=false;
let idx=0;
const shots=[
['audience','A comedian facing the audience at SeattleTKX’s third anniversary show','虾图三周年演出，演员面对剧场中的观众'],
['hosts','Two performers sharing the stage at SeattleTKX','虾图三周年演出，两位演员同台'],
['dance','A group dance at the anniversary performance','三周年演出中的群舞']
];
function show(i){
 idx=i;
 $('#scene').src=shots[i][0]+'.webp';
 $('#scene').alt=shots[i][zh?2:1];
 [...$('#dots').children].forEach((b,j)=>{
  b.setAttribute('aria-pressed',String(i===j));
  b.setAttribute('aria-label',shots[j][zh?2:1]);
 });
}
shots.forEach((s,i)=>{const b=document.createElement('button');b.onclick=()=>show(i);$('#dots').append(b)});
let x;
$('#scene').addEventListener('touchstart',e=>{x=e.touches[0].clientX},{passive:true});
$('#scene').addEventListener('touchend',e=>{const d=x-e.changedTouches[0].clientX;if(Math.abs(d)>48)show((idx+(d>0?1:-1)+shots.length)%shots.length)},{passive:true});
const theatre=$('[data-alt]'),alt=theatre.alt;
function translate(){
 document.documentElement.lang=zh?'zh-Hans':'en';
 translations.forEach(([el,en])=>el.textContent=zh?el.dataset.zh:en);
 lang.querySelector('span').textContent=zh?'EN':'中文';
 lang.setAttribute('aria-label',zh?'Switch to English':'切换至中文');
 menu.setAttribute('aria-label',zh?'导航菜单':'Menu');
 nav.setAttribute('aria-label',zh?'主导航':'Main');
 theatre.alt=zh?theatre.dataset.alt:alt;
 show(idx);
}
const url=new URL(location.href);
zh=url.searchParams.get('lang')==='zh';
lang.onclick=()=>{
 const anchor=location.hash&&document.getElementById(location.hash.slice(1));
 const anchored=anchor&&Math.abs(anchor.getBoundingClientRect().top)<120;
 zh=!zh;
 const u=new URL(location.href);
 if(zh)u.searchParams.set('lang','zh');else u.searchParams.delete('lang');
 history.replaceState(null,'',u);
 translate();
 if(anchored)anchor.scrollIntoView({behavior:'instant'});
};
translate();
let timer;
document.querySelectorAll('.copy').forEach(b=>b.onclick=async()=>{
 const u=new URL(location.href);u.search=zh?'?lang=zh':'';u.hash='nonprofit';
 const val=b.id==='copyEin'?$('#ein').textContent:(b.dataset.copy||u.href);
 try{
  await navigator.clipboard.writeText(val);
  $('#notice').textContent=b.dataset.copy==='SeattleTKX'
   ? (zh?'微信号已复制，打开微信「添加朋友」粘贴即可。':'ID copied. Paste it into Add Contacts in WeChat.')
   : (zh?'已复制到剪贴板':(b.id==='copyLink'?'Section link':val)+' copied');
  clearTimeout(timer);timer=setTimeout(()=>$('#notice').textContent='',2100);
 }catch{window.prompt(zh?'请复制以下内容':'Copy this text',val)}
});
// Direct links to an archived event should reveal its description.
function revealEvent(){
 const item=document.getElementById(location.hash.slice(1));
 if(item?.matches('#events details')){
  item.open=true;
  item.scrollIntoView({behavior:'instant'});
 }
}
window.addEventListener('hashchange',revealEvent);
revealEvent();
