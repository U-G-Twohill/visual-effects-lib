// effects/textured-noise.js
(function () {
    function initTexturedNoise(el, opt) {
      // Create or find canvas
      let canvas = el.querySelector('canvas');
      if (!canvas) {
        canvas = document.createElement('canvas');
        el.appendChild(canvas);
      }
      const ctx = canvas.getContext('2d');
  
      // Handle sizing
      function resize() {
        canvas.width = el.clientWidth;
        canvas.height = el.clientHeight;
      }
      resize();
      window.addEventListener('resize', resize);
  
      // Apply options
      const opacity = parseFloat(opt.opacity) || 0.8;
      const intensity = parseFloat(opt.intensity) || 1; // 1 = normal, >1 = stronger contrast
      const speed = parseInt(opt.speed) || 0; // if >0, skip frames for performance
  
      canvas.style.setProperty('--noise-opacity', opacity);
  
      let frame = 0;
      function render() {
        if (speed && frame++ % speed !== 0) {
          requestAnimationFrame(render);
          return;
        }
  
        const imageData = ctx.createImageData(canvas.width, canvas.height);
        const data = imageData.data;
  
        for (let i = 0; i < data.length; i += 4) {
          const value = Math.random() * 255;
          data[i] = value * 0.5 * intensity;   // R
          data[i + 1] = value * 0.8 * intensity; // G
          data[i + 2] = value * intensity;     // B
          data[i + 3] = 255;
        }
  
        ctx.putImageData(imageData, 0, 0);
        requestAnimationFrame(render);
      }
  
      render();
    }
  
    VisualEffects.register('textured-noise', initTexturedNoise);
  })();
  