// effects/gradient-river.js
(function () {
  function initGradientRiver(el, opt) {
    if (opt.speed) {
      el.style.setProperty('--river-speed', opt.speed + 's');
    }

    if (opt.colors) {
      let cols = opt.colors.split(',').map(c => c.trim());
      // Ensure seamless loop: duplicate first color at the end
      if (cols[0] !== cols[cols.length - 1]) {
        cols.push(cols[0]);
      }
      el.style.background = `linear-gradient(90deg, ${cols.join(',')})`;
      el.style.backgroundSize = '200% 100%';
    }
  }

  VisualEffects.register('gradient-river', initGradientRiver);
})();
