"use strict";

window.AI_MAPS = {
  foundations: ["intro", "base", "math", "classic", "ml", "dl"],
  branches: [
    ["Dữ liệu và dự đoán", "data applied graph"],
    ["Ảnh và âm thanh", "cv gen audio"],
    ["Robot và quyết định", "robot rl"],
    ["Ngôn ngữ và trợ lý", "llm rag agents"],
    ["Khoa học và lĩnh vực", "sci domain"],
    ["Hệ thống và kiểm chứng", "ops sys safety sec research"],
  ],
  stages: [
    {
      id: "nhap-mon",
      title: "Nhập môn AI",
      result: "Một bản đồ khái niệm AI và phiếu đặt bài toán cho tình huống thực tế.",
      tracks: ["intro"],
      modules: "IN01 IN02 IN03",
    },
    {
      id: "python-du-lieu-toan",
      title: "Python, dữ liệu và toán",
      result: "Một CLI xử lý dữ liệu và notebook kiểm tra gradient.",
      tracks: ["base", "math"],
      modules: "PY01 PY15 PY02 PY03 PY04 MA01 MA02 MA03",
    },
    {
      id: "machine-learning",
      title: "Machine Learning",
      result: "Một pipeline có baseline, tập test giữ riêng và báo cáo lỗi.",
      tracks: ["ml"],
      modules: "ML01 ML02 ML03 ML04 ML05 ML06",
    },
    {
      id: "deep-learning",
      title: "Deep Learning",
      result: "Một vòng lặp train/validation tái lập được và attention có kiểm thử.",
      tracks: ["dl"],
      modules: "DL01 DL02 DL03 DL04 DL05",
    },
    {
      id: "van-hanh",
      title: "Đóng gói và vận hành",
      result: "Một API có version, kiểm thử tự động, theo dõi và model card.",
      tracks: ["ops"],
      modules: "PY05 OP01 OP02 OP03 OP05",
    },
  ],
  flows: [
    {
      id: "ml",
      title: "Machine Learning trên bảng",
      track: "ml",
      project: "P01",
      about:
        "Bắt đầu bằng giả định về dữ liệu và cách đánh giá. Mỗi lần thay đổi validation, dữ liệu hoặc mô hình cần được ghi lại.",
      steps: [
        [
          "Đặt bài toán và split",
          "ML08",
          "Chốt thời điểm dự đoán, nhãn, đơn vị chia và tập test giữ riêng.",
        ],
        ["Chạy baseline", "ML01", "Dùng baseline đơn giản và metric phản ánh chi phí sai."],
        [
          "Huấn luyện và so sánh",
          "ML04",
          "Fit preprocessing bên trong fold, rồi chọn cấu hình bằng validation.",
        ],
        ["Phân tích lỗi", "ML06", "Đọc lỗi theo lát cắt và viết model card trước khi đóng gói."],
        ["Đưa vào vận hành", "OP02", "Pin phiên bản, đo latency và kiểm thử rollback."],
      ],
    },
    {
      id: "rag",
      title: "RAG có trích dẫn",
      track: "rag",
      project: "P06",
      about:
        "Đo riêng chất lượng truy hồi và chất lượng trả lời. Giữ cùng bộ câu hỏi để tìm tầng gây lỗi.",
      steps: [
        [
          "Nạp dữ liệu",
          "RA05",
          "Dùng ID, phiên bản, metadata và quyền truy cập của từng tài liệu.",
        ],
        [
          "Truy hồi ứng viên",
          "RA01",
          "Chọn chunking và đo Recall@k của baseline lexical hoặc dense.",
        ],
        ["Xếp hạng lại", "RA02", "Cố định ứng viên, đo nDCG và độ trễ khi thêm reranker."],
        [
          "Tạo câu trả lời",
          "RA03",
          "Giữ trích dẫn tới đoạn bằng chứng, chuyển ca thiếu thông tin sang abstention.",
        ],
        ["Đánh giá", "RA04", "Đo retrieval, citation precision, faithfulness và chi phí."],
      ],
    },
    {
      id: "robot",
      title: "Robot tự hành trong mô phỏng",
      track: "robot",
      project: "P04",
      about:
        "Kiểm tra hệ tọa độ, timestamp và dữ liệu cảm biến trước khi tinh chỉnh planner hoặc controller.",
      steps: [
        ["Mô hình và frame", "RB01", "Biểu diễn pose, hệ trục, kinematics và phép đổi tọa độ."],
        ["Mô phỏng và sensor", "RB03", "Đưa robot vào Gazebo, kiểm tra URDF, TF và các topic."],
        ["Ước lượng trạng thái", "RB08", "Kiểm tra odometry, nhiễu và mất mẫu bằng rosbag."],
        [
          "Điều khiển bám quỹ đạo",
          "RB02",
          "Chỉnh controller và đo sai số bám trước khi ghép với planner.",
        ],
        [
          "Navigation và đánh giá nhiệm vụ",
          "RB04",
          "Chạy map, localization và Nav2, rồi đo success rate, thời gian, sai số và va chạm mô phỏng.",
        ],
      ],
    },
    {
      id: "cv",
      title: "Thị giác máy tính trên edge",
      track: "cv",
      project: "P03",
      about:
        "Cố định tập ảnh hoặc video kiểm thử và vận hành cùng preprocessing trên máy train lẫn thiết bị đích.",
      steps: [
        ["Dữ liệu và nhãn", "CV08", "Chia theo nhóm quay hoặc camera và kiểm tra một mẫu nhãn."],
        ["Baseline mô hình", "CV03", "Đo AP theo lớp và kích thước vật thể."],
        ["Tối ưu runtime", "SY03", "Chọn precision và dữ liệu calibration theo nền tảng chạy."],
        ["Kiểm tra parity", "CV07", "So sánh logits, boxes, masks hoặc kết quả đầu ra sau export."],
        ["Đo thiết bị", "SY05", "Báo p95, peak memory và độ ổn định trong tải dài."],
      ],
    },
    {
      id: "audio",
      title: "Chép lời và tách người nói",
      track: "audio",
      project: "P16",
      about:
        "Dùng bộ lời đọc nhiều ngôn ngữ để chấm chép lời và đoạn hội thoại có nhãn thời gian để chấm người nói. Đối chiếu đầu ra ở biên cửa sổ trên cùng đoạn dài.",
      steps: [
        ["Chốt dữ liệu và nhãn", "AU09", "Giữ split và quyền sử dụng. Ghi nguồn, mốc, người nói và transcript gốc trong manifest khi có nhãn."],
        ["Kiểm tra tín hiệu", "AU01", "Xem kênh, sample rate, clipping và thời lượng, rồi chuyển đầu vào theo yêu cầu của checkpoint."],
        ["Chạy baseline ASR", "AU02", "Chép clip nhiều locale với một checkpoint đa ngôn ngữ. Chấm WER/CER và đọc lỗi tên riêng, số và chuyển ngôn ngữ."],
        ["Chép tệp dài và ghép mốc", "AU05", "So cách mặc định với cửa sổ chồng lấn. Đối chiếu chữ lặp ở biên và sai số timestamp trên đoạn có nhãn."],
        ["Gắn nhãn người nói và xuất phụ đề", "AU03", "Đo DER trên phần có nhãn và overlap. Ghép lời theo mốc, đánh dấu đoạn chồng giọng và xuất JSON cùng SRT."],
      ],
    },
    {
      id: "agents",
      title: "Agent có công cụ và kiểm duyệt",
      track: "agents",
      project: "P08",
      about:
        "Dùng API và dữ liệu mô phỏng để đo lựa chọn công cụ, phục hồi lỗi và kiểm soát quyền trước khi kết nối với hệ thống thật.",
      steps: [
        ["Định nghĩa tool", "AG01", "Khai schema, lỗi và timeout cho một công cụ đọc."],
        ["Kết nối và giới hạn quyền", "AG02", "Đặt tool qua MCP và kiểm thử quyền với fixture."],
        ["Lưu trạng thái", "AG03", "Thêm checkpoint, phê duyệt và ID để tránh thao tác trùng."],
        ["Thử sự cố giả lập", "AG07", "Chạy dưới timeout, giới hạn tải và khôi phục một bước."],
        [
          "Đánh giá phát hành",
          "SA05",
          "Đo task success, hành động ngoài quyền và nhật ký giả lập.",
        ],
      ],
    },
    {
      id: "harness",
      title: "Agent harness từ thực thi đến đánh giá",
      track: "agents",
      project: "P37",
      about:
        "Dùng kho tài liệu giả lập để xem một tác vụ đi qua model, công cụ, checkpoint và bộ đánh giá như thế nào.",
      steps: [
        ["Định nghĩa tác vụ và ngân sách", "AG10", "Chốt đầu ra hợp lệ, quyền công cụ, giới hạn lượt gọi, token và thời gian."],
        ["Chạy vòng lặp với công cụ", "AG06", "Kiểm tra schema và quyền, rồi chuyển kết quả từ tool chỉ đọc cho model."],
        ["Giữ ngữ cảnh cần thiết", "AG11", "Lưu dữ kiện có ID nguồn, quyết định chưa xong và bước hiện tại trước khi nén lịch sử."],
        ["Khôi phục từ checkpoint", "AG07", "Mô phỏng timeout hoặc khởi động lại. Kiểm tra trạng thái, điều kiện thử lại và ngân sách còn lại."],
        ["Đo hồi quy và sửa harness", "SA10", "Chấm đầu ra trên fixture giữ riêng, tìm tầng gây lỗi từ trace và chạy lại khi đổi runtime."],
      ],
    },
    {
      id: "second-brain",
      title: "Second Brain có trích dẫn",
      track: "rag",
      project: "P19",
      about:
        "Xây trên ghi chú giả lập hoặc tài liệu công khai. So sánh với bản RAG cơ sở trước khi thêm ngữ cảnh vào chỉ mục.",
      steps: [
        [
          "Nạp và phiên bản hóa ghi chú",
          "RA05",
          "Lưu ID, tiêu đề, ngày cập nhật và hash nội dung theo từng tài liệu.",
        ],
        [
          "Dựng baseline truy hồi",
          "RA01",
          "Đo truy hồi theo kho ghi chú và câu hỏi có đoạn đáp án đã gán nhãn.",
        ],
        [
          "Thử truy hồi có ngữ cảnh",
          "RA07",
          "Cố định bộ câu hỏi và chỉ thay cách thêm ngữ cảnh hoặc truy hồi đoạn cha.",
        ],
        [
          "Trả lời có dẫn chứng",
          "RA03",
          "Trích đoạn gốc và cho biết khi kho ghi chú thiếu bằng chứng.",
        ],
        [
          "Đánh giá khi kho thay đổi",
          "RA04",
          "Thử thêm, sửa và xóa ghi chú; đo chất lượng và thời gian truy vấn.",
        ],
      ],
    },
    {
      id: "data",
      title: "Dữ liệu và feature point-in-time",
      track: "data",
      project: "P14",
      about:
        "Đảm bảo cùng đầu vào, cấu hình và phiên bản tạo ra cùng bảng feature, kể cả sau backfill.",
      steps: [
        ["Dữ liệu thô", "DE01", "Ghi schema, partition, nguồn và timestamp."],
        ["Biến đổi incremental", "DE02", "Chốt grain, khóa và xử lý bản ghi đến muộn."],
        ["Tính feature", "DE03", "Mỗi dòng chỉ dùng sự kiện đã biết tại thời điểm dự đoán."],
        ["Kiểm thử pipeline", "DE05", "Chạy lại, giả lập lỗi và đối chiếu với full rebuild."],
        ["Theo dõi khi deploy", "OP07", "Đo freshness, skew và chất lượng dữ liệu."],
      ],
    },
    {
      id: "security",
      title: "Bảo mật ứng dụng LLM",
      track: "sec",
      project: "P20",
      about:
        "Kiểm thử trên hệ thống mẫu bạn sở hữu. Mỗi biện pháp phải được đo lại bằng cùng bộ kịch bản tấn công.",
      steps: [
        ["Lập mô hình mối đe dọa", "SE01", "Vẽ luồng dữ liệu, ranh giới tin cậy và tài sản cần bảo vệ."],
        ["Thử tấn công", "SE02", "Chạy injection trực tiếp, gián tiếp và thử rò rỉ dữ liệu qua công cụ."],
        ["Khóa chuỗi cung ứng", "SE06", "Kiểm tra định dạng trọng số, phụ thuộc và quyền thực thi."],
        ["Red team và hồi quy", "SE05", "Tự động hóa kịch bản tấn công thành bộ test chạy trong CI."],
        ["Quyết định phát hành", "SA05", "Ghi rủi ro còn lại, người phê duyệt và cách thu hồi quyền."],
      ],
    },
  ],
};
