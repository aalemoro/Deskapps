// Two small things keep this desktop alive: the menu bar clock, and the
// terminal widget, which opens each app in turn.
(() => {
  const clock = document.querySelector('.clock');
  const format = new Intl.DateTimeFormat('en-GB', {
    weekday: 'short', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit'
  });
  const tick = () => { clock.textContent = format.format(new Date()).replace(',', ''); };
  tick();
  setInterval(tick, 15000);

  const out = document.querySelector('.shell .out');
  const typed = document.querySelector('.shell .typed');
  const PROMPT = '<i>~</i> <u>❯</u> ';
  const print = html => {
    const row = document.createElement('span');
    row.innerHTML = html;
    out.append(row);
  };
  print(`${PROMPT}ls /Applications | grep Desk`);
  print('Deskterm.app');
  print('Desktune.app');

  const still = matchMedia('(prefers-reduced-motion: reduce)');
  if (still.matches) {
    typed.textContent = 'open -a Deskterm';
    return;
  }
  const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));
  const APPS = ['Desktune', 'Deskterm'];
  (async () => {
    for (let turn = 0; ; turn += 1) {
      const line = `open -a ${APPS[turn % APPS.length]}`;
      await sleep(1400);
      for (const letter of line) {
        typed.textContent += letter;
        await sleep(60 + Math.random() * 50);
      }
      await sleep(2600);
      typed.textContent = '';
      // Nothing moves while the tab is in the background.
      while (document.hidden) await sleep(500);
    }
  })();
})();
