(function () {
  function initSmokeTendrils(el, opt) {
    if (getComputedStyle(el).position === 'static') el.style.position = 'relative';

    let layer = el.querySelector(':scope > .ve-smoke-tendrils');
    if (!layer) {
      layer = document.createElement('div');
      layer.className = 've-smoke-tendrils';
      el.appendChild(layer);
    } else {
      layer.innerHTML = '';
    }

    const color = opt.color || 'rgba(255,255,255,0.1)';
    const speed = Math.max(2, parseFloat(opt.speed) || 10);
    const interval = Math.max(200, parseInt(opt.interval) || 800);
    const blur = Math.max(5, parseInt(opt.blur) || 20);

    function createSmoke() {
      const smoke = document.createElement('div');
      smoke.className = 'smoke';
      smoke.style.left = Math.random() * 100 + '%';
      smoke.style.background = 'radial-gradient(circle, ' + color + ', transparent)';
      smoke.style.filter = 'blur(' + blur + 'px)';
      const dur = speed * (0.8 + Math.random() * 0.4);
      smoke.style.animationDuration = dur + 's';
      layer.appendChild(smoke);
      setTimeout(function () { if (smoke.parentNode) smoke.remove(); }, dur * 1200);
    }

    // Initial batch
    for (let i = 0; i < 5; i++) {
      setTimeout(createSmoke, i * (interval / 2));
    }
    el._veSmokeTendrilsInterval = setInterval(createSmoke, interval);
  }
  VisualEffects.register('smoke-tendrils', initSmokeTendrils);
})();
