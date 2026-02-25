(function () {
  function initOceanDepths(el, opt) {
    if (getComputedStyle(el).position === 'static') el.style.position = 'relative';

    if (opt.bg1) el.style.setProperty('--ocean-bg1', opt.bg1);
    if (opt.bg2) el.style.setProperty('--ocean-bg2', opt.bg2);
    if (opt.bg3) el.style.setProperty('--ocean-bg3', opt.bg3);
    if (opt.waveColor) el.style.setProperty('--ocean-wave', opt.waveColor);

    let layer = el.querySelector(':scope > .ve-ocean-depths');
    if (!layer) {
      layer = document.createElement('div');
      layer.className = 've-ocean-depths';
      el.appendChild(layer);
    } else {
      layer.innerHTML = '';
    }

    const layers = Math.max(2, parseInt(opt.layers) || 4);
    const speed = Math.max(5, parseFloat(opt.speed) || 20);
    var waveColor = getComputedStyle(el).getPropertyValue('--ocean-wave').trim() || 'rgba(0,119,190,0.25)';

    // Varying tints per layer for depth
    var tints = [
      waveColor,
      'rgba(0, 80, 160, 0.2)',
      'rgba(0, 150, 200, 0.15)',
      'rgba(10, 60, 120, 0.18)',
      'rgba(0, 100, 180, 0.12)'
    ];

    for (let i = 0; i < layers; i++) {
      const wave = document.createElement('div');
      wave.className = 'ocean-layer';
      wave.style.bottom = (i * 15) + '%';
      // Use a broad radial gradient for smoother blending
      var tint = tints[i % tints.length];
      wave.style.background = 'radial-gradient(ellipse at 50% 80%, ' + tint + ' 0%, transparent 70%)';
      wave.style.animationDuration = (speed + i * 3) + 's';
      wave.style.animationDelay = (i * (speed / layers)) + 's';
      layer.appendChild(wave);
    }
  }
  VisualEffects.register('ocean-depths', initOceanDepths);
})();
