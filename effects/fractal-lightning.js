(function () {
  function initFractalLightning(el, opt) {
    if (getComputedStyle(el).position === 'static') el.style.position = 'relative';

    var old = el.querySelector(':scope > .ve-lightning-canvas');
    if (old) old.remove();

    var canvas = document.createElement('canvas');
    canvas.className = 've-lightning-canvas';
    canvas.style.position = 'absolute';
    canvas.style.inset = '0';
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.pointerEvents = 'none';
    canvas.style.zIndex = '-1';
    el.appendChild(canvas);

    var ctx = canvas.getContext('2d');
    var color = opt.color || 'rgba(200, 200, 255, 1)';
    var depth = Math.max(3, parseInt(opt.depth) || 10);
    var branchChance = Math.min(1, Math.max(0.1, parseFloat(opt.branchChance) || 0.6));
    var spawnRate = Math.min(0.5, Math.max(0.01, parseFloat(opt.spawnRate) || 0.05));

    function resize() {
      canvas.width = el.clientWidth;
      canvas.height = el.clientHeight;
    }
    resize();

    function drawBranch(x1, y1, x2, y2, d) {
      if (d <= 0) return;
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.strokeStyle = 'rgba(200, 200, 255, ' + (d / depth) + ')';
      ctx.lineWidth = d / 3;
      ctx.stroke();

      if (Math.random() < branchChance) {
        var midX = (x1 + x2) / 2;
        var midY = (y1 + y2) / 2;
        var angle = Math.atan2(y2 - y1, x2 - x1) + (Math.random() - 0.5) * Math.PI / 2;
        var length = Math.hypot(x2 - x1, y2 - y1) * 0.7;
        drawBranch(midX, midY, midX + Math.cos(angle) * length, midY + Math.sin(angle) * length, d - 1);
      }
    }

    var running = true;
    function animate() {
      if (!running) return;
      ctx.fillStyle = 'rgba(0, 0, 0, 0.1)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      if (Math.random() < spawnRate) {
        var startX = Math.random() * canvas.width;
        var endX = startX + (Math.random() - 0.5) * 200;
        drawBranch(startX, 0, endX, canvas.height, depth);
      }
      requestAnimationFrame(animate);
    }
    animate();

    var ro = new ResizeObserver(resize);
    ro.observe(el);
    el._veLightningRO = ro;
    el._veLightningStop = function () { running = false; };
  }
  VisualEffects.register('fractal-lightning', initFractalLightning, { weight: 'heavy' });
})();
