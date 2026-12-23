"use strict";

(window.AI_CODE_CATALOGS ||= []).push((() => {
  const repo = "https://github.com/cathrynlavery/diagram-design";
  const revision = "aadb0331b392a43329d6bae45f5976e22a519a24";
  const items = [
    {
      id: "DD001", name: "Vẽ hai nhánh trả lời của hệ thống RAG",
      note: "Cho agent đoạn “Thư viện mở cửa lúc 8 giờ”. Yêu cầu vẽ lưu đồ cho hai câu hỏi về giờ mở cửa và giờ đóng cửa. Hệ thống cần dẫn nguồn cho giờ mở cửa và nêu rõ rằng tài liệu thiếu giờ đóng cửa.",
      meta: "RA03 · AG12", tags: ["RAG", "HTML", "SVG"], flow: "rag",
      reference: "references/type-flowchart.md",
      example: {
        title: "Khi nào RAG nên trả lời?",
        description: "Hệ thống kiểm tra đoạn truy hồi để quyết định trả lời kèm trích dẫn hay báo thiếu thông tin.",
        intro: "Nguồn [1] ghi “Thư viện mở cửa lúc 8 giờ.”",
        cases: [
          ["Thư viện mở cửa lúc mấy giờ?", "Thư viện mở cửa lúc 8 giờ [1]."],
          ["Thư viện đóng cửa lúc mấy giờ?", "Đoạn trích không cho biết giờ đóng cửa."],
        ],
        labels: {
          retrieve: "Tìm đoạn liên quan", enough: "Đủ bằng chứng?", yes: "Có", no: "Không",
          answer: "Trả lời có nguồn", abstain: "Nêu phần thiếu",
        },
      },
    },
    {
      id: "DD002", name: "Theo dõi một lượt gọi công cụ qua MCP",
      note: "Vẽ sơ đồ tuần tự giữa ứng dụng, MCP client và MCP server khi tra cứu một mã sách. Thử lại với mã không tồn tại và đánh dấu phản hồi đầu tiên có nội dung khác.",
      meta: "AG02 · AG12", tags: ["MCP", "Agent Skills"], tracks: ["agents"], flow: "agents",
      reference: "references/type-sequence.md",
      example: {
        title: "Tra cứu sách qua MCP",
        description: "MCP client gọi find_book qua tools/call rồi chuyển kết quả hoặc thông báo không tìm thấy từ máy chủ về ứng dụng.",
        intro: "Danh mục mẫu chỉ có cuốn Python 101 với mã B01. Thử gọi find_book lần lượt với B01 và B99.",
        cases: [
          ["B01 có trong danh mục", "Máy chủ trả về tên sách Python 101. Ứng dụng hiển thị tên sách."],
          ["B99 không tồn tại", "Phản hồi đầu tiên thay đổi ở bước máy chủ trả kết quả cho MCP client. Ứng dụng báo không tìm thấy sách."],
        ],
        labels: { app: "Ứng dụng", book: "Mã sách", missing: "Không tìm thấy" },
      },
    },
    {
      id: "DD003", name: "Chuyển sơ đồ xử lý timeout từ Mermaid sang SVG",
      note: "Mở sơ đồ mẫu để lấy retry.mmd và mermaid_extract.py. Chạy python3 mermaid_extract.py retry.mmd rồi so sánh các nhánh và điều kiện dừng với bản SVG do agent vẽ.",
      meta: "AG01 · AG07 · AG12", tags: ["Mermaid", "Python"], tracks: ["agents"], flow: "harness",
      reference: "scripts/mermaid_extract.py",
      example: {
        title: "Khi nào agent phải dừng thử lại?",
        description: "Agent thử lại một lần nếu công cụ đọc hết thời gian chờ và dừng nếu lần gọi thứ hai cũng hết giờ.",
        intro: "Giả sử công cụ chỉ đọc có hai khả năng là trả kết quả hoặc hết thời gian chờ. Mỗi yêu cầu được gọi tối đa hai lần.",
        cases: [
          ["Lần thứ hai có kết quả", "Dùng kết quả vừa nhận và kết thúc yêu cầu."],
          ["Cả hai lần đều hết giờ", "Báo lỗi cho ứng dụng. Không gọi lần thứ ba."],
        ],
        labels: {
          call: "Gọi công cụ đọc", timeout: "Hết giờ?", retried: "Đã thử lại?", done: "Nhận kết quả",
          stop: "Dừng và báo lỗi", yes: "Có", no: "Không", retry: "Chưa · Thử lại",
        },
      },
    },
  ];

  return {
    id: "diagram-design", order: 10, name: "Diagram Design", short: "Diagram Design", icon: "network",
    revision: revision.slice(0, 7), updated: "2026-12-22", repo,
    groups: [{
      id: "diagrams", name: "Vẽ sơ đồ với AI",
      about: "Trong thư mục dự án, chạy npx skills add cathrynlavery/diagram-design để cài skill. Yêu cầu agent tạo một tệp HTML có SVG nhúng và dùng phông chữ hệ thống để mở được ngoại tuyến.",
      tracks: ["agents", "rag"],
    }],
    items: items.map(({ reference, ...item }) => ({
      ...item, group: "diagrams", links: [{
        kind: reference.endsWith(".py") ? "code" : "post",
        url: `${repo}/blob/${revision}/skills/diagram-design/${reference}`,
      }],
    })),
  };
})());
