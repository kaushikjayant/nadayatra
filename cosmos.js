/* Cosmos: parallax star layers, a slow nebula, rare shooting stars */
(function () {
  const c = document.getElementById('sky'), x = c.getContext('2d');
  let W, H, stars = [], shoot = [], sy = 0, t = 0;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function size() {
    const r = devicePixelRatio || 1;
    W = innerWidth; H = innerHeight; c.width = W * r; c.height = H * r; x.setTransform(r, 0, 0, r, 0, 0);
    stars = Array.from({ length: Math.floor(W * H / 5200) }, () => {
      const z = Math.random();
      return { x: Math.random() * W, y: Math.random() * H * 1.6, z, r: .3 + z * 1.2, p: Math.random() * 6.28,
               s: .4 + Math.random() * 1.2, h: Math.random() < .12 ? 38 : (Math.random() < .5 ? 225 : 250) };
    });
  }
  addEventListener('resize', size); size();
  addEventListener('scroll', () => { sy = window.scrollY; }, { passive: true });
  setInterval(() => {
    if (!reduce && Math.random() < .5 && !shoot.length)
      shoot.push({ x: W * (.2 + Math.random() * .8), y: Math.random() * H * .4, vx: -7 - Math.random() * 4, vy: 3 + Math.random() * 2, l: 1 });
  }, 4500);
  const glows = [[.25, .3, 380, '90,80,200', .10], [.8, .6, 440, '200,120,90', .06], [.5, .9, 520, '60,90,190', .08]];
  (function frame() {
    t += .012;
    x.clearRect(0, 0, W, H);
    glows.forEach(([fx, fy, rad, col, a], i) => {
      const px = W * fx + Math.sin(t * .6 + i) * 40;
      const span = H * 1.4, py = ((H * fy - sy * .06 * (i + 1)) % span + span) % span - H * .2;
      const g = x.createRadialGradient(px, py, 0, px, py, rad);
      g.addColorStop(0, 'rgba(' + col + ',' + a + ')'); g.addColorStop(1, 'rgba(' + col + ',0)');
      x.fillStyle = g; x.fillRect(0, 0, W, H);
    });
    stars.forEach(s => {
      const span = H * 1.6, y = ((s.y - sy * (.04 + s.z * .22)) % span + span) % span - H * .3;
      x.globalAlpha = (.25 + s.z * .7) * (reduce ? 1 : .55 + .45 * Math.sin(t * s.s * 3 + s.p));
      x.fillStyle = 'hsl(' + s.h + ',60%,88%)';
      x.beginPath(); x.arc(s.x, y, s.r, 0, 6.283); x.fill();
    });
    shoot = shoot.filter(m => m.l > 0);
    shoot.forEach(m => {
      const g = x.createLinearGradient(m.x, m.y, m.x - m.vx * 9, m.y - m.vy * 9);
      g.addColorStop(0, 'rgba(255,255,255,' + m.l + ')'); g.addColorStop(1, 'rgba(255,255,255,0)');
      x.globalAlpha = 1; x.strokeStyle = g; x.lineWidth = 1.4;
      x.beginPath(); x.moveTo(m.x, m.y); x.lineTo(m.x - m.vx * 9, m.y - m.vy * 9); x.stroke();
      m.x += m.vx; m.y += m.vy; m.l -= .012;
    });
    x.globalAlpha = 1;
    requestAnimationFrame(frame);
  })();
})();
