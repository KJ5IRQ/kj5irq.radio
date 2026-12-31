// Lights and clock. The page reads fine without either.
(() => {
  const root = document.documentElement;
  const button = document.getElementById('lights');
  const clock = document.getElementById('clock');
  const system = matchMedia('(prefers-color-scheme: dark)');

  const isDay = () => (root.dataset.mode ? root.dataset.mode === 'day' : !system.matches);
  const label = () => { button.textContent = isDay() ? 'Lights off' : 'Lights on'; };

  label();
  button.hidden = false;
  button.addEventListener('click', () => {
    const mode = isDay() ? 'night' : 'day';
    root.dataset.mode = mode;
    try { localStorage.setItem('mode', mode); } catch {}
    label();
  });
  system.addEventListener('change', label);

  const tick = () => {
    const now = new Date().toISOString();
    clock.dateTime = now;
    clock.textContent = `${now.slice(0, 10)} ${now.slice(11, 13)}${now.slice(14, 16)} UTC`;
  };
  tick();
  setInterval(tick, 5000);
})();
