// effects/presets.js
(function () {
  const g = (window.VisualEffects = window.VisualEffects || {});
  g.presets = Object.assign(g.presets || {}, {
    // Neon grid preset
    'electric-blue': {
      effect: 'neon-grid',
      options: { color: '#00ffff', speed: 2, flickerSmoothness: 0.8, borderGlow: 24 }
    },
    // Particles preset
    'sparkling-stars': {
      effect: 'particles',
      options: { count: 120, color: '#8be9fd', size: 3, speed: 6, shape: 'circle' }
    },
    'aurora-pastels': {
      effect: 'aurora-wave',
      options: {
        colors: 'linear-gradient(90deg, transparent, #f9a8d4, transparent),' +
                'linear-gradient(90deg, transparent, #c4b5fd, transparent),' +
                'linear-gradient(90deg, transparent, #bfdbfe, transparent)'
      }
    },
    'tech-circuit-cyan': {
      effect: 'tech-circuit',
      options: {
        rows: 6, cols: 12, density: 0.4, nodes: 0.7,
        thickness: 2, nodeSize: 8,
        color: '#00f0ff', glow: 26, pulse: 3,
        packets: 10, packetSpeed: 5, packetChance: 0.7,
        bg: '#050508'
      }
    },
    'tech-circuit-green-dense': {
      effect: 'tech-circuit',
      options: {
        rows: 8, cols: 16, density: 0.6, nodes: 0.8,
        thickness: 2, nodeSize: 7,
        color: '#39ff14', glow: 24, pulse: 2.6,
        packets: 14, packetSpeed: 3.5, packetChance: 0.8,
        bg: '#030308'
      }
    },
    // New presets
    'midnight-fog': {
      effect: 'ethereal-mist',
      options: { bg1: '#0a0a1a', bg2: '#0d1b2a', bg3: '#1b263b', color: 'rgba(100,149,237,0.12)', layers: 3, speed: 25 }
    },
    'lava-lamp': {
      effect: 'liquid-chrome',
      options: { count: 4, color1: '#ff6b35', color2: '#f7c59f', color3: '#3d0c11', speed: 10 }
    },
    'deep-ocean': {
      effect: 'ocean-depths',
      options: { bg1: '#001219', bg2: '#005f73', bg3: '#0a9396', waveColor: 'rgba(0,180,216,0.25)', layers: 4, speed: 18 }
    },
    'cyber-rain': {
      effect: 'matrix-rain',
      options: { color: '#00ff41', fontSize: 12 }
    },
    'storm': {
      effect: 'fractal-lightning',
      options: { color: 'rgba(180,200,255,1)', depth: 12, spawnRate: 0.08, branchChance: 0.7 }
    }
  });
  console.debug('[VE] presets loaded:', Object.keys(g.presets));
})();
