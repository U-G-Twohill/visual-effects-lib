// effects/bubble-float.js
(function () {
    function initBubbleFloat(el, opt) {
      // Default options
      const count = parseInt(opt.count) || 15;
      const sizeBase = parseInt(opt.size) || 30;
      const speed = parseFloat(opt.speed) || 8;
      const colors = (opt.colors || '').split(',').filter(c => c) || [
        'var(--vivid-ruby)',
        'var(--vivid-flame)',
        'var(--vivid-gold)',
        'var(--vivid-jade)',
        'var(--vivid-azure)',
        'var(--vivid-indigo)',
        'var(--vivid-orchid)',
      ];
  
      function createBubble() {
        const bubble = document.createElement('div');
        bubble.className = 'bubble';
  
        const size = sizeBase * (0.5 + Math.random());
        bubble.style.width = size + 'px';
        bubble.style.height = size + 'px';
        bubble.style.left = Math.random() * 100 + '%';
        bubble.style.background = colors[Math.floor(Math.random() * colors.length)];
  
        // randomize animation speed
        const duration = speed * (0.5 + Math.random());
        bubble.style.animationDuration = duration + 's';
        setTimeout(() => {
            el.appendChild(bubble);
            setTimeout(() => bubble.remove(), duration * 1000);
          }, Math.random() * 2000);
          
        bubble.style.animationDelay = '0s';
  
        el.appendChild(bubble);
        setTimeout(() => bubble.remove(), duration * 1000);
      }
  
      // Create initial bubbles
      for (let i = 0; i < count; i++) {
        setTimeout(createBubble, i * 500);
      }
  
      // Keep generating
      setInterval(createBubble, 1500);
    }
  
    VisualEffects.register('bubble-float', initBubbleFloat);
  })();
  