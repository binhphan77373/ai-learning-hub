// Vẽ lưới nền trên OffscreenCanvas trong Worker để luồng chính của trang luôn sẵn sàng cho thao tác.
// wave-mesh.js gửi canvas, kích thước và trạng thái chạy.
const { sin, cos, PI } = Math;
const nextFrame = self.requestAnimationFrame
  ? (callback) => self.requestAnimationFrame(callback)
  : (callback) => setTimeout(() => callback(performance.now()), 1000 / 30);
const cancelFrame = self.cancelAnimationFrame ? (id) => self.cancelAnimationFrame(id) : clearTimeout;

let canvas;
let ctx;
let samples;
let frame;
let lastTime = 0;
let drawCost = 0;
let running = false;

// Chrome chỉ ghi lại lệnh vẽ trong draw(), còn raster canvas chạy sau khi hàm trả về. Đo đến tác vụ kế tiếp
// của Worker để tính cả phần đó: riêng lệnh vẽ chỉ khoảng 1 ms, cả khung khoảng 5–6 ms khi raster bằng CPU.
const frameEnd = new MessageChannel();
frameEnd.port1.onmessage = ({ data: start }) => {
  const cost = performance.now() - start;
  drawCost = drawCost ? drawCost * 0.8 + cost * 0.2 : cost;
};

function resize({ width, height, ratio: deviceRatio }) {
  samples = undefined;
  if (!ctx || !width || !height) return;
  // Giới hạn số điểm ảnh phải vẽ lại trên màn hình mật độ cao.
  const ratio = Math.min(deviceRatio, 2, 2048 / Math.max(width, height));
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
    const angle = (2 * PI * i) / count;
    return { angle, x: cos(angle), y: sin(angle) };
  });
}

function draw() {
  const start = performance.now();
  // Cùng mốc thời gian trên mọi trang, kể cả khi quay lại từ bộ nhớ của trình duyệt.
  const phase = (performance.timeOrigin + start) * 0.000115;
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
      ctx.lineTo(section.radius * axis.x, section.tilt * axis.y + section.sway * axis.x + section.offset + axis.bend);
    }
    ctx.closePath();
    ctx.stroke();
  }
  frameEnd.port2.postMessage(start);
}

function tick(time) {
  frame = nextFrame(tick);
  // Tối đa 30 khung/giây. Máy chậm giãn khoảng cách giữa hai khung để Worker chỉ dùng
  // khoảng một phần tư thời gian của một nhân CPU, chậm nhất 5 khung/giây.
  const interval = Math.min(200, Math.max(1000 / 30, drawCost * 4));
  if (time - lastTime < interval - 1) return;
  lastTime = time;
  draw();
}

function update() {
  cancelFrame(frame);
  frame = undefined;
  if (!running || !samples) return;
  draw();
  lastTime = performance.now();
  frame = nextFrame(tick);
}

self.addEventListener("message", ({ data }) => {
  if (data.canvas) {
    canvas = data.canvas;
    ctx = canvas.getContext("2d");
    // Lỗi chưa bắt được trong Worker kích hoạt sự kiện error ở wave-mesh.js, trang quay về ảnh tĩnh.
    if (!ctx) throw new Error("Trình duyệt không hỗ trợ vẽ 2D trong Worker.");
  }
  if (data.size) resize(data.size);
  if (data.running !== undefined) running = data.running;
  update();
});
