(function () {
  function initCosmicDust(el, opt) {
    if (getComputedStyle(el).position === 'static') el.style.position = 'relative';

    let layer = el.querySelector(':scope > .ve-cosmic-dust');
    if (!layer) {
      layer = document.createElement('div');
      layer.className = 've-cosmic-dust';
      el.appendChild(layer);
    } else {
      layer.innerHTML = '';
    }

    const count = Math.max(5, parseInt(opt.count) || 30);
    const speed = Math.max(5, parseFloat(opt.speed) || 20);
    const color = opt.color || 'rgba(255,255,255,0.8)';
    const size = Math.max(1, parseFloat(opt.size) || 2);
    const containerH = el.clientHeight || 250;

    for (let i = 0; i < count; i++) {
      const p = document.createElement('div');
      p.className = 'dust-particle';
      const s = size * (0.5 + Math.random());
      p.style.left = Math.random() * 100 + '%';
      p.style.width = s + 'px';
      p.style.height = s + 'px';
      p.style.background = color;

      // Travel the full container height plus a bit extra
      const travel = -(containerH + 20);
      const drift = (Math.random() - 0.5) * 80;
      p.style.setProperty('--dust-travel', travel + 'px');
      p.style.setProperty('--dust-drift', drift + 'px');

      const dur = speed * (0.6 + Math.random() * 0.8);
      p.style.setProperty('--dust-dur', dur + 's');
      p.style.animationDelay = -(Math.random() * speed) + 's';
      layer.appendChild(p);
    }
  }
  VisualEffects.register('cosmic-dust', initCosmicDust);
})();
