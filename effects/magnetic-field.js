(function () {
  function initMagneticField(el, opt) {
    if (getComputedStyle(el).position === 'static') el.style.position = 'relative';

    var old = el.querySelector(':scope > .ve-field-canvas');
    if (old) old.remove();

    var canvas = document.createElement('canvas');
    canvas.className = 've-field-canvas';
    canvas.style.position = 'absolute';
    canvas.style.inset = '0';
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.pointerEvents = 'none';
    canvas.style.zIndex = '-1';
    el.appendChild(canvas);

    var ctx = canvas.getContext('2d');
    var lineColor = opt.color || 'rgba(255, 255, 255, 0.5)';
    var spawnRate = Math.min(0.5, Math.max(0.02, parseFloat(opt.spawnRate) || 0.1));
    var lineSpeed = Math.max(0.5, parseFloat(opt.speed) || 2);
    var maxLines = Math.max(5, parseInt(opt.maxLines) || 30);

    function resize() {
      canvas.width = el.clientWidth;
      canvas.height = el.clientHeight;
    }
    resize();

    var lines = [];

    function FieldLine(x, y) {
      this.points = [{ x: x, y: y }];
      this.angle = Math.random() * Math.PI * 2;
      this.life = 100;
    }
    FieldLine.prototype.update = function () {
      var last = this.points[this.points.length - 1];
      this.angle += (Math.random() - 0.5) * 0.2;
      this.points.push({
        x: last.x + Math.cos(this.angle) * lineSpeed,
        y: last.y + Math.sin(this.angle) * lineSpeed
      });
      this.life--;
      if (this.points.length > 50) this.points.shift();
    };
    FieldLine.prototype.draw = function () {
      if (this.points.length < 2) return;
      ctx.beginPath();
      ctx.moveTo(this.points[0].x, this.points[0].y);
      for (var i = 1; i < this.points.length; i++) {
        ctx.lineTo(this.points[i].x, this.points[i].y);
      }
      var grad = ctx.createLinearGradient(
        this.points[0].x, this.points[0].y,
        this.points[this.points.length - 1].x, this.points[this.points.length - 1].y
      );
      grad.addColorStop(0, 'transparent');
      grad.addColorStop(0.5, lineColor);
      grad.addColorStop(1, 'transparent');
      ctx.strokeStyle = grad;
      ctx.lineWidth = 2;
      ctx.stroke();
    };

    var running = true;
    function animate() {
      if (!running) return;
      ctx.fillStyle = 'rgba(10, 10, 10, 0.1)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      if (Math.random() < spawnRate && lines.length < maxLines) {
        var angle = Math.random() * Math.PI * 2;
        var radius = 50;
        var cx = canvas.width / 2;
        var cy = canvas.height / 2;
        lines.push(new FieldLine(cx + Math.cos(angle) * radius, cy + Math.sin(angle) * radius));
      }

      for (var i = lines.length - 1; i >= 0; i--) {
        lines[i].update();
        lines[i].draw();
        if (lines[i].life <= 0) lines.splice(i, 1);
      }

      requestAnimationFrame(animate);
    }
    animate();

    var ro = new ResizeObserver(resize);
    ro.observe(el);
    el._veFieldRO = ro;
    el._veFieldStop = function () { running = false; };
  }
  VisualEffects.register('magnetic-field', initMagneticField, { weight: 'heavy' });
})();
