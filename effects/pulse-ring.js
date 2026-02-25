(function () {
  function initPulseRing(el, opt) {
    if (getComputedStyle(el).position === 'static') el.style.position = 'relative';

    let layer = el.querySelector(':scope > .ve-pulse-ring');
    if (!layer) {
      layer = document.createElement('div');
      layer.className = 've-pulse-ring';
      el.appendChild(layer);
    } else {
      layer.innerHTML = '';
    }

    const color = opt.color || '#20c997';
    const speed = Math.max(0.5, parseFloat(opt.speed) || 2);
    const size = Math.max(20, parseInt(opt.size) || 150);
    const interval = Math.max(200, parseInt(opt.interval) || 1000);
    const thickness = Math.max(1, parseInt(opt.thickness) || 2);

    function createPulse() {
      const pulse = document.createElement('div');
      pulse.className = 'pulse';
      pulse.style.width = size + 'px';
      pulse.style.height = size + 'px';
      pulse.style.borderColor = color;
      pulse.style.borderWidth = thickness + 'px';
      pulse.style.animationDuration = speed + 's';
      layer.appendChild(pulse);
      setTimeout(function () { if (pulse.parentNode) pulse.remove(); }, speed * 1000);
    }

    createPulse();
    el._vePulseRingInterval = setInterval(createPulse, interval);
  }
  VisualEffects.register('pulse-ring', initPulseRing);
})();
