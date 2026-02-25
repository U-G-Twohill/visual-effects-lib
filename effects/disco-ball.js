// effects/disco-ball.js
(function () {
  function initDiscoBall(el, opt) {
    // Clear existing
    el.innerHTML = '';

    // Create sphere
    const sphere = document.createElement('div');
    sphere.className = 'sphere';
    el.appendChild(sphere);

    // Options
    if (opt.size) {
      sphere.style.setProperty('--disco-size', opt.size + 'px');
    }
    if (opt.speed) {
      sphere.style.setProperty('--disco-speed', opt.speed + 's');
    }
    if (opt.colors) {
      const cols = opt.colors.split(',').map(c => c.trim());
      sphere.style.background = `linear-gradient(45deg, ${cols.join(',')})`;
    }
  }

  VisualEffects.register('disco-ball', initDiscoBall);
})();
