// Установка сайта как приложения
if ('serviceWorker' in navigator) navigator.serviceWorker.register('/sw.js').catch(() => {});
(() => {
  const box = document.getElementById('app');
  if (!box) return;
  const btn = document.getElementById('install'), how = document.getElementById('installHow');
  const hide = () => { box.hidden = true; };
  if (matchMedia('(display-mode: standalone)').matches || navigator.standalone) return hide();
  if (/iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1))
    how.textContent = 'На iPhone и iPad: нажмите в браузере «Поделиться», затем «На экран „Домой“».';
  let ask;
  addEventListener('beforeinstallprompt', e => { e.preventDefault(); ask = e; btn.hidden = false; how.hidden = true; });
  btn.onclick = async () => {
    if (!ask) return;
    ask.prompt();
    await ask.userChoice;
    ask = null; btn.hidden = true; how.hidden = false;
  };
  addEventListener('appinstalled', hide);
})();
