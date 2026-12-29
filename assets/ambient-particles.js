(() => {
  const isHome = document.body.classList.contains('home-body');
  let hero = document.querySelector('.intelligence-hero');
  let canvas = document.querySelector('#intelligence-canvas');
  if (!isHome) {
    hero = document.createElement('div');
    hero.className = 'site-background';
    hero.setAttribute('aria-hidden', 'true');
    hero.innerHTML = '<canvas id="intelligence-canvas"></canvas><div class="graph-grid"></div><div class="hero-glow glow-one"></div><div class="hero-glow glow-two"></div>';
    document.body.prepend(hero);
    canvas = hero.querySelector('canvas');
  }
  if (!canvas || !hero || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const context = canvas.getContext('2d');
  if (!context) return;
  const pointer = { x: -1000, y: -1000 };
  let width = 0, height = 0, scale = 1, points = [];
  function resize() {
    const bounds = hero.getBoundingClientRect(); scale = Math.min(devicePixelRatio || 1, 2); width = bounds.width; height = bounds.height;
    canvas.width = width * scale; canvas.height = height * scale; context.setTransform(scale, 0, 0, scale, 0, 0);
    const count = Math.max(64, Math.floor(width / 16));
    points = Array.from({ length: count }, (_, i) => ({ x: (i * 97.3) % width, y: (i * 61.7) % height, vx: ((i % 7) - 3) * .12, vy: ((i % 5) - 2) * .15, r: i % 11 === 0 ? 2.8 : 1.35 }));
  }
  let paused = false;
  document.addEventListener('ontarchon:motion', event => { paused = event.detail.paused; });
  function frame() {
    if (paused) { requestAnimationFrame(frame); return; }
    context.clearRect(0, 0, width, height);
    for (const point of points) {
      point.x += point.vx; point.y += point.vy;
      if (point.x < 0 || point.x > width) point.vx *= -1;
      if (point.y < 0 || point.y > height) point.vy *= -1;
      const pointerDistance = Math.hypot(point.x - pointer.x, point.y - pointer.y);
      if (pointerDistance < 150) { point.x += (point.x - pointer.x) * .002; point.y += (point.y - pointer.y) * .002; }
      context.beginPath(); context.arc(point.x, point.y, point.r, 0, Math.PI * 2); context.fillStyle = point.r > 2 ? '#71f2df' : '#68d9cb5c'; context.fill();
    }
    for (let i = 0; i < points.length; i++) for (let j = i + 1; j < points.length; j++) {
      const distance = Math.hypot(points[i].x - points[j].x, points[i].y - points[j].y);
      if (distance < 125) { context.beginPath(); context.moveTo(points[i].x, points[i].y); context.lineTo(points[j].x, points[j].y); context.strokeStyle = `rgba(72,211,193,${(1-distance/125)*.3})`; context.stroke(); }
    }
    requestAnimationFrame(frame);
  }
  new ResizeObserver(resize).observe(hero); resize(); frame();
})();
