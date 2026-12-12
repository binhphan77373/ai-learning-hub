<p align="center">
  <img src="dist/assets/images/favicon.png" width="72" height="72" alt="Cú La Bàn, biểu tượng của AI Learning Hub">
</p>

<h1 align="center">AI Learning Hub</h1>

<p align="center">Lộ trình tự học AI bằng tiếng Việt và tiếng Anh, từ Python và toán đến học máy, LLM, agent và triển khai hệ thống.</p>

<p align="center">
  <a href="https://lo-trinh-ai-thuc-hanh.easydingo8.chatgpt.site/"><strong>ChatGPT Sites</strong></a> ·
  <a href="https://binhphan77373.github.io/ai-learning-hub/">GitHub Pages</a> ·
  <a href="https://binhphan77373.github.io/ai-learning-hub/en/">English (GitHub Pages)</a> ·
  <a href="#chạy-cục-bộ">Chạy cục bộ</a>
</p>

[![Trang chủ tiếng Việt với lộ trình tự học AI và thứ tự học gợi ý](docs/readme/roadmap.webp)](https://binhphan77373.github.io/ai-learning-hub/)

<p align="center"><strong>24</strong> chuyên ngành · <strong>401</strong> học phần · <strong>12</strong> hướng học · <strong>40</strong> dự án thực hành</p>

## Bắt đầu từ mục tiêu của bạn

| Bạn muốn | Mở trang |
| --- | --- |
| Học AI từ đầu | [Bắt đầu học](https://binhphan77373.github.io/ai-learning-hub/bat-dau/) để đi qua 5 chặng nền tảng. |
| Biết cần học gì trước một học phần | [Sơ đồ lộ trình](https://binhphan77373.github.io/ai-learning-hub/so-do/) để lần theo các học phần tiên quyết. |
| Học theo một vai trò như ML Engineer | [Hướng học](https://binhphan77373.github.io/ai-learning-hub/huong-hoc/) để chọn mục tiêu, xem các chặng và lập lộ trình cá nhân. |
| Tra cứu hoặc lên danh sách học | [Bảng học phần](https://binhphan77373.github.io/ai-learning-hub/bang-hoc/) để tìm theo từ khóa, lọc theo chuyên ngành và cấp độ, rồi tải Excel hoặc CSV. |
| Thực hành và đọc thêm | [Dự án trên GitHub Pages](https://binhphan77373.github.io/ai-learning-hub/du-an/) có đề bài và học phần cần thiết. Tra cứu tài liệu trên [ChatGPT Sites](https://lo-trinh-ai-thuc-hanh.easydingo8.chatgpt.site/tai-lieu/) hoặc [GitHub Pages](https://binhphan77373.github.io/ai-learning-hub/tai-lieu/). |

Trên website, nhấn **Ctrl+K** hoặc **⌘K** để tìm học phần, chủ đề, dự án và tài liệu từ bất kỳ trang nào. Thử tìm một mã như `PY01` hoặc một chủ đề như `RAG`.

## Xem trước giao diện

| [Sơ đồ tiên quyết](https://binhphan77373.github.io/ai-learning-hub/en/diagrams/prerequisites/ML01/chain/) | [Lộ trình cá nhân](https://binhphan77373.github.io/ai-learning-hub/ke-hoach/?goal=mleng&scope=lean) |
| :---: | :---: |
| [![Sơ đồ tiếng Anh nối các học phần Python, toán và dữ liệu đến ML01](docs/readme/prerequisites.webp)](docs/readme/prerequisites.webp) | [![Lộ trình tiếng Việt cho mục tiêu ML Engineer với phạm vi rút gọn](docs/readme/study-plan.webp)](docs/readme/study-plan.webp) |
| Xem chuỗi học phần dẫn đến một mục tiêu. | Chọn phạm vi học và chia sẻ lộ trình bằng URL. |

## Chạy cục bộ

Các lệnh dưới đây đã được kiểm tra với Node.js 22 và npm.

```bash
git clone https://github.com/binhphan77373/ai-learning-hub.git
cd ai-learning-hub
npm run dev
```

Mở [127.0.0.1:5173](http://127.0.0.1:5173/). Máy chủ chạy ở chế độ theo dõi mã nguồn.

### Tạo và kiểm tra bản build

```bash
npm run check
npm run build
npm run check:build
```

`check` kiểm tra dữ liệu lộ trình. `build` sinh website tĩnh vào `pages-build/` và `check:build` kiểm tra liên kết nội bộ sau khi tạo trang. GitHub Actions chạy các bước này và triển khai bản dựng từ nhánh mặc định. [Workflow build](.github/workflows/build.yml)

Lệnh `npm run build:sites` tạo bản dựng cho ChatGPT Sites trong `build/` và kiểm tra liên kết nội bộ.

Bản dựng dùng URL tuyệt đối cho canonical, hreflang, thẻ Open Graph và `sitemap.xml`. Địa chỉ mặc định của hai nơi triển khai nằm trong [`scripts/site-config.mjs`](scripts/site-config.mjs); khi triển khai ở địa chỉ khác, đặt biến môi trường `SITE_URL`, ví dụ `SITE_URL=https://example.com/ai/ npm run build`.

## Cấu trúc dự án

| Vị trí | Nội dung |
| --- | --- |
| [`dist/index.html`](dist/index.html) | Mẫu HTML dùng chung cho hai ngôn ngữ. |
| [`dist/assets/content/`](dist/assets/content/) | Dữ liệu học phần, dự án, tài liệu và bản dịch tiếng Anh. |
| [`dist/assets/scripts/`](dist/assets/scripts/) | Tìm kiếm, bộ lọc, sơ đồ và trình lập lộ trình. |
| [`dist/assets/styles/`](dist/assets/styles/) | Kiểu dáng và bố cục giao diện. |
| [`scripts/site.mjs`](scripts/site.mjs) | Sinh trang tĩnh và chạy máy chủ phát triển. |
