"use strict";

// Bài thực hành gợi ý của Hub. Mã giai đoạn và bài theo đúng số trong kho gốc.
window.AI_ENGINEERING_PHASES = [
  {
    id: "00", name: "Môi trường và công cụ", focus: "01", modules: ["PY01", "PY02"], project: "P13",
    task: "Kiểm tra phiên bản Python và Git. Ghi lại các lệnh đã chạy và mã thoát của từng lệnh để người khác có thể kiểm tra lại môi trường.",
  },
  {
    id: "01", name: "Toán học nền tảng cho AI", focus: "08", modules: ["MA01", "MA03"], project: "P26",
    task: "Tự viết hàm cập nhật trọng số bằng phương pháp hạ gradient. Thử ba tốc độ học với cùng trọng số ban đầu rồi ghi lại giá trị hàm mất mát sau mỗi bước.",
  },
  {
    id: "02", name: "Học máy cơ bản", focus: "02", modules: ["ML02", "ML04"], project: "P26",
    task: "Tự viết mô hình hồi quy tuyến tính. Dùng giá trị trung bình của biến mục tiêu trên tập huấn luyện làm mốc dự đoán. So sánh sai số tuyệt đối trung bình (MAE) của hai cách trên cùng tập kiểm tra.",
  },
  {
    id: "03", name: "Nền tảng học sâu", focus: "03", modules: ["DL01", "DL17"], project: "P02",
    task: "Tính gradient cho mạng hai lớp bằng lan truyền ngược. Dùng sai phân hữu hạn để kiểm tra và ghi lại độ lệch lớn nhất ở mỗi lớp.",
  },
  {
    id: "04", name: "Thị giác máy tính", focus: "02", modules: ["CV01", "DL04"], project: "P02",
    task: "Tự viết hàm tích chập cho một ảnh xám nhỏ. Thay đổi cách thêm điểm ảnh ở biên và đánh dấu những vị trí có kết quả khác nhau.",
  },
  {
    id: "05", name: "Xử lý ngôn ngữ tự nhiên", focus: "02", modules: ["LM01", "RA01"], project: "P30",
    task: "Dùng TF-IDF để xếp hạng năm đoạn văn theo mức độ liên quan đến một câu hỏi tiếng Việt. Bỏ dấu trong câu hỏi rồi xem thứ hạng của đoạn chứa câu trả lời thay đổi thế nào.",
  },
  {
    id: "06", name: "Tiếng nói và âm thanh", focus: "04", modules: ["AU01", "AU02"], project: "P16",
    task: "Chép lời cùng một đoạn ghi âm trước và sau khi thêm nhiễu. So sánh từng bản chép với bản chuẩn để tính tỷ lệ lỗi từ (WER).",
  },
  {
    id: "07", name: "Kiến trúc Transformer", focus: "02", modules: ["DL05", "LM02"], project: "P33",
    task: "Dùng causal mask trong self-attention để mỗi token chỉ nhận thông tin từ chính nó và các token đứng trước. Viết kiểm thử để xác nhận rằng khi đổi token cuối, kết quả ở các vị trí trước đó vẫn giữ nguyên.",
  },
  {
    id: "08", name: "AI tạo sinh", focus: "06", modules: ["GE01", "GE02"], project: "P13",
    task: "Giữ nguyên giá trị khởi tạo bộ sinh số ngẫu nhiên (seed) và thử thay đổi số bước khử nhiễu. Đặt các ảnh cạnh nhau và ghi thời gian tạo từng ảnh.",
  },
  {
    id: "09", name: "Học tăng cường", focus: "01", modules: ["RL01", "RL10"], project: "P10",
    task: "Tạo hai đường đi, một đường nhận thưởng sớm và một đường nhận thưởng muộn. Thử hai hệ số chiết khấu. Với mỗi hệ số, tính tổng phần thưởng đã chiết khấu và giải thích lựa chọn của agent.",
  },
  {
    id: "10", name: "Xây dựng mô hình ngôn ngữ lớn (LLM) từ đầu", focus: "01", modules: ["LM21", "LM05"], project: "P27",
    task: "Huấn luyện một bộ tách token (tokenizer) bằng thuật toán BPE. Đếm số token trong một câu tiếng Việt mới, rồi giải mã để kiểm tra xem có khôi phục được nguyên văn câu đó không.",
  },
  {
    id: "11", name: "Xây dựng ứng dụng với LLM", focus: "06", modules: ["LM03", "RA03"], project: "P06",
    task: "Soạn 10 câu hỏi và đánh dấu đoạn văn chứa từng đáp án. Thử chia văn bản thành các đoạn dài ngắn khác nhau. Với mỗi cách chia, đếm số câu có đáp án trong ba kết quả đầu.",
  },
  {
    id: "12", name: "AI đa phương thức", focus: "02", modules: ["GE03", "GE05"], project: "P09",
    task: "Dùng độ tương đồng cosine để ghép năm ảnh với năm mô tả. Lưu bảng điểm và giải thích vì sao hai ảnh dễ bị nhầm với nhau khi xét cùng một mô tả.",
  },
  {
    id: "13", name: "Công cụ, giao thức và MCP", focus: "06", modules: ["AG02", "AG14"], project: "P31",
    task: "Gửi một yêu cầu MCP hợp lệ. Xóa một trường bắt buộc rồi gửi lại. Viết kiểm thử để xác nhận cả phản hồi thành công lẫn mã lỗi khi thiếu trường.",
  },
  {
    id: "14", name: "Xây dựng AI agent", focus: "01", modules: ["AG01", "AG04"], project: "P08",
    task: "Viết vòng lặp để agent gọi công cụ. Giảm số lượt tối đa, ghi lại từng lần gọi và kiểm tra xem agent có dừng khi chạm giới hạn không.",
  },
  {
    id: "15", name: "Hệ thống tự chủ", focus: "01", modules: ["AG07", "AG10"], project: "P37",
    task: "Dừng quy trình sau bước thứ ba rồi chạy tiếp từ trạng thái đã lưu. Kiểm tra xem có bước nào bị lặp lại không.",
  },
  {
    id: "16", name: "Hệ thống nhiều agent", focus: "01", modules: ["AG05", "AI08"], project: "P40",
    task: "Giao cùng một nhiệm vụ cho một agent và một nhóm agent. Chấm kết quả theo cùng tiêu chí rồi so sánh độ chính xác và số lần gọi mô hình.",
  },
  {
    id: "17", name: "Hạ tầng và triển khai hệ thống AI", focus: "01", modules: ["OP02", "OP08"], project: "P12",
    task: "Mô phỏng hai mức tải. Ghi lại chi phí mỗi ngày và thời gian chờ token đầu tiên ở phân vị 99 (TTFT p99). Chọn cấu hình rẻ nhất đáp ứng yêu cầu về độ trễ.",
  },
  {
    id: "18", name: "Đạo đức, an toàn và căn chỉnh mô hình", focus: "02", modules: ["SA01", "SA07"], project: "P18",
    task: "Tạo một câu trả lời đạt điểm cao nhưng không đáp ứng yêu cầu. Sửa tiêu chí chấm và thêm ví dụ này vào bộ kiểm thử hồi quy.",
  },
  {
    id: "19", name: "Đồ án tổng hợp", focus: "01", modules: ["LM15", "SA10"], project: "P39",
    task: "Chọn một đồ án và xác định tiêu chí nghiệm thu trước khi viết mã. Nộp bản chạy được kèm hướng dẫn chạy lại và mô tả một trường hợp hệ thống chưa xử lý đúng.",
  },
];
