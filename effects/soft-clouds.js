// effects/soft-clouds.js
(function () {
  function initSoftClouds(el, opt) {
    // Default options
    const count = parseInt(opt.count) || 5;
    const minWidth = parseInt(opt.minWidth) || 100;
    const maxWidth = parseInt(opt.maxWidth) || 200;
    const minHeight = parseInt(opt.minHeight) || 40;
    const maxHeight = parseInt(opt.maxHeight) || 80;
    const minSpeed = parseInt(opt.minSpeed) || 15; // seconds
    const maxSpeed = parseInt(opt.maxSpeed) || 25;

    function createCloud() {
      const cloud = document.createElement('div');
      cloud.className = 'cloud-shape';

      const width = minWidth + Math.random() * (maxWidth - minWidth);
      const height = minHeight + Math.random() * (maxHeight - minHeight);

      cloud.style.width = width + 'px';
      cloud.style.height = height + 'px';
      cloud.style.top = Math.random() * 80 + '%';

      const duration = minSpeed + Math.random() * (maxSpeed - minSpeed);
      cloud.style.animationDuration = duration + 's';

      el.appendChild(cloud);

      // Remove cloud after it drifts off
      setTimeout(() => cloud.remove(), duration * 1000);
    }

    // Create initial clouds
    for (let i = 0; i < count; i++) {
      createCloud();
    }

    // Keep generating
    setInterval(createCloud, 5000);
  }

  VisualEffects.register('soft-clouds', initSoftClouds);
})();
