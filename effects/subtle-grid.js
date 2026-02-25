// effects/subtle-grid.js
(function () {
    function initSubtleGrid(el, opt) {
      // Background color override
      if (opt.bg) el.style.setProperty('--grid-bg', opt.bg);
  
      // Grid colors
      if (opt.color) el.style.setProperty('--grid-color', opt.color);
      if (opt.color2) el.style.setProperty('--grid-color-2', opt.color2);
  
      // Grid sizes (density)
      if (opt.size) el.style.setProperty('--grid-size', opt.size + 'px');
      if (opt.size2) el.style.setProperty('--grid-size-2', opt.size2 + 'px');
  
      // Animation speed
      if (opt.speed) el.style.setProperty('--grid-speed', opt.speed + 's');
    }
  
    VisualEffects.register('subtle-grid', initSubtleGrid);
  })();
  