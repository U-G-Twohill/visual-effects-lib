// effects/color-matrix.js
(function () {
  function initColorMatrix(el, opt) {
    // Clear existing
    el.innerHTML = '';

    // Options
    const rows = parseInt(opt.rows) || 8;
    const cols = parseInt(opt.cols) || 8;
    const colors = (opt.colors || '').split(',').filter(c => c) || [
      'var(--vivid-ruby)',
      'var(--vivid-flame)',
      'var(--vivid-gold)',
      'var(--vivid-jade)',
      'var(--vivid-azure)',
      'var(--vivid-indigo)',
      'var(--vivid-orchid)',
    ];

    // Apply grid template
    el.style.gridTemplateColumns = `repeat(${cols}, 1fr)`;
    el.style.gridTemplateRows = `repeat(${rows}, 1fr)`;

    // Create cells
    for (let i = 0; i < rows * cols; i++) {
      const cell = document.createElement('div');
      cell.className = 'matrix-cell';
      cell.addEventListener('mouseenter', () => {
        cell.style.background = colors[Math.floor(Math.random() * colors.length)];
        cell.style.boxShadow = `0 0 15px ${cell.style.background}`;
      });
      el.appendChild(cell);
    }
  }

  VisualEffects.register('color-matrix', initColorMatrix);
})();
