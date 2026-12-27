// Главная: праздничный блок, слово дня, интересное, быстрый поиск
// ПРАЗДНИЧНЫЙ БЛОК: сам появляется 15 декабря и уходит после 15 января
(()=>{
  const d=(now.getMonth()+1)*100+now.getDate();
  const s=d>=1215||d<=105?['Eni Yılınız kutluca olsun!','Allaa versin saalık, kısmet, bereket!','kartochki.html#otkrytki','Открытка для родных']
    :d<=108?['Kolada geldi!','Рождество пришло! Рождественские песни и поздравления на гагаузском.','kolada.html#kolada','Колядки с переводом']
    :d<=115?['Hêy-hêy!','Старый Новый год! «Трака-трака», сурва и поздравления на гагаузском.','kolada.html#hey-hey','Хей-хей с переводом']:null;
  if(!s)return;
  $('seasonG').textContent=s[0];$('seasonR').textContent=s[1];$('seasonR').lang=/[а-я]/.test(s[1])?'ru':'gag';$('seasonGo').href=s[2];$('seasonGo').textContent=s[3];
  $('season').hidden=false;
})();
const dayList=words.filter(w=>w.meaning);
const day=dayList[Math.floor(Date.UTC(now.getFullYear(),now.getMonth(),now.getDate())/864e5)%dayList.length];
$('dayWord').textContent=cap(day.gag);
$('dayRu').textContent=day.ru;
$('dayNote').textContent=day.meaning;

const pick=(id,cls,t)=>document.querySelector(`#${id} ${cls}`).innerHTML=t;
let turn=dayNo;
function today(){
  const f=facts[turn%facts.length],r=riddles[turn%riddles.length],s=says[turn%says.length];
  pick('fact','p',f[0]);$('fact').href=f[1];
  pick('riddle','.g',esc(r[0]));
  pick('riddle','.ans',`<b lang="gag">${esc(r[1])}</b> — ${esc(r[2])}<br><small>${esc(r[3])}</small>`);
  document.querySelector('#riddle .ans').hidden=true;document.querySelector('#riddle button').hidden=false;
  $('sayG').textContent=s[0];$('sayR').textContent=s[1];
}
document.querySelector('#riddle button').addEventListener('click',e=>{e.target.hidden=true;document.querySelector('#riddle .ans').hidden=false;});
$('again').addEventListener('click',()=>{turn++;today();});
today();
const h=nextDays(1)[0];
pick('near','.g',h.g);pick('near','.r',`${h.r}, ${dateRu(h.d)}. <b>${leftRu(h.left)[0].toUpperCase()+leftRu(h.left).slice(1)}</b>`);
// Быстрый поиск под строкой
function live(){
  const q=$('q').value;
  if(!fold(q)){$('live').hidden=true;return;}
  const w=findWords(q).slice(0,4),{tp,tx}=findPages(q);
  $('live').innerHTML=w.map(x=>`<a href="slovar.html?q=${encodeURIComponent(x.gag)}"><b lang="gag">${cap(x.gag)}</b><span>${x.ru}</span></a>`).join('')
    +tp.slice(0,3).map(topicHtml).join('')+tx.slice(0,w.length+tp.length>4?1:3).map(textHtml(q)).join('')
    ||'<p>Пока ничего. Попробуйте другое слово.</p>';
  $('live').hidden=false;
}
$('q').addEventListener('input',live);
$('q').addEventListener('focus',live);
pagesReady.push(()=>{if(document.activeElement===$('q'))live();});
$('heroSearch').addEventListener('keydown',e=>{if(e.key==='Escape')$('live').hidden=true;});
document.addEventListener('click',e=>{if(!e.target.closest('#heroSearch'))$('live').hidden=true;});
