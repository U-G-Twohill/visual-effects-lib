(function () {
  function initGradientMesh(el, opt) {
    if (getComputedStyle(el).position === 'static') el.style.position = 'relative';

    if (opt.color1) el.style.setProperty('--mesh-color1', opt.color1);
    if (opt.color2) el.style.setProperty('--mesh-color2', opt.color2);
    if (opt.color3) el.style.setProperty('--mesh-color3', opt.color3);
    if (opt.bg) el.style.setProperty('--mesh-bg', opt.bg);

    let layer = el.querySelector(':scope > .ve-gradient-mesh');
    if (!layer) {
      layer = document.createElement('div');
      layer.className = 've-gradient-mesh';
      el.appendChild(layer);
    } else {
      layer.innerHTML = '';
    }

    var speed = Math.max(5, parseFloat(opt.speed) || 20);
    var colors = [
      getComputedStyle(el).getPropertyValue('--mesh-color1').trim() || 'rgba(255,192,203,0.3)',
      getComputedStyle(el).getPropertyValue('--mesh-color2').trim() || 'rgba(135,206,235,0.3)',
      getComputedStyle(el).getPropertyValue('--mesh-color3').trim() || 'rgba(152,251,152,0.3)'
    ];
    var positions = [
      { top: '10%', left: '15%' },
      { top: '50%', left: '60%' },
      { top: '25%', left: '45%' },
      { top: '65%', left: '20%' },
      { top: '15%', left: '75%' }
    ];

    // Create large soft blobs that overlap heavily
    for (var i = 0; i < 5; i++) {
      var blob = document.createElement('div');
      blob.className = 'mesh-blob';
      var size = 60 + Math.random() * 40; // 60-100% of container
      blob.style.width = size + '%';
      blob.style.height = size + '%';
      blob.style.background = 'radial-gradient(circle, ' + colors[i % colors.length] + ' 0%, transparent 70%)';
      blob.style.top = positions[i].top;
      blob.style.left = positions[i].left;
      blob.style.transform = 'translate(-50%, -50%)';
      blob.style.animationDuration = (speed + i * 4) + 's';
      blob.style.animationDelay = -(i * (speed / 5)) + 's';
      layer.appendChild(blob);
    }
  }
  VisualEffects.register('gradient-mesh', initGradientMesh);
})();
