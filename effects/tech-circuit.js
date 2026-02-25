// effects/tech-circuit.js
(function () {
    function initTechCircuit(el, opt) {
      // Clear previous render (for re-init)
      el.innerHTML = '';
  
      // ---------- Options ----------
      const rows = Math.max(2, parseInt(opt.rows) || 6);
      const cols = Math.max(2, parseInt(opt.cols) || 10);
  
      const density = Math.max(0, Math.min(1, parseFloat(opt.density) || 0.35)); // connection likelihood
      const nodesProb = Math.max(0, Math.min(1, parseFloat(opt.nodes) || 0.65)); // show node likelihood
  
      const traceThickness = parseFloat(opt.thickness) || 2; // px
      const nodeSize = parseFloat(opt.nodeSize) || 6;        // px
      const color = opt.color || '#00f0ff';
      const glow = parseFloat(opt.glow || 20);               // px
      const bg = opt.bg || '';                               // optional bg override
  
      const pulseSpeed = parseFloat(opt.pulse || 3);         // seconds
  
      // Packets
      const packets = Math.max(0, parseInt(opt.packets) || 8);
      const packetSpeed = Math.max(0.5, parseFloat(opt.packetSpeed) || 4); // seconds
      const packetChance = Math.max(0, Math.min(1, parseFloat(opt.packetChance) || 0.6)); // chance a line gets a packet
  
      // Expose CSS vars
      el.style.setProperty('--trace-thickness', traceThickness + 'px');
      el.style.setProperty('--node-size', nodeSize + 'px');
      el.style.setProperty('--circuit-color', color);
      el.style.setProperty('--circuit-glow', glow + 'px');
      el.style.setProperty('--pulse-speed', pulseSpeed + 's');
      if (bg) el.style.setProperty('--circuit-bg', bg);
  
      // ---------- Layout ----------
      const w = el.clientWidth || 300;
      const h = el.clientHeight || 200;
      const xStep = w / (cols - 1);
      const yStep = h / (rows - 1);
  
      // Helper: pos
      const pos = (c, r) => ({
        x: Math.round(c * xStep),
        y: Math.round(r * yStep)
      });
  
      // Group to keep DOM clean
      const linesLayer = document.createElement('div');
      const nodesLayer = document.createElement('div');
      linesLayer.style.position = nodesLayer.style.position = 'absolute';
      linesLayer.style.inset = nodesLayer.style.inset = '0';
      el.appendChild(linesLayer);
      el.appendChild(nodesLayer);
  
      // Keep a reference to created lines for packet animation
      const lineRefs = [];
  
      // ---------- Create Nodes & Lines ----------
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const { x, y } = pos(c, r);
  
          // Nodes (with probability)
          if (Math.random() < nodesProb) {
            const node = document.createElement('div');
            node.className = 'circuit-node';
            node.style.left = x + 'px';
            node.style.top = y + 'px';
            nodesLayer.appendChild(node);
          }
  
          // Horizontal connection to right
          if (c < cols - 1 && Math.random() < density) {
            const { x: x2, y: y2 } = pos(c + 1, r);
            const line = document.createElement('div');
            const width = Math.max(1, x2 - x);
  
            line.className = 'circuit-line h';
            line.style.left = x + 'px';
            line.style.top = (y - traceThickness / 2) + 'px';
            line.style.width = width + 'px';
  
            linesLayer.appendChild(line);
            lineRefs.push({ el: line, dir: 'h', len: width, x, y: y - traceThickness / 2 });
          }
  
          // Vertical connection downward
          if (r < rows - 1 && Math.random() < density) {
            const { x: x2, y: y2 } = pos(c, r + 1);
            const line = document.createElement('div');
            const height = Math.max(1, y2 - y);
  
            line.className = 'circuit-line v';
            line.style.left = (x - traceThickness / 2) + 'px';
            line.style.top = y + 'px';
            line.style.height = height + 'px';
  
            linesLayer.appendChild(line);
            lineRefs.push({ el: line, dir: 'v', len: height, x: x - traceThickness / 2, y });
          }
        }
      }
  
      // ---------- Packets ----------
      // Add small traveling dots to a subset of lines
      const totalLines = lineRefs.length;
      const maxPackets = Math.min(packets, totalLines);
  
      // randomly pick lines for packets
      const shuffled = lineRefs.slice().sort(() => Math.random() - 0.5);
      for (let i = 0, added = 0; i < shuffled.length && added < maxPackets; i++) {
        if (Math.random() > packetChance) continue;
        const ref = shuffled[i];
        const pkt = document.createElement('div');
        pkt.className = 'packet';
  
        if (ref.dir === 'h') {
          // Position at left edge of the line
          pkt.style.left = ref.x + 'px';
          pkt.style.top = (ref.y - (nodeSize * 0.25) + traceThickness / 2) + 'px';
          // Span equals line length
          pkt.style.setProperty('--packet-span', ref.len + 'px');
          pkt.style.animation = `packet-h ${packetSpeed}s linear infinite`;
        } else {
          // Vertical
          pkt.style.left = (ref.x - (nodeSize * 0.25) + traceThickness / 2) + 'px';
          pkt.style.top = ref.y + 'px';
          pkt.style.setProperty('--packet-span', ref.len + 'px');
          pkt.style.animation = `packet-v ${packetSpeed}s linear infinite`;
        }
        linesLayer.appendChild(pkt);
        added++;
      }
  
      // ---------- Handle resize ----------
      // Rebuild on resize to keep grid crisp
      function handleResize() {
        // Debounce: rebuild once after resize settles a bit
        clearTimeout(handleResize._t);
        handleResize._t = setTimeout(() => {
          initTechCircuit(el, opt);
        }, 150);
      }
      // Avoid stacking multiple listeners by tagging the element once
      if (!el._techCircuitResizeBound) {
        window.addEventListener('resize', handleResize);
        el._techCircuitResizeBound = true;
      }
    }
  
    VisualEffects.register('tech-circuit', initTechCircuit);
  })();
  