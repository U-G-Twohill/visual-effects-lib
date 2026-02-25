(function () {
  function initSoftNebula(el, opt) {
    if (getComputedStyle(el).position === 'static') el.style.position = 'relative';

    if (opt.bg) el.style.background = opt.bg;

    let layer = el.querySelector(':scope > .ve-soft-nebula');
    if (!layer) {
      layer = document.createElement('div');
      layer.className = 've-soft-nebula';
      el.appendChild(layer);
    } else {
      layer.innerHTML = '';
    }

    var defaultColors = [
      'rgba(138, 43, 226, 0.4)',
      'rgba(75, 0, 130, 0.35)',
      'rgba(123, 104, 238, 0.35)',
      'rgba(160, 60, 255, 0.3)',
      'rgba(90, 20, 180, 0.3)'
    ];
    var colors = opt.colors ? opt.colors.split(',').map(function (c) { return c.trim(); }) : defaultColors;
    var count = Math.max(3, parseInt(opt.count) || 5);
    var speed = Math.max(5, parseFloat(opt.speed) || 30);
    var blur = Math.max(40, parseInt(opt.blur) || 80);

    for (var i = 0; i < count; i++) {
      var cloud = document.createElement('div');
      cloud.className = 'nebula-cloud';
      // Much larger blobs that overlap significantly
      var size = (200 + Math.random() * 200);
      cloud.style.width = size + 'px';
      cloud.style.height = size + 'px';
      // Use radial gradient instead of solid color for softer edges
      var col = colors[i % colors.length];
      cloud.style.background = 'radial-gradient(circle, ' + col + ' 0%, transparent 70%)';
      cloud.style.filter = 'blur(' + blur + 'px)';
      cloud.style.top = (-10 + Math.random() * 80) + '%';
      cloud.style.left = (-10 + Math.random() * 80) + '%';
      cloud.style.animationDuration = (speed + i * 5) + 's';
      cloud.style.animationDelay = -(i * (speed / count)) + 's';
      layer.appendChild(cloud);
    }
  }
  VisualEffects.register('soft-nebula', initSoftNebula);
})();
