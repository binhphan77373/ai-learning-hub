// Lưới nền chuyển động được vẽ trong wave-mesh-worker.js bằng OffscreenCanvas nên không chiếm luồng chính.
// Khi giảm chuyển động, tăng tương phản hoặc trình duyệt không hỗ trợ, trang giữ ảnh tĩnh wave-mesh.svg.
export const meshMotion =
  "screen and (prefers-reduced-motion: no-preference) and (forced-colors: none) and (not (prefers-reduced-transparency: reduce)) and (not (prefers-contrast: more))";

// Hàm độc lập, được chèn vào <head> lúc build để trình duyệt không tải ảnh tĩnh khi lưới động sẽ hiện.
export function liveMesh(query) {
  return Boolean(
    window.Worker && window.HTMLCanvasElement?.prototype.transferControlToOffscreen && matchMedia(query).matches,
  );
}

function animateMesh(layer) {
  const root = document.documentElement;
  const motion = matchMedia(meshMotion);
  let supported = liveMesh("all");
  let canvas;
  let worker;
  let observing = false;
  const observer = new ResizeObserver(() => {
    const { clientWidth: width, clientHeight: height } = layer;
    worker?.postMessage({ size: { width, height, ratio: devicePixelRatio } });
  });

  function start() {
    try {
      canvas = document.createElement("canvas");
      const offscreen = canvas.transferControlToOffscreen();
      worker = new Worker(new URL("wave-mesh-worker.js", import.meta.url));
      worker.addEventListener("error", stop);
      worker.postMessage({ canvas: offscreen }, [offscreen]);
    } catch (error) {
      console.error(error);
      stop();
    }
  }

  // Worker không chạy được thì dùng ảnh tĩnh cho đến khi tải lại trang.
  function stop() {
    supported = false;
    worker?.terminate();
    worker = undefined;
    sync();
  }

  function sync() {
    if (supported && motion.matches && !worker) start();
    const live = Boolean(worker) && motion.matches;
    root.classList.toggle("mesh-live", live);
    worker?.postMessage({ running: live && !document.hidden });
    if (!live) {
      observer.disconnect();
      observing = false;
      canvas?.remove();
      return;
    }
    if (!canvas.isConnected) layer.append(canvas);
    // Lần quan sát đầu tiên gửi kích thước để Worker bắt đầu vẽ.
    if (!observing) observer.observe(layer);
    observing = true;
  }

  motion.addEventListener("change", sync);
  document.addEventListener("visibilitychange", sync);
  sync();
}

if (typeof document !== "undefined") {
  const layer = document.querySelector(".wave-mesh");
  if (layer && window.ResizeObserver) animateMesh(layer);
  else document.documentElement.classList.remove("mesh-live");
}
