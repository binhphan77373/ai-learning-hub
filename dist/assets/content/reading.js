"use strict";

// Mỗi tài liệu theo chặng gồm mã nguồn, mã học phần và việc cần làm khi đọc.
window.AI_READING = {
  stages: {
    "nhap-mon": [
      ["elementsai", "IN01", "Đọc phần giới thiệu khái niệm AI, rồi dùng các ví dụ để phân biệt AI, học máy và tự động hóa."],
      ["mlcrash", "IN02", "Đọc phần mô tả dữ liệu, nhãn và dự đoán, rồi viết phiếu đặt bài toán cho một ví dụ của bạn."],
      ["promptguide", "IN03", "Đọc ví dụ về chỉ dẫn có ngữ cảnh và đầu ra rõ ràng, rồi thử hai cách viết và kiểm chứng từng câu trả lời."],
    ],
    "python-du-lieu-toan": [
      ["python", "PY01", "Ôn hàm, cấu trúc dữ liệu và đọc tệp, rồi viết script nhận một tệp đầu vào."],
      ["pandas", "PY03", "Đọc cách lọc, ghép và nhóm bảng, rồi dùng các thao tác đó để làm sạch dữ liệu."],
      ["mml", "MA01", "Đọc phần vector và ma trận, rồi kiểm tra phép chiếu bằng phép tính tay và notebook."],
    ],
    "machine-learning": [
      ["sklearn", "ML01", "Đọc cách dùng estimator và pipeline, rồi dựng một baseline với tập kiểm thử giữ riêng."],
      ["isl", "ML02", "Đọc phần hồi quy, rồi so kết quả của hai mô hình trên cùng cách chia dữ liệu."],
      ["crossval", "ML04", "Đọc cách chọn sơ đồ chia tập, rồi so kết quả khi chia ngẫu nhiên và khi chia theo nhóm hoặc theo thời gian."],
    ],
    "deep-learning": [
      ["karpathy", "DL01", "Đọc ví dụ tính gradient, rồi đối chiếu gradient giải tích với sai phân hữu hạn."],
      ["torchbasics", "DL02", "Đọc phần tensor, đạo hàm tự động và vòng lặp tối ưu, rồi ghi lại đường cong train và validation."],
      ["attn", "DL05", "Đọc phần scaled dot-product attention, rồi kiểm tra kích thước tensor và tác dụng của mask."],
    ],
    "van-hanh": [
      ["madewithml", "OP01", "Đọc cách tổ chức dự án và quản lý thí nghiệm, rồi ghi lại cấu hình và metric của một lần huấn luyện."],
      ["fastapi", "OP02", "Đọc cách định nghĩa endpoint và schema đầu vào, rồi đưa mô hình sau một API có kiểm thử."],
      ["modelcards", "OP05", "Đọc cấu trúc model card, rồi mô tả dữ liệu đánh giá, giới hạn và trường hợp cần người xem lại."],
    ],
  },
  tracks: {
    intro: ["elementsai", "mlcrash", "promptguide"],
    base: ["mitpy", "pyclasses", "pandas", "duckdb"],
    math: ["essence", "mml", "mitprob", "dlmath"],
    classic: ["cs188", "cs50ai", "cpsat", "z3guide"],
    ml: ["crossval", "isl", "sklearn", "modelcards"],
    dl: ["karpathy", "torchbasics", "udl"],
    cv: ["opencv", "visionnotes", "coco"],
    robot: ["modernrobot", "ros", "navsetup"],
    llm: ["openaiquick", "cs224n", "tokquick"],
    rag: ["ragpaper", "labsimplerag", "qdrant", "beir"],
    agents: ["openfunctionapi", "langgraph", "mcpguide"],
    gen: ["udl", "diffpaper", "clip"],
    rl: ["sutton", "gym", "spin"],
    applied: ["rolling", "tfr", "causal"],
    ops: ["madewithml", "mlflow", "fastapidocs"],
    research: ["uwaterloo", "neurips", "rlmatters"],
    data: ["arrow", "parquet", "dbtinc"],
    sys: ["nsight", "labsdpa", "onnxquant"],
    audio: ["audiofeat", "commonvoiceasr", "whisperpaper"],
    graph: ["cs224w", "sage", "ogb"],
    safety: ["helm", "fairlearn", "ragmetrics"],
    sec: ["atlas", "owaspllm", "nistaml"],
    sci: ["botorch", "gpml", "deepxde"],
    domain: ["monai", "fraudbook", "lifelines"],
  },
};
