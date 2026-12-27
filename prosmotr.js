// Просмотр картинок на весь экран: листать, скачать, отправить
const Viewer=(()=>{
  const probe=new File([''],'a.jpg',{type:'image/jpeg'});
  const canSend=!!(navigator.canShare&&navigator.canShare({files:[probe]}));
  const send=async(f,b)=>{
    b.disabled=true;
    try{
      const blob=await(await fetch(f)).blob();
      await navigator.share({files:[new File([blob],f.split('/').pop(),{type:'image/jpeg'})]});
    }catch(e){if(e.name!=='AbortError')open(f,'_blank');}
    b.disabled=false;
  };
  const d=document.createElement('dialog');
  d.id='viewer';d.setAttribute('aria-label','Просмотр картинки');
  d.innerHTML=`<div class="v-top"><b></b><button class="v-x" aria-label="Закрыть">×</button></div>
    <div class="v-pic"><button class="v-go" data-s="-1" aria-label="Предыдущая">‹</button><img alt=""><button class="v-go" data-s="1" aria-label="Следующая">›</button></div>
    <div class="v-bot"><a class="btn">Скачать</a><button class="btn alt"${canSend?'':' hidden'}>Отправить</button></div>`;
  document.body.append(d);
  const [title,img,save,share]=['.v-top b','.v-pic img','.v-bot a','.v-bot button'].map(s=>d.querySelector(s));
  let list=[],i=0,onMove=null;
  const show=()=>{
    const c=list[i];
    title.textContent=c.name;img.alt=c.alt||c.name;
    // сразу маленькая картинка, потом чёткая
    img.src=c.small;const big=new Image();big.onload=()=>{if(list[i]===c)img.src=c.file;};big.src=c.file;
    save.href=c.file;save.download='gagauzdili-'+c.file.split('/').pop();
    if(onMove)onMove(i);
  };
  const go=s=>{i=(i+s+list.length)%list.length;show();};
  d.addEventListener('click',e=>{
    const b=e.target.closest('.v-go');
    if(b)go(+b.dataset.s);else if(e.target.closest('.v-x')||e.target===d||e.target.matches('.v-pic'))d.close();
  });
  share.addEventListener('click',()=>send(list[i].file,share));
  d.addEventListener('keydown',e=>{if(e.key==='ArrowRight')go(1);if(e.key==='ArrowLeft')go(-1);});
  swipe(d.querySelector('.v-pic'),go);
  // Карточки на странице
  const cards=[...document.querySelectorAll('.card')].map(c=>{const a=c.querySelector('a'),m=a.querySelector('img');return {c,a,file:a.getAttribute('href'),small:m.getAttribute('src'),name:c.querySelector('figcaption').textContent,alt:m.alt};});
  const openAt=(l,n,f)=>{list=l;i=n;onMove=f||null;show();d.showModal();};
  cards.forEach((c,n)=>{
    c.a.addEventListener('click',e=>{if(e.ctrlKey||e.metaKey||e.shiftKey)return;e.preventDefault();openAt(cards,n);});
    const b=c.c.querySelector('.share');
    if(canSend){b.hidden=false;b.addEventListener('click',()=>send(c.file,b));}
  });
  return {open:openAt};
})();
// Смахивание влево и вправо; двумя пальцами можно увеличивать
function swipe(el,go){
  let x=0,y=0,on=false;
  el.addEventListener('touchstart',e=>{on=e.touches.length===1&&(!window.visualViewport||visualViewport.scale<1.05);x=e.touches[0].clientX;y=e.touches[0].clientY;},{passive:true});
  el.addEventListener('touchend',e=>{
    if(!on)return;on=false;
    const dx=e.changedTouches[0].clientX-x,dy=e.changedTouches[0].clientY-y;
    if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.4){if(e.cancelable)e.preventDefault();go(dx<0?1:-1);}
  });
}
