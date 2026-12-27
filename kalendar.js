// Перекидной календарь, месяцы и праздники года
const YEAR=2027;
const pad=i=>String(i+1).padStart(2,'0');
const sheets=months.map((m,i)=>({file:`cards/ay-${pad(i)}.jpg`,small:`cards/ay-${pad(i)}-b.webp`,name:`${m.gag}, ${m.ru.toLowerCase()} ${YEAR}`}));
let at=now.getFullYear()===YEAR?now.getMonth():0,busy=false;
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
$('months').innerHTML=months.map((m,i)=>`<li><button data-i="${i}"><span class="g" lang="gag">${m.gag}</span><span>${m.ru}</span><span class="n">${i===now.getMonth()?'<span class="now">сейчас</span> ':''}${m.note}</span></button></li>`).join('');
const mark=()=>{
  document.querySelectorAll('#months button').forEach((b,i)=>b.setAttribute('aria-pressed',i===at));
  $('sheet').setAttribute('aria-label','Открыть на весь экран: '+sheets[at].name);
  [1,11].forEach(s=>{new Image().src=sheets[(at+s)%12].small;});
};
const put=i=>{at=i;$('sheetImg').src=sheets[i].small;$('sheetImg').alt=sheets[i].name;mark();};
// Лист поднимается вверх, как у настенного календаря; назад опускается сверху
async function turn(to,back){
  if(busy||to===at)return;
  $('wSay').textContent=sheets[to].name;
  const leaf=$('leaf'),im=leaf.firstElementChild;
  if(calm||!leaf.animate){put(to);return;}
  busy=true;
  try{
    im.src=sheets[back?to:at].small;await im.decode().catch(()=>{});
    if(!back){const n=new Image();n.src=sheets[to].small;await n.decode().catch(()=>{});}
    leaf.hidden=false;if(!back)put(to);
    const up={transform:'rotateX(100deg)',filter:'brightness(.55)'},flat={transform:'rotateX(0deg)',filter:'brightness(1)'};
    await leaf.animate(back?[up,flat]:[flat,up],{duration:480,easing:back?'cubic-bezier(.2,.7,.3,1)':'cubic-bezier(.5,0,.8,.5)'}).finished;
    if(back)put(to);
    await $('sheetImg').decode().catch(()=>{});
  }finally{leaf.hidden=true;busy=false;}
}
const step=s=>turn((at+s+12)%12,s<0);
$('wNext').addEventListener('click',()=>step(1));
$('wPrev').addEventListener('click',()=>step(-1));
const full=()=>Viewer.open(sheets,at,i=>{if(i!==at)put(i);});
$('sheet').addEventListener('click',full);
$('wOpen').addEventListener('click',full);
swipe($('wall'),step);
$('months').addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;
  const i=+b.dataset.i;turn(i,i<at);
  const r=$('wall').getBoundingClientRect();
  if(r.bottom<200||r.top>innerHeight-200)$('wall').scrollIntoView({behavior:calm?'auto':'smooth',block:'center'});
});
put(at);
// Подсказка: лист один раз чуть приподнимается, видно, что его можно перевернуть
if(!calm&&'IntersectionObserver' in window)new IntersectionObserver((e,o)=>{
  if(!e[0].isIntersecting)return;o.disconnect();
  setTimeout(async()=>{
    if(busy)return;const leaf=$('leaf'),im=leaf.firstElementChild,was=at;
    im.src=sheets[at].small;await im.decode().catch(()=>{});if(busy||at!==was)return;
    busy=true;$('sheetImg').src=sheets[(at+1)%12].small;await $('sheetImg').decode().catch(()=>{});leaf.hidden=false;
    await leaf.animate([{transform:'rotateX(0)'},{transform:'rotateX(38deg)',offset:.45},{transform:'rotateX(0)'}],{duration:1300,easing:'ease-in-out'}).finished;
    $('sheetImg').src=sheets[at].small;await $('sheetImg').decode().catch(()=>{});leaf.hidden=true;busy=false;
  },700);
},{threshold:.6}).observe($('wall'));

$('year').innerHTML=nextDays(14).map((h,i)=>`<li${i?'':' class="first"'}><a href="${h.u}"><span class="d">${dateRu(h.d)}</span><span class="g" lang="gag">${h.g}</span><span class="r">${h.r}</span><span class="l">${leftRu(h.left)}</span></a></li>`).join('');
