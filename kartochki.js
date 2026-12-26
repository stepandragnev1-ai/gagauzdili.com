// Фотокарточки: кнопка «Отправить» там, где телефон умеет делиться файлами
const probe=new File([''],'a.jpg',{type:'image/jpeg'});
if(navigator.canShare&&navigator.canShare({files:[probe]}))document.querySelectorAll('.share').forEach(b=>{
  b.hidden=false;
  b.addEventListener('click',async()=>{
    b.disabled=true;
    try{
      const blob=await(await fetch(b.dataset.f)).blob();
      await navigator.share({files:[new File([blob],b.dataset.f.split('/').pop(),{type:'image/jpeg'})]});
    }catch(e){if(e.name!=='AbortError')open(b.dataset.f,'_blank');}
    b.disabled=false;
  });
});
