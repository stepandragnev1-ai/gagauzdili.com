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
