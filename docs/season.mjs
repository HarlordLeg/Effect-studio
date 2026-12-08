// Falling snow over the page, with a switch in the header. Off for embedded widgets.
const key = 'des-snow';

function start(canvas) {
  const context = canvas.getContext('2d');
  let flakes = [],
    width = 0,
    height = 0,
    frame = 0,
    last = 0;
  const flake = y => ({
    x: Math.random() * width,
    y,
    radius: 0.8 + Math.random() ** 2 * 2.2,
    phase: Math.random() * Math.PI * 2
  });
  const resize = () => {
    const scale = Math.min(devicePixelRatio || 1, 2);
    width = innerWidth;
    height = innerHeight;
    canvas.width = width * scale;
    canvas.height = height * scale;
    context.setTransform(scale, 0, 0, scale, 0, 0);
    // Sparse on purpose: pictures and text underneath must stay readable.
    flakes = Array.from({ length: Math.round(Math.min(110, width / 14)) }, () => flake(Math.random() * height));
  };
  const draw = time => {
    const step = Math.min(50, time - last) / 1000;
    last = time;
    context.clearRect(0, 0, width, height);
    context.fillStyle = '#e8f4ff';
    for (const f of flakes) {
      f.y += (14 + f.radius * 14) * step;
      f.x += Math.sin(time / 1400 + f.phase) * 9 * step;
      if (f.y > height + 4) Object.assign(f, flake(-4));
      context.globalAlpha = 0.25 + f.radius / 6;
      context.beginPath();
      context.arc(f.x, f.y, f.radius, 0, Math.PI * 2);
      context.fill();
    }
    frame = requestAnimationFrame(draw);
  };
  resize();
  addEventListener('resize', resize);
  frame = requestAnimationFrame(draw);
  return () => {
    cancelAnimationFrame(frame);
    removeEventListener('resize', resize);
    context.clearRect(0, 0, width, height);
  };
}

function init() {
  const header = document.querySelector('body > header');
  if (!header || window.self !== window.top) return;
  const canvas = document.createElement('canvas');
  canvas.className = 'season-snow';
  canvas.setAttribute('aria-hidden', 'true');
  document.body.append(canvas);

  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'season-toggle';
  button.textContent = '❄';
  button.title = 'Снегопад';
  button.setAttribute('aria-label', 'Снегопад');

  let saved = null;
  try {
    saved = localStorage.getItem(key);
  } catch {}
  let stop = null;
  const apply = on => {
    stop?.();
    stop = on ? start(canvas) : null;
    button.setAttribute('aria-pressed', String(on));
  };
  button.onclick = () => {
    const on = !stop;
    apply(on);
    try {
      localStorage.setItem(key, on ? 'on' : 'off');
    } catch {}
  };
  // branding.mjs builds the action row a moment after the page loads.
  const place = () => {
    const actions = header.querySelector('.header-actions');
    if (!actions) return false;
    actions.prepend(button);
    return true;
  };
  if (!place()) {
    const observer = new MutationObserver(() => place() && observer.disconnect());
    observer.observe(header, { childList: true, subtree: true });
  }
  apply(saved ? saved === 'on' : !matchMedia('(prefers-reduced-motion: reduce)').matches);
}

init();
