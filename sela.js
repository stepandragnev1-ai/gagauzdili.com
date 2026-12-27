// Сёла: поиск, выбор района, фото на весь экран
(()=>{
  const all=[...document.querySelectorAll('.selo')],btns=[...document.querySelectorAll('.flt button')];
  const key=t=>fold(t).replace(/ё/g,'е').replace(/й/g,'и').replace(/[^a-zа-яәöüçşţêə]/g,'');
  const keys=all.map(a=>[...a.querySelector('h2').childNodes].map(n=>key(n.textContent)).filter(Boolean));
  let d='';
  const show=()=>{
    const v=$('q').value,q=key(v);let n=0;
    $('qClear').hidden=!v;
    all.forEach((a,i)=>{const ok=(!d||a.dataset.d===d)&&(!q||keys[i].some(k=>k.includes(q)));a.hidden=!ok;n+=ok;});
    $('none').hidden=n>0;
  };
  btns.forEach(b=>b.addEventListener('click',()=>{d=b.dataset.d;btns.forEach(x=>x.setAttribute('aria-pressed',x===b));show();}));
  $('q').addEventListener('input',()=>{if(d){d='';btns.forEach((x,i)=>x.setAttribute('aria-pressed',!i));}show();});
  $('q').addEventListener('keydown',e=>{if(e.key==='Enter')e.target.blur();});
  document.querySelectorAll('.vse a').forEach(a=>a.addEventListener('click',()=>{$('q').value='';d='';btns.forEach((x,i)=>x.setAttribute('aria-pressed',!i));show();a.closest('details').open=false;}));
  $('qClear').addEventListener('click',()=>{$('q').value='';show();$('q').focus();});
})();
