"use strict";

// Chỉ lấy dự án ready có mã khởi đầu, bài kiểm thử và lời giải. Phần đồ án trong 20 giai đoạn có mục riêng.
(window.AI_CODE_CATALOGS ||= []).push((() => {
  const { repo, revision, updated, projects } = window.AI_ENGINEERING_SOURCE;
  const groups = [
    {
      id: "data", name: "Dữ liệu và kiểm định", tracks: ["data", "ml", "base"],
      about: "Sửa tệp CSV, phát hiện rò rỉ dữ liệu giữa các tập và kiểm tra thay đổi trước khi cập nhật cơ sở dữ liệu.",
      entries: [
        ["csv-repair-workbench", "Sửa dữ liệu CSV và giữ lại giá trị gốc của từng ô để đối chiếu."],
        ["dataset-split-auditor", "Tìm các mẫu trùng lặp và các sự kiện xuất hiện trong cả tập huấn luyện lẫn tập kiểm tra."],
        ["dataset-contract-gate", "Kiểm tra quy tắc nhập dữ liệu và tách riêng bản ghi sai định dạng."],
        ["catalog-record-linker", "Ghép các bản ghi giữa hai danh mục và đánh dấu những cặp cần người kiểm tra lại."],
        ["csv-sql-question-workbench", "Đặt câu hỏi về dữ liệu trong tệp CSV và xem câu lệnh SQL đã dùng để đọc dữ liệu."],
        ["database-migration-rehearsal", "Thử cập nhật cấu trúc cơ sở dữ liệu trên bản sao và liệt kê những thay đổi."],
        ["chart-storyboard-builder", "Chuyển bảng dữ liệu thành chuỗi biểu đồ có thể đối chiếu với số liệu gốc."],
      ],
    },
    {
      id: "rag", name: "Tìm kiếm và hỏi đáp", tracks: ["rag", "llm"],
      about: "Lập chỉ mục ghi chú, đo chất lượng truy hồi, cập nhật tài liệu và đối chiếu câu trả lời với nguồn.",
      entries: [
        ["semantic-notes-search", "Tìm ghi chú Markdown theo tên thay thế và xem điểm khớp sau khi chuẩn hóa Unicode."],
        ["doc-qa-with-citations", "Kiểm tra trích dẫn có khớp với văn bản gốc và trả lời đúng câu hỏi hay không."],
        ["retrieval-evaluation-lab", "Đo precision, recall, MRR và chất lượng xếp hạng khi thiếu nhãn đánh giá."],
        ["rag-freshness-pipeline", "Theo dõi phiên bản và tài liệu đã xóa để tránh trả về đoạn lỗi thời."],
        ["source-grounded-study-coach", "Tạo câu hỏi có dẫn chứng và xếp lịch ôn tập."],
        ["community-learning-path-finder", "Đề xuất lộ trình và giải thích điều kiện tiên quyết của từng lựa chọn."],
        ["glossary-hovercard-publisher", "Hiển thị giải thích thuật ngữ ngay trong trang đang đọc."],
        ["vocabulary-autocomplete-pad", "Gợi ý cách viết tiếp từ đang gõ và cho biết mỗi gợi ý lấy từ bộ từ vựng nào."],
      ],
    },
    {
      id: "agents", name: "Agent và quy trình tự động", tracks: ["agents", "llm"],
      about: "Xây dựng agent hỗ trợ lập trình, theo dõi từng lần gọi công cụ và khôi phục công việc sau khi gặp lỗi.",
      entries: [
        ["tiny-coding-agent", "Cho agent sửa mã trong thư mục thử nghiệm rồi chạy các bài kiểm thử đã được cho phép."],
        ["agent-budget-planner", "Theo dõi chi phí hoạt động của agent và đánh dấu các khoản chưa được xác nhận."],
        ["agent-trace-debugger", "So sánh hai lần chạy để tìm các tác vụ chồng lấn và đếm số token đã dùng cho những lần gọi thất bại."],
        ["research-report-agent", "Viết báo cáo từ tài liệu cho trước, kèm dẫn chứng để người đọc kiểm tra từng câu."],
        ["multi-agent-code-review-panel", "Tìm những lỗi bị bỏ sót khi nhóm agent duyệt mã theo nguyên tắc đa số."],
        ["cloud-agent-with-aws-strands", "Đọc các sự kiện trên nền tảng đám mây trong phạm vi được phép và ghi lại từng lần thử lại."],
        ["browser-agent", "Đối chiếu giá trị agent đã điền trên biểu mẫu với yêu cầu ban đầu."],
        ["desktop-control", "Ghi tọa độ thao tác và so sánh ảnh màn hình trước và sau mỗi bước."],
        ["durable-agent-jobs", "Lưu trạng thái công việc và bỏ qua kết quả từ các tiến trình đã hết quyền xử lý."],
        ["rust-agent-shell", "Viết vòng lặp Rust đọc lệnh có giới hạn và phát sự kiện JSON."],
        ["support-agent-with-google-adk", "Dùng Google ADK để kiểm tra quyền và che dữ liệu trong quy trình hỗ trợ."],
        ["typed-workflow-agent-with-mastra", "Tạm dừng luồng Mastra để chờ duyệt và khôi phục từ SQLite."],
        ["workflow-hooks", "Chuyển góp ý thường gặp thành quy tắc, xác định phạm vi áp dụng và gửi duyệt."],
      ],
    },
    {
      id: "tools", name: "MCP và công cụ cho agent", tracks: ["agents", "sec"],
      about: "Kiểm tra quy tắc gọi công cụ, quản lý kỹ năng của agent, giới hạn quyền và vận hành máy chủ MCP.",
      entries: [
        ["mcp-at-scale", "Chọn các lược đồ công cụ MCP phù hợp và đo số token chúng chiếm trong cửa sổ ngữ cảnh."],
        ["memory-server", "Xây dựng bộ nhớ dùng chung cho REST và MCP, có lưu lịch sử phiên bản."],
        ["tool-contract-migration-checker", "Tìm những lệnh gọi cũ không còn hợp lệ sau khi lược đồ công cụ thay đổi."],
        ["tool-call-firewall", "Kiểm tra quyền trước khi công cụ thực hiện thao tác thay đổi dữ liệu."],
        ["sandbox-ladder", "Chọn mức cách ly theo các quyền mà tác vụ thực sự cần."],
        ["skill-validator", "Kiểm tra mô tả kỹ năng và chỉ nạp ngữ cảnh cần thiết."],
        ["skill-router", "Chọn kỹ năng theo từ khóa, quyền và thứ tự phụ thuộc."],
        ["skill-installer", "Kiểm tra gói kỹ năng cục bộ và bảo toàn các chỉnh sửa khi cài đặt."],
        ["skill-scanner", "Đánh dấu chỉ dẫn rủi ro và trích đúng vị trí trong tệp kỹ năng."],
        ["self-improving-skill-loop", "Dùng lỗi đã gán nhãn để sửa quy tắc chọn kỹ năng rồi đánh giá trên tập riêng."],
      ],
    },
    {
      id: "eval", name: "Đánh giá và kiểm soát đầu ra", tracks: ["safety", "llm"],
      about: "Chạy lại bộ kiểm thử sau khi sửa prompt, tính chi phí theo số token và phát hiện đầu ra sai định dạng.",
      entries: [
        ["prompt-regression-tester", "So sánh từng cặp câu trả lời để tìm những trường hợp phiên bản prompt mới cho kết quả kém hơn."],
        ["json-schema-output-guard", "Kiểm tra đầu ra theo JSON Schema và giới hạn số lần sửa lỗi."],
        ["local-model-eval-harness", "Lưu kết quả chạy mô hình trên máy và so sánh độ bao phủ cùng độ lệch giữa mức tự tin và tỷ lệ dự đoán đúng."],
        ["distributed-eval-farm", "Chia bộ kiểm thử cho nhiều tiến trình và gộp kết quả đánh giá."],
        ["harness-bench", "So sánh các bộ điều khiển agent khi thực hiện cùng một tác vụ với cùng giới hạn số lần gọi."],
        ["report-judge", "Kiểm tra trích dẫn theo từng câu và so điểm giữa các bản báo cáo."],
        ["sensitive-text-redaction-gate", "Che dữ liệu nhạy cảm theo mẫu trước khi gửi bản ghi đến mô hình."],
        ["token-counter-and-cost-meter", "Đếm token và đối soát chi phí bằng phép tính số nguyên."],
      ],
    },
    {
      id: "ops", name: "Hạ tầng và vận hành", tracks: ["ops", "sys"],
      about: "Mô phỏng lỗi dịch vụ, so sánh chiến lược thử lại và theo dõi cấu hình triển khai.",
      entries: [
        ["llm-gateway-with-fallbacks", "Chuyển yêu cầu LLM sang nhà cung cấp dự phòng khi gặp lỗi được chỉ định."],
        ["retry-storm-lab", "Mô phỏng nhiều máy khách cùng gửi lại yêu cầu để xác định khi nào dịch vụ quá tải."],
        ["hedged-request-lab", "Đo chi phí gửi thêm yêu cầu dự phòng khi lượt đọc đầu tiên bị chậm."],
        ["streaming-answer-recovery", "Nối lại luồng trả lời bị gián đoạn, kiểm tra phần lặp và phần còn thiếu."],
        ["configuration-drift-explainer", "Tìm nguyên nhân khiến cùng một tham số cấu hình có giá trị khác nhau giữa hai môi trường."],
        ["infrastructure-plan-explainer", "Tóm tắt tài nguyên phải thay thế và quan hệ phụ thuộc trước khi triển khai."],
        ["kubernetes-event-storyboard", "Dựng dòng thời gian sự kiện Kubernetes kèm đối tượng liên quan."],
        ["log-volume-reduction-lab", "Giảm dung lượng nhật ký mà vẫn giữ được thông tin về các lỗi hiếm gặp."],
        ["postmortem-writer", "Lập báo cáo sự cố theo thời gian, kèm bằng chứng cho từng nhận định."],
        ["service-ownership-navigator", "Tra cứu nhóm phụ trách từng dịch vụ và hướng dẫn xử lý sự cố tương ứng."],
        ["signed-webhook-inbox", "Xử lý webhook một lần và lưu thông tin cần để phát lại khi kiểm thử."],
      ],
    },
    {
      id: "media", name: "Giọng nói, hình ảnh và tài liệu", tracks: ["gen", "audio", "cv"],
      about: "Chuyển lời nói thành văn bản, xử lý phụ đề và trích xuất thông tin từ hình ảnh, sơ đồ và tài liệu.",
      entries: [
        ["voice-note-transcriber-pipeline", "Chuyển lời nói trong tệp WAV thành văn bản và tạo trang duyệt phụ đề theo mốc thời gian."],
        ["subtitle-localization-desk", "Dịch phụ đề và đối chiếu mốc thời gian cùng thuật ngữ."],
        ["visual-evidence-library", "Tìm văn bản trong ảnh chụp màn hình và đánh dấu vùng chứa đoạn văn bản đó."],
        ["diagram-reading-companion", "Chú giải sơ đồ và đề xuất thứ tự đọc các thành phần."],
        ["document-extraction-desk", "Trích trường dữ liệu kèm vị trí trong văn bản để duyệt trước khi xuất."],
      ],
    },
    {
      id: "apps", name: "Ứng dụng và công cụ lập trình", tracks: ["base", "applied"],
      about: "Tự động hóa việc hằng ngày, từ sắp xếp tệp và ghi chú cuộc họp đến tổng hợp thay đổi trong Git.",
      entries: [
        ["bookmark-path-organizer", "Sắp xếp các liên kết đã lưu thành danh sách đọc theo thứ tự."],
        ["download-folder-sort-desk", "Lập phương án phân loại tệp tải xuống để người dùng duyệt."],
        ["meeting-notes-to-actions", "Trích việc cần làm từ biên bản họp, dẫn nguồn và yêu cầu duyệt trước khi xuất."],
        ["api-tutorial-runner", "Chạy lại từng bước của hướng dẫn API để tìm lệnh đã lỗi thời."],
        ["binary-inspector", "Đọc cấu trúc và bảng ký hiệu của tệp ELF, PE hoặc Mach-O do bạn biên dịch."],
        ["calendar-focus-planner", "Xếp công việc theo ưu tiên vào khoảng trống trên lịch và báo việc chưa xếp được."],
        ["changelog-writer-from-git", "Tạo ghi chú phát hành từ lịch sử commit Git theo quy ước."],
        ["decision-tradeoff-explorer", "Thay đổi trọng số của từng tiêu chí để xem khi nào một phương án khác vươn lên dẫn đầu."],
        ["feedback-theme-board", "Nhóm phản hồi theo chủ đề và đếm nguồn độc lập cho từng vấn đề."],
        ["field-notes-map-builder", "Đưa ghi chú có tọa độ lên bản đồ để dùng lại trong ứng dụng khác."],
        ["inbox-triage-desk", "Phân loại email đã xuất và tạo bản nháp trả lời chờ duyệt."],
        ["mini-decompiler", "Đối chiếu mã C dựng lại với hàm x86-64 do bạn tự biên dịch."],
        ["plain-language-rewrite-desk", "Viết lại đoạn văn cho dễ đọc và đối chiếu các thay đổi."],
        ["pr-review-reporter", "Gắn nhận xét vào dòng thay đổi trong Git và xuất SARIF cho CI."],
        ["ui-string-localization-workbench", "Rà bản dịch giao diện và phát hiện biến giữ chỗ bị mất."],
        ["web-change-brief", "So sánh hai phiên bản HTML và liệt kê những thay đổi mà người đọc nhìn thấy trên trang."],
        ["workshop-materials-planner", "Tính vật tư còn thiếu khi thay đổi số người tham dự buổi thực hành."],
      ],
    },
  ];
  const bySlug = new Map(projects.map((entry) => [entry[0], entry]));
  const items = [];
  for (const { id: group, entries } of groups) {
    for (const [slug, note] of entries) {
      const [, name, level, tags, hours, steps] = bySlug.get(slug);
      bySlug.delete(slug);
      items.push({
        id: `AEP${String(items.length + 1).padStart(3, "0")}`, group, name, tags,
        note, work: slug, meta: `Cấp ${level} · ${steps} bước · khoảng ${hours} giờ`,
        links: [{ kind: "code", url: `${repo}/tree/${revision}/projects/${slug}` }],
      });
    }
  }
  if (bySlug.size) throw new Error(`Cần phân nhóm dự án AI Engineering: ${[...bySlug.keys()].join(", ")}`);
  return {
    id: "ai-engineering", order: 8, short: "AI Engineering from Scratch", name: "AI Engineering from Scratch",
    icon: "terminal", repo, revision, updated, items, groups: groups.map(({ entries, ...group }) => group),
  };
})());
