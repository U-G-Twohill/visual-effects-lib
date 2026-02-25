(function () {
  function initEtherealMist(el, opt) {
    if (getComputedStyle(el).position === 'static') el.style.position = 'relative';

    if (opt.bg1) el.style.setProperty('--mist-bg1', opt.bg1);
    if (opt.bg2) el.style.setProperty('--mist-bg2', opt.bg2);
    if (opt.bg3) el.style.setProperty('--mist-bg3', opt.bg3);

    let layer = el.querySelector(':scope > .ve-ethereal-mist');
    if (!layer) {
      layer = document.createElement('div');
      layer.className = 've-ethereal-mist';
      el.appendChild(layer);
    } else {
      layer.innerHTML = '';
    }

    const layers = Math.max(2, parseInt(opt.layers) || 4);
    const speed = Math.max(5, parseFloat(opt.speed) || 20);
    const color = opt.color || 'rgba(255,255,255,0.08)';

    // Use multiple overlapping radial gradients per layer for smoother blending
    var positions = [
      '30% 40%', '70% 60%', '50% 20%', '20% 70%', '80% 30%', '40% 80%'
    ];

    for (let i = 0; i < layers; i++) {
      const mist = document.createElement('div');
      mist.className = 'mist-layer';
      // Each layer gets a large radial gradient from a different position
      var pos = positions[i % positions.length];
      mist.style.background = 'radial-gradient(ellipse at ' + pos + ', ' + color + ' 0%, transparent 70%)';
      mist.style.animationDuration = (speed + i * 3) + 's';
      mist.style.animationDelay = -(i * (speed / layers)) + 's';
      mist.style.opacity = (0.6 / (1 + i * 0.3)).toFixed(2);
      layer.appendChild(mist);
    }
  }
  VisualEffects.register('ethereal-mist', initEtherealMist);
})();
