// Месяцы и праздники года
$('months').innerHTML=months.map((m,i)=>`<li${i===now.getMonth()?' aria-current="date"':''}><span class="g" lang="gag">${m.gag}</span><span>${m.ru}</span><span class="n">${i===now.getMonth()?'<span class="now">сейчас</span> ':''}${m.note}</span></li>`).join('');
$('calOpen').addEventListener('click',()=>$('calDialog').showModal());
$('calDialog').addEventListener('click',()=>$('calDialog').close());

$('year').innerHTML=nextDays(14).map((h,i)=>`<li${i?'':' class="first"'}><a href="${h.u}"><span class="d">${dateRu(h.d)}</span><span class="g" lang="gag">${h.g}</span><span class="r">${h.r}</span><span class="l">${leftRu(h.left)}</span></a></li>`).join('');
