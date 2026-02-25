(function () {
  function initMatrixRain(el, opt) {
    if (getComputedStyle(el).position === 'static') el.style.position = 'relative';

    // Remove existing canvas
    var old = el.querySelector(':scope > .ve-matrix-canvas');
    if (old) old.remove();

    var canvas = document.createElement('canvas');
    canvas.className = 've-matrix-canvas';
    canvas.style.position = 'absolute';
    canvas.style.inset = '0';
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.pointerEvents = 'none';
    canvas.style.zIndex = '-1';
    el.appendChild(canvas);

    var ctx = canvas.getContext('2d');
    var color = opt.color || '#0F0';
    var fontSize = Math.max(8, parseInt(opt.fontSize) || 14);
    var chars = opt.chars || '\u30A2\u30A4\u30A6\u30A8\u30AA\u30AB\u30AD\u30AF\u30B1\u30B3\u30B5\u30B7\u30B9\u30BB\u30BD\u30BF\u30C1\u30C4\u30C6\u30C8\u30CA\u30CB\u30CC\u30CD\u30CE\u30CF\u30D2\u30D5\u30D8\u30DB\u30DE\u30DF\u30E0\u30E1\u30E2\u30E4\u30E6\u30E8\u30E9\u30EA\u30EB\u30EC\u30ED\u30EF\u30F2\u30F30123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ';

    var drops = [];

    function resize() {
      canvas.width = el.clientWidth;
      canvas.height = el.clientHeight;
      var columns = Math.floor(canvas.width / fontSize);
      drops = [];
      for (var i = 0; i < columns; i++) {
        drops[i] = Math.floor(Math.random() * -20);
      }
    }
    resize();

    function draw() {
      ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = color;
      ctx.font = fontSize + 'px monospace';

      for (var i = 0; i < drops.length; i++) {
        var text = chars[Math.floor(Math.random() * chars.length)];
        ctx.fillText(text, i * fontSize, drops[i] * fontSize);
        if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
          drops[i] = 0;
        }
        drops[i]++;
      }
    }

    el._veMatrixInterval = setInterval(draw, 33);

    // Handle resize
    var ro = new ResizeObserver(resize);
    ro.observe(el);
    el._veMatrixResizeObserver = ro;
  }
  VisualEffects.register('matrix-rain', initMatrixRain, { weight: 'heavy' });
})();
