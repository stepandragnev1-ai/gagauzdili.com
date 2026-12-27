// Поиск фамилии: русскими или латинскими буквами, -огло и -оглу считаются одним и тем же
const famKey=t=>fold(t).replace(/[^a-zа-яäöüçşţêəј]/g,'').replace(/oglo$/,'oglu').replace(/огло$/,'оглу').replace(/й/g,'и').replace(/дж/g,'ж').replace(/ь/g,'');
const famRows=[...document.querySelectorAll('main .fams li')].filter(li=>li.querySelector('span')).map(li=>({html:li.outerHTML,k:[li.querySelector('b').textContent,li.querySelector('span').textContent].map(famKey)}));
const famShow=()=>{
  const v=$('q').value,q=famKey(v),box=$('famFound');
  $('qClear').hidden=!v;
  if(q.length<2){box.hidden=true;return;}
  let hit=famRows.filter(r=>r.k.some(k=>k.startsWith(q)));
  if(!hit.length&&q.length>4)hit=famRows.filter(r=>r.k.some(k=>k.length>3&&q.startsWith(k)));
  let h=hit.length?`<ul class="fams">${hit.slice(0,9).map(r=>r.html).join('')}</ul>`:'<p>Этой фамилии в списке пока нет.</p>';
  if(!hit.length){
    if(/(oglu|оглу)$/.test(q))h+='<p>Окончание «оглу» или «огло» значит «сын». Первая часть обычно имя или прозвище предка.</p>';
    else if(/^(kara|кара)/.test(q))h+='<p>«Кара» значит «чёрный». Дальше обычно идёт имя или ремесло предка.</p>';
    else if(/(ci|cu|жи|жу|чи|чу)$/.test(q))h+='<p>Такое окончание часто указывает на занятие предка.</p>';
  }
  box.innerHTML=h;box.hidden=false;
};
$('q').addEventListener('input',famShow);
$('q').addEventListener('keydown',e=>{if(e.key==='Enter')e.target.blur();});
$('qClear').addEventListener('click',()=>{$('q').value='';famShow();$('q').focus();});
