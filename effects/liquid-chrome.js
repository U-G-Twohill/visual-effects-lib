(function () {
  function initLiquidChrome(el, opt) {
    if (getComputedStyle(el).position === 'static') el.style.position = 'relative';

    let layer = el.querySelector(':scope > .ve-liquid-chrome');
    if (!layer) {
      layer = document.createElement('div');
      layer.className = 've-liquid-chrome';
      el.appendChild(layer);
    } else {
      layer.innerHTML = '';
    }

    const count = Math.max(1, parseInt(opt.count) || 3);
    const speed = Math.max(1, parseFloat(opt.speed) || 8);
    const color1 = opt.color1 || '#ffffff';
    const color2 = opt.color2 || '#888888';
    const color3 = opt.color3 || '#333333';

    for (let i = 0; i < count; i++) {
      const blob = document.createElement('div');
      blob.className = 'chrome-blob';
      blob.style.background = `radial-gradient(circle at 30% 30%, ${color1}, ${color2}, ${color3})`;
      blob.style.left = (20 + Math.random() * 60) + '%';
      blob.style.top = (20 + Math.random() * 60) + '%';
      blob.style.animationDuration = speed + 's';
      blob.style.animationDelay = -(i * (speed / count)) + 's';
      layer.appendChild(blob);
    }
  }
  VisualEffects.register('liquid-chrome', initLiquidChrome);
})();
