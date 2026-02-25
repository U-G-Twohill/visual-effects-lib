(function () {
  function initLiquidColors(el, opt) {
    if (getComputedStyle(el).position === 'static') el.style.position = 'relative';

    let layer = el.querySelector(':scope > .ve-liquid-colors');
    if (!layer) {
      layer = document.createElement('div');
      layer.className = 've-liquid-colors';
      el.appendChild(layer);
    } else {
      layer.innerHTML = '';
    }

    const defaultColors = ['#e11d48', '#0ea5e9', '#facc15', '#a855f7'];
    const colors = opt.colors ? opt.colors.split(',').map(function (c) { return c.trim(); }) : defaultColors;
    const count = Math.max(1, parseInt(opt.count) || colors.length);
    const speed = Math.max(3, parseFloat(opt.speed) || 15);
    const blur = Math.max(5, parseInt(opt.blur) || 20);

    for (let i = 0; i < count; i++) {
      const blob = document.createElement('div');
      blob.className = 'liquid-blob';
      const size = (80 + Math.random() * 40);
      blob.style.width = size + 'px';
      blob.style.height = size + 'px';
      blob.style.background = colors[i % colors.length];
      blob.style.filter = 'blur(' + blur + 'px)';
      blob.style.left = Math.random() * 80 + '%';
      blob.style.top = Math.random() * 80 + '%';
      blob.style.animationDuration = speed + 's';
      blob.style.animationDelay = -(i * (speed / count)) + 's';
      layer.appendChild(blob);
    }
  }
  VisualEffects.register('liquid-colors', initLiquidColors);
})();
