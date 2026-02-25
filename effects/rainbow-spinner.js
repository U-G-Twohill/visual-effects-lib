// effects/rainbow-spinner.js
(function () {
  function initRainbowSpinner(el, opt) {
    // Clear existing
    el.innerHTML = '';

    // Create spinner element
    const spinner = document.createElement('div');
    spinner.className = 'spinner';
    el.appendChild(spinner);

    // Options
    if (opt.size) {
      spinner.style.setProperty('--spinner-size', opt.size + 'px');
    }
    if (opt.thickness) {
      spinner.style.setProperty('--spinner-thickness', opt.thickness + 'px');
    }
    if (opt.speed) {
      spinner.style.setProperty('--spinner-speed', opt.speed + 's');
    }
    if (opt.colors) {
      const cols = opt.colors.split(',').map(c => c.trim());
      if (cols[0]) spinner.style.borderTopColor = cols[0];
      if (cols[1]) spinner.style.borderRightColor = cols[1];
      if (cols[2]) spinner.style.borderBottomColor = cols[2];
      if (cols[3]) spinner.style.borderLeftColor = cols[3];
    }
  }

  VisualEffects.register('rainbow-spinner', initRainbowSpinner);
})();
