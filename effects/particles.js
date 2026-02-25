(function () {
  function initParticles(el, opt) {
    // Ensure parent is positioned
    if (getComputedStyle(el).position === 'static') {
      el.style.position = 'relative';
    }

    // Create or clear layer
    let layer = el.querySelector(':scope > .ve-particles');
    if (!layer) {
      layer = document.createElement('div');
      layer.className = 've-particles';
      layer.style.position = 'absolute';
      layer.style.inset = '0';
      layer.style.zIndex = '-1';
      el.appendChild(layer);
    } else {
      layer.innerHTML = '';
    }

    const width = el.clientWidth || 300;
    const height = el.clientHeight || 200;

    const count = Math.max(0, parseInt(opt.count) || 40);
    const color = opt.color || '#fff';
    const sizeB = Math.max(1, parseFloat(opt.size) || 5);
    const speedB = Math.max(0.5, parseFloat(opt.speed) || 6);
    const shape = (opt.shape || 'circle').toLowerCase();

    for (let i = 0; i < count; i++) {
      const p = document.createElement('div');
      p.className = 'particle';

      const s = sizeB * (0.5 + Math.random());
      const dur = speedB * (0.5 + Math.random());
      const delay = Math.random() * dur;

      p.style.backgroundColor = color;
      p.style.width = s + 'px';
      p.style.height = s + 'px';
      p.style.borderRadius = shape === 'square' ? '0' : '50%';  

      // Use actual container size for positioning
      p.style.left = Math.random() * width + 'px';
      p.style.top = Math.random() * height + 'px';

      p.style.position = 'absolute';
      p.style.animation = `floatUp ${dur}s linear infinite`;
      p.style.animationDelay = `${delay}s`;

      layer.appendChild(p);
    }
  }
  VisualEffects.register('particles', initParticles);
})();
