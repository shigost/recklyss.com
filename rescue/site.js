(() => {
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const all = (s, r = document) => [...r.querySelectorAll(s)];

  // Looping GIFs: a still shows first and stays if Giphy can't be reached.
  if (!calm) all('[data-gif]').forEach(el => {
    const g = new Image();
    g.onload = () => { el.src = g.src; };
    g.src = el.dataset.gif;
  });

  // Typing box
  all('[data-typed]').forEach(el => {
    if (calm) return;
    const words = el.dataset.typed.split('|');
    let w = 0, n = 0, back = false;
    (function step() {
      el.textContent = words[w].slice(0, n);
      let wait = back ? 50 : 100;
      if (!back && n === words[w].length) { back = true; wait = 1500; }
      else if (back && n === 0) { back = false; w = (w + 1) % words.length; wait = 400; }
      n += back ? -1 : 1;
      n = Math.max(0, n);
      setTimeout(step, wait);
    })();
  });

  // Star fields
  all('canvas.stars').forEach(c => {
    const x = c.getContext('2d'), tint = ['#fff', '#fff', '#fff', '#fff', '#9cf', '#fe6', '#6f6', '#fbf'];
    let s = [];
    const size = () => {
      c.width = c.clientWidth; c.height = c.clientHeight;
      s = Array.from({ length: Math.round(c.width * c.height / 9000) }, () => ({
        x: Math.random() * c.width, y: Math.random() * c.height, r: .4 + Math.random() ** 3 * 1.3,
        p: Math.random() * 6, v: .4 + Math.random(), c: c.classList.contains('space') ? '#fff' : tint[Math.random() * tint.length | 0]
      }));
    };
    const draw = t => {
      x.clearRect(0, 0, c.width, c.height);
      for (const a of s) {
        x.globalAlpha = .35 + .6 * Math.abs(Math.sin(a.p + t / 1400 * a.v));
        x.fillStyle = a.c; x.beginPath(); x.arc(a.x, a.y, a.r, 0, 7); x.fill();
      }
    };
    size(); draw(0);
    let W = innerWidth;
    addEventListener('resize', () => { if (innerWidth !== W) { W = innerWidth; size(); draw(0); } });
    if (!calm) whileSeen(c, draw);
  });

  function whileSeen(el, fn) {
    let on = false;
    const loop = t => { if (!on) return; fn(t); requestAnimationFrame(loop); };
    new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !on) { on = true; requestAnimationFrame(loop); }
      else if (!e.isIntersecting) on = false;
    }).observe(el);
  }

  // Drawings slideshow and Scottsdale gallery
  all('.slides').forEach(b => {
    const im = all('img', b), d = all('.sdots i', b);
    let i = 0; d[0].className = 'on';
    b.onclick = () => { im[i].hidden = true; d[i].className = ''; i = (i + 1) % im.length; im[i].hidden = false; d[i].className = 'on'; };
  });
  all('.thumbgal').forEach(g => {
    const main = g.querySelector('.main img');
    all('.thumbs button', g).forEach(b => b.onclick = () => {
      all('.thumbs button', g).forEach(o => o.removeAttribute('aria-current'));
      b.setAttribute('aria-current', 'true');
      main.src = b.firstChild.src; main.alt = `Scottsdale Series, painting ${b.dataset.to} of 5`;
    });
  });

  // Picture grids open full size, like the live galleries
  const zoom = document.createElement('dialog');
  zoom.className = 'zoom';
  zoom.innerHTML = '<img alt=""><button class="p" aria-label="Previous">‹</button><button class="n" aria-label="Next">›</button><button class="x" aria-label="Close">×</button>';
  let set = [], at = 0;
  const flip = d => { at = (at + d + set.length) % set.length; const z = zoom.firstChild; z.src = set[at].src; z.alt = set[at].alt; };
  if (all('.tiles').length) document.body.append(zoom);
  zoom.querySelector('.p').onclick = () => flip(-1);
  zoom.querySelector('.n').onclick = () => flip(1);
  zoom.querySelector('.x').onclick = () => zoom.close();
  zoom.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') flip(-1); if (e.key === 'ArrowRight') flip(1); });
  all('.tiles').forEach(g => {
    const pics = all('img', g);
    all('button', g).forEach((b, i) => b.onclick = () => { set = pics; at = i; flip(0); zoom.showModal(); });
  });

  // 2D and 3D painters, recreated from the live screens. Mouse and pen only, so phones can still scroll.
  all('.painter').forEach(box => {
    const c = box.querySelector('canvas'), x = c.getContext('2d'), deep = box.dataset.paint === '3d';
    let color = '#ff3c3c', last = null;
    const size = () => { c.width = c.clientWidth; c.height = c.clientHeight; };
    const dab = (px, py) => {
      const r = deep ? 16 : 5;
      if (deep) {
        const g = x.createRadialGradient(px - r * .35, py - r * .4, 1, px, py, r);
        g.addColorStop(0, '#fff'); g.addColorStop(.3, color); g.addColorStop(.75, color); g.addColorStop(1, '#0008');
        x.fillStyle = g;
      } else x.fillStyle = color;
      x.beginPath(); x.arc(px, py, r, 0, 7); x.fill();
    };
    const spot = e => { const r = c.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
    c.onpointerdown = e => { if (e.pointerType === 'touch') return; c.setPointerCapture(e.pointerId); last = spot(e); dab(...last); };
    c.onpointermove = e => {
      if (!last) return;
      const p = spot(e), n = Math.max(1, Math.ceil(Math.hypot(p[0] - last[0], p[1] - last[1]) / (deep ? 9 : 2)));
      for (let i = 1; i <= n; i++) dab(last[0] + (p[0] - last[0]) * i / n, last[1] + (p[1] - last[1]) * i / n);
      last = p;
    };
    c.onpointerup = c.onpointercancel = () => { last = null; };
    const picks = all('[data-c]', box);
    picks.forEach(b => b.onclick = () => { picks.forEach(o => o.removeAttribute('aria-pressed')); b.setAttribute('aria-pressed', 'true'); color = b.dataset.c; });
    box.querySelector('.reset').onclick = size;
    size();
  });

  // Forms open an email to info@recklyss.com, because Universe's form service ends with the old site.
  all('form[data-mail]').forEach(f => f.addEventListener('submit', e => {
    e.preventDefault();
    const body = [...new FormData(f)].map(([k, v]) => `${k}: ${v}`).join('\n');
    location.href = `mailto:info@recklyss.com?subject=${encodeURIComponent(f.dataset.mail)}&body=${encodeURIComponent(body)}`;
    const m = document.createElement('p');
    m.className = 'sent'; m.setAttribute('role', 'status');
    m.textContent = 'Your email app should open with this filled in. Press send there to finish.';
    document.body.append(m); setTimeout(() => m.remove(), 9000);
  }));

  // "Free your imagination" mini game, recreated from the live screen
  all('.game').forEach(box => {
    const c = box.querySelector('canvas'), hud = box.querySelector('.hud'), x = c.getContext('2d');
    let W, H, y, v, rocks, shots, score, lives, health, live = false, over = false, last = 0, next = 0;
    const size = () => { W = c.width = box.clientWidth; H = c.height = box.clientHeight; if (!live) y = H / 2; };
    const show = () => { hud.innerHTML = `Score: ${score}<br>Lives: ${'❤'.repeat(lives)}<br>Health: ${health}%`; };
    const reset = () => { y = H / 2; v = 0; rocks = []; shots = []; score = 0; lives = 3; health = 100; show(); };
    const draw = () => {
      x.clearRect(0, 0, W, H);
      const px = Math.min(110, W * .2);
      const g = x.createRadialGradient(px, y, 0, px, y, 30);
      g.addColorStop(0, '#5ff'); g.addColorStop(.25, '#0cc'); g.addColorStop(1, 'rgba(0,255,255,0)');
      x.fillStyle = g; x.fillRect(px - 30, y - 30, 60, 60);
      x.fillStyle = '#f3f'; for (const s of shots) x.fillRect(s.x, s.y - 1.5, 26, 3);
      for (const r of rocks) { x.fillStyle = r.c; x.beginPath(); x.arc(r.x, r.y, r.r, 0, 7); x.fill(); }
      if (!live) {
        x.fillStyle = '#0ff'; x.textAlign = 'center'; x.font = `${W < 600 ? 11 : 18}px "Liberation Mono","Courier New",monospace`;
        x.fillText(over ? `Game over! Score: ${score}. Click to play again.` : 'Click to Begin!', W / 2, H / 2 - 3);
        x.fillText('[Spacebar] = Laser | [Click] = Fly Higher', W / 2, H / 2 + 17);
      }
      return px;
    };
    const step = t => {
      const dt = Math.min(.04, (t - last) / 1000 || 0); last = t;
      if (!live) return void draw();
      v += 620 * dt; y += v * dt;
      if (y > H - 14) { y = H - 14; v = 0; } if (y < 14) { y = 14; v = 0; }
      if (t > next) { next = t + Math.max(420, 1100 - score * 12); const r = 12 + Math.random() * 22; rocks.push({ x: W + r, y: 30 + Math.random() * (H - 60), r, s: 170 + Math.random() * 150 + score * 3, c: ['#8b6cff', '#4a7dff', '#ff6ad5'][Math.random() * 3 | 0] }); }
      const px = Math.min(110, W * .2);
      shots.forEach(s => s.x += 700 * dt); rocks.forEach(r => r.x -= r.s * dt);
      for (const r of rocks) {
        for (const s of shots) if (!r.hit && Math.abs(s.x + 13 - r.x) < r.r + 13 && Math.abs(s.y - r.y) < r.r) { r.hit = s.hit = true; score++; show(); }
        if (!r.hit && Math.hypot(r.x - px, r.y - y) < r.r + 11) { r.hit = true; health -= 25; if (health <= 0) { lives--; health = lives ? 100 : 0; } show(); if (!lives) { live = false; over = true; } }
      }
      rocks = rocks.filter(r => !r.hit && r.x > -40); shots = shots.filter(s => !s.hit && s.x < W);
      draw();
    };
    size(); reset(); draw();
    addEventListener('resize', () => { size(); draw(); });
    const go = () => { if (!live) { reset(); live = true; over = false; } v = -290; };
    c.addEventListener('pointerdown', go);
    c.addEventListener('keydown', e => {
      if (e.code === 'Space') { e.preventDefault(); if (live && !e.repeat) shots.push({ x: Math.min(110, W * .2) + 16, y }); }
      if (e.code === 'Enter' || e.code === 'ArrowUp') { e.preventDefault(); go(); }
    });
    whileSeen(c, step);
  });
})();
