(function () {
  const stage = document.getElementById('slidesWrapper');
  const slides = [...document.querySelectorAll('.slide')];
  const progress = document.getElementById('demo-progress');
  let current = 0, notesWin = null;

  const scriptUrl = n => `scripts/kich-ban.html#s${n + 1}`;

  function fit() {
    const scale = Math.min(innerWidth / 1920, innerHeight / 1080);
    stage.style.transform = `translate(-50%,-50%) scale(${scale})`;
  }
  function show(n) {
    current = Math.max(0, Math.min(slides.length - 1, n));
    slides.forEach((el, i) => el.classList.toggle('active', i === current));
    progress.style.width = ((current + 1) / slides.length * 100) + '%';
    history.replaceState(null, '', '#' + (current + 1));
    if (notesWin && !notesWin.closed) notesWin.location.href = scriptUrl(current);
  }
  function openNotes() {
    notesWin = window.open(scriptUrl(current), 'homemind-script', 'width=760,height=920');
    window.focus();
  }
  const toggleFullscreen = () => document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen();

  addEventListener('keydown', e => {
    const k = e.key;
    if (['ArrowRight', 'ArrowDown', 'PageDown', ' ', 'Enter'].includes(k)) { e.preventDefault(); show(current + 1); }
    else if (['ArrowLeft', 'ArrowUp', 'PageUp', 'Backspace'].includes(k)) { e.preventDefault(); show(current - 1); }
    else if (k === 'Home') show(0);
    else if (k === 'End') show(slides.length - 1);
    else if (k.toLowerCase() === 'f') toggleFullscreen();
    else if (k.toLowerCase() === 's') openNotes();
  });
  addEventListener('click', e => {
    if (e.target.closest('a,button')) return;
    e.clientX < innerWidth * .25 ? show(current - 1) : show(current + 1);
  });


  addEventListener('resize', fit);
  fit();
  show((parseInt(location.hash.slice(1), 10) || 1) - 1);
})();
