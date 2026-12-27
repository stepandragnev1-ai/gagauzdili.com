// Викторина
const QUIZ_LEN=10;
const toQ=w=>({q:cap(w.gag),sub:w.cyr||'',a:w.ru,note:w.meaning||''});
const byTag=t=>words.filter(w=>w.tag===t).map(toQ);
// Вопросы о традициях: ответ и три неверных варианта
const lore=[
  ['Что гагаузы праздновали 6 мая?','Хедерлез',['Касым','Коладу','Мартацык'],'Hederlez — день святого Георгия.'],
  ['Кто на свадьбе говорил загадками?','Саадыч, крёстный жениха',['Невеста','Сват','Музыкант'],'Слуги должны были догадаться, что принести.'],
  ['Чем сват на счастье мешал золу в очаге?','Кочергой',['Ложкой','Кушаком','Веткой'],'Хозяева сразу понимали, зачем он пришёл.'],
  ['Чем резали готовую мамалыгу?','Ниткой',['Ножом','Ложкой','Топором'],'Её выкладывали на доску и резали ниткой.'],
  ['В каком образе представляли духа дома?','Змеи',['Кошки','Волка','Старика'],'Верили, что она бережёт счастье дома.'],
  ['Кого встретить в дороге было к добру?','Волка',['Зайца','Кошку','Священника'],'А вот заяц и кошка — плохая примета.'],
  ['Что такое хору?','Хоровод',['Суп','Платок','Месяц'],'Так зовут и танец, и площадь: horu eri.'],
  ['Какой месяц назван в честь волка?','Октябрь',['Январь','Март','Июль'],'Canavar Ayı, волчий месяц.'],
  ['Когда у гагаузского появился официальный алфавит?','В 1957 году',['В 1861 году','В 1906 году','В 1994 году'],'30 июля 1957 года.'],
  ['Как называется гагаузская газета, которая выходит с 1988 года?','Ana Sözü',['Hakikatın Sesi','Gagauz Yeri','Uzun kervan'],'Ana Sözü, «Родное слово».'],
  ['Кто открыл музей в Бешалме?','Дмитрий Карачобан',['Михаил Чакир','Валентин Мошков','Николай Бабоглу'],'Поэт, художник и кинорежиссёр, 1966 год.'],
  ['Что значит название села Бешалма?','Пять яблонь',['Большая дорога','Белый камень','Старый колодец'],'По легенде, первые жители нашли там пять яблонь.'],
  ['Почему жених в день свадьбы не застёгивал пуговицы?','Чтобы не околдовали',['Чтобы не было жарко','Чтобы видели рубашку','Чтобы быстрее танцевать'],'Верили, что иначе могут навести порчу.'],
  ['В каком году принят закон об автономии Гагаузии?','В 1994',['В 1957','В 1988','В 2004'],'23 декабря 1994 года.']
].map(([q,a,o,note])=>({q,sub:'',a,o,note,ru:true}));
const pools={words:words.filter(w=>w.tag!=='числа'&&w.gag!=='üz').map(toQ),lore,family:byTag('семья'),animals:byTag('животные'),food:byTag('еда'),home:byTag('дом'),colors:byTag('цвета').concat(byTag('качества')),numbers:byTag('числа').filter(x=>x.a!=='Сто'||x.q==='Üz'),months:months.map(m=>({q:m.gag,sub:'',a:m.ru,note:m.note}))};
$('pools').innerHTML=[['words','Все слова'],['lore','Традиции'],['family','Семья'],['animals','Животные'],['food','Еда'],['home','Дом'],['colors','Цвета и качества'],['numbers','Числа'],['months','Месяцы']].map(([k,n])=>`<button data-pool="${k}" aria-pressed="false">${n}</button>`).join('');
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
// Ответы с общим значением («Забота» и «Печаль / Забота») не ставим рядом
const overlap=(a,b)=>a.split(' / ').some(x=>b.split(' / ').includes(x));
let quiz;
function startQuiz(pool){
  quiz={pool,list:shuffle(pools[pool]).slice(0,QUIZ_LEN),i:0,score:0};
  press('#pools button',b=>b.dataset.pool===pool);
  ask();
}
function ask(){
  const item=quiz.list[quiz.i],opts=[item.a];
  (item.o?item.o.map(a=>({a})):shuffle(pools[quiz.pool])).forEach(o=>{if(opts.length<4&&!opts.some(x=>overlap(x,o.a)))opts.push(o.a);});
  $('qProgress').textContent=`Вопрос ${quiz.i+1} из ${quiz.list.length}`;
  $('qBar').style.width=quiz.i/quiz.list.length*100+'%';
  $('qWord').textContent=item.q;
  $('qWord').className='quiz-word'+(item.ru?' ru':'');$('qWord').lang=item.ru?'ru':'gag';
  $('qSub').textContent=item.sub;
  $('qFb').textContent='';
  $('qNext').hidden=true;
  $('qOpts').innerHTML='';
  shuffle(opts).forEach(o=>{
    const b=document.createElement('button');
    b.textContent=o;
    b.addEventListener('click',()=>answer(b,item));
    $('qOpts').append(b);
  });
}
function answer(btn,item){
  const ok=btn.textContent===item.a;
  if(ok)quiz.score++;
  [...$('qOpts').children].forEach(b=>{b.disabled=true;if(b.textContent===item.a)b.classList.add('right');});
  if(!ok)btn.classList.add('wrong');
  $('qFb').textContent=(ok?'Верно! ':`Правильный ответ: ${item.a}. `)+item.note;
  $('qBar').style.width=(quiz.i+1)/quiz.list.length*100+'%';
  $('qNext').textContent=quiz.i+1<quiz.list.length?'Дальше':'Результат';
  $('qNext').hidden=false;
  $('qNext').focus({preventScroll:true});
  $('qNext').scrollIntoView({block:'nearest'});
}
$('qNext').addEventListener('click',()=>{
  if(quiz.i>=quiz.list.length)return startQuiz(quiz.pool);
  if(++quiz.i<quiz.list.length)return ask();
  $('qProgress').textContent='Готово';
  $('qWord').className='quiz-word';
  $('qWord').textContent=`${quiz.score} из ${quiz.list.length}`;
  $('qSub').textContent=quiz.score===quiz.list.length?'Отлично, все ответы верные!':quiz.score>=6?'Хороший результат!':'Попробуйте ещё раз, теперь будет легче.';
  $('qOpts').innerHTML='';
  $('qFb').textContent='';
  $('qNext').textContent='Ещё раз';
});
$('pools').addEventListener('click',e=>{const b=e.target.closest('button');if(b)startQuiz(b.dataset.pool);});
const want=new URLSearchParams(location.search).get('t');
startQuiz(pools[want]?want:'words');
