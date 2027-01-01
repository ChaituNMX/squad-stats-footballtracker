/* ---------- Fireworks overlay for award reveals (plain canvas, no library) ---------- */
const COLORS = ['#F5C542', '#FF5D5D', '#4FD1C5', '#6FA8CB', '#B98CFF', '#7BE07B'];

export function launchFireworks(){
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  document.getElementById('fireworks')?.remove(); // one show at a time

  const canvas = document.createElement('canvas');
  canvas.id = 'fireworks';
  canvas.style.cssText = 'position:fixed; inset:0; width:100%; height:100%; pointer-events:none; z-index:200;';
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  document.body.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  // Five bursts, 250ms apart
  const sparks = [];
  for(let b = 0; b < 5; b++){
    const x = canvas.width * (0.15 + Math.random() * 0.7);
    const y = canvas.height * (0.15 + Math.random() * 0.4);
    const color = COLORS[Math.floor(Math.random() * COLORS.length)];
    for(let i = 0; i < 60; i++){
      const angle = Math.random() * Math.PI * 2;
      const speed = 40 + Math.random() * 180;
      sparks.push({ x, y, color, delay: b * 250, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed });
    }
  }

  const LIFE = 1300;
  const start = performance.now();
  function frame(now){
    if(!canvas.isConnected) return;
    const elapsed = now - start;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    sparks.forEach(s => {
      const age = elapsed - s.delay;
      if(age < 0 || age > LIFE) return;
      const t = age / 1000;
      ctx.globalAlpha = 1 - age / LIFE;
      ctx.fillStyle = s.color;
      ctx.beginPath();
      ctx.arc(s.x + s.vx * t, s.y + s.vy * t + 60 * t * t, 3, 0, Math.PI * 2);
      ctx.fill();
    });
    if(elapsed < LIFE + 1000) requestAnimationFrame(frame);
    else canvas.remove();
  }
  requestAnimationFrame(frame);
}
