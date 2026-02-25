// effects/chroma-shift.js
(function () {
    function initChromaShift(el, opt) {
      // Allow overriding speed
      if (opt.speed) {
        el.style.animationDuration = opt.speed + 's';
      }
  
      // Allow custom color cycle (comma-separated)
      if (opt.colors) {
        const cols = opt.colors.split(',');
        // Store as CSS vars for reuse in @keyframes
        cols.forEach((c, i) => {
          el.style.setProperty(`--chroma-color-${i}`, c.trim());
        });
        // Swap out animation with dynamic keyframes
        const anim = `
          @keyframes chroma-cycle-dyn {
            0%, 100% { background: var(--chroma-color-0, ${cols[0]}); }
            25%      { background: var(--chroma-color-1, ${cols[1] || cols[0]}); }
            50%      { background: var(--chroma-color-2, ${cols[2] || cols[0]}); }
            75%      { background: var(--chroma-color-3, ${cols[3] || cols[0]}); }
          }`;
        const style = document.createElement('style');
        style.textContent = anim;
        document.head.appendChild(style);
        el.style.animationName = 'chroma-cycle-dyn';
      }
    }
  
    VisualEffects.register('chroma-shift', initChromaShift);
  })();
  