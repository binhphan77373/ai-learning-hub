const layer = document.querySelector(".wave-mesh");
const motion = matchMedia(
  "screen and (prefers-reduced-motion: no-preference) and (forced-colors: none) and (not (prefers-reduced-transparency: reduce)) and (not (prefers-contrast: more))",
);

function animateMesh(canvas, ctx) {
  const { sin, cos, PI } = Math;
  let samples;
  let lastTime;
  let frame;

  function resize() {
    cancelAnimationFrame(frame);
    const { clientWidth: width, clientHeight: height } = layer;
    if (!width || !height) return;
    // Giới hạn số điểm ảnh phải vẽ lại trên màn hình mật độ cao.
    const ratio = Math.min(devicePixelRatio, 2, 2048 / Math.max(width, height));
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    const scaleX = Math.max(width / 1000, height / 920);
    const scaleY = height / 860;
    const centerX = width < height ? 0.56 : 0.74;
    ctx.setTransform(scaleX * ratio, 0, 0, scaleY * ratio, canvas.width * centerX, canvas.height * 0.46);
    ctx.lineWidth = 0.85 / Math.max(scaleX, scaleY);
    ctx.lineJoin = "round";
    const count = width < 600 ? 120 : 160;
    samples = Array.from({ length: count }, (_, i) => {
      const angle = 2 * PI * i / count;
      return { angle, x: cos(angle), y: sin(angle) };
    });
    draw();
    lastTime = performance.now();
    frame = requestAnimationFrame(tick);
  }

  function draw() {
    // Cùng mốc thời gian trên mọi trang, kể cả khi quay lại từ bộ nhớ của trình duyệt.
    const phase = (performance.timeOrigin + performance.now()) * 0.000115;
    ctx.save();
    ctx.resetTransform();
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.restore();

    // Các vòng dùng chung một tiết diện xoắn, mỗi vòng lệch nhau một bước.
    // Tính trước các hệ số để chỉ cần nhân và cộng khi nối các điểm.
    const twist = -0.31 - 0.9 * sin(phase);
    const bend = 0.48 * sin(phase) + 0.24;
    for (const point of samples) {
      const a = point.angle + phase * 0.61;
      const fold = cos(2 * a + twist);
      const roll = 2 * a - phase + 1.75;
      const lift = 142 * sin(a + phase);
      point.radius = 502 + 174 * cos(a) - 112 * fold;
      point.tilt = 198 + 60 * cos(a - 0.15) + 30 * fold + 64 * cos(roll);
      point.sway = 64 * sin(roll) - lift;
      point.offset = 0.39 * lift;
      point.bend = -45 * sin(2 * point.angle + bend);
    }
    const count = samples.length;
    for (let i = 0; i < count; i++) {
      const hue = 198 + 28 * cos(3 * samples[i].angle + phase);
      ctx.strokeStyle = `hsla(${hue}, 89%, 55%, 0.43)`;
      ctx.beginPath();
      for (let j = 0; j < count; j++) {
        const axis = samples[j];
        const section = samples[(i + j) % count];
        ctx.lineTo(section.radius * axis.x,
          section.tilt * axis.y + section.sway * axis.x + section.offset + axis.bend);
      }
      ctx.closePath();
      ctx.stroke();
    }
  }

  function tick(time) {
    frame = requestAnimationFrame(tick);
    const elapsed = time - lastTime;
    if (elapsed < 1000 / 30 - 1) return;
    lastTime = time;
    draw();
  }

  function sync() {
    cancelAnimationFrame(frame);
    observer.disconnect();
    if (!motion.matches) {
      canvas.remove();
      return;
    }
    if (document.hidden) return;
    if (!canvas.isConnected) layer.append(canvas);
    // Chỉ bắt đầu vẽ khi đã có kích thước và các điểm của lưới.
    observer.observe(layer);
  }

  const observer = new ResizeObserver(resize);
  motion.addEventListener("change", sync);
  document.addEventListener("visibilitychange", sync);
  sync();
}

if (layer && window.ResizeObserver) {
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");
  if (ctx) animateMesh(canvas, ctx);
}
