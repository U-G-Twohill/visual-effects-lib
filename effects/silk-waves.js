(function () {
  function initSilkWaves(el, opt) {
    if (getComputedStyle(el).position === 'static') el.style.position = 'relative';

    let layer = el.querySelector(':scope > .ve-silk-waves');
    if (!layer) {
      layer = document.createElement('div');
      layer.className = 've-silk-waves';
      el.appendChild(layer);
    } else {
      layer.innerHTML = '';
    }

    const count = Math.max(2, parseInt(opt.count) || 5);
    const speed = Math.max(3, parseFloat(opt.speed) || 15);
    const color = opt.color || 'rgba(255,255,255,0.12)';

    for (let i = 0; i < count; i++) {
      const wave = document.createElement('div');
      wave.className = 'silk-wave';
      wave.style.top = (i * (100 / count) - 10) + '%';
      // Use a wide radial gradient for each wave band so edges are diffuse
      wave.style.background = 'radial-gradient(ellipse at 50% 50%, ' + color + ' 0%, transparent 70%)';
      wave.style.animationDuration = (speed + i * 3) + 's';
      wave.style.animationDelay = -(i * (speed / count)) + 's';
      wave.style.opacity = (0.7 - i * 0.08).toFixed(2);
      layer.appendChild(wave);
    }
  }
  VisualEffects.register('silk-waves', initSilkWaves);
})();
