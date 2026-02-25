
// 3. Bubble Float
const bubbleFloat = document.getElementById('bubble-float');
const bubbleColors = [
    'var(--vivid-ruby)',
    'var(--vivid-flame)',
    'var(--vivid-gold)',
    'var(--vivid-jade)',
    'var(--vivid-azure)',
    'var(--vivid-indigo)',
    'var(--vivid-orchid)'
];

function createBubble() {
    const bubble = document.createElement('div');
    bubble.className = 'bubble';
    
    const size = 20 + Math.random() * 30;
    bubble.style.width = size + 'px';
    bubble.style.height = size + 'px';
    bubble.style.left = Math.random() * 100 + '%';
    bubble.style.background = bubbleColors[Math.floor(Math.random() * bubbleColors.length)];
    bubble.style.animationDelay = Math.random() * 8 + 's';
    
    bubbleFloat.appendChild(bubble);
    
    setTimeout(() => bubble.remove(), 8000);
}

// Create initial bubbles
for (let i = 0; i < 5; i++) {
    setTimeout(createBubble, i * 1000);
}
setInterval(createBubble, 1500);

// 4. Color Matrix
const colorMatrix = document.getElementById('color-matrix');
const matrixColors = [
    'var(--vivid-ruby)',
    'var(--vivid-flame)',
    'var(--vivid-gold)',
    'var(--vivid-jade)',
    'var(--vivid-azure)',
    'var(--vivid-indigo)',
    'var(--vivid-orchid)'
];

for (let i = 0; i < 64; i++) {
    const cell = document.createElement('div');
    cell.className = 'matrix-cell';
    cell.addEventListener('mouseenter', () => {
        cell.style.background = matrixColors[Math.floor(Math.random() * matrixColors.length)];
    });
    colorMatrix.appendChild(cell);
}

// 5. Aurora Wave
const auroraWave = document.getElementById('aurora-wave');
const auroraColors = [
    'linear-gradient(90deg, transparent, var(--vivid-jade), transparent)',
    'linear-gradient(90deg, transparent, var(--vivid-azure), transparent)',
    'linear-gradient(90deg, transparent, var(--vivid-orchid), transparent)'
];

auroraColors.forEach((color, i) => {
    const band = document.createElement('div');
    band.className = 'aurora-band';
    band.style.background = color;
    band.style.top = (20 + i * 20) + '%';
    band.style.animationDelay = i * 2 + 's';
    auroraWave.appendChild(band);
});

// 9. Soft Clouds
const softClouds = document.getElementById('soft-clouds');

function createCloudShape() {
    const cloud = document.createElement('div');
    cloud.className = 'cloud-shape';
    
    const width = 100 + Math.random() * 100;
    const height = 40 + Math.random() * 40;
    cloud.style.width = width + 'px';
    cloud.style.height = height + 'px';
    cloud.style.top = Math.random() * 80 + '%';
    cloud.style.animationDuration = (15 + Math.random() * 10) + 's';
    
    softClouds.appendChild(cloud);
    
    setTimeout(() => cloud.remove(), 25000);
}

setInterval(createCloudShape, 5000);
createCloudShape(); // Create first cloud immediately

// 10. Pixel Art Heart
const pixelHeart = document.querySelector('.pixel-heart');
const heartPattern = [
    0,1,1,0,1,1,0,
    1,1,1,1,1,1,1,
    1,1,1,1,1,1,1,
    0,1,1,1,1,1,0,
    0,0,1,1,1,0,0,
    0,0,0,1,0,0,0
];

heartPattern.forEach(pixel => {
    const div = document.createElement('div');
    div.className = pixel ? 'pixel red' : 'pixel';
    pixelHeart.appendChild(div);
});

// 11. Color Fountain
const colorFountain = document.getElementById('color-fountain');

function createFountainDrop() {
    const drop = document.createElement('div');
    drop.className = 'fountain-drop';
    drop.style.background = bubbleColors[Math.floor(Math.random() * bubbleColors.length)];
    drop.style.left = '50%';
    drop.style.bottom = '0';
    drop.style.setProperty('--spread', (Math.random() - 0.5) * 100 + 'px');
    drop.style.animationDelay = Math.random() * 2 + 's';
    
    colorFountain.appendChild(drop);
    
    setTimeout(() => drop.remove(), 2000);
}

setInterval(createFountainDrop, 100);