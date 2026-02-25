// effects/aurora-wave.js
(function () {
    function initAuroraWave(el, opt) {
      // Clear previous bands
      el.innerHTML = '';
  
      // Options
      const colors = (opt.colors || '').split(',').filter(c => c) || [
        'linear-gradient(90deg, transparent, var(--vivid-jade), transparent)',
        'linear-gradient(90deg, transparent, var(--vivid-azure), transparent)',
        'linear-gradient(90deg, transparent, var(--vivid-orchid), transparent)',
      ];
      const speed = parseFloat(opt.speed) || 15; // seconds per animation
      const blur = parseInt(opt.blur) || 30;     // px blur
  
      colors.forEach((color, i) => {
        const band = document.createElement('div');
        band.className = 'aurora-band';
        band.style.background = color.trim();
        band.style.top = `${20 + i * 20}%`;
        band.style.animationDelay = `${i * 2}s`;
        band.style.filter = `blur(${blur}px)`;
        band.style.animationDuration = `${speed}s`;
        el.appendChild(band);
      });
    }
  
    VisualEffects.register('aurora-wave', initAuroraWave);
  })();
  