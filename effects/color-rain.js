(function () {
  function initColorRain(el, opt) {
    if (getComputedStyle(el).position === 'static') el.style.position = 'relative';

    let layer = el.querySelector(':scope > .ve-color-rain');
    if (!layer) {
      layer = document.createElement('div');
      layer.className = 've-color-rain';
      el.appendChild(layer);
    } else {
      layer.innerHTML = '';
    }

    const defaultColors = ['#e11d48', '#facc15', '#16a34a', '#0ea5e9', '#a855f7'];
    const colors = opt.colors ? opt.colors.split(',').map(function (c) { return c.trim(); }) : defaultColors;
    const speed = Math.max(0.5, parseFloat(opt.speed) || 2);
    const interval = Math.max(50, parseInt(opt.interval) || 200);
    const height = el.clientHeight || 250;

    function createDrop() {
      const drop = document.createElement('div');
      drop.className = 'rain-drop';
      drop.style.left = Math.random() * 100 + '%';
      drop.style.background = colors[Math.floor(Math.random() * colors.length)];
      drop.style.animationDuration = speed + 's';
      // Override the vh-based transform with actual container height
      drop.style.setProperty('--rain-height', height + 'px');
      layer.appendChild(drop);
      setTimeout(function () { if (drop.parentNode) drop.remove(); }, speed * 1000 + 100);
    }

    el._veColorRainInterval = setInterval(createDrop, interval);
  }
  VisualEffects.register('color-rain', initColorRain);
})();
