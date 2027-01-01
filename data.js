// Слова, месяцы, пословицы, загадки и поиск: общие для всех страниц
const words=[
  {cyr:"Ана",gag:"ana",ru:"Мать / Мама",alt:"Mamu",tag:"семья",meaning:"Одно из самых тёплых слов в любом языке. В гагаузской культуре мать — центр семьи и хранительница традиций."},
  {cyr:"Дениз",gag:"deniz",ru:"Море",tag:"природа",meaning:"Море для гагаузов — символ бесконечности и тоски по родине."},
  {cyr:"Гёзял",gag:"gözäl",ru:"Красивый",tag:"душа и жизнь",meaning:"Высшая похвала в гагаузском. «Гёзял» — то, что радует душу."},
  {cyr:"Севги",gag:"sevgi",ru:"Любовь",tag:"душа и жизнь",meaning:"Любовь во всех проявлениях — к родителям, к земле, к народу. Без севги нет жизни."},
  {cyr:"Йылдыз",gag:"yıldız",ru:"Звезда",tag:"природа",meaning:"Звёзды в гагаузском фольклоре связаны с душами предков."},
  {cyr:"Топрак",gag:"toprak",ru:"Земля",tag:"природа",meaning:"Земля — основа гагаузского мировоззрения. Топрак — это дом, прошлое и будущее."},
  {cyr:"Гюн",gag:"gün",ru:"День / Солнце",tag:"природа",meaning:"Слово двойного смысла: «день» и «солнце». Каждый новый день — подарок света."},
  {cyr:"Умут",gag:"umut",ru:"Надежда",tag:"душа и жизнь",meaning:"Без надежды нет пути. Umut — то, что помогает идти дальше."},
  {cyr:"Йол",gag:"yol",ru:"Дорога / Путь",tag:"душа и жизнь",meaning:"Путь в буквальном и переносном смысле. Судьба, выбор, жизненная дорога."},
  {cyr:"Сес",gag:"ses",ru:"Голос / Звук",tag:"душа и жизнь",meaning:"В гагаузской традиции голос — это душа."},
  {cyr:"Акыл",gag:"akıl",ru:"Разум / Ум",tag:"душа и жизнь",meaning:"У кого есть ум, тот богат. «Akıllı» — умный, разумный."},
  {cyr:"Боба",gag:"boba",ru:"Отец / Папа",alt:"Baka",tag:"семья",meaning:"Отец — опора дома и глава рода. А дедушку по-гагаузски называют dädu."},
  {cyr:"Дост",gag:"dost",ru:"Друг",tag:"душа и жизнь",meaning:"«Дост» — тот, кто не уйдёт в трудную минуту. О настоящем братстве."},
  {cyr:"Якын",gag:"yakın",ru:"Близкий / Родной",tag:"семья",meaning:"Тот, кто близко к сердцу. Те, за кого отдашь всё."},
  {cyr:"Гёк",gag:"gök",ru:"Небо",tag:"природа",meaning:"Поднять взгляд к небу — вспомнить о вечном."},
  {cyr:"Куш",gag:"kuş",ru:"Птица",tag:"природа",meaning:"Птица — символ свободы. В фольклоре птицы приносят новости из далёкого края."},
  {cyr:"Хаир",gag:"hayır",ru:"Добро / Благо",tag:"душа и жизнь",meaning:"Слово живёт в добрых пожеланиях: «Avşam hayır olsun!» — добрый вечер!"},
  {cyr:"Инанмаа",gag:"inanmaa",ru:"Верить / Доверять",tag:"душа и жизнь",meaning:"Верить человеку — значит впустить его в свой дом и в своё сердце."},
  {cyr:"Кахыр",gag:"kahır",ru:"Печаль / Горе",tag:"душа и жизнь",meaning:"Тяжесть на сердце, которую легче нести вместе с близкими."},
  {cyr:"Берекет",gag:"bereket",ru:"Благодать",tag:"душа и жизнь",meaning:"Берекет молдавских полей, берекет материнского стола."},
  {cyr:"Шафк",gag:"şafk",ru:"Свет",tag:"природа",meaning:"«Bilgi — şafktır insana» — знание — свет для человека."},
  {cyr:"Харман",gag:"harman",ru:"Обмолот / Жатва",tag:"душа и жизнь",meaning:"Время хармана — праздник сельской общины, время единства."},
  {cyr:"Тюркю",gag:"türkü",ru:"Песня",tag:"душа и жизнь",meaning:"Песня — душа гагаузского народа."},
  {cyr:"Ватан",gag:"vatan",ru:"Родина",tag:"семья",meaning:"Vatan — земля предков, родная Гагаузия."},
  {cyr:"Сабаа",gag:"sabaa",ru:"Утро",tag:"природа",meaning:"Каждое утро — новое начало."},
  {cyr:"Авшам",gag:"avşam",ru:"Вечер",tag:"природа",meaning:"Вечер — время семьи. Авшам собирает всех за столом."},
  {cyr:"Яарын",gag:"yaarın",ru:"Завтра",tag:"душа и жизнь",meaning:"Завтра — слово надежды. Вера в завтра — основа стойкости."},
  {cyr:"Дуа",gag:"dua",ru:"Молитва",tag:"душа и жизнь",meaning:"«Dua ederiz saalık hem uzun ömür» — молимся о здоровье и долгой жизни."},
  {cyr:"Хатыр",gag:"hatır",ru:"Память / Уважение",tag:"душа и жизнь",meaning:"Чтить память и уважать людей. «Hatırlı cuvap» — уважительный ответ."},
  {cyr:"Чичек",gag:"çiçek",ru:"Цветок",tag:"душа и жизнь",meaning:"Имя Чичек дают девочкам. Цветы на вышивках — символ благополучия."},
  {cyr:"Джан",gag:"can",ru:"Душа / Жизнь",tag:"душа и жизнь",meaning:"«Джаным» — моя душа. Самое нежное слово-обращение."},
  {cyr:"Сёз",gag:"söz",ru:"Слово / Обещание",tag:"душа и жизнь",meaning:"Söz — и слово, и обещание. Сказал — сдержи."},
  {cyr:"Кюл",gag:"kül",ru:"Пепел",tag:"душа и жизнь",meaning:"Всё проходит, но след остаётся."},
  {cyr:"Кырлангач",gag:"kırlangaç",ru:"Ласточка",tag:"природа",meaning:"Ласточка — символ возвращения домой."},
  {cyr:"Юрек",gag:"ürek",ru:"Сердце",tag:"душа и жизнь",meaning:"«Ürektän» — от всего сердца. Так говорят о самом искреннем."},
  {cyr:"Кёк",gag:"kök",ru:"Корень",tag:"семья",meaning:"Знать свой кёк — значит знать, кто ты есть."},
  {cyr:"Генчлик",gag:"gençlik",ru:"Молодость",tag:"душа и жизнь",meaning:"Генчлик — время смелости, ошибок и открытий."},
  {cyr:"Башча",gag:"başça",ru:"Сад / Огород",tag:"душа и жизнь",meaning:"Башча — свобода и самодостаточность."},
  {cyr:"Таш",gag:"taş",ru:"Камень",tag:"природа",meaning:"«Таш гиби» — крепкий как камень."},
  {cyr:"Гюлмяя",gag:"gülmää",ru:"Смеяться",tag:"душа и жизнь",meaning:"Гюлмяя от души — значит быть живым."},
  {cyr:"Кыш",gag:"kış",ru:"Зима",tag:"природа",meaning:"Зима суровая. Но у очага — тепло и сказки."},
  {cyr:"Ески",gag:"eski",ru:"Старый / Давний",tag:"душа и жизнь",meaning:"Ески традиции, ески мудрость — ценность. Уважение к прошлому."},
  {cyr:"Севинмяя",gag:"sevinmää",ru:"Радоваться",tag:"душа и жизнь",meaning:"Позволить себе радоваться — значит быть живым."},
  {cyr:"Чобан",gag:"çoban",ru:"Пастух",tag:"душа и жизнь",meaning:"Архетипический образ гагаузской жизни."},
  {cyr:"Байрам",gag:"bayram",ru:"Праздник",tag:"душа и жизнь",meaning:"Байрам — еда, песни, смех и слёзы радости. Церковный праздник чаще называют yortu."},
  {cyr:"Умур",gag:"umur",ru:"Забота",tag:"душа и жизнь",meaning:"Заботиться — значит жить."},
  {cyr:"Мераклы",gag:"meraklı",ru:"Любопытный",tag:"душа и жизнь",meaning:"Мераклы человек — живой человек."},
  {cyr:"Хошлук",gag:"hoşluk",ru:"Радость",tag:"душа и жизнь",meaning:"Тихая радость от простых вещей."},
  {cyr:"Кувет",gag:"kuvet",ru:"Сила",tag:"душа и жизнь",meaning:"«Ana dilinin büük kuvedi var» — у родного языка большая сила."},
  {cyr:"Шюкюр",gag:"şükür",ru:"Благодарность",tag:"душа и жизнь",meaning:"«Şükür etmää» — благодарить. Тот, кто умеет это делать, по-настоящему богат."},
  {gag:"kardaş",ru:"Брат",alt:"Batü (старший)",tag:"семья"},
  {gag:"kızkardaş",ru:"Сестра",alt:"Kaku",tag:"семья"},
  {gag:"aylä",ru:"Семья",tag:"семья"},
  {gag:"dädu",ru:"Дедушка",tag:"семья"},
  {gag:"babu",ru:"Бабушка",alt:"Mali, Büükmamu",tag:"семья"},
  {gag:"uşak",ru:"Ребёнок",tag:"семья",meaning:"Во множественном числе — uşaklar, дети."},
  {gag:"çocuk",ru:"Мальчик",tag:"семья"},
  {gag:"kız",ru:"Девочка",tag:"семья"},
  {gag:"delikannı",ru:"Юноша",tag:"семья"},
  {gag:"Kolada",cyr:"Колада",ru:"Рождество / Коляда",tag:"праздники",meaning:"Так называют и сам праздник, и обход домов с песнями."},
  {gag:"koladacı",cyr:"Колададжы",ru:"Колядник",tag:"праздники",meaning:"Во множественном числе — koladacılar."},
  {gag:"Eni Yıl",cyr:"Ени Йыл",ru:"Новый год",tag:"праздники",meaning:"Eni — новый, yıl — год."},
  {gag:"survaki",cyr:"Сурваки",ru:"Новогодняя ветка",tag:"праздники",meaning:"Ветка с бумажными лентами. С ней дети поздравляют утром Нового года."},
  {gag:"traka",cyr:"Трака",ru:"Колотушка",tag:"праздники",meaning:"Ею стучат, когда ходят «хей-хей» под Старый Новый год."},
  {gag:"kolaç",cyr:"Колач",ru:"Калач",tag:"праздники",meaning:"Калачами одаривают колядников."},
];
// Коротко: слово=перевод; слово=перевод
const more={
  "животные":`canavar=Волк; tilki=Лиса; tavşam=Заяц; ayı=Медведь; beygir=Лошадь; inek=Корова; öküz=Вол; buzaa=Телёнок; bua=Бык; koyun=Овца; kuzu=Ягнёнок; keçi=Коза; eşek=Осёл; köpek=Собака; kedi=Кошка; tauk=Курица; horoz=Петух; kaaz=Гусь; ördek=Утка; guguş=Голубь; gaarga=Ворона; lelek=Аист; aaçkakan=Дятел; balık=Рыба; kurbaa=Лягушка; kaplunbua=Черепаха; yılan=Змея; kelebek=Бабочка; karımca=Муравей; örümcek=Паук; çekirge=Кузнечик`,
  "еда":`ekmek=Хлеб; su=Вода; süt=Молоко; piinir=Сыр, брынза; yuurt=Кислое молоко; kaymak=Сметана; bal=Мёд; tuz=Соль; şeker=Сахар; et=Мясо; yımırta=Яйцо; çorba=Суп; pita=Лепёшка, пирог; kıırma=Слоёный пирог с брынзой; gözlemä=Лепёшка с начинкой; kaurma=Тушёное мясо, каурма; şarap=Вино; suan=Лук; sarmısak=Чеснок; biber=Перец; kartofi=Картофель; booday=Пшеница; papşoy=Кукуруза; alma=Яблоко; armut=Груша; üzüm=Виноград; erik=Слива; kirez=Черешня; ceviz=Грецкий орех; karpuz=Арбуз; kaun=Дыня; meyva=Фрукты`,
  "дом":`ev=Дом; kapu=Дверь, ворота; pençerä=Окно; soba=Печь; masa=Стол; skemnä=Стул; döşek=Постель, матрас; yorgan=Одеяло; yastık=Подушка; kilim=Ковёр; ayna=Зеркало; kaşık=Ложка; bıçak=Нож; çölmek=Горшок; iinä=Игла; ip=Нитка, верёвка; çekiç=Молоток; araba=Телега; küü=Село; kasaba=Город; sokak=Улица; tükän=Магазин; şkola=Школа; klisä=Церковь; köprü=Мост; pınar=Колодец, источник`,
  "тело":`baş=Голова; saç=Волосы; göz=Глаз; kulak=Ухо; burnu=Нос; aaz=Рот; diş=Зуб; dil=Язык; üz=Лицо; sakal=Борода; boyun=Шея; el=Рука; parmak=Палец; ayak=Нога; kan=Кровь`,
  "природа":`ay=Луна / Месяц; bulut=Облако; yaamur=Дождь; kaar=Снег; buz=Лёд; lüzgär=Ветер; ateş=Огонь; aaç=Дерево; yaprak=Лист; ot=Трава; daa=Лес; bayır=Гора, холм; derä=Река; kum=Песок; tarla=Поле; başak=Колос; ilkyaz=Весна; yaz=Лето; güz=Осень`,
  "люди":`insan=Человек; adam=Человек / Мужчина; karı=Женщина / Жена; koca=Муж; ool=Сын; gelin=Невеста; güvää=Жених; komuşu=Сосед; musaafir=Гость; üüredici=Учитель; üürenici=Ученик; yazıcı=Писатель; aad=Имя; halk=Народ`,
  "цвета":`biyaz=Белый; kara=Чёрный; kırmızı=Красный; maavi=Синий; eşil=Зелёный; sarı=Жёлтый; al=Алый`,
  "качества":`büük=Большой; küçük=Маленький; eni=Новый; islää=Хороший; fena=Плохой; sıcak=Горячий, тёплый; suuk=Холодный; tatlı=Сладкий; acı=Горький; aar=Тяжёлый; ilin=Лёгкий; uzun=Длинный; genç=Молодой; zengin=Богатый; girgin=Смелый; hasta=Больной; açık=Открытый; derin=Глубокий`,
  "действия":`olmaa=Быть; etmää=Делать; yapmaa=Делать, строить; gitmää=Идти, уходить; gelmää=Приходить; görmää=Видеть; bakmaa=Смотреть; seslemää=Слушать; işitmää=Слышать; lafetmää=Разговаривать; sölemää=Сказать; sormaa=Спрашивать; bilmää=Знать; üürenmää=Учиться; okumaa=Читать; yazmaa=Писать; çalışmaa=Стараться, работать; işlemää=Работать; imää=Есть, кушать; içmää=Пить; uyumaa=Спать; almaa=Брать; vermää=Давать; açmaa=Открывать; kapamaa=Закрывать; sevmää=Любить; oynamaa=Играть, танцевать; yardım etmää=Помогать; yaşamaa=Жить; bulmaa=Находить; beklemää=Ждать`,
  "время":`yıl=Год; hafta=Неделя; saat=Час; büün=Сегодня; dün=Вчера; şindi=Сейчас; sora=Потом; erken=Рано; gecä=Ночь; pazertesi=Понедельник; salı=Вторник; çarşamba=Среда; perşembä=Четверг; cumaa=Пятница; cumertesi=Суббота; pazar=Воскресенье; ötöögün=Позавчера; öbürgünä=Послезавтра`,
  "кто, что, где":`kim=Кто?; ne=Что?; neredä=Где?; nezaman=Когда?; neçin=Почему?; nicä=Как?; angı=Какой?, который?; kaç=Сколько?; bän=Я; sän=Ты; o=Он, она, оно; biz=Мы; siz=Вы; onnar=Они; var=Есть, имеется; yok=Нет`,
  "числа":`bir=Один; iki=Два; üç=Три; dört=Четыре; beş=Пять; altı=Шесть; edi=Семь; sekiz=Восемь; dokuz=Девять; on=Десять; irmi=Двадцать; otuz=Тридцать; kırk=Сорок; elli=Пятьдесят; üz=Сто; bin=Тысяча`,
  "праздники":`yortu=Праздник; Paskellä=Пасха; düün=Свадьба`,
  "душа и жизнь":`saalık=Здоровье; kısmet=Судьба, счастье, удача; iş=Работа, дело; para=Деньги; dünnää=Мир, свет; yaşamak=Жизнь; oyun=Игра, танец; masal=Сказка; laf=Слово, речь; kiyat=Книга, бумага; bilgi=Знание; dooru=Правильный, верный; söleyiş=Пословица`
};
for(const t in more)more[t].split('; ').forEach(p=>{const [gag,ru]=p.split('=');words.push({gag,ru,tag:t});});
const months=[
  {gag:"Büük Ay",ru:"Январь",note:"büük — большой"},
  {gag:"Küçük Ay",ru:"Февраль",note:"küçük — маленький, самый короткий месяц"},
  {gag:"Sürmäk Ayı",ru:"Март",note:"sürmäk — пахать, начало полевых работ"},
  {gag:"Çiçek Ayı",ru:"Апрель",note:"çiçek — цветок"},
  {gag:"Hederlez Ayı",ru:"Май",note:"Hederlez — праздник святого Георгия, 6 мая"},
  {gag:"Kirez Ayı",ru:"Июнь",note:"kirez — черешня"},
  {gag:"Orak Ayı",ru:"Июль",note:"orak — серп, время жатвы"},
  {gag:"Harman Ayı",ru:"Август",note:"harman — обмолот урожая"},
  {gag:"Ceviz Ayı",ru:"Сентябрь",note:"ceviz — грецкий орех"},
  {gag:"Canavar Ayı",ru:"Октябрь",note:"canavar — волк"},
  {gag:"Kasım Ayı",ru:"Ноябрь",note:"Kasım — праздник святого Димитрия, 8 ноября"},
  {gag:"Kıran Ayı",ru:"Декабрь",note:""},
];
const says=[
  ["Bal karıştıran parmaa yalar.", "Кто мешал мёд, тот облизывает пальцы."],
  ["Armut aacından uzak düşmäz.", "Груша от дерева недалеко падает."],
  ["Balık baştan kokar.", "Рыба тухнет с головы."],
  ["Balık bulanık suda tutulur.", "Рыбу ловят в мутной воде."],
  ["Büünkü işi yarına brakma.", "Сегодняшнюю работу не оставляй на завтра."],
  ["Başladıı iş yarı kalmaz.", "Начатую работу не оставляют неоконченной."],
  ["Baa istemeer dua, isteer kazmaa.", "Винограднику нужна не молитва, а мотыга."],
  ["Bir taşnan duvar olmaz.", "Из одного камня стену не построишь."],
  ["Araba tekerleksiz olmaz.", "Телеги без колёс не бывает."],
  ["Araba devrildiynan yol gösterän çoktur.", "Когда арба опрокинулась, нашлось много тех, кто показывает дорогу."],
  ["Akıl verän çok, para verän yok.", "Много тех, кто предлагает ум, но нет того, кто предложил бы деньги."],
  ["Annayana sivri sinek sazdır, annamayana daul zurna azdır.", "Кто понимает, тому и комар поёт как саз, а кто не понимает, тому и барабана с зурной мало."],
  ["Atlar itirişir, eşeklär çeker.", "Кони толкаются, а терпят ослы."],
  ["Bulgur bulamaç olsun, gönül geniş olsun.", "Пусть на столе простая каша, лишь бы сердце было широкое."],
  ["Bulanmadan durulmaz.", "Пока не замутится, не станет прозрачным."],
  ["Varlıktan baş acımaz.", "От богатства голова не болит."],
  ["Görünän küy kılauz istemäz.", "Селу, которое видно, проводник не нужен."],
  ["Gülmä komşuna, gelir başına.", "Не смейся над соседом: придёт и на твою голову."],
  ["Gülü sevän tikeni da sever.", "Кто любит розу, полюбит и её шипы."],
  ["Gün sabahtan belli olur.", "День узнаётся с самого утра."],
  ["Daada gezän kurda da çatacak, ayıya da çatacak.", "Кто бродит по лесу, встретит и волка, и медведя."],
  ["Garga garganın gözün çıkarmaz.", "Ворон ворону глаз не выклюет."],
  ["Ana topraan tozu yabancılıın altından paalı.", "Пыль родной земли дороже золота чужбины."],
  ["Bilän bilsin, bilmeyän üürensin.", "Кто знает, пусть знает, а кто не знает, пусть учится."],
  ["Laf acısı yaradan beter.", "Боль от слова хуже раны."],
  ["Ihtärların sözü – bilgi, söleyişlerin – nasaat.", "Слово стариков — знание, слово пословиц — наставление."],
  ["Dost hem kardaş zorlukta tanınêrlar.", "Друг и брат познаются в беде."],
  ["Uşaklar anasının südünä kokêrlar.", "Дети пахнут материнским молоком."]
];
const riddles=[
  ["Acız toprak,\nkırk sarı yaprak,\nya onu bilmeli,\nya sabaadan ölmeli.", "Kiyat", "Книга", "Сорок жёлтых листов, и «либо знай её, либо до утра умри»: так высоко ценили знание."],
  ["Alla yapar yapısını,\ndemir açar kapusunu.", "Karpuz", "Арбуз", "Бог строит постройку, железо открывает дверь."],
  ["Ne salêr, ne uluer,\nama evi bekleer.", "Kilit", "Замок", "Не лает, не воет, а дом сторожит."],
  ["Altı kardaş yatır,\nikisi da ayakça durur.", "Merdiven", "Лестница", "Шесть братьев лежат, а двое стоят."],
  ["Alaca mezar,\ndünneyi gezär.", "Para", "Деньги", "Весь мир обходят."],
  ["Var bir dädu, kat kat giimni;\nkim onu soyundurêr, yaş döker.", "Suvan", "Лук", "Есть дед, одет во много слоёв; кто его раздевает, тот слёзы льёт."],
  ["Bir lelaam vardır,\nbir ayaanın üstündä dönär.", "Kapu", "Дверь", "Поворачивается на одной ноге."],
  ["Üç kardaş: birisi yir doymas,\nbiri gider gelmez,\nöbürüsü düşer kalkmas.", "Ateş, duman, kül", "Огонь, дым и зола", "Три брата: один ест и не наестся, другой уходит и не вернётся, третий упадёт и не встанет."],
  ["Suda buulmaz,\nateştä yanmaz.", "Buz", "Лёд", "В воде не тонет, в огне не горит."],
  ["Mavi atlas,\nmakas kesmes, terzi dikmes.", "Gök", "Небо", "Синий атлас: ножницы не режут, портной не шьёт."],
  ["Ev üstündä yarım pita.", "Ay", "Месяц", "Над домом половина лепёшки."],
  ["Bir çaarış, bir baarış;\naçan çıktım baktım, bir top gümüş.", "Yımırta", "Яйцо", "Крик, шум; вышел посмотреть, а там комок серебра."],
  ["Kışın soyunur,\nyazın giyinir.", "Aaç", "Дерево", "Зимой раздевается, летом одевается."],
  ["Yaşêr bir babu, iki elli dädu,\nkızı dünnää gözeli,\noolu kırmızı dilli.", "Baa, üzüm hem şarap", "Виноградник, виноград и вино", "Дочь — первая красавица на свете, сын — с красным языком."],
  ["Ata tay, mata tay,\nincä belli kara tay.", "Karımca", "Муравей", "Чёрный жеребёнок с тонкой талией."]
];
const topicList=[
  ['kolada.html','Колядки и хей-хей','Все песни и поздравления с переводом','колядки колядка коляда колада колядовать щедровки песни стихи стихотворение праздник зима kolada koladaci turku siir'],
  ['kolada.html#kolada','Рождество, Kolada','Рождественские колядки','рождество рождественские христос мош крэчун kolada hristos krecun christmas'],
  ['kolada.html#hey-hey','Хей-хей, Старый Новый год','«Трака-трака» и история хлеба','хей хэй эй старый новый год василий трака плугушор урэтура hey heyhey traka vasil eski eni yil'],
  ['kolada.html#surva','Сурва','Новогодняя ветка и слова к ней','сурва сурваки суваки сурова посевание новый год surva survaki suvrak suraki eni yil'],
  ['kolada.html#pojelaniya','Как поздравить по-гагаузски','С Рождеством и Новым годом','поздравить поздравление поздравления пожелания пожелание открытка рождеством новым годом kutlamak kutlu dua'],
  ['kolada.html#obychai','Зимние обычаи','Гадания, пирог с монетой, коза','обычаи традиции гадания гадать коза крещение kapra yordan adet'],
  ['frazy.html','Фразы','Поздороваться, поблагодарить, попрощаться','фразы разговорник привет здравствуйте добрый день утро вечер спасибо пожалуйста до свидания пока как дела selam merhaba'],
  ['frazy.html','Числа до тысячи','Считаем по-гагаузски','числа цифры счет считать сколько один два три четыре пять шесть семь восемь девять десять сто тысяча sayi bir iki uc'],
  ['dni.html','Дни недели','Понедельник, вторник и другие','дни недели день неделя понедельник вторник среда четверг пятница суббота воскресенье сегодня вчера завтра afta gunneri'],
  ['molitvy.html','Молитвы','Отче наш, Символ веры, псалом','молитва молитвы молиться отче наш символ веры псалом тропарь бог церковь богородица dua dualar'],
  ['folklor.html','Пословицы','С переводом','пословицы пословица поговорки поговорка мудрость soleyis soleyislar'],
  ['folklor.html#bilmeyca','Загадки','С ответами','загадки загадка ответы bilmeyca bilmeycelar'],
  ['prazdniki.html','Праздники и обычаи','Хедерлез, Касым и другие','праздники праздник обычаи традиции хедерлез касым пасха георгий дмитрий лазарь yortu bayram hederlez kasim paskella adet'],
  ['starina.html','Старинные записи','Легенда о Хромом волке, старые буквы, газета','старые тексты легенда волк мошков газета алфавит буквы история еда птицы canavar masal gazeta'],
  ['slova.html','Откуда пришли слова','Происхождение слов','происхождение слов этимология турецкий арабский персидский греческий'],
  ['kalendar.html','Календарь','Месяцы по-гагаузски','календарь месяц месяцы времена года kalendar ay'],
  ['viktorina.html','Викторина','Слова, семья, месяцы, традиции','викторина игра тест проверить quiz oyun'],
  ['/#app','Приложение','На телефон и компьютер','приложение скачать установить телефон app android iphone'],
  ['https://www.youtube.com/@GAGAUZ_WORLD','Наш YouTube','Канал GAGAUZ WORLD','ютуб ютюб youtube канал видео клип gagauz world'],
  ['https://www.tiktok.com/@gagauz_dili_','Наш TikTok','Короткие ролики о языке','тикток тик ток tiktok видео ролики соцсети'],
  ['https://www.instagram.com/gagauz.dili','Наш Instagram','Картинки и ролики','инстаграм инстаграмм инста instagram insta соцсети'],
  ['kartochki.html#nedelya','Картинки: дни недели','Скачать и отправить','картинки дни недели понедельник вторник среда четверг пятница суббота воскресенье'],
  ['kartochki.html','Открытки и картинки','Открытки и календари, чтобы скачать','фотокарточки карточки открытка открытки картинка картинки скачать обои календарь календари 2027 поздравление'],
  ['kuhnya.html','Гагаузская кухня','Хлеб, каурма, кыырма, вино','кухня еда блюда блюдо рецепт рецепты готовить каурма кавурма кыырма къырма гёзлеме гезлеме гозлеме булгур шорпа чорба мамалыга вино хлеб пита сыр брынза kaurma kiirma gozlema sarap ekmek'],
  ['svadba.html','Свадьба','Сваты, венки, загадки саадыча','свадьба свадебный свадебные жених невеста сваты сватовство помолвка приданое венчание замуж жениться duun gelin guvaa saadic'],
  ['dom.html','Дом и одежда','Дом, очаг, ковры, наряды','дом изба хата очаг печь ковёр ковры ковер одежда костюм наряд платок украшения ткачество кушак фартук ev kilim ruba fistan cember'],
  ['horu.html','Танцы и музыка: хору','Танец, где знакомились','хору хоро хора танец танцы музыка инструменты скрипка кавал кобза horu kadinca turku'],
  ['primety.html','Приметы и поверья','Дорога, хлеб, погода, сглаз','приметы примета поверья поверье суеверия сглаз домовой сны сонник погода дождь клад дух змея nazar nisan'],
  ['versii.html','Откуда пришли гагаузы','Семь версий: за и против','происхождение гагаузов версии откуда гагаузы предки узы огузы куманы половцы печенеги болгары булгары греки сельджуки султан кейкавус днк генетика'],
  ['dokumenty.html','Гагаузы в документах','Старые книги, списки и газеты','документы документ архив старые книги газета перепись список источник добруджа варна каварна зихна иречек чакир'],
  ['kogda-yazyk.html','Когда язык стал родным','Что пишут языковеды','гагаузский язык происхождение языка тюркский турецкий куманский языковеды ковальский покровская мудрак аллах'],
  ['nahodki.html','Все находки по годам','Полный список с источниками','находки источники ссылки годы хроника перепись документы ватикан османские'],
  ['istoriya.html','История гагаузов','От Буджака до наших дней','история происхождение кто такие гагаузы народ гагаузия буджак бессарабия болгария переселение комрат республика автономия флаг 1994 istoriya komrat avtonomiya'],
  ['karta-syol.html','Карта гагаузских сёл','Поиск села: где оно и что известно','карта сёл сел село найти где живут гагаузы бурлачены страна район'],
  ['gagauzskie-syola.html','Гагаузские сёла: откуда и когда','Когда пришли первые семьи','когда основано село год основания первые семьи переселенцы 1791 1812 1818 даты сёл'],
  ['sela.html#eshyo','Гагаузы в других странах','Болгария, Греция, Румыния, Бразилия','болгария греция румыния турция бразилия украина за границей диаспора страны болгарево каварна турион зихни вама веке'],
  ['sela.html','Сёла и города','Фото, история и что посмотреть','села село сёла город города деревня комрат чадыр лунга вулканешты авдарма баурчи бешалма бешгёз буджак гайдар дезгинжа джолтай етулия казаклия карбалия кириет кирсово конгаз копчак котовское киселия светлый томай ферапонтьевка конгазчик чишмикёй чишмикиой чок майдан котловина болбока дмитровка александровка трояны виноградовка курчу кубей украина одесса komrat kongaz fotos фото достопримечательности музей храм церковь'],
  ['pesni.html','Народные песни','Старинные песни с переводом','песня песни стих стихи стишки стихотворение тексты песен oglan оглан turku maani маани мани детские колыбельная chekirga'],
  ['chitaem.html','Читаем по-гагаузски','Сказка, рассказ и Чакир на гагаузском','сказка сказки masal рассказ очерк эссе читать текст тексты оригинал garga ворона дастан камбер'],
  ['familii.html','Фамилии и имена','Что значит ваша фамилия','фамилия фамилии имя имена прозвище прозвища что значит моя фамилия laap оглу огло oglu азманоглу azmanoglu дулоглу duloglu делиоглу delioglu ташоглу taşoglu курдоглу kurdoglu кёроглу köroglu татароглу tataroglu ириоглу i̇rioglu бабоглу baboglu танасоглу tanasoglu яниоглу yanioglu тодороглу todoroglu митиоглу mitioglu попазоглу popazoglu железоглу jelezoglu кара kara карачобан karaçoban каратерзи karaterzi карабибер karabiber караяни karayani карайоргу karayorgu каравасили karavasili чобан çoban терзи terzi дюльгер dülger чилингир çilingir касап kasap бербер berber байрактар bayraktar сыртмач sırtmaç арабаджи arabacı бааджи baacı бакырджи bakırcı бузаджи buzacı дерменджи dermenci кавалджи kavalcı кеменчеджи kemençeci куюмджу kuyumcu орманджи ormancı хергеледжи hergeleci дювенджи düvenci мумджу mumcu тушчу tuşçu копушчу kopuşçu узун uzun сары sarı кырмызы kırmızı коджа koca топал topal балабан balaban алтыпармак altıparmak келеш keleş кула kula каранфил karanfil пелин pelin гагауз gagauz булгар bulgar тукан tukan арнаут arnaut урум urum маджар macar влах vlah сырбу sırbu черкес çerkes татар tatar молдован moldovan гайдарлы gaydarlı томайлы tomaylı баурчулу baurçulu дизгинджили dizgincili каварналы kavarnalı балчик balcık галаслы galaslı даалы daalı кройтор kroitor чеботарь çebotar чимпоеш çimpoeş трандафир trandafir кожукарь kojukar червен çerven пеев peev панчев pançev стоянов stoyanov танасогло бабогло попазогло кройтор чеботарь'],
  ['lyudi.html','Известные люди','Чакир, Карачобан, Бабоглу и другие','люди известные писатель писатели поэт поэты учёные ученые чакир кёся кеся курогло колса филев савастин тукан филиогло чеботарь губогло заврак художник композитор певица поэт танасоглу бабоглу карачобан кара чобан занет гайдаржи покровская маруневич мошков cakir tanasoglu baboglu coban zanet']
];
// Любопытное для главной: текст и страница, где об этом рассказано
const facts=[
  ['Если парень нравился девушке, она посылала ему цветок или <b lang="gag">kitka</b>. С этого дня пару считали обручённой.','svadba.html#simpatiya'],
  ['Сват, войдя в дом невесты, первым делом мешал кочергой золу в очаге. Хозяева сразу понимали, зачем он пришёл, но делали вид, что не догадываются.','svadba.html#svaty'],
  ['Муку для свадебного хлеба просеивали через три сита сразу. «Сито порвалось!» — кричали девушки, и гости бросали монеты «на заплату».','svadba.html#hamur'],
  ['Утром в день венчания жених не застёгивал на одежде ни одной пуговицы, чтобы его не околдовали.','svadba.html#voskresenye'],
  ['В Баурчи и Чадыр-Лунге помнят, как девочки ходили по дворам и песней просили дождь, а хозяйки обливали их водой.','pesni.html#dojd'],
  ['Бешалма значит «пять яблонь»: их нашли первые жители.','sela.html#beshalma'],
  ['Гагаузы звали завтрак «утренним хлебом», а ужин — «вечерним хлебом».','kuhnya.html#hleb'],
  ['Верили, что счастье дома бережёт домашний дух в образе змеи. Убить её — погубить дом.','primety.html#dom'],
  ['Если уезжающего ждали назад, вслед ему бросали камень.','primety.html#doroga'],
  ['Уронил ложку или хлеб — будут гости.','primety.html#stol'],
  ['Встретить в дороге волка считалось к добру, а зайца или кошку — нет.','primety.html#doroga'],
  ['Около 1900 года на хору в Конгазе собиралось 600–700 человек, и примерно 300 из них танцевали.','horu.html#skolko'],
  ['Цветок на шапке справа значил «люблю», слева — «не люблю».','horu.html#yazyk-cvetka'],
  ['У хорошего хозяина было два дома: в маленькой кухне жила вся семья, а чистый дом берегли для гостей.','dom.html#dom'],
  ['Отцовский дом доставался младшему сыну, поэтому он считался самым завидным женихом.','dom.html#dom'],
  ['Невеста на гагаузской свадьбе шла под красным платком.','dom.html#zhenskiy'],
  ['Первый алфавит для гагаузского утвердили только 30 июля 1957 года.','istoriya.html#y1957'],
  ['Музей в Бешалме в 1966 году создал поэт и режиссёр Дмитрий Карачобан: он сам был и директором, и художником, и фотографом.','lyudi.html#karachoban'],
  ['Крестьянин Тодур Кара из Бешалмы хранил календарь, вырезанный зарубками на палке. Он служил уже трём поколениям семьи.','kalendar.html#palka'],
  ['Осенью несколько дней подряд праздновали «волчьи праздники», и последним был день Хромого волка, <b lang="gag">Topal Canavar</b>.','starina.html']
];
const $=id=>document.getElementById(id);
// Гагаузская латиница: i → İ, ı → I
const cap=t=>t.charAt(0).toLocaleUpperCase('tr')+t.slice(1);
// Для поиска: без учёта регистра и диакритики (urek найдёт ürek)
const fold=t=>t.toLocaleLowerCase('tr').replace(/ı/g,'i').replace(/ё/g,'е').normalize('NFD').replace(/[\u0300-\u0305\u0307-\u036f]/g,'').normalize('NFC').trim();
const press=(sel,on)=>document.querySelectorAll(sel).forEach(b=>b.setAttribute('aria-pressed',on(b)));
const plural=(n,a,b,c)=>{const x=n%10,y=n%100;return x===1&&y!==11?a:x>1&&x<5&&(y<12||y>14)?b:c;};
const esc=t=>t.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const now=new Date();
const dayNo=Math.floor(Date.UTC(now.getFullYear(),now.getMonth(),now.getDate())/864e5);

const all=words.concat(months.map(m=>({gag:m.gag,ru:m.ru,tag:'месяцы',meaning:m.note})));
const split=t=>fold(t).replace(/[^a-zа-яçşğöü0-9]+/g,' ').trim().split(' ').filter(Boolean);
all.forEach(w=>{w.key=fold([w.gag,w.cyr||'',w.ru,w.alt||''].join(' '));w.keys=split(w.key);});

// ПРАЗДНИКИ ГОДА: ближайшие считаются от сегодняшнего дня
function easter(y){ // православная Пасха по новому стилю
  const d=(19*(y%19)+15)%30,e=(2*(y%4)+4*(y%7)-d+34)%7,k=d+e+114;
  return new Date(y,Math.floor(k/31)-1,k%31+1+13);
}
function yearDays(y){
  const e=n=>{const d=easter(y);d.setDate(d.getDate()+n);return d;};
  return [
    [new Date(y,0,1),'Eni Yıl','Новый год','kolada.html#surva'],
    [new Date(y,0,7),'Kolada','Рождество','kolada.html#kolada'],
    [new Date(y,0,14),'Hêy-hêy','Старый Новый год','kolada.html#hey-hey'],
    [new Date(y,2,1),'Martacık','Начало весны','prazdniki.html#s2'],
    [e(-49),'Prost olmak günü','Прощёное воскресенье','prazdniki.html#s2'],
    [e(-8),'Lazari','Лазарева суббота','folklor.html#s3'],
    [e(-7),'Süüt pazarı','Вербное воскресенье','prazdniki.html#s2'],
    [e(0),'Paskellä','Пасха','prazdniki.html#s2'],
    [new Date(y,3,27),'Ana dili günü','День родного языка, день рождения Михаила Чакира','lyudi.html#chakir'],
    [e(7),'Küçük Paskellä','«Маленькая Пасха», день памяти','prazdniki.html#s2'],
    [new Date(y,4,6),'Hederlez','День святого Георгия','prazdniki.html#s2'],
    [new Date(y,6,30),'Gagauz yazısı','В этот день в 1957 году появился алфавит','istoriya.html#y1957'],
    [new Date(y,10,8),'Kasım','День святого Димитрия','prazdniki.html#s4'],
    [new Date(y,11,23),'Gagauz Yeri','В этот день в 1994 году принят закон об автономии','istoriya.html#y1994']
  ].map(([d,g,r,u])=>({d,g,r,u})).sort((a,b)=>a.d-b.d);
}
const MON='января февраля марта апреля мая июня июля августа сентября октября ноября декабря'.split(' ');
const dateRu=d=>d.getDate()+' '+MON[d.getMonth()];
const today0=new Date(now.getFullYear(),now.getMonth(),now.getDate());
const nextDays=n=>[...yearDays(now.getFullYear()),...yearDays(now.getFullYear()+1)].filter(h=>h.d>=today0).slice(0,n)
  .map(h=>({...h,left:Math.round((h.d-today0)/864e5)}));
const leftRu=n=>n===0?'сегодня':n===1?'завтра':`через ${n} ${plural(n,'день','дня','дней')}`;

// ПОИСК ПО САЙТУ: слова, темы и тексты страниц
const topics=topicList.map(([url,t,d,k])=>({url,t,d,keys:split(t+' '+k)}));
// Слова, которые люди пишут в запросе, но искать по ним нечего
const NOISE=new Set(split('как будет что такое это по на в во и о об с со к из про для мне хочу найти слово слова перевод перевести переводится означает значит сказать язык языке текст тексты hem için'));
const tokens=q=>{const a=split(q),b=a.filter(t=>!NOISE.has(t)&&!/^(гагауз|gagauz)/.test(t));return b.length?b:a;};
// Отрезаем русское окончание: колядку, колядками → коляд
const stem=t=>/[а-я]/.test(t)&&t.length>4?t.slice(0,Math.max(4,t.length-(t.length>7?3:2))):t;
const starts=(keys,t)=>keys.some(k=>k.startsWith(stem(t)));
const near=(a,b)=>{ // одна опечатка
  if(Math.abs(a.length-b.length)>1||a.length<4)return false;
  let i=0;while(i<a.length&&a[i]===b[i])i++;
  return a.slice(i+1)===b.slice(i+1)||a.slice(i)===b.slice(i+1)||a.slice(i+1)===b.slice(i);
};
function findWords(q){
  const f=fold(q),t=tokens(q);
  if(!f)return [];
  // Сначала точные совпадения, потом начала слов, потом середина
  const rank=w=>w.keys.includes(f)?0:w.keys.some(k=>k.startsWith(f))?1:2;
  let r=all.filter(w=>f.length<3?rank(w)<2:w.key.includes(f)).sort((a,b)=>rank(a)-rank(b));
  if(!r.length)r=all.filter(w=>t.every(x=>w.keys.includes(x)));
  if(!r.length)r=all.filter(w=>t.every(x=>starts(w.keys,x)));
  if(!r.length)r=all.filter(w=>t.every(x=>w.keys.some(k=>near(x,k))));
  return r;
}
let pages=null;
const pagesReady=[];
function loadPages(done){
  if(done)pagesReady.push(done);
  if(pages)return;
  pages=[];
  ['kolada','starina','folklor','pesni','chitaem','sela','prazdniki','slova','frazy','dni','kuhnya','svadba','dom','horu','primety','istoriya','versii','dokumenty','kogda-yazyk','nahodki','lyudi','familii','kalendar'].forEach(async n=>{
    try{
      const doc=new DOMParser().parseFromString(await(await fetch(n+'.html')).text(),'text/html');
      const name=doc.querySelector('h1').textContent;
      doc.querySelectorAll('main section').forEach(s=>s.querySelectorAll('li:not(.selo li),.ln,.riddle,tr,.zap,.fest,.step,.dish,.man,.selo .tx,p:not(li p,.zap p,.fest p,.riddle p,.step p,.dish p,.man p,.selo p)').forEach(e=>{
        const kids=[...e.children].map(c=>c.textContent.trim()).filter(Boolean);
        const text=(e.matches('.ln,tr,.zap,.fest,.step,.dish,.man,.selo .tx')?kids.join(' — '):e.textContent.replace('Показать ответ',' — ')).replace(/\s+/g,' ').trim();
        if(text)pages.push({url:n+'.html#'+(e.id||e.closest('.selo')?.id||s.id),name,text,keys:split(text)});
      }));
      pagesReady.forEach(f=>f());
    }catch(e){}
  });
}
function findPages(q){
  if(fold(q).length<2)return {tp:[],tx:[]};
  loadPages();
  const t=tokens(q).filter(x=>x.length>1);
  const has=k=>t.length&&t.every(x=>starts(k,x));
  let tp=topics.filter(o=>has(o.keys));
  if(!tp.length)tp=topics.filter(o=>t.length&&t.every(x=>o.keys.some(k=>near(x,k))));
  return {tp:tp.slice(0,4),tx:pages.filter(o=>has(o.keys)).slice(0,6)};
}
const outside=u=>/^http/.test(u)?' target="_blank" rel="noopener"':'';
const cut=(t,q)=>{ // кусок текста вокруг найденного слова
  if(t.length<=130)return t;
  const x=tokens(q).map(stem).find(s=>fold(t).includes(s)),i=x?fold(t).indexOf(x):0;
  const a=Math.max(0,i-45);
  return (a?'…':'')+t.slice(a,a+130).trim()+'…';
};
const topicHtml=o=>`<a href="${o.url}"${outside(o.url)}><b>${o.t}</b><span>${o.d}</span></a>`;
const textHtml=q=>o=>`<a class="tx" href="${o.url}"><span>${esc(cut(o.text,q))}</span><small>${o.name}</small></a>`;
