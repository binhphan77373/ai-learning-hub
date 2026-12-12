"use strict";

// Thư mục có mã trong JasonSloan/DeepFusion, đối chiếu bản 73120bc ngày 10/08/2026. Repo là sổ ghi chú cá nhân,
// phần lớn viết bằng tiếng Trung và chưa ghi giấy phép. Danh sách lấy các thư mục có tệp mã (.py, .ipynb, .cpp, .cu,
// .h, .sh) trong mảng CV, NLP, suy luận, cắt tỉa, lượng tử hóa, huấn luyện và viết lại thuật toán. Thư mục chỉ có
// ghi chú và các mảng ngoài AI (Linux, Docker, Git, C++, LaTeX...) không đưa vào. Với thư mục chỉ chứa một dự án con,
// liên kết trỏ thẳng vào dự án con đó.
(window.AI_CODE_CATALOGS ||= []).push((() => {
  const repo = "https://github.com/JasonSloan/DeepFusion";
  const base = `${repo}/tree/main/`;

  const groups = [
    {
      id: "cv",
      name: "Thị giác máy tính",
      about:
        "Ghi chú và mã của JasonSloan, phần lớn viết bằng tiếng Trung: gán nhãn, OpenCV, phát hiện, theo vết, siêu phân giải, thị giác lập thể và keypoint.",
      tracks: ["cv"],
    },
    {
      id: "nlp",
      name: "NLP và LLM",
      about:
        "Tách từ tiếng Trung, Seq2Seq và LoRA dưới dạng notebook.",
      tracks: ["llm"],
    },
    {
      id: "deploy",
      name: "Suy luận trên nhiều phần cứng",
      about:
        "TensorRT trên GPU NVIDIA, phần cứng Intel, chip Rockchip và GPU Denglin.",
      tracks: ["sys"],
    },
    {
      id: "compress",
      name: "Cắt tỉa và lượng tử hóa",
      about:
        "Cắt tỉa model, PTQ và QAT cho YOLOv5, YOLOv7, YOLOv8 và API lượng tử hóa của TensorRT.",
      tracks: ["sys", "dl"],
    },
    {
      id: "training",
      name: "Mẹo huấn luyện",
      about:
        "Đoạn mã dùng lại khi huấn luyện model thị giác: nhiều GPU, lịch learning rate, hàm mất mát, chỉ số đánh giá và chuyển định dạng nhãn.",
      tracks: ["dl", "cv"],
    },
    {
      id: "algorithms",
      name: "Viết lại thuật toán",
      about:
        "Canny, ResNet, ROI Pooling, RANSAC, CBAM và biến đổi Hough tổng quát viết lại từ đầu.",
      tracks: ["cv", "dl"],
    },
  ];

  // Mã|nhóm|đường dẫn trong repo|tên|mô tả.
  const items = `
D001|cv|01. CV/00. Labeling/01. auto_label_with_sam|Auto-labeling with SAM|Tự sinh nhãn phân đoạn cho ảnh bằng Segment Anything.
D002|cv|01. CV/01. OpenCV/01. OpenCV-C++|OpenCV in C++|Bộ ví dụ OpenCV C++ đi kèm một giáo trình lập trình OpenCV.
D003|cv|01. CV/01. OpenCV/02. OpenCV-Python|OpenCV feature matching in Python|Ghép điểm đặc trưng giữa hai ảnh bằng OpenCV Python.
D004|cv|01. CV/02. Object-Detection/02. YOLO-OBB|YOLO-OBB|Phát hiện vật thể với hộp xoay (oriented bounding box) bằng YOLO.
D005|cv|01. CV/04. Object-Tracking/01. ByteTrack|ByteTrack|Theo vết nhiều đối tượng bằng ByteTrack.
D006|cv|01. CV/05. Super-Resolution/Real-ESRGAN|Real-ESRGAN|Phóng to và làm nét ảnh bằng Real-ESRGAN.
D007|cv|01. CV/09. Stereo-Vision/01. SGBM|Stereo matching with SGBM|Tính bản đồ chênh lệch và độ sâu từ cặp ảnh lập thể bằng SGBM.
D008|cv|01. CV/10. KeyPoint-Detection/01. RTMPose|RTMPose|Ước lượng tư thế người bằng RTMPose.
D009|nlp|02. NLP/01. jieba&hanlp|jieba and HanLP|Tách từ và xử lý văn bản tiếng Trung bằng jieba và HanLP.
D010|nlp|02. NLP/03. Seq2Seq|Seq2Seq|Ba notebook tái hiện các bài báo Seq2Seq, encoder–decoder RNN và attention cho dịch máy.
D011|nlp|02. NLP/04. LORA|LoRA and SVD|Giải thích LoRA qua phân rã SVD, kèm notebook cài đặt.
D012|deploy|04. Model-Inference/01. Nvidia/01. docs-with-examples|TensorRT on NVIDIA GPUs|Tài liệu và ví dụ suy luận với TensorRT, trtexec và Triton trên GPU NVIDIA.
D013|deploy|04. Model-Inference/02. Intel|Inference on Intel hardware|Tài liệu và mã suy luận trên phần cứng Intel.
D014|deploy|04. Model-Inference/04. 瑞芯微/01. docs-with-examples|RKNN on Rockchip|Tài liệu RKNN và ví dụ YOLOv5 C++ chạy trên chip Rockchip.
D015|deploy|04. Model-Inference/05. 登临|Denglin GPU inference|Mã suy luận trên GPU của Denglin.
D016|compress|05. Model-Pruning/01. docs-with-examples|Model pruning|Lý thuyết cắt tỉa model và ví dụ với Torch-Pruning.
D017|compress|06. Model-Quantization/02. YOLOv7-Quant|YOLOv7 PTQ and QAT|Lượng tử hóa YOLOv7 sau huấn luyện (PTQ) và trong huấn luyện (QAT).
D018|compress|06. Model-Quantization/03. YOLOv5-Quant|YOLOv5 PTQ and QAT|Lượng tử hóa YOLOv5 bằng PTQ và QAT.
D019|compress|06. Model-Quantization/04. YOLOv8-Quant|YOLOv8 quantization|Lượng tử hóa YOLOv8 bằng QAT trên mã Ultralytics.
D020|compress|06. Model-Quantization/05. TensorRT-Quant-API|TensorRT quantization API|Ví dụ C++ dùng API lượng tử hóa của TensorRT.
D021|training|09. Training/02. Multi-Cards-Trainig|Multi-GPU training|Huấn luyện trên nhiều GPU với PyTorch.
D022|training|09. Training/03. Logging|Training logger|Ghi log trong quá trình huấn luyện.
D023|training|09. Training/04. Python-Timer|Timers|Đo thời gian chạy của mã Python và PyTorch.
D024|training|09. Training/05. Datasets-Split|Dataset splits|Chia tập train và test cho dữ liệu YOLO và siêu phân giải.
D025|training|09. Training/06. Colorstr|Colored console output|In chữ có màu ra terminal khi huấn luyện.
D026|training|09. Training/07. Init-Seeds|Random seeds|Đặt seed để kết quả huấn luyện tái lập được.
D027|training|09. Training/08. argparse|argparse|Đọc tham số dòng lệnh cho script huấn luyện.
D028|training|09. Training/09. Learning-Rate|Learning rate schedules|Lịch learning rate tuyến tính, one-cycle và cosine annealing.
D029|training|09. Training/10. Auto-Increment-directories|Auto-incrementing run folders|Tự tạo thư mục kết quả mới cho mỗi lần chạy.
D030|training|09. Training/11. ModelEMA|Model EMA|Trung bình trượt mũ của trọng số model khi huấn luyện.
D031|training|09. Training/12. EarlyStop|Early stopping|Dừng huấn luyện sớm khi chỉ số không còn cải thiện.
D032|training|09. Training/13. LabelSmoothing|Label smoothing|Làm mềm nhãn để giảm quá khớp khi phân loại.
D033|training|09. Training/14. Loss-Function|Loss functions|Cross-entropy, Focal Loss, QFL, DFL, các loại IoU loss và Triplet Loss.
D034|training|09. Training/15. MuiltiScale|Multi-scale training|Đổi kích thước ảnh đầu vào giữa các batch khi huấn luyện.
D035|training|09. Training/16. Metrics|Detection and tracking metrics|Chỉ số đánh giá cho phát hiện vật thể và theo vết nhiều đối tượng.
D036|training|09. Training/17. Letterbox|Letterbox resizing|Đổi kích thước ảnh giữ nguyên tỉ lệ và thêm viền như YOLO.
D037|training|09. Training/19. Scripts-for-converting-various-annotation-formats|Annotation format converters|Chuyển nhãn COCO và VOC sang YOLO, và nhãn txt sang XML.
D038|training|09. Training/20. print-pretty-model-layers-info|Model layer summary|In bảng thông tin các lớp của model.
D039|training|09. Training/21. Positive-Negative-Samples-Allocation-Strategy|TaskAlignedAssigner|Gán mẫu dương và âm cho phát hiện vật thể bằng TaskAlignedAssigner.
D040|training|09. Training/22. Incorperate-NMS-Into-Model|NMS inside the model|Gắn bước hậu xử lý NMS vào đồ thị model khi xuất.
D041|algorithms|19. Algrithoms-Reimplementation/01. Canny|Canny edge detection|Viết lại bộ phát hiện cạnh Canny.
D042|algorithms|19. Algrithoms-Reimplementation/02. ResNet|ResNet|Viết lại kiến trúc ResNet.
D043|algorithms|19. Algrithoms-Reimplementation/03. ROIPooling|ROI Pooling|Viết lại phép ROI Pooling của Faster R-CNN.
D044|algorithms|19. Algrithoms-Reimplementation/04. RANSAC|RANSAC|Viết lại RANSAC để khớp mô hình khi dữ liệu có ngoại lai.
D045|algorithms|19. Algrithoms-Reimplementation/05. CBAM|CBAM|Viết lại module attention CBAM cho CNN.
D046|algorithms|19. Algrithoms-Reimplementation/06. Generalized-Hough|Generalized Hough transform|Phát hiện đường thẳng và khớp mẫu bằng biến đổi Hough tổng quát.
`
    .trim()
    .split("\n")
    .map((line) => {
      const [id, group, path, name, note] = line.split("|");
      const url = base + path.split("/").map(encodeURIComponent).join("/");
      return { id, group, name, note, meta: path, tags: [], links: [{ kind: "code", url }] };
    });

  return {
    id: "deepfusion",
    order: 6,
    name: "DeepFusion",
    short: "DeepFusion",
    icon: "layers",
    revision: "73120bc",
    updated: "2026-08-10",
    repo,
    groups,
    items,
  };
})());
