import { transformSync } from "esbuild";

// Chỉ nén khi build: mã nguồn và máy chủ cục bộ giữ bản dễ đọc để gỡ lỗi.
// Không đặt target nên esbuild giữ nguyên cú pháp, chỉ bỏ khoảng trắng, chú thích và rút gọn tên biến cục bộ.
// Script thường (không import/export) giữ tên cấp cao nhất vì các script trên cùng trang dùng chung phạm vi toàn cục.
function minify(code, loader, name) {
  const { code: output, warnings } = transformSync(code, { loader, minify: true, charset: "utf8", sourcefile: name });
  if (warnings.length) {
    throw new Error(`esbuild cảnh báo khi nén ${name}: ${warnings.map(({ text }) => text).join("; ")}`);
  }
  return output.trimEnd();
}

export const minifyScript = (code, name = "inline-script.js") => minify(code, "js", name);
export const minifyStyles = (css) => minify(css, "css", "site.css");
