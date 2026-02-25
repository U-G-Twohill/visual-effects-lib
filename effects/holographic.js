(function () {
  function initHolographic(el, opt) {
    if (opt.speed) el.style.setProperty('--holo-speed', parseFloat(opt.speed) + 's');

    if (opt.colors) {
      el.style.background = 'linear-gradient(45deg, ' + opt.colors + ')';
      el.style.backgroundSize = '300% 300%';
    }

    // Add scan line overlay
    let overlay = el.querySelector(':scope > .ve-holo-overlay');
    if (!overlay) {
      overlay = document.createElement('div');
      overlay.className = 've-holo-overlay';
      el.appendChild(overlay);
    }
  }
  VisualEffects.register('holographic', initHolographic);
})();
