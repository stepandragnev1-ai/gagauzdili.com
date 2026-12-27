// Словарь: список, карточки, темы и поиск
const SHORT=24;
const params=new URLSearchParams(location.search);
const tags=['все',...new Set(all.map(w=>w.tag))];
const state={tag:tags.includes(params.get('tag'))?params.get('tag'):'все',q:params.get('q')||'',view:'list',i:0,back:false,full:false};
$('tags').innerHTML=tags.map(t=>`<button data-tag="${t}">${t[0].toUpperCase()+t.slice(1)}</button>`).join('');
$('q').value=state.q;
let shown=[];
function row(w){
  const inner=`<span class="g" lang="gag">${cap(w.gag)}${w.cyr?`<span class="c" lang="gag-Cyrl">${w.cyr}</span>`:''}</span><span class="r">${w.ru}${w.alt?`<small>также: ${w.alt}</small>`:''}</span>`;
  return w.meaning?`<details class="item"><summary>${inner}</summary><p>${w.meaning}</p></details>`:`<div class="item"><div class="row">${inner}</div></div>`;
}
function renderFound(q){
  const {tp,tx}=findPages(q);
  $('found').innerHTML=tp.length+tx.length?'<h2>Ещё на сайте</h2>'+tp.map(topicHtml).join('')+tx.map(textHtml(q)).join(''):'';
  $('found').hidden=!(tp.length+tx.length);
  return tp.length+tx.length;
}
function render(){
  const q=fold(state.q);
  shown=(q?findWords(state.q):all).filter(w=>state.tag==='все'||w.tag===state.tag);
  const found=renderFound(state.q);
  state.i=0;state.back=false;
  press('#tags button',b=>b.dataset.tag===state.tag);
  press('.seg button',b=>b.dataset.view===state.view);
  $('count').textContent=shown.length+' '+plural(shown.length,'слово','слова','слов');
  $('qClear').hidden=!state.q;
  $('empty').hidden=shown.length>0||found>0;
  $('count').hidden=!shown.length;
  $('list').hidden=state.view!=='list'||!shown.length;
  $('cards').hidden=state.view!=='cards'||!shown.length;
  const short=state.view==='list'&&state.tag==='все'&&!q&&!state.full;
  $('more').hidden=!short;
  $('more').textContent=`Показать все ${shown.length} ${plural(shown.length,'слово','слова','слов')}`;
  if(state.view==='list')$('list').innerHTML=(short?shown.slice(0,SHORT):shown).map(row).join('');
  else card();
}
function card(){
  const w=shown[state.i];
  if(!w)return;
  $('count').textContent=`Карточка ${state.i+1} из ${shown.length}`;
  $('flip').className='flip'+(state.back?' back':'');
  $('flip').innerHTML=state.back?`<b>${w.ru}</b><span>${w.meaning||''}</span>`:`<b lang="gag">${cap(w.gag)}</b><span>${w.cyr||''}</span><span>Нажмите, чтобы увидеть перевод</span>`;
  $('prev').disabled=state.i===0;
  $('next').disabled=state.i===shown.length-1;
}
$('flip').addEventListener('click',()=>{state.back=!state.back;card();});
$('prev').addEventListener('click',()=>{state.i--;state.back=false;card();});
$('next').addEventListener('click',()=>{state.i++;state.back=false;card();});
$('more').addEventListener('click',()=>{state.full=true;render();});
$('tags').addEventListener('click',e=>{const b=e.target.closest('button');if(b){state.tag=b.dataset.tag;state.q=$('q').value='';render();}});
document.querySelector('.seg').addEventListener('click',e=>{const b=e.target.closest('button');if(b){state.view=b.dataset.view;render();}});
const search=v=>{state.q=v;state.tag='все';history.replaceState(null,'',v?'?q='+encodeURIComponent(v):location.pathname);render();};
$('q').addEventListener('input',e=>search(e.target.value));
$('q').addEventListener('keydown',e=>{if(e.key==='Enter')e.target.blur();});
$('qClear').addEventListener('click',()=>{$('q').value='';search('');$('q').focus();});
render();
if(state.q)loadPages(()=>renderFound(state.q));else pagesReady.push(()=>{if(state.q){const n=renderFound(state.q);$('empty').hidden=shown.length>0||n>0;}});
if(state.tag!=='все')document.querySelector('#tags [aria-pressed=true]').scrollIntoView({block:'nearest',inline:'center'});

// Пришли из поиска: сразу показываем найденное
if(new URLSearchParams(location.search).get('q'))requestAnimationFrame(()=>{const b=$('q').closest('.search');scrollTo({top:b.getBoundingClientRect().top+scrollY-76,behavior:'instant'});});
