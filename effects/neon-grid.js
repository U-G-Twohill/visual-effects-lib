// effects/neon-grid.js
(function () {
    function initNeonGrid(el, opt) {
      if (opt.color) el.style.setProperty('--neon-color', opt.color);
  
      if (opt.speed) {
        const s = Number(opt.speed) || 2;
        el.style.setProperty('--flicker-speed', s + 's');
      }
      if (opt.flickerSmoothness) {
        const val = Math.max(0.2, Math.min(0.95, parseFloat(opt.flickerSmoothness)));
        el.style.setProperty('--flicker-min-opacity', String(val));
      }
      if (opt.borderGlow) {
        el.style.setProperty('--border-glow', Number(opt.borderGlow) + 'px');
      }
    }
    VisualEffects.register('neon-grid', initNeonGrid);
  })();
  