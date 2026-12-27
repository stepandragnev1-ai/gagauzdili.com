// Меню «Разделы»: закрывается по клику мимо, по Esc и после выбора
(() => {
  // Старые ссылки на разделы главной ведут на их новые страницы
  const moved = {'#words': 'slovar.html', '#vocab': 'slovar.html', '#tools': 'slovar.html', '#calendar': 'kalendar.html', '#quiz': 'viktorina.html'};
  const go = () => { if (/^\/(index\.html)?$/.test(location.pathname) && moved[location.hash]) location.replace(moved[location.hash]); };
  go(); addEventListener('hashchange', go);
  const all = document.querySelector('.all');
  if (!all) return;
  document.addEventListener('click', e => { if (all.open && (!all.contains(e.target) || e.target.closest('.panel a'))) all.open = false; });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && all.open) { all.open = false; all.querySelector('summary').focus(); } });
  all.addEventListener('toggle', () => document.body.classList.toggle('menu-open', all.open));
})();
// Установка сайта как приложения
if ('serviceWorker' in navigator) navigator.serviceWorker.register('/sw.js').catch(() => {});
(() => {
  const box = document.getElementById('app');
  if (!box) return;
  const btn = document.getElementById('install'), how = document.getElementById('installHow');
  const top = document.getElementById('installTop');
  const hide = () => { box.hidden = top.hidden = true; };
  if (matchMedia('(display-mode: standalone)').matches || navigator.standalone) return hide();
  const ios = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const pc = matchMedia('(hover:hover) and (pointer:fine)').matches;
  let ask;
  addEventListener('beforeinstallprompt', e => { e.preventDefault(); ask = e; how.hidden = true; });
  btn.onclick = top.onclick = () => {
    if (ask) { ask.prompt(); ask = null; return; }
    // Браузер не умеет ставить по кнопке: показываем, что нажать
    how.textContent = ios
      ? 'Нажмите в браузере «Поделиться», затем «На экран „Домой“».'
      : pc ? 'Этот браузер не ставит приложения по кнопке. Откройте gagauzdili.com в Chrome или Edge и нажмите её ещё раз.'
      : 'Откройте меню браузера (⋮ или ≡) и выберите «Установить приложение» или «Добавить на главный экран».';
    how.hidden = false;
    how.scrollIntoView({block: 'center'});
  };
  addEventListener('appinstalled', hide);
})();

// Какой сегодня день по-гагаузски
{
  const n = new Date().getDay(), t = [['pazar','воскресенье'],['pazertesi','понедельник'],['salı','вторник'],['çarşamba','среда'],['perşembä','четверг'],['cumaa','пятница'],['cumertesi','суббота']][n];
  document.querySelectorAll('[data-today]').forEach(e => { e.innerHTML = `<b class="gz" lang="gag">Büün ${t[0]}.</b> Сегодня ${t[1]}.`; });
  document.querySelectorAll(`[data-day="${n}"]`).forEach(e => e.classList.add('is-now'));
}

// Поиск с любой страницы, кнопка «Наверх», крупный текст
(() => {
  const d = document, root = d.documentElement;
  const box = d.createElement('dialog');
  box.id = 'poisk'; box.setAttribute('aria-label', 'Поиск по сайту');
  box.innerHTML = '<form action="slovar.html" role="search"><label for="pq">Что найти?</label><div><input type="search" id="pq" name="q" enterkeyhint="search" autocomplete="off" placeholder="Например, свадьба"><button class="btn">Найти</button></div><p>Можно по-русски и по-гагаузски: <a href="slovar.html?q=хлеб">хлеб</a> <a href="slovar.html?q=молитва">молитва</a> <a href="slovar.html?q=понедельник">понедельник</a></p></form><button class="btn alt" id="pClose">Закрыть</button>';
  d.body.append(box);
  d.querySelectorAll('[data-find]').forEach(b => b.addEventListener('click', e => {
    if (!box.showModal) return;
    e.preventDefault(); const all = d.querySelector('.all'); if (all) all.open = false;
    box.showModal(); d.getElementById('pq').focus();
  }));
  d.getElementById('pClose').onclick = () => box.close();
  box.addEventListener('click', e => { if (e.target === box) box.close(); });
  box.querySelector('form').addEventListener('submit', e => { if (!d.getElementById('pq').value.trim()) { e.preventDefault(); d.getElementById('pq').focus(); } });
  const up = d.createElement('button');
  up.id = 'up'; up.type = 'button'; up.textContent = '↑ Наверх'; up.hidden = true;
  up.onclick = () => { scrollTo({top: 0, behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth'}); };
  d.body.append(up);
  const see = () => { up.hidden = scrollY < innerHeight * 1.5; };
  addEventListener('scroll', see, {passive: true}); see();
  // Крупный текст: выбор запоминается
  const place = d.querySelector('.page-head .wrap > :last-child') || d.querySelector('.try'); if (!place) return;
  const big = d.createElement('button'); big.type = 'button'; big.className = 'krupno';
  const set = on => { root.classList.toggle('big', on); big.textContent = on ? 'Обычный текст' : 'Крупный текст'; };
  let on = false; try { on = localStorage.krupno === '1'; } catch {}
  set(on);
  big.onclick = () => { on = !on; set(on); try { localStorage.krupno = on ? '1' : '0'; } catch {} };
  place.after(big);
})();
