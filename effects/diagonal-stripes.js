(function () {
  function initDiagonalStripes(el, opt) {
    if (opt.color1) el.style.setProperty('--stripe-color1', opt.color1);
    if (opt.color2) el.style.setProperty('--stripe-color2', opt.color2);
    if (opt.width) el.style.setProperty('--stripe-width', parseFloat(opt.width) + 'px');
    if (opt.speed) el.style.setProperty('--stripe-speed', parseFloat(opt.speed) + 's');
  }
  VisualEffects.register('diagonal-stripes', initDiagonalStripes);
})();
