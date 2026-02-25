// effects/neon-ring.js
(function () {
    function initNeonRing(el, opt) {
      // Clear existing
      el.innerHTML = '';
  
      // Create ring element
      const ring = document.createElement('div');
      ring.className = 'ring';
      el.appendChild(ring);
  
      // Apply options
      if (opt.color) {
        ring.style.setProperty('--neon-ring-color', opt.color);
      }
      if (opt.speed) {
        ring.style.setProperty('--neon-ring-speed', opt.speed + 's');
      }
      if (opt.size) {
        ring.style.width = opt.size + 'px';
        ring.style.height = opt.size + 'px';
      }
      if (opt.thickness) {
        ring.style.borderWidth = opt.thickness + 'px';
      }
    }
  
    VisualEffects.register('neon-ring', initNeonRing);
  })();
  