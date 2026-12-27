// Фото: по нажатию открываются на весь экран, листать можно фото того же села или раздела
(()=>{
  const near=a=>a.closest('.selo,section'),pics=[...document.querySelectorAll('.ph a')].map(a=>{
    const im=a.firstElementChild,v=a.closest('.selo');
    return {a,file:a.getAttribute('href'),small:im.getAttribute('src'),name:(v?v.querySelector('h2').firstChild.textContent.trim()+'. ':'')+im.alt,alt:im.alt};
  });
  pics.forEach(p=>p.a.addEventListener('click',e=>{
    if(e.ctrlKey||e.metaKey||e.shiftKey)return;
    e.preventDefault();
    const l=pics.filter(x=>near(x.a)===near(p.a));
    Viewer.open(l,l.indexOf(p));
  }));
})();
