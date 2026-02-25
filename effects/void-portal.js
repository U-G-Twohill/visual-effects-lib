(function () {
  function initVoidPortal(el, opt) {
    if (getComputedStyle(el).position === 'static') el.style.position = 'relative';

    let layer = el.querySelector(':scope > .ve-void-portal');
    if (!layer) {
      layer = document.createElement('div');
      layer.className = 've-void-portal';
      el.appendChild(layer);
    } else {
      layer.innerHTML = '';
    }

    const rings = Math.max(3, parseInt(opt.rings) || 8);
    const speed = Math.max(1, parseFloat(opt.speed) || 10);
    const color = opt.color || '#ffffff';
    const maxSize = Math.min(el.clientWidth, el.clientHeight) || 200;

    for (let i = 0; i < rings; i++) {
      const ring = document.createElement('div');
      ring.className = 'portal-ring';
      const size = maxSize - i * (maxSize / rings);
      ring.style.width = size + 'px';
      ring.style.height = size + 'px';
      ring.style.borderColor = color;
      ring.style.opacity = (0.8 - i * (0.6 / rings)).toString();
      ring.style.animationDuration = speed + 's';
      ring.style.animationDelay = (i * 0.2) + 's';
      ring.style.animationDirection = i % 2 === 0 ? 'normal' : 'reverse';
      layer.appendChild(ring);
    }
  }
  VisualEffects.register('void-portal', initVoidPortal);
})();
