"use strict";

// Bản đồ kiến thức theo chuyên ngành.
// Mỗi dòng: chủ đề | mã học phần liên quan (cách nhau bằng dấu cách) | các mục kiến thức (cách nhau bằng dấu chấm phẩy).
window.AI_KNOWLEDGE = (() => {
  const raw = `
@intro
Khái niệm cốt lõi|IN01|Định nghĩa AI và tác tử thông minh; AI hẹp, AI tổng quát (AGI) và siêu trí tuệ; AI ký hiệu và AI kết nối; Học máy, học sâu và AI tạo sinh; Mô hình nền tảng (foundation model); Huấn luyện và suy luận; Phép thử Turing và lập luận căn phòng Trung Hoa
Lịch sử và xu hướng|IN01|Hội thảo Dartmouth 1956; Perceptron và mùa đông AI thứ nhất; Hệ chuyên gia và mùa đông AI thứ hai; Học thống kê, SVM và boosting; ImageNet và AlexNet (2012); AlphaGo (2016); Transformer (2017); GPT, ChatGPT và làn sóng LLM; Mô hình suy luận và AI agent; Quy luật scaling và chi phí tính toán
Các kiểu học|IN02|Học có giám sát; Học không giám sát; Học bán giám sát; Học tự giám sát; Học tăng cường; Học chuyển giao; Học trực tuyến và học liên tục; Few-shot và zero-shot
Vòng đời một dự án AI|IN02|Xác định bài toán và giá trị; Kiểm tra khi nào không cần AI; Thu thập và gán nhãn dữ liệu; Chọn metric và baseline; Huấn luyện và đánh giá; Triển khai và giám sát; Thu phản hồi và cải tiến
Dùng công cụ AI|IN03|Viết prompt rõ mục tiêu và định dạng; Cung cấp ngữ cảnh và ví dụ; Ảo giác và cách kiểm chứng; Yêu cầu trích nguồn; Bảo vệ dữ liệu khi dùng dịch vụ AI; Bản quyền và giấy phép nội dung sinh ra; Trợ lý lập trình
Đạo đức và tác động xã hội|IN04|Thiên lệch và công bằng; Quyền riêng tư và giám sát; Minh bạch và khả năng giải thích; Trách nhiệm giải trình; Tác động tới việc làm; Thông tin sai lệch và deepfake; Tiêu thụ năng lượng; Nguyên tắc của OECD và UNESCO
Nghề nghiệp trong AI|IN05|Data analyst và data scientist; ML engineer và MLOps engineer; AI engineer (ứng dụng LLM); Research scientist và research engineer; Computer vision và robotics perception engineer; Data engineer; AI product manager; Portfolio, GitHub và phỏng vấn
Đọc báo cáo đánh giá mô hình|IN06|Mục đích và phạm vi sử dụng; Mẫu số của từng tỷ lệ lỗi; Chênh lệch chất lượng theo nhóm; Các trường hợp cần người xem lại
Ước lượng giá trị và chi phí sai của một tác vụ AI|IN07|Đối chứng thủ công và quy tắc; Chi phí sai theo mức ảnh hưởng; Ngưỡng quyết định thử nghiệm
Giải thích khả năng và giới hạn của AI cho người dùng|IN08|Hướng dẫn cần nói rõ hệ thống lấy thông tin từ đâu và dữ liệu được cập nhật khi nào; Một ví dụ ngoài phạm vi giúp người đọc nhận ra lúc cần tự tra nguồn; Tình huống kiểm tra nên khác câu đã dùng để hướng dẫn; Đánh giá riêng khả năng dự đoán hành vi và chọn cách xử lý
Viết quy tắc gán nhãn cho trường hợp mơ hồ|IN09|Nhãn cần phản ánh quyết định mà hệ thống sẽ hỗ trợ; Ví dụ ở ranh giới giúp người gán nhãn áp dụng quy tắc nhất quán; Nhãn cần xem lại hữu ích khi thông tin chưa đủ; Bất đồng nên đi kèm lý do để xác định quy tắc cần sửa
Đọc chỉ số phân loại khi sự kiện hiếm|IN10|Tỷ lệ nền cho biết sự kiện xuất hiện bao nhiêu trong toàn bộ dữ liệu; Precision tính trên các trường hợp hệ thống đã cảnh báo; Recall tính trên các trường hợp thật sự dương tính; Khi sự kiện hiếm, cảnh báo giả có thể chiếm phần lớn số cảnh báo
@base
Python cốt lõi|PY01|Kiểu dữ liệu và cấu trúc điều khiển; List, dict, set, tuple; Hàm, *args, **kwargs và closure; Decorator và context manager; Lớp, kế thừa và dataclass; Iterator và generator; Xử lý ngoại lệ; Type hint; Đọc ghi file, JSON và CSV
Python cho hệ thống AI|PY05 PY08|Module và package; asyncio; Threading, multiprocessing và GIL; Quản lý bộ nhớ; Profiling với cProfile; Logging; Cấu hình bằng file và biến môi trường; pyproject.toml và đóng gói
Công cụ lập trình|PY02 PY07|Terminal và Bash; Git: commit, branch, merge, rebase, pull request; SSH, tmux và cron; Quản lý môi trường với uv hoặc Conda; Ruff và pre-commit; Docker cơ bản; Jupyter và VS Code
Tính toán khoa học|PY03|NumPy: ndarray, indexing, broadcasting, vector hóa; pandas: DataFrame, groupby, merge, pivot; Dữ liệu thời gian; Giá trị thiếu và trùng; Polars; Matplotlib và Seaborn; Phân tích khám phá (EDA)
SQL và cơ sở dữ liệu|PY04|SELECT, WHERE, JOIN, GROUP BY; Window function; CTE và subquery; Index và EXPLAIN; Transaction; DuckDB, SQLite và PostgreSQL; NoSQL và key-value store; Định dạng Parquet
Cấu trúc dữ liệu và thuật toán|PY06|Mảng, hash map, stack, queue, heap; Danh sách liên kết; Cây, cây nhị phân tìm kiếm, trie; Đồ thị, BFS và DFS; Sắp xếp và tìm kiếm nhị phân; Đệ quy và quy hoạch động; Độ phức tạp Big-O
Kỹ thuật phần mềm|PY05|Kiểm thử với pytest, fixture và mock; CI với GitHub Actions; Thiết kế module và tách lớp; Xử lý lỗi và retry; Code review; Tài liệu README và docstring; Semantic versioning
Web, API và mạng|PY08|HTTP, REST và mã trạng thái; JSON và schema; Xác thực bằng API key, OAuth và JWT; WebSocket và Server-Sent Events; Rate limit và backoff; FastAPI; Gọi dịch vụ AI qua API
Đóng gói và cài thử chương trình Python|PY09|Khai báo phụ thuộc và entry point; Wheel và bản phân phối mã nguồn; Kiểm thử ngoài thư mục dự án
Kiểm thử theo thuộc tính với Hypothesis|PY10|Bất biến và chiến lược sinh dữ liệu; Phản ví dụ tối giản; Kết hợp kiểm thử thuộc tính và ví dụ cố định
Xử lý tệp CSV lớn theo lô với pandas|PY11|Chọn cột khi đọc giúp giảm bộ nhớ cho dữ liệu nạp; Trung bình toàn nhóm cần tổng và số giá trị hợp lệ qua các lô; Trạng thái tổng hợp vẫn tăng khi số nhóm tăng; Đo bộ nhớ đỉnh riêng cho từng cấu hình để tránh ảnh hưởng từ lần chạy trước
Tái lập nhiều luồng ngẫu nhiên với NumPy|PY12|Generator có trạng thái thay đổi sau mỗi lần rút; SeedSequence có thể sinh các luồng con độc lập với xác suất cao; Ánh xạ seed theo tác vụ giữ kết quả ổn định khi lịch chạy worker thay đổi; Muốn tái lập cần lưu cấu hình và môi trường có liên quan cùng seed
Kiểm tra dữ liệu JSONL bằng JSON Schema|PY13|JSONL cho phép đọc từng bản ghi mà không tải cả tệp; JSON hợp lệ về cú pháp vẫn có thể sai hợp đồng dữ liệu; Trường bắt buộc và null là hai điều kiện cần khai báo rõ; Số dòng và đường dẫn lỗi giúp sửa dữ liệu tại nguồn
@math
Đại số tuyến tính|MA01|Vector, ma trận và phép nhân; Không gian vector, cơ sở và hạng; Định thức và ma trận nghịch đảo; Trị riêng và vector riêng; Phân rã SVD; Phép chiếu và least squares; Chuẩn vector và ma trận; Ma trận đối xứng xác định dương; Tensor
Giải tích|MA03|Giới hạn và đạo hàm; Đạo hàm riêng và gradient; Chain rule; Jacobian và Hessian; Khai triển Taylor; Giải tích ma trận; Tích phân cơ bản
Xác suất|MA02|Không gian xác suất và biến cố; Biến ngẫu nhiên rời rạc và liên tục; Phân phối Bernoulli, nhị thức, Poisson, Gaussian; Kỳ vọng, phương sai và hiệp phương sai; Xác suất có điều kiện và định lý Bayes; Độc lập có điều kiện; Luật số lớn và định lý giới hạn trung tâm; Gaussian nhiều chiều
Thống kê|MA02 MA09|Ước lượng hợp lý cực đại (MLE) và MAP; Độ chệch và phương sai của ước lượng; Khoảng tin cậy; Kiểm định giả thuyết và p-value; Bootstrap; Suy luận trong hồi quy; So sánh nhiều lần; Suy luận Bayes
Tối ưu|MA03 MA06|Gradient descent, SGD và momentum; Adam và các biến thể; Tối ưu lồi; Nhân tử Lagrange và điều kiện KKT; Đối ngẫu; Phương pháp Newton và quasi-Newton; Tối ưu có ràng buộc; Tối ưu không lồi
Lý thuyết thông tin|MA04|Entropy; Cross-entropy; KL divergence; Mutual information; Perplexity; Nén và mã hóa
Tính toán số|MA05|Số dấu phẩy động và sai số làm tròn; Số điều kiện của bài toán; Log-sum-exp và softmax ổn định; Phân rã LU, QR và Cholesky; Kiểm tra gradient bằng sai phân
Toán rời rạc và lý thuyết học|MA07 MA08|Logic và chứng minh; Quy nạp; Tổ hợp; Lý thuyết đồ thị; ERM và PAC learning; VC dimension; Bias–variance; Giới hạn tổng quát hóa
Ma trận thưa và giải hệ tuyến tính lặp|MA10|Lưu trữ ma trận CSR; Conjugate gradient cho hệ đối xứng xác định dương; Phần dư tương đối và kiểm tra hội tụ
SVD ngẫu nhiên và xấp xỉ hạng thấp|MA11|Phép chiếu sang không gian con ngẫu nhiên; Phổ kỳ dị và sai số xấp xỉ; Đánh đổi giữa số lượt nhân ma trận và độ chính xác
Vi phân tự động với tích Jacobian–vector|MA12|JVP truyền một hướng nhiễu từ đầu vào sang đầu ra; VJP truyền trọng số của đầu ra về không gian đầu vào; Có thể tính từng tích mà không dựng cả Jacobian; Bước sai phân quá nhỏ có thể làm sai số làm tròn lấn át
Ước lượng xác suất hiếm bằng lấy mẫu theo tầm quan trọng|MA13|Lấy mẫu trực tiếp có thể không gặp sự kiện hiếm trong ngân sách nhỏ; Trọng số là mật độ đích chia cho mật độ đề xuất tại điểm đã lấy; Đề xuất phải bao phủ nơi hàm tích phân có đóng góp; Chất lượng đề xuất ảnh hưởng đến phương sai của ước lượng
Ước lượng hiệp phương sai ổn định khi số chiều lớn|MA14|Hiệp phương sai mẫu sau khi trừ trung bình có hạng tối đa bằng số mẫu trừ một; Shrinkage kéo ước lượng về một ma trận đích có cấu trúc đơn giản; Ledoit–Wolf ước lượng cường độ shrinkage từ dữ liệu; Số điều kiện và log-likelihood giữ riêng trả lời hai câu hỏi khác nhau
@classic
Tìm kiếm|AI01|Biểu diễn không gian trạng thái; BFS, DFS và uniform-cost search; A* và heuristic chấp nhận được; Tìm kiếm cục bộ: hill climbing, simulated annealing, beam search; Tìm kiếm đối kháng: minimax và alpha-beta
Ràng buộc và tổ hợp|AI02 AI05|Bài toán thỏa mãn ràng buộc (CSP); Backtracking và forward checking; Arc consistency; Constraint programming với CP-SAT; SAT và SMT solver; Lập lịch
Logic và tri thức|AI02 AI09|Logic mệnh đề; Logic vị từ bậc nhất; Suy diễn, hợp giải và unification; Suy diễn tiến và lùi; Ontology và cơ sở tri thức; Lập trình logic với Prolog; Logic mờ; Hệ chuyên gia
Lập kế hoạch tự động|AI06|STRIPS; PDDL; Lập kế hoạch tiến và lùi; Heuristic lập kế hoạch; Lập kế hoạch phân cấp (HTN); Lập kế hoạch khi bất định
Suy luận xác suất|AI03 AI04|Bayesian network; Markov random field; HMM và thuật toán Viterbi; Suy luận chính xác bằng variable elimination; MCMC: Metropolis–Hastings và Gibbs; Suy luận biến phân và ELBO
Trò chơi và đa tác tử|AI08 RL06|Trò chơi dạng chuẩn và dạng mở rộng; Cân bằng Nash; Đấu giá và thiết kế cơ chế; Counterfactual regret minimization; Monte Carlo tree search; Hệ đa tác tử
Tối ưu không cần gradient|AI07|Thuật toán di truyền; Tiến hóa vi phân; CMA-ES; Tối ưu bầy đàn (PSO); Tối ưu đa mục tiêu và Pareto front; NSGA-II
Neuro-symbolic|AI10|Kết hợp mạng nơ-ron với logic; Lập trình logic xác suất; Ràng buộc ký hiệu trong học sâu; Suy luận có thể giải thích
Giải ràng buộc SAT và SMT|AI11|Khả thỏa mệnh đề; SMT với số nguyên; Kiểm tra nghiệm bằng liệt kê; Nhóm ràng buộc gây vô nghiệm
Tìm đường gia tăng với Lifelong Planning A*|AI12|Chi phí cạnh thay đổi theo lượt; Trạng thái nhất quán và hàng đợi ưu tiên; Đo phần việc được tái sử dụng
Lập kế hoạch khi chỉ quan sát được một phần trạng thái|AI13|Niềm tin là phân phối trên các trạng thái ẩn; Quan sát mới có thể thay đổi hành động tối ưu dù trạng thái vật lý giữ nguyên; Giá trị của thông tin phụ thuộc vào phần thưởng kỳ vọng sau khi ra quyết định và chi phí đo; Cây quyết định nhỏ cho phép đối chiếu chính sách bằng liệt kê
Xếp lịch sản xuất với CP-SAT và ràng buộc dùng chung máy|AI14|Các công đoạn cùng đơn phải tuân theo thứ tự định trước; Hai công đoạn không dùng được cùng máy tại cùng thời điểm; Makespan là thời điểm hoàn thành đơn cuối cùng; Trạng thái khả thi và trạng thái tối ưu cho hai mức bảo đảm khác nhau
Lập đường đi tránh xung đột cho nhiều robot trên lưới|AI15|Đường ngắn nhất riêng lẻ có thể xung đột khi chạy cùng lúc; Trùng ô và đổi chỗ trên một cạnh là hai loại xung đột khác nhau; CBS tách nhánh bằng ràng buộc để giải từng xung đột; Tối ưu tổng thời gian tới đích có thể cho lịch khác tối ưu thời điểm hoàn thành cuối
@ml
Học có giám sát|ML02 ML03 ML07|Hồi quy tuyến tính và logistic; Ridge, Lasso và Elastic Net; kNN; Naive Bayes; SVM và kernel; Cây quyết định; Random Forest; Gradient boosting: XGBoost, LightGBM, CatBoost; Stacking và ensemble
Học không giám sát|ML05 ML15|K-means; DBSCAN và HDBSCAN; Gaussian mixture và thuật toán EM; Clustering phân cấp; PCA; t-SNE và UMAP; Phát hiện bất thường: isolation forest, one-class SVM
Thiết kế dữ liệu và đánh giá|ML01 ML04 ML08|Train, validation và test; Cross-validation theo nhóm và thời gian; Data leakage; Accuracy, precision, recall, F1; ROC-AUC và PR-AUC; MAE, RMSE, MAPE; Mất cân bằng lớp; Chọn ngưỡng quyết định
Kỹ thuật đặc trưng|ML04|Mã hóa biến phân loại; Chuẩn hóa và scaling; Xử lý giá trị thiếu; Đặc trưng thời gian và văn bản; Chọn đặc trưng; Pipeline và ColumnTransformer
Tối ưu siêu tham số|ML11|Grid search và random search; Tối ưu Bayes với TPE; Early stopping và Hyperband; Nested cross-validation; AutoML
Diễn giải mô hình|ML06 ML12|Feature importance và permutation importance; PDP và ICE; SHAP; LIME; Counterfactual; Phân tích lỗi theo lát cắt
Bất định và độ tin cậy|ML09 ML13 ML16|Calibration; Conformal prediction; Mô hình Bayes; Gaussian process; Dịch chuyển phân phối; Từ chối dự đoán khi không chắc
Ít nhãn và nhãn nhiễu|ML10|Semi-supervised learning; Active learning; Weak supervision; Nhãn nhiễu và confident learning; Tăng cường dữ liệu bảng
Dữ liệu thay đổi theo thời gian|ML14|Online learning; Concept drift và phát hiện drift; Catastrophic forgetting; Học liên tục
Baselines cho dữ liệu có thời điểm|ML02 ML04 ML08|Chốt thời điểm dự đoán trước khi chọn đặc trưng; Tính nhóm thống kê từ train rồi áp dụng lên test; Kiểm tra đơn vị và biến đổi nhãn; So báo cáo lỗi theo nhóm bên cạnh sai số tổng
Học với lớp hiếm và chọn ngưỡng|ML17|Tỷ lệ lớp và precision; Class weight và resampling trong fold; Average precision và ngưỡng quyết định
Xử lý dữ liệu thiếu trong pipeline ML|ML18|Cơ chế dữ liệu thiếu; Điền giá trị và thêm chỉ báo thiếu; Đánh giá khi tỷ lệ thiếu thay đổi
Hồi quy phân vị và khoảng dự báo|ML19|Phân vị có điều kiện và pinball loss; Độ phủ theo nhóm; Độ rộng khoảng và phân vị giao nhau
Kiểm tra ràng buộc đơn điệu với mô hình cây|ML20|Đơn điệu là tính chất của dự đoán khi chỉ thay đổi một đặc trưng; Dấu ràng buộc cần bám vào giả định miền áp dụng; Cặp dự đoán bằng nhau thỏa ràng buộc không giảm; MAE tổng hợp có thể che sai số ở vùng ít mẫu
Huấn luyện stacking bằng dự đoán ngoài fold|ML21|Mỗi dự đoán ngoài fold đến từ mô hình chưa nhìn thấy dòng tương ứng; Tiền xử lý dùng thống kê dữ liệu cần học riêng trong từng fold; Tầng hai học cách kết hợp dự đoán của các mô hình cơ sở; Trung bình xác suất là baseline để kiểm tra giá trị bổ sung của stacking
Chọn ngưỡng cho mô hình phân loại đa nhãn|ML22|Một bản ghi có thể mang nhiều nhãn cùng lúc; Micro-F1 gộp các số đếm trước khi tính; Macro-F1 cho từng nhãn trọng số bằng nhau; Exact match chỉ tính đúng khi cả tập nhãn được dự đoán đúng
@dl
Mạng nơ-ron cơ bản|DL01|Perceptron và MLP; Hàm kích hoạt: ReLU, GELU, sigmoid; Hàm mất mát; Backpropagation và autodiff; Định lý xấp xỉ phổ quát
Huấn luyện|DL02 DL03|Optimizer: SGD, momentum, Adam, AdamW; Lịch learning rate và warmup; Khởi tạo trọng số; BatchNorm, LayerNorm, RMSNorm; Dropout và weight decay; Data augmentation; Gradient clipping; Mixed precision
Kiến trúc|DL04 DL05 DL09|CNN và ResNet; RNN, LSTM, GRU; Attention và Transformer; Vision Transformer; State space model và Mamba; Mixture of experts; Graph neural network; U-Net
Học biểu diễn|DL08 DL11|Transfer learning; Self-supervised learning; Contrastive learning; Masked autoencoder; Embedding; Few-shot và meta-learning
Mô hình sinh|GE01 GE02|Autoencoder và VAE; GAN; Mô hình tự hồi quy; Diffusion; Flow matching
Hiệu năng huấn luyện|DL06 DL07 DL13|Profiling; Gradient accumulation; Activation checkpointing; Data parallel (DDP); FSDP và ZeRO; Tensor và pipeline parallelism; Huấn luyện nhiều node
Nén mô hình|DL10|Knowledge distillation; Pruning; Quantization; Phân rã hạng thấp
Lý thuyết và tính chất|DL12|Inductive bias; Tính bất biến và đẳng biến; Geometric deep learning; Scaling law; Double descent
Framework|DL02|PyTorch; JAX; TensorFlow và Keras; Hugging Face Transformers; PyTorch Lightning
Khôi phục huấn luyện từ checkpoint|DL14|Checkpoint trạng thái huấn luyện; RNG và thứ tự batch; Kiểm thử nối tiếp ở ranh giới epoch
Chẩn đoán lỗi huấn luyện mạng nơ-ron|DL15|Đối chiếu dữ liệu đầu vào và nhãn; Theo dõi gradient và loss; Tái chạy sau khi sửa lỗi
BatchNorm và tính nhất quán khi suy luận|DL16|Thống kê batch và thống kê tích lũy; Chế độ train và eval; Đối chiếu đầu ra khi đổi thành phần batch
Kiểm thử gradient của toán tử PyTorch tự viết|DL17|Backward phải trả gradient có shape tương thích với đầu vào; Broadcasting ở lượt tiến có thể đòi hỏi cộng gradient theo chiều được mở rộng; Sai phân kiểm tra gradient cục bộ và nhạy với độ chính xác của kiểu dữ liệu; Điểm không khả vi cần ca kiểm tra riêng theo quy ước của toán tử
Đánh giá mô hình bằng trung bình trượt trọng số EMA|DL18|EMA ưu tiên trọng số mới hơn theo hệ số decay; Cùng decay với nhịp cập nhật khác sẽ tạo cửa sổ làm mượt khác; Trọng số EMA có thể phản ứng chậm khi quá trình huấn luyện đổi nhanh; Đánh giá cần dùng cùng split và chế độ suy luận cho các bản trọng số
Kiểm tra gradient accumulation khi số token mỗi lô khác nhau|DL19|Một bước cập nhật có thể gộp gradient của nhiều microbatch; Khi số token hợp lệ khác nhau, trung bình của các trung bình có thể đổi trọng số từng token; Mẫu số cần lấy từ cả nhóm tích lũy hiện tại; Cập nhật optimizer và scheduler cần theo đúng nhịp bước đã chọn
@cv
Xử lý ảnh|CV01|Không gian màu; Lọc và làm mờ; Phát hiện biên Canny; Morphology; Histogram và cân bằng; Biến đổi hình học; Đặc trưng cục bộ SIFT và ORB; So khớp đặc trưng
Phân loại và đặc trưng|CV02 CV12|CNN, ResNet và EfficientNet; Vision Transformer; Transfer learning; Augmentation; Đặc trưng tự giám sát DINOv2; CLIP và zero-shot
Phát hiện vật thể|CV03|Hai giai đoạn: Faster R-CNN; Một giai đoạn: YOLO, SSD, RetinaNet; DETR; Anchor và NMS; IoU và mAP; Phát hiện từ vựng mở
Phân vùng|CV04|Semantic segmentation: U-Net, DeepLab; Instance segmentation: Mask R-CNN; Panoptic segmentation; Segment Anything; Dice và mIoU
Video và chuyển động|CV05 CV13|Optical flow; Theo dõi đa đối tượng: SORT, DeepSORT, ByteTrack; Ước lượng tư thế người; Nhận dạng hành động; Video transformer
Hình học camera và hiệu chuẩn|CV06 CV14|Mô hình camera pinhole; Intrinsic và extrinsic; Méo ảnh radial, tangential và fisheye; Homography; Hình học epipolar; PnP; Stereo và rectification; SfM và bundle adjustment
Thị giác 3D|CV10 CV11 CV15 CV16|Ước lượng độ sâu từ stereo và từ một ảnh; Point cloud và đăng ký ICP; Open3D và PCL; NeRF; Gaussian splatting; Phát hiện vật thể 3D từ LiDAR; Biểu diễn BEV
Tài liệu và OCR|CV09|Phát hiện vùng chữ; Nhận dạng ký tự (OCR); Phân tích bố cục; Trích xuất trường; Mô hình tài liệu đa phương thức
Dữ liệu, đánh giá và triển khai|CV07 CV08|Quy tắc gán nhãn; Định dạng COCO; Đánh giá theo lát cắt; Xuất ONNX; TensorRT; Lượng tử hóa; Triển khai trên edge
Bằng chứng và chuẩn hóa trong OCR|CV09 CV17|Gắn mỗi trường với vùng ảnh hoặc đoạn chữ; Phân biệt trường thiếu và trường chưa chắc; Chuẩn hóa đơn vị tiền theo dữ liệu gán nhãn; Đo tỷ lệ điền nhầm trường trống và chất lượng theo bố cục chưa thấy
Ước lượng tư thế người từ ảnh 2D|CV18|Khớp và cờ khả kiến; OKS và keypoint AP; Lỗi phát hiện người và lỗi định vị khớp
Đánh giá theo dõi đa đối tượng bằng HOTA và IDF1|CV19|Tách lỗi phát hiện khỏi lỗi gán ID; Cấu hình chấm HOTA và IDF1; Phân tích đoạn che khuất
Phân đoạn vật thể qua che khuất trong video với SAM 2|CV20|Bộ nhớ video dùng thông tin các khung đã xử lý để truyền mặt nạ; Vật thể xuất hiện lại có thể bị nhầm với vật khác; Một khung được sửa trực tiếp cần được ghi riêng khi đo chất lượng lan truyền; Ghi số prompt để diễn giải cải thiện đổi lấy công sức hiệu chỉnh
Căn chỉnh ảnh mặt phẳng với homography và RANSAC|CV21|Homography mô tả ánh xạ phối cảnh giữa hai ảnh của một mặt phẳng; Ước lượng cần ít nhất bốn cặp điểm có cấu hình không suy biến; RANSAC tìm tập khớp phù hợp với một mô hình trong dữ liệu có ngoại lai; Các vật thể ngoài mặt phẳng tham chiếu có thể bị lệch sau khi warp
Phát hiện vật thể nhỏ bằng cách chia ảnh thành vùng chồng lấn|CV22|Chia tile có thể giữ vật thể nhỏ ở độ phân giải tốt hơn; Overlap giúp quan sát vật thể nằm sát biên; Hộp cần đổi về cùng hệ tọa độ trước khi gộp; Tăng số tile có thể tăng chi phí xử lý ngay cả khi chất lượng cao hơn
@robot
Toán, động học và điều khiển|RB01 RB02|SE(2), SE(3) và quaternion; Forward và inverse kinematics; Jacobian; Động lực học; Điều khiển PID; LQR và MPC; Sinh và nội suy quỹ đạo
Middleware ROS 2|RB03 RB09 RB16|Node, topic, service và action; DDS và QoS; tf2 và URDF; Launch và parameter; Executor và callback group; Lifecycle node; Composition và zero-copy; ros2_control; rosbag2; Bản phân phối Humble và Jazzy (LTS), Foxy đã hết hỗ trợ
Hiệu chuẩn camera|CV14 RB13|Hiểu intrinsic, extrinsic và méo ảnh; Hiệu chuẩn intrinsic; Hiệu chuẩn extrinsic; Hiệu chuẩn stereo; Hiệu chuẩn LiDAR–camera; Hiệu chuẩn nhiều camera; Hiệu chuẩn camera độ sâu; Hiệu chuẩn hand–eye: eye-in-hand và eye-to-hand
Hợp nhất cảm biến|RB08 RB14|Camera, LiDAR, IMU và radar; Đồng bộ thời gian và bù độ trễ; Kalman filter, EKF, UKF; Particle filter; Visual-inertial odometry; LiDAR-inertial odometry; Factor graph với GTSAM; Hợp nhất sớm, muộn và trên BEV
Nhận thức 2D|RB05 CV03 CV04 CV05|Phát hiện vật thể; Phân vùng; Theo dõi vật thể; Ước lượng pose vật thể; Nhận dạng từ vựng mở
Nhận thức 3D|CV10 CV11 CV15 CV16|Ước lượng độ sâu; Tái dựng 3D; Xử lý point cloud với Open3D và PCL; Phát hiện vật thể 3D; Occupancy và BEV
Định vị và bản đồ|RB04|Odometry; SLAM bằng LiDAR và camera; Occupancy grid; Định vị trên bản đồ (AMCL); Loop closure
Lập kế hoạch và thao tác|RB04 RB06 RB10|Global và local planner; Nav2; RRT và PRM; Tối ưu quỹ đạo; MoveIt 2; Lập kế hoạch gắp và kiểm tra va chạm
Triển khai edge và tăng tốc suy luận|CV07 SY09 RB15|TensorRT; ONNX Runtime; NVIDIA Isaac ROS; Jetson; Ngân sách độ trễ; Truyền dữ liệu zero-copy
Bộ não robot|RB07 RB17|LLM lập kế hoạch nhiệm vụ; VLM nhận dạng và grounding; Vision-language-action (VLA); Imitation learning; Sim-to-real
Mô phỏng|RB03 RB12 RB15|Gazebo; Isaac Sim; MuJoCo; Domain randomization; Digital twin
Kiểm tra nhất quán bộ lọc định vị|RB08 RB14|Giữ seed và ground truth chung cho EKF và dead reckoning; So lỗi trong đoạn mất phép đo; Kiểm tra giả định nhiễu trước khi chỉnh tham số; Kiểm tra độ nhạy khi có độ trễ hoặc sai frame
Điều phối điều hướng bằng behavior tree|RB18|Sequence và fallback; Trạng thái ROS 2 action; Giới hạn phục hồi và hủy mục tiêu
Phát lại dữ liệu ROS 2 cho kiểm thử hồi quy|RB19|Ghi và phát lại tập topic cố định; Đồng hồ mô phỏng và timestamp; Kiểm tra QoS và số lượng thông điệp
Tra cứu phép biến đổi ROS 2 theo thời điểm cảm biến|RB20|Timestamp của phép đo gắn với hệ tọa độ tại lúc lấy mẫu; Phép biến đổi mới nhất có thể gây sai lệch khi frame đang di chuyển; tf2 cần lịch sử phù hợp để truy vấn một thời điểm trong quá khứ; Tách lỗi thiếu lịch sử khỏi lỗi chọn nhầm frame hoặc nguồn thời gian
Điều chỉnh khoảng nhìn trước của bộ bám đường Pure Pursuit|RB21|Bộ bám chọn một điểm nằm phía trước trên đường tham chiếu; Vị trí tương đối của điểm nhìn trước quyết định độ cong yêu cầu; Khoảng nhìn lớn có thể làm robot cắt cua và khoảng quá ngắn có thể sinh dao động; Sai số ngang cần đo cùng giới hạn tốc độ và lệnh quay
Kiểm tra độ nhất quán của bộ lọc Kalman bằng NIS|RB22|Innovation là chênh lệch giữa phép đo và dự đoán phép đo; NIS chuẩn hóa độ lớn sai khác theo hiệp phương sai dự đoán; Mốc chi bình phương dựa vào giả định tuyến tính Gaussian và cấu hình nhất quán; NIS có thể tính từ luồng đo còn RMSE cần trạng thái tham chiếu
@llm
NLP nền tảng|LM01 LM10|Tokenization: BPE, WordPiece, SentencePiece; Mô hình n-gram; Word embedding: word2vec, GloVe; Gán nhãn chuỗi và NER; Phân tích cú pháp; Xử lý tiếng Việt: tách từ, dấu và Unicode
Kiến trúc Transformer|LM02 LM09|Self-attention và multi-head attention; Positional encoding và RoPE; Encoder, decoder và encoder–decoder; GQA và MQA; KV cache; Mixture of experts; Ngữ cảnh dài
Huấn luyện mô hình|LM05 LM13|Pretraining và causal language modeling; Tuyển chọn, lọc và loại trùng dữ liệu; Scaling law; Supervised fine-tuning; RLHF, DPO và GRPO; Dữ liệu tổng hợp và chưng cất
Tinh chỉnh hiệu quả|LM04|Full fine-tuning; LoRA và QLoRA; PEFT; Instruction tuning; Tránh quên kiến thức cũ
Dùng LLM trong ứng dụng|LM03 LM12|Prompting và few-shot; Structured output và JSON schema; Function calling; Chain-of-thought; Mô hình suy luận và test-time compute; Context engineering
Đánh giá|LM06 LM07 LM11|Benchmark tổng quát; Perplexity; LLM-as-judge; BLEU, ROUGE và COMET; Đánh giá tiếng Việt; Nhiễm bẩn benchmark
Suy luận và triển khai|LM06 LM14|Decoding: greedy, beam search, sampling, top-p; Lượng tử hóa: GPTQ, AWQ, GGUF; vLLM và llama.cpp; Speculative decoding; Chi phí và độ trễ
Ứng dụng NLP|LM11 LM15|Dịch máy; Tóm tắt; Hỏi đáp; Trích xuất thông tin; Sinh mã và agent lập trình
Tích hợp API mô hình|LM16|OpenAI Responses, Claude Messages và Gemini API; Ollama và vLLM cục bộ; API key qua biến môi trường; Model ID, đầu vào và lịch sử hội thoại; Streaming qua SSE hoặc NDJSON; Timeout và retry có giới hạn; Lượng token, chi phí và độ trễ
Chat template và lịch sử hội thoại|LM17|Token điều khiển và vai trò; Đếm token sau khi áp template; Cắt theo lượt và tách lịch sử theo phiên
Gọi LLM với ảnh và văn bản|LM18|Truyền ảnh trong request; Kiểm tra kiểu tệp và kích thước; Độ đúng và độ trễ theo chất lượng ảnh
Giải mã theo ngữ pháp và kiểm tra ngữ nghĩa|LM19|Ràng buộc token bằng grammar; Phần JSON Schema backend hỗ trợ; Đánh giá cấu trúc và giá trị độc lập
Chọn ví dụ few-shot theo độ liên quan và ngân sách token|LM20|Ví dụ few-shot mô tả cả tác vụ và định dạng đầu ra; Độ tương tự từ vựng có thể bỏ sót sự khác biệt về loại trường; Sắp lại cùng các ví dụ giúp đo ảnh hưởng của thứ tự; Tách nguồn văn bản giúp ngăn các biến thể gần trùng lọt qua split
Kiểm thử tokenizer trên văn bản đa ngôn ngữ|LM21|Mức phân mảnh phụ thuộc ngữ liệu, kích thước từ vựng và thuật toán; Unicode có thể biểu diễn cùng ký tự nhìn thấy theo nhiều cách; Tokenizer có thể thay đổi chuỗi theo quy tắc chuẩn hóa đã cấu hình; Chênh lệch độ dài token giữa hai tập cũng có thể do miền văn bản
Chọn tầng mô hình theo chất lượng và ngân sách suy luận|LM22|Cascade thử tầng rẻ trước và chuyển tầng theo tín hiệu đã định; Đầu ra qua kiểm tra định dạng vẫn có thể sai nội dung; Lượt chuyển tầng tích lũy chi phí và độ trễ của hai lần gọi; Báo hiệu quả theo nhóm để thấy đầu vào nào thường bị chuyển tầng
@rag
Truy hồi|RA01 RA02 RA06|BM25 và TF-IDF; Dense retrieval; Hybrid search và RRF; Reranking bằng cross-encoder; Viết lại và mở rộng truy vấn
Embedding|RA08|Sentence embedding; Huấn luyện contrastive; Hard negative; Late interaction (ColBERT); Đánh giá bằng MTEB
Lập chỉ mục|RA01 RA05|Chunking theo cấu trúc; Metadata; Vector database: FAISS, Qdrant, pgvector; ANN: HNSW, IVF, PQ; Cập nhật và xóa tài liệu
Sinh có căn cứ|RA03 RA07|Prompt grounding; Trích dẫn tới đoạn nguồn; Từ chối khi thiếu bằng chứng; Contextual retrieval; Truy hồi đoạn cha
RAG nâng cao|RA09 GR05|Agentic RAG; Truy hồi nhiều bước; GraphRAG; Self-RAG; Định tuyến nguồn dữ liệu
Đánh giá|RA04|Recall@k, nDCG và MRR; Faithfulness; Độ đúng trích dẫn; Ragas; Độ trễ và chi phí
Vận hành|RA05|Pipeline nạp dữ liệu; Phân quyền truy cập theo người dùng; Phiên bản tài liệu; Giám sát chất lượng
Đánh giá theo từng tầng truy hồi|RA02 RA04 RA06 RA07|Recall ứng viên đặt giới hạn cho reranker; Cố định candidate set khi đo hiệu ứng reranking; Ánh xạ chunk và đoạn cha về cùng ID bằng chứng; Đo chi phí nạp lại chỉ mục tách khỏi độ trễ truy vấn
Benchmark chỉ mục vector có lọc|RA10|Exact top-k làm tham chiếu; HNSW và độ chọn lọc của bộ lọc; Đo recall, p95 và kích thước chỉ mục
Truy hồi tài liệu Việt–Anh|RA11|Truy vấn và tài liệu khác ngôn ngữ; Benchmark theo dấu và tên riêng; Rủi ro đổi nghĩa khi dịch truy vấn
Truy hồi theo thời điểm và phiên bản tài liệu|RA12|Khoảng hiệu lực và thời điểm công bố; Bộ lọc as-of trước xếp hạng; Nhãn bằng chứng theo từng phiên bản
Chọn đoạn bằng chứng đa dạng trong giới hạn ngữ cảnh RAG|RA13|MMR cân bằng điểm liên quan với mức giống đoạn đã chọn; Nhiều đoạn đúng về cùng chi tiết vẫn có thể thiếu bằng chứng cho phần còn lại; Cần dùng cùng tokenizer và giới hạn để so kết quả; Đổi trọng số đa dạng có thể làm mất đoạn quan trọng trên truy vấn một ý
Đo mức đầy đủ và độ đúng của trích dẫn theo mệnh đề|RA14|Mệnh đề có thật vẫn cần nguồn phù hợp trong câu trả lời có dẫn chứng; Một mệnh đề có thể cần nhiều đoạn để đủ bằng chứng; Trích dẫn gần chủ đề chưa chắc hỗ trợ thông tin cụ thể; Đếm cặp mệnh đề và nguồn giúp tách trích dẫn thừa khỏi thiếu trích dẫn
Chọn số đoạn đưa vào reranker theo độ khó truy vấn|RA15|Reranker chỉ sắp xếp lại các đoạn đã được đưa vào pool; Độ chênh điểm có thể là tín hiệu độ khó và cần kiểm tra trên dữ liệu giữ riêng; Độ sâu lớn tăng số cặp truy vấn–đoạn cần chấm; Đo chất lượng cùng latency giúp chọn cấu hình theo ngân sách
@agents
Nền tảng agent|AG01|Tool calling; ReAct; Vòng lặp agent; Workflow và agent tự chủ; Routing và orchestrator; Kiểm tra tham số trước khi gọi hàm; Ghép kết quả tool với call_id
Giao thức và tích hợp|AG02|Model Context Protocol: tools, resources, prompts; Giao thức giữa các agent (A2A); OpenAPI; Xác thực và phân quyền
Trạng thái và bộ nhớ|AG03|Bộ nhớ ngắn hạn và dài hạn; Checkpoint và khôi phục; Human-in-the-loop; Thao tác idempotent
Lập kế hoạch và phối hợp|AG05|Planner–executor; Multi-agent; Reflection; Tree of thoughts; Phân công và bàn giao
Agent chuyên biệt|AG08 LM15 AU06|Agent trình duyệt; Computer use; Agent lập trình; Voice agent
Đánh giá và tối ưu|AG04 AG09|Tỷ lệ hoàn thành tác vụ; Trace và quan sát; Benchmark WebArena, OSWorld, SWE-bench; Tối ưu chương trình LLM với DSPy
An toàn và vận hành|AG06 AG07 SE02|Quyền tối thiểu; Phê duyệt thao tác ghi; Prompt injection; Sandbox; Retry, timeout và khôi phục
Agent harness và context engineering|AG10 AG11|Vòng lặp điều phối model và tool; Ngân sách thực thi và điều kiện dừng; Checkpoint có nguồn và phiên bản; Truy hồi khi cần và compaction; Kiểm tra dữ kiện sau khi nén
Tích hợp và tái sử dụng|AG12|MCP cho công cụ và tài nguyên; Agent Skills cho hướng dẫn theo tác vụ; Agent Card và bàn giao qua A2A; So sánh cùng tác vụ có và không có skill
Luồng tiến độ và hủy tác vụ agent|AG13|Trạng thái tiến độ và kết thúc; SSE và phát lại theo ID; Dừng tác vụ bất đồng bộ khi hủy
Kiểm thử tương thích khi thay schema công cụ của agent|AG14|Schema đầu vào và kết quả; Ma trận client cũ và mới; Ca hồi quy khi thay enum hoặc trường bắt buộc
Ngăn thao tác ghi trùng khi agent thử lại|AG15|Timeout có thể xảy ra sau khi thao tác đã được ghi; Thử lại cần mang khóa của thao tác ban đầu; Cùng khóa với nội dung khác là xung đột; Lưu khóa và dữ liệu nghiệp vụ chung giao dịch giúp tránh trạng thái chỉ ghi được một phần
Ràng buộc phê duyệt vào đúng phiên bản thao tác của agent|AG16|Người duyệt cần xem các trường ảnh hưởng đến hành động; Phê duyệt có phạm vi dữ liệu và thời hạn; Sửa thao tác tạo phiên bản mới cần quyết định mới; Khi tiếp tục một điểm dừng, workflow có thể chạy lại một phần nút nên cần kiểm tra trạng thái ghi
Kiểm thử bộ nhớ agent khi thông tin thay đổi qua nhiều phiên|AG17|Dữ kiện mới có thể thay thế dữ kiện cũ cho câu hỏi hiện tại; Bản ghi cũ vẫn có thể trả lời đúng câu hỏi về một thời điểm trước; Khi chưa có dữ kiện, câu trả lời cần thể hiện thiếu thông tin; Trace bản ghi giúp tìm lỗi ở truy hồi hay ở bước tổng hợp
@gen
Mô hình sinh cơ bản|GE01|Autoencoder và VAE; GAN; Mô hình tự hồi quy; Likelihood và đánh giá
Diffusion|GE02|DDPM và DDIM; Score matching; Classifier-free guidance; Latent diffusion; Scheduler và số bước lấy mẫu
Flow và mô hình năng lượng|GE06|Normalizing flow; Flow matching; Rectified flow; Energy-based model
Điều khiển và tùy biến|GE08|ControlNet; LoRA cho diffusion; DreamBooth; Textual inversion; Inpainting và outpainting
Đa phương thức|GE03 GE05|CLIP; Mô hình vision-language; Chú thích ảnh; Hỏi đáp trên ảnh; Hiểu tài liệu đa phương thức
Âm thanh và video|GE04 GE07|Text-to-speech; Sinh nhạc; Sinh video; World model
Đánh giá và an toàn|GE05 SA06|FID và CLIP score; Đánh giá bằng người; Watermark; Bản quyền và đồng thuận dữ liệu
RAG trên tài liệu có bảng và biểu đồ|GE09|Truy hồi từ ảnh toàn trang; Chú thích trang bằng chứng; Recall@k theo văn bản, bảng và biểu đồ
Chỉnh sửa ảnh bằng mặt nạ|GE10|Ảnh, mặt nạ và prompt; Mức thay đổi ngoài vùng cần sửa; Đánh giá đường biên và vùng chỉnh sửa
So sánh scheduler và ngân sách lấy mẫu diffusion|GE11|Checkpoint và scheduler tương thích; Số bước so với số lần gọi denoiser; Chấm mù theo cặp và báo độ trễ
Đánh giá ảnh sinh bằng FID và KID trên tập nhỏ|GE12|FID so trung bình và hiệp phương sai của các đặc trưng ảnh; Ước lượng FID có thể thay đổi theo kích thước mẫu; KID ước lượng MMD bình phương trên đặc trưng và có thể âm ở mẫu hữu hạn; Resize và cách trích đặc trưng cần giữ cố định giữa các cấu hình
Đo độ bám mô tả và đa dạng khi đổi guidance scale|GE13|Classifier-free guidance kết hợp dự đoán có và không có điều kiện; Guidance scale điều chỉnh độ mạnh của tín hiệu điều kiện; Bám thuộc tính và đa dạng là hai đại lượng cần đo riêng; Cùng latent ban đầu giúp so ảnh hưởng của guidance trên từng cặp ảnh
Kiểm tra khi VAE ít sử dụng biến ẩn|GE14|VAE cân bằng tái tạo với mức lệch của posterior so với prior; Trọng số KL lớn có thể giảm thông tin encoder mang vào latent; KL theo chiều chỉ là một tín hiệu cần đọc cùng phép đổi latent; Chất lượng tái tạo và chất lượng mẫu sinh từ prior là hai phép đo riêng
@rl
Nền tảng|RL01|MDP; Return và value function; Phương trình Bellman; Dynamic programming; Monte Carlo; Temporal difference
Phương pháp dựa trên giá trị|RL02|Q-learning; DQN; Double DQN và Dueling DQN; Replay buffer; Target network
Phương pháp dựa trên chính sách|RL03|REINFORCE; Actor–critic; A2C; PPO; SAC và TD3
Khám phá|RL05|Epsilon-greedy; UCB; Thompson sampling; Khám phá theo tò mò; Multi-armed bandit
Model-based và lập kế hoạch|RL06 RL08|World model; Dreamer; Monte Carlo tree search; AlphaZero và MuZero
Offline RL và imitation|RL04|Behavior cloning; DAgger; Offline RL: CQL, IQL; Inverse RL
Đa tác tử|RL07|Markov game; Huấn luyện tập trung, thực thi phân tán; Tự chơi
RL cho LLM|LM05 SA07|RLHF; Reward model; PPO và GRPO; Reward hacking
Offline RL trên dữ liệu tương tác cố định|RL09|Policy thu dữ liệu và độ phủ hành động; Behavior cloning và IQL; Đánh giá trên các seed mô phỏng giữ riêng
Kết thúc episode, cắt do giới hạn thời gian và TD target|RL10|Kết thúc thật và cắt từ bên ngoài; Bootstrap ở bước cuối; Dùng trạng thái trước khi reset cho TD target
So sánh thuật toán RL qua nhiều seed bằng IQM và bootstrap|RL11|IQM lấy trung bình phần giữa của phân phối điểm đã sắp thứ tự; Bootstrap trong từng tác vụ giữ cấu trúc của bộ benchmark; Nhiều episode từ một lần train dùng chung tham số đã học; Performance profile biểu diễn tỷ lệ điểm đạt các ngưỡng khác nhau
Kiểm thử reward shaping dựa trên thế năng|RL12|Định lý bảo toàn chính sách yêu cầu dạng thế năng và giả định về chiết khấu hoặc trạng thái kết thúc; Thưởng trung gian tùy ý có thể đổi policy tối ưu; Tốc độ học có thể đổi dù tập hành động tối ưu giữ nguyên; Reward gốc là mốc chung để chấm các cấu hình
Giảm lỗi tích lũy khi học bắt chước bằng DAgger|RL13|Sai một hành động có thể đưa học viên vào trạng thái hiếm gặp trong dữ liệu chuyên gia; DAgger hỏi chuyên gia tại trạng thái do học viên ghé; Độ chính xác từng bước và tỷ lệ hoàn thành có thể thay đổi khác nhau; Chi phí hỏi nhãn là một phần của phép so
@applied
Chuỗi thời gian|AP01 AP08|Xu hướng và mùa vụ; ARIMA và ETS; Mô hình học máy với đặc trưng trễ; N-BEATS và TFT; Mô hình nền tảng chuỗi thời gian; Backtesting rolling-origin; Dự báo xác suất
Hệ gợi ý|AP02 AP07|Collaborative filtering; Matrix factorization; Mô hình two-tower; Xếp hạng; Cold start; LLM trong hệ gợi ý
Phát hiện bất thường|AP05|Phương pháp thống kê; Isolation forest; Autoencoder; Dữ liệu luồng; Ngưỡng cảnh báo
Suy luận nhân quả|AP04 AP09|DAG nhân quả; Confounding; Propensity score; Double machine learning; Uplift modeling
Thử nghiệm|AP06|A/B test; Phân tích power; Guardrail metric; Dừng sớm; Thử nghiệm bandit
Tối ưu ra quyết định|AP10 AI05|Quy hoạch tuyến tính và nguyên; Predict-then-optimize; OR-Tools; Tối ưu tồn kho và lộ trình
Học trên đồ thị|AP03|GNN trong ứng dụng; Dự đoán liên kết; Phát hiện gian lận trên đồ thị
Đánh giá hệ gợi ý theo thời gian|AP02 AP07 AP11|Chọn mốc split toàn cục; Xác định item khả dụng trước thời điểm dự đoán; Giữ candidate set nhất quán giữa reranker; Đo tỷ lệ người dùng và item mới; Báo coverage ngoài Recall và nDCG
Dự báo phân cấp và đối soát|AP12|Cấu trúc phân cấp và ma trận cộng gộp; Đối soát bottom-up và MinT; Backtest và sai số theo cấp
Learning to rank trên tập ứng viên cố định|AP13|Nhóm theo qid khi huấn luyện; Đối chứng pointwise và mục tiêu xếp hạng; Chấm trên cùng danh sách ứng viên
Đánh giá chính sách gợi ý bằng log có xác suất chọn|AP14|Log chỉ quan sát phần thưởng của hành động đã chọn; Trọng số IPS là tỷ số xác suất của chính sách đích và chính sách ghi log tại hành động đã chọn; SNIPS chuẩn hóa theo tổng trọng số; Trọng số tập trung có thể làm giảm kích thước mẫu hiệu dụng
Ước lượng tác động trên chuỗi thời gian bằng đối chứng tổng hợp|AP15|Đối chứng tổng hợp xấp xỉ chuỗi chưa can thiệp bằng tổ hợp các donor; Sai số khớp trước cao làm chênh lệch về sau khó diễn giải; Donor bị ảnh hưởng bởi can thiệp có thể làm sai đối chứng; Kiểm tra placebo và bỏ donor giúp khảo sát độ nhạy
Dự báo chuỗi nhu cầu gián đoạn bằng Croston và SBA|AP16|Croston làm mượt độ lớn nhu cầu khác 0 và khoảng cách giữa các lần có nhu cầu riêng; SBA hiệu chỉnh thiên lệch trong ước lượng tốc độ nhu cầu của Croston; Tuần có nhu cầu bằng 0 vẫn thuộc bài toán dự báo; Đối chiếu tổng theo kỳ giúp nhìn lỗi mà MAE theo tuần có thể bỏ qua
@ops
Tái lập và theo dõi|OP01|Version code, dữ liệu và mô hình; Experiment tracking với MLflow; Model registry; DVC
Phục vụ mô hình|OP02 OP04|REST và gRPC; Suy luận batch và online; Container; Triton Inference Server và vLLM; Autoscaling
CI/CD cho ML|OP02|Kiểm thử dữ liệu và mô hình; Smoke test; Canary và shadow deployment; Rollback
Pipeline và feature|OP03 OP07|Orchestration với Airflow; Feature store; Training–serving skew; Backfill
Giám sát|OP03 OP08|Data drift và concept drift; Chất lượng dữ liệu; Latency và error rate; SLO và cảnh báo; Chi phí
LLMOps|OP10|Quản lý phiên bản prompt; Tracing; Guardrails; Đánh giá liên tục; Chi phí token
Hạ tầng|OP06|Cloud: AWS, GCP, Azure; Kubernetes; Lập lịch GPU; Tối ưu chi phí
Trách nhiệm và bền vững|OP05 OP11|Model card; Quản trị rủi ro; Năng lượng và phát thải
Demo và phản hồi|OP09|Gradio và Streamlit; Thu phản hồi người dùng
Triển khai inference trên Kubernetes|OP12|Service và Deployment; Readiness khi nạp model; Đo gián đoạn khi rollout và rollback
Theo dõi một yêu cầu inference qua nhiều dịch vụ|OP13|Trace context qua ranh giới HTTP; Đo độ trễ theo chặng; Nhãn metric có số giá trị hữu hạn
Triển khai canary với cổng kiểm tra và rollback|OP14|Đo riêng bản ổn định và canary; Ngưỡng kèm điều kiện đủ mẫu; Xác minh phiên bản phục vụ sau rollback
Theo dõi chất lượng mô hình khi nhãn đến muộn|OP15|Chỉ số drift có thể có trước khi nhãn xuất hiện; Chất lượng cần đối chiếu dự đoán với nhãn trên cùng mẫu; Gom theo ngày dự đoán giúp so các nhóm có chung thời gian chờ; Độ phủ theo nhóm giúp phát hiện lỗi do chỉ chấm các ca có nhãn sớm
So sánh bản suy luận mới bằng shadow traffic|OP16|Shadow traffic gửi bản sao tới bản ứng viên nhưng phản hồi người dùng đến từ bản ổn định; Đo sai khác cần ghép cùng request giữa hai phiên bản; Ca không có phản hồi shadow cần báo trong độ phủ; Tải nhân đôi và tác dụng phụ cần được cô lập trong phép thử
Đo goodput của dịch vụ suy luận dưới tải tăng dần|OP17|Nhịp đến mô tả yêu cầu được đưa vào hệ thống theo thời gian; Goodput đếm kết quả đạt điều kiện trên mỗi giây; p95 của phản hồi thành công cần đọc cùng timeout và lượt bị bỏ; Hàng đợi dài có thể giữ throughput nhưng làm nhiều kết quả trễ hạn
@research
Đọc và tìm paper|RE01|Cấu trúc một paper; Đọc ba lượt; Tìm paper qua arXiv và Semantic Scholar; Ghi chú và tổng hợp
Thiết kế thí nghiệm|RE01 RE03|Giả thuyết; Baseline mạnh; Ablation; Nhiều seed và độ bất định; Kiểm định thống kê
Tái lập kết quả|RE02|Môi trường và phiên bản; Cấu hình; Báo cáo sai khác với bài gốc
Viết và trình bày|RE04|Viết paper; Hình và bảng; Phản biện và trả lời phản biện; Poster và slide
Benchmark và dữ liệu|RE05|Thiết kế benchmark; Nhiễm bẩn dữ liệu; Datasheet
Cộng đồng mở|RE06|Mã nguồn mở; Hugging Face Hub; Giấy phép
Ngân sách suy luận trong benchmark|RE05 RE07|So cùng model và tập test; Chọn trước giới hạn token và lượt gọi; Chấm bằng công thức cố định khi có đáp án; Đo chất lượng theo nhóm độ khó và chi phí thêm
Tổng quan tài liệu có thể tái lập|RE08|Truy vấn và ngày tìm; Tiêu chí sàng lọc và khử trùng; Bảng bằng chứng và điều kiện so sánh
Ghi trước giả thuyết và quy tắc chọn kết quả|RE09|Chỉ số chính và quy tắc ra quyết định; Lưu kế hoạch trước khi xem test; Ghi sai lệch và phân tích khám phá
Kiểm toán benchmark bằng phát hiện mẫu gần trùng|RE10|Hash phát hiện bản trùng theo quy tắc chuẩn hóa đã chọn; Mức giống n-gram giúp tìm bản chỉnh sửa nhẹ; Mẫu biểu dùng chung có thể gây báo trùng nhầm; Chênh lệch điểm giữa hai nhóm còn phụ thuộc độ khó và thành phần của mẫu
Thiết kế ablation 2×2 để tách hiệu ứng tương tác|RE11|Thiết kế 2×2 cần đủ bốn tổ hợp của hai yếu tố; Hiệu ứng của một thành phần có thể khác tùy trạng thái thành phần kia; So hai chênh lệch cùng chiều giúp đọc tương tác; Dùng nhiều seed giúp thấy mức ổn định của hiệu ứng quan sát được
Chọn cấu hình từ biên Pareto của chất lượng và độ trễ|RE12|Một điểm bị lấn át nếu có cấu hình khác ít nhất ngang ở mọi metric và hơn ở một metric; Biên Pareto phụ thuộc workload và tập cấu hình khảo sát; Ngưỡng nghiệp vụ quyết định điểm nào khả thi; Kết quả gần nhau cần đọc cùng biến thiên phép đo
@data
Lưu trữ|DE01|Data lake, data warehouse và lakehouse; Parquet và Arrow; Iceberg và Delta Lake; Phân vùng dữ liệu
Biến đổi dữ liệu|DE02|ETL và ELT; dbt; Nạp tăng dần; Idempotency; Mô hình dữ liệu hình sao
Chất lượng dữ liệu|DE03|Data contract; Kiểm thử dữ liệu; Join theo thời điểm (point-in-time); Độ tươi của dữ liệu
Xử lý phân tán|DE04|Apache Spark; Partition và shuffle; Data skew
Dữ liệu luồng|DE06|Apache Kafka; Apache Flink; Event time và watermark; Exactly-once
Orchestration|DE05|Airflow; Dagster; Backfill; Lineage
Gán nhãn|DE07|Label Studio; Độ đồng thuận giữa người gán; Confident learning
Thu thập và quản trị|DE08|Crawling có trách nhiệm; Giấy phép dữ liệu; Thông tin cá nhân (PII); Datasheet
Đồng bộ dữ liệu bằng change data capture|DE09|Snapshot và dòng thay đổi từ WAL; Offset, thứ tự và khóa; Phát lại và đối chiếu với full rebuild
Phiên bản bảng bằng snapshot Iceberg|DE10|Đọc metadata và snapshot ID; Time travel cho báo cáo; Kiểm tra tương thích khi thêm cột
Kiểm thử tiến hóa schema của sự kiện với Avro|DE11|Quy tắc phân giải writer và reader schema; Giá trị mặc định khi reader thiếu trường từ writer; Ma trận tương thích trước khi đổi producer
Ghi lineage của pipeline theo lần chạy với OpenLineage|DE12|Job đại diện cho định nghĩa tác vụ, còn Run đại diện cho một lần thực thi; Dùng cùng định danh Dataset ở nơi ghi và nơi đọc giúp nối phụ thuộc; Sự kiện thất bại kết thúc một lần chạy và lần thử mới nhận run ID riêng; Lineage cấp bảng cho biết luồng phụ thuộc giữa các dataset
Kiểm thử cửa sổ event time với watermark và dữ liệu đến muộn|DE13|Cửa sổ event time dựa vào thời điểm xảy ra ở nguồn; Watermark ước lượng mức hoàn tất theo event time; Trigger quyết định khi nào có đầu ra và allowed lateness quyết định còn nhận sự kiện muộn bao lâu; Chế độ tích lũy yêu cầu đích đọc hiểu giá trị mới thay cho giá trị cũ
Tối ưu bố trí row group Parquet cho truy vấn có bộ lọc|DE14|Bộ đọc có thể bỏ qua row group khi min–max loại được điều kiện; Xếp dữ liệu theo cột lọc có thể thu hẹp miền giá trị mỗi nhóm; Row group ảnh hưởng song song hóa, nén và độ chi tiết khi bỏ qua; Tốc độ đọc lại còn phụ thuộc cache của hệ điều hành
@sys
Phần cứng AI|SY01|CPU, GPU, TPU và NPU; Phân cấp bộ nhớ và băng thông; Mô hình roofline; Kết nối NVLink và PCIe
Profiling|SY01|PyTorch Profiler; Nsight Systems; Nút thắt I/O và tiền xử lý
Lập trình GPU|SY06|CUDA; Triton; Kernel fusion; FlashAttention
Compiler|SY02|torch.compile; XLA; TVM; ONNX
Lượng tử hóa|SY03|INT8, FP8 và INT4; PTQ và QAT; Dữ liệu calibration
Serving LLM|SY04 SY07|KV cache; PagedAttention; Continuous batching; Speculative decoding; Prefix caching
Edge và nhúng|SY05 SY08 SY09|TensorRT; ExecuTorch; LiteRT; Jetson; TinyML trên vi điều khiển
Benchmark|SY04|MLPerf; Độ trễ p95 và p99; Throughput; Năng lượng
Đọc mô hình roofline cho kernel|SY10|Arithmetic intensity theo cấp bộ nhớ; Trần băng thông và tính toán; Dùng số đo để kiểm tra tối ưu kernel
Gộp lô động cho suy luận không trạng thái|SY11|Hàng đợi và cửa sổ gom lô; Tải đều và tải dồn; Đánh đổi throughput và p95 đầu cuối
Xuất mô hình PyTorch với miền kích thước đầu vào động|SY12|Các chiều dùng chung ký hiệu có thể bị ràng buộc bằng nhau; Một artifact có thể chấp nhận nhiều kích thước trong miền đã khai báo; Chạy thành công với shape ví dụ mới xác nhận một trường hợp; So đầu ra với eager giúp phát hiện sai lệch trên shape ít gặp
Điều chỉnh số luồng suy luận ONNX Runtime trên CPU|SY13|Intra-op threads chia việc trong một toán tử; Nhiều phiên có thể tạo nhiều nhóm luồng riêng; Thêm luồng có thể tăng tranh chấp khi vượt tài nguyên CPU; Cấu hình tốt cho latency một request có thể khác cấu hình tốt cho throughput
Đo chi phí sao chép dữ liệu với ONNX Runtime I/O Binding|SY14|Cách cấp đầu vào và đầu ra quyết định thời điểm sao chép qua thiết bị; I/O Binding cho phép chỉ định vị trí đầu vào và đầu ra; Chạy bất đồng bộ cần đồng bộ để phép đo bao trùm công việc thật; Lợi ích phụ thuộc nơi dữ liệu được tạo và sử dụng
@audio
Tín hiệu số|AU01|PCM, bit depth, số kênh và biên độ; Nyquist, aliasing và lọc trước khi hạ sample rate; STFT, window và hop size; Log-mel, MFCC và thông số tiền xử lý theo checkpoint; Clipping, khoảng im lặng và kiểm tra thời lượng
Nhận dạng giọng nói|AU02 AU10|CTC với blank và gộp nhãn lặp; Whisper encoder–decoder và token điều khiển ngôn ngữ; Conformer kết hợp convolution và attention trong encoder; Giải mã greedy và beam search; wav2vec 2.0 cho biểu diễn tự giám sát; Fine-tuning theo miền và đánh giá ngoài miền
Người nói|AU03|Voice Activity Detection tìm vùng có lời nói; Diarization gán nhãn ai nói lúc nào; Speaker embedding, clustering và nhãn người nói ẩn danh; Xác minh người nói so giọng với danh tính đã khai báo; Nhãn RTTM, chồng giọng và ghép lời theo thời gian; DER gồm bỏ sót, báo nhầm và nhầm người
Tổng hợp giọng nói|AU04|Chuẩn hóa số, đơn vị, ngày và chữ viết tắt; Grapheme, phoneme, thời lượng và ngữ điệu; Acoustic model sinh mel và vocoder sinh waveform; TTS đầu cuối như VITS; Độ dễ hiểu, độ tự nhiên và MOS có quy trình nghe; Đồng thuận khi tái tạo giọng và điều khoản checkpoint
Âm thanh tổng quát|AU07|Phân loại một nhãn cho cả clip; Audio tagging đa nhãn và mAP; Sound event detection với onset, offset và event F1; Log-mel, CNN và embedding PANNs; Chia theo nguồn ghi và SpecAugment trên tập train
Âm nhạc|AU08 AU12|Onset, beat tracking và tempo; Chroma, hợp âm và gắn thẻ nhạc; Sai số nửa hoặc gấp đôi tempo; MIDI và biểu diễn tín hiệu audio; Sinh nhạc theo văn bản hoặc giai điệu
Ứng dụng thời gian thực|AU05 AU06|ASR streaming có trạng thái và kết quả tạm hoặc cuối; RNN-T và xử lý endpointing; VAD phát hiện giọng, turn detector quyết định đã hết lượt; Pipeline STT–LLM–TTS và mô hình speech-to-speech; WebRTC, hàng đợi phát, tiếng đệm và barge-in; Độ trễ từ lúc người dùng dừng nói tới lúc client phát tiếng
Dữ liệu lời nói|AU09 AU10|Manifest với nguồn, giấy phép, locale, clip ID và phiên ghi; Tách train, dev và test theo người nói hoặc phiên khi tự chia; FLEURS cho lời đọc song song và tập bổ sung cho hội thoại; Theo dõi thiết bị, nhiễu, vùng giọng và chuyển mã ngôn ngữ khi có nhãn; Chỉ chọn ngưỡng và checkpoint trên dev
Đánh giá chép lời đa ngôn ngữ|AU02 AU09|WER = (số thay + số bỏ + số chèn) / số token tham chiếu; CER theo quy ước ký tự đã ghi; Unicode NFC, dấu phụ, số và dấu câu; Tách từ theo locale hoặc ghi rõ đơn vị token cách trắng; Điểm theo ngôn ngữ, macro theo ngôn ngữ và micro theo số đơn vị tham chiếu; Đếm riêng chữ sinh thừa trên clip im lặng
Tệp dài, căn chỉnh và phụ đề|AU03 AU05|Cửa sổ chồng lấn và khử lặp ở biên; Đổi timestamp cục bộ sang trục toàn tệp; Đối chiếu mốc với nhãn trên phần được chú thích; Xuất JSON theo đoạn và SRT cho phụ đề; RTF = thời gian xử lý / thời lượng audio
Khử nhiễu và tách nguồn|AU11|SNR, tiếng vang và điều kiện micro; Mặt nạ phổ để giảm nhiễu; Speech enhancement và source separation; SI-SDR và SI-SDRi khi có nguồn sạch; Nghe đối chiếu và đo tác động tới ASR
Embedding, codec và sinh âm thanh|AU12|CLAP và truy hồi audio bằng văn bản; Phân loại zero-shot theo mô tả; Neural audio codec và biểu diễn rời rạc; AudioGen và MusicGen; Recall@K cho truy hồi và chấm nghe độ bám prompt cho sinh âm thanh
Dịch lời nói và tạo phụ đề song ngữ|AU13|Dịch lời nói trực tiếp và qua ASR; Lỗi chép lời và lỗi nghĩa bản dịch; Căn chỉnh thời gian cho phụ đề song ngữ
Gọi API chép lời và tổng hợp giọng nói|AU14|Upload tệp cho speech-to-text; Tạo âm thanh với giọng có sẵn; Kiểm thử chất lượng, định dạng và lỗi đầu vào
Căn chỉnh từ với âm thanh bằng forced alignment|AU15|Forced alignment với lời chép có sẵn; Từ điển và model theo ngôn ngữ; Sai số ranh giới và độ phủ khi căn chỉnh
Chuẩn hóa âm lượng và đo ảnh hưởng lên ASR đa ngôn ngữ|AU16|LUFS tích hợp phản ánh âm lượng trên một đoạn và dBTP đo đỉnh ước lượng giữa các mẫu; Méo do clipping vẫn còn sau khi giảm gain; Tệp chuẩn hóa cần được đo lại để kiểm tra mục tiêu và trần đỉnh; Các bản biến đổi của một clip dùng chung transcript để so cặp ở từng ngôn ngữ
Đo lỗi ASR chép chữ trong đoạn không có lời|AU17|Đoạn im lặng hoặc có nhạc vẫn có thể sinh chữ từ ASR; VAD giảm phần audio cần giải mã nhưng có thể cắt mất lời nhỏ; Mốc của đoạn cắt cần quy về timeline gốc trước khi chấm; Tỷ lệ đoạn sinh chữ và WER/CER giúp phát hiện hai kiểu lỗi khác nhau
Tăng nhận dạng tên riêng bằng danh sách từ gợi ý|AU18|Contextual biasing thay đổi ưu tiên lúc giải mã; Danh sách gợi ý cần đến từ bối cảnh có thật tại lúc sử dụng; Từ gần âm giúp đo lỗi chép tên không được nói; WER hoặc CER tổng hợp có thể che lỗi ở tên riêng
@graph
Lý thuyết đồ thị|GR01 MA08|Biểu diễn đồ thị; Độ đo trung tâm; Phát hiện cộng đồng; Random walk
Embedding đồ thị|GR01 GR06|DeepWalk và node2vec; TransE và RotatE
Graph neural network|GR02|GCN; GraphSAGE; GAT; Message passing; Oversmoothing
Tác vụ trên đồ thị|GR02 GR03|Phân loại nút; Dự đoán liên kết; Phân loại đồ thị; Đồ thị động
Đồ thị tri thức|GR04|RDF; SPARQL; Ontology; Entity resolution
GraphRAG|GR05|Trích xuất thực thể và quan hệ; Truy hồi subgraph; Tóm tắt cộng đồng
Phân loại toàn đồ thị và pooling|GR07|Nhãn toàn đồ thị; Batching và sum hoặc mean pooling; Kiểm tra bất biến khi đổi thứ tự nút
Phát hiện cộng đồng và đo độ ổn định|GR08|Mục tiêu modularity và resolution; Kiểm tra liên thông trong cộng đồng; Độ ổn định phân hoạch qua seed
Đánh giá GraphSAGE trên nút mới ngoài đồ thị huấn luyện|GR09|GraphSAGE dùng hàm tổng hợp dùng chung cho các nút; Nút mới có thể dùng đặc trưng và cạnh đã có tại lúc suy luận; Tách nhãn riêng vẫn có thể rò rỉ nếu sampler thấy đồ thị tương lai; Baseline MLP giúp đo phần giá trị thêm từ lân cận
Học biểu diễn trên đồ thị có nhiều loại nút và cạnh|GR10|Đồ thị dị thể biểu diễn riêng kiểu nút và quan hệ; Hai loại cạnh giữa cùng cặp nút có thể mang tín hiệu khác nhau; Gộp cạnh tạo baseline cho lợi ích của việc giữ ngữ nghĩa quan hệ; Snapshot dự đoán chỉ chứa cạnh và đặc trưng đã biết lúc đó
Kiểm tra tính hợp lệ của đồ thị RDF bằng SHACL|GR11|SHACL mô tả ràng buộc dùng khi xác thực đồ thị RDF; Target xác định các nút được kiểm tra; Cardinality đếm giá trị của thuộc tính trên mỗi nút; Báo cáo có thể trỏ về nút và thuộc tính gây vi phạm
@safety
Đánh giá|SA01 SA04|Thiết kế eval theo bối cảnh; Benchmark; LLM-as-judge; Red teaming
Công bằng|SA02|Metric theo nhóm; Đánh đổi giữa các định nghĩa công bằng; Giảm thiên lệch
Quyền riêng tư|SA03|Differential privacy; Federated learning; Ẩn danh hóa dữ liệu
Alignment|SA07|RLHF; Constitutional AI; Reward hacking; Sycophancy; Giám sát có thể mở rộng
Diễn giải|SA08 ML12|Mechanistic interpretability; Probing; Sparse autoencoder
Nguồn gốc nội dung|SA06|Watermark; C2PA; Phát hiện deepfake
Quản trị và pháp lý|SA05 SA09|NIST AI RMF; EU AI Act; ISO/IEC 42001; Quy trình phát hành
Eval harness cho agent|SA10|Tác vụ và fixture có phiên bản; Chấm trạng thái cuối và chẩn đoán theo trace; Nhiều lần chạy trên cùng cấu hình; So hồi quy trên tập giữ riêng
Đánh giá tác vụ có người và AI phối hợp|SA11|Baseline làm thủ công; Cân bằng thứ tự điều kiện; Độ đúng, thời gian và tỷ lệ chấp nhận gợi ý sai
Đánh giá cơ chế từ chối và chuyển người kiểm tra|SA12|Tỷ lệ tự xử lý và lỗi có điều kiện; Chi phí và tải xem lại; Kiểm tra coverage theo nhóm
Kiểm tra thiên lệch vị trí khi LLM chấm cặp câu trả lời|SA13|Đảo thứ tự giúp phát hiện lựa chọn thay đổi khi nội dung giữ nguyên; So theo ID câu trả lời vì nhãn A và B đổi chỗ; Người chấm độc lập cung cấp mốc để đọc tỷ lệ nhất quán; Hai lượt nhất quán vẫn có thể cùng lệch khỏi rubric
Kiểm thử tính bất biến khi diễn đạt lại yêu cầu|SA14|Một thay đổi hình thức có thể giữ nguyên quyết định mong đợi; Phủ định hoặc đổi điều kiện thường đòi hỏi thay đổi kết quả; Hai câu trả lời có thể nhất quán dù cùng sai; Chia theo kiểu biến đổi giúp xác định hành vi nào cần sửa
Đo bất định giữa các nhóm khi mỗi người có nhiều bản ghi|SA15|Các bản ghi từ cùng một người có thể chia sẻ nguồn lỗi; Bootstrap theo cụm lấy lại toàn bộ bản ghi của đơn vị lấy mẫu; Số dòng lớn có thể che việc một nhóm có rất ít người; Báo khoảng của chênh lệch trực tiếp giúp đọc mức bất định của so sánh
@sec
Mô hình mối đe dọa|SE01|Tài sản cần bảo vệ; Bề mặt tấn công; MITRE ATLAS; OWASP Top 10 cho ứng dụng LLM
Tấn công ứng dụng LLM|SE02|Prompt injection trực tiếp và gián tiếp; Jailbreak; Rò rỉ dữ liệu; Xử lý đầu ra thiếu an toàn
Adversarial ML|SE03|Tấn công né tránh; FGSM và PGD; Adversarial training; Certified robustness
Dữ liệu và quyền riêng tư của mô hình|SE04|Data poisoning; Backdoor; Membership inference; Model inversion và model extraction
Red teaming|SE05|Lập kế hoạch red team; Công cụ garak và PyRIT; Công bố có trách nhiệm
Chuỗi cung ứng|SE06|Rủi ro của pickle và safetensors; Ký và kiểm tra artifact; SBOM; Sandbox khi thực thi
Diễn tập ứng phó sự cố hệ thống AI|SE07|Mốc phát hiện, cô lập và phục hồi; Kiểm tra thu hồi quyền; Tổng kết sự cố và theo dõi hành động
Xác minh chữ ký artifact mô hình trước khi triển khai|SE08|Xác minh blob bằng khóa công khai tin cậy; Điều kiện chặn trước khi nạp; Kiểm thử artifact thiếu chữ ký hoặc đã thay đổi
Giảm dữ liệu nhạy cảm trong log và trace của ứng dụng AI|SE09|Thông tin nhạy cảm có thể nằm trong thuộc tính, log body và nội dung ngoại lệ; Loại nội dung tại điểm ghi giúp hạn chế nơi dữ liệu phát tán; Danh sách cho phép cần bao quát cả metadata của luồng lỗi; Kiểm thử dữ liệu đã xuất giúp phát hiện đường ghi ngoài cấu hình dự kiến
Rà soát phụ thuộc Python và kiểm chứng bản cập nhật bảo mật|SE10|Một gói bắc cầu có thể xuất hiện do phụ thuộc trực tiếp; Cảnh báo gắn với gói và phạm vi phiên bản đã biết; Quét lại giúp xác nhận bản đã sửa trong môi trường được dựng; Bài kiểm tra nạp và suy luận giúp phát hiện lỗi tương thích sau cập nhật
Kiểm thử cách ly dữ liệu giữa các workspace dùng chung cache AI|SE11|Cùng câu hỏi có thể có kết quả khác nhau giữa các workspace; Phạm vi cache cần phản ánh ranh giới quyền truy cập; Kết quả cũ phải được kiểm tra khi trạng thái quyền thay đổi; Test cần bao gồm ca cache trúng và ca quyền đã bị thu hồi
@sci
Mô hình thay thế và thí nghiệm|SC01|Gaussian process; Tối ưu Bayes; Thiết kế thí nghiệm
Vật lý và PDE|SC02|PINN; Neural operator: FNO, DeepONet; Neural ODE
Hóa học và vật liệu|SC03|SMILES; Đồ thị phân tử; GNN; Dự đoán tính chất; Scaffold split
Sinh học|SC04|Cấu trúc protein; AlphaFold; Protein language model; Genomics
Khí hậu và Trái Đất|SC05|Dữ liệu tái phân tích; Dự báo thời tiết bằng ML; Downscaling
Mô hình đẳng biến|DL12|Tính đẳng biến E(3); Mô hình phân tử 3D
Đánh giá dự báo thời tiết xác suất|SC06|Dự báo tổ hợp và climatology theo mùa; CRPS theo hạn; Độ bao phủ và độ rộng khoảng dự báo
Kiểm tra định luật bảo toàn khi dự báo PDE nhiều bước|SC07|Nghiệm dịch tuần hoàn làm tham chiếu; Sai số theo hạn dự báo; Tích phân rời rạc và độ lệch bảo toàn
Tái tạo trường vật lý từ ít cảm biến bằng POD|SC08|POD xấp xỉ trường bằng một số mode học từ snapshot huấn luyện; Cảm biến đo các hàng của cơ sở trên lưới; Vị trí đo ảnh hưởng đến khả năng khôi phục hệ số; Nhiễu có thể bị khuếch đại khi các mode khó phân biệt từ các điểm đo
Kiểm chứng bộ giải số bằng nghiệm chế tạo|SC09|Nghiệm chế tạo bắt đầu từ nghiệm đã chọn rồi suy ra bài toán tương ứng; Nguồn và điều kiện biên phải khớp nghiệm dùng làm chuẩn; Bậc hội tụ quan sát được kiểm tra cách cài đặt khi lưới đủ mịn; Sai số ở một lưới đơn chỉ cho biết một điểm trong quá trình tinh chỉnh
Dùng biến vô thứ nguyên để dự đoán chu kỳ con lắc|SC10|Căn của L chia g có thứ nguyên thời gian; Chu kỳ chia thời gian đặc trưng là đại lượng vô thứ nguyên; Trong mô hình con lắc đã chọn, chu kỳ vô thứ nguyên phụ thuộc góc ban đầu; Kiểm tra đổi đơn vị giúp phát hiện lỗi xử lý đại lượng có thứ nguyên
@domain
Y tế|DM01|Ảnh y khoa DICOM và NIfTI; Dữ liệu lâm sàng; Quy định thiết bị y tế; Bảo mật dữ liệu bệnh nhân
Tài chính|DM02|Phát hiện gian lận; Rủi ro tín dụng; Giải thích quyết định; Quy định và công bằng
Thương mại điện tử|DM03|Tìm kiếm sản phẩm; Learning to rank; Cá nhân hóa
Viễn thám|DM04|Ảnh vệ tinh đa phổ; Hệ tọa độ; Rò rỉ không gian
Sản xuất|DM05|Bảo trì dự đoán; Survival analysis; Kiểm tra lỗi bằng ảnh
Pháp lý và hành chính|DM06|RAG trên văn bản pháp luật; Trích dẫn điều khoản; Xử lý tiếng Việt
Lĩnh vực khác||Giáo dục: knowledge tracing và cá nhân hóa; Nông nghiệp: giám sát cây trồng; Năng lượng: dự báo phụ tải; Giao thông: dự báo lưu lượng; Bán lẻ: dự báo nhu cầu
Dự báo phụ tải điện ngày tới|DM07|Phụ tải theo giờ và đặc trưng lịch; Xử lý chuyển múi giờ và giờ mùa hè; Sai số công suất đỉnh và giờ đỉnh
Đánh giá mô hình dự báo tuổi thọ còn lại của thiết bị|DM08|Chia tập theo ID thiết bị; Cửa sổ chỉ dùng chu kỳ đã quan sát; Chấm RUL tại chu kỳ cuối được quan sát
Phát hiện suy giảm thảm thực vật từ ảnh vệ tinh hai thời điểm|DM09|NDVI có thể đổi do đổi mùa, điều kiện quan sát hoặc thay đổi thảm thực vật; Lệch giữa hai ảnh có thể tạo viền thay đổi giả; Điểm ảnh cần quan sát được ở cả hai thời điểm để so sánh; Báo độ phủ cùng metric để thấy phần diện tích bị loại khỏi phép đo
Chấm cảnh báo bất thường theo sự kiện trong dây chuyền|DM10|Một sự cố kéo dài có nhiều điểm thời gian nhưng vẫn là một sự kiện; Cảnh báo đầu tiên xác định độ trễ phát hiện theo quy tắc đã định; Cảnh báo lặp làm tăng tải xử lý dù không phát hiện thêm sự cố; Cooldown có thể giảm lặp và bỏ sót sự cố khác xuất hiện sát nhau
Trích dòng hàng từ hóa đơn và đối chiếu tổng tiền|DM11|Đọc đúng ký tự vẫn có thể gán sai dòng giao dịch; Cần ghép dòng trước khi chấm trường bên trong dòng; Dùng kiểu thập phân giúp phép cộng và làm tròn theo quy tắc đã chọn; Đối chiếu tổng là phép kiểm tra bổ sung cho so sánh từng dòng
`;

  const maps = {};
  let topics;
  for (const line of raw.trim().split("\n")) {
    if (line.startsWith("@")) {
      topics = maps[line.slice(1)] = [];
      continue;
    }
    const [title, modules, items] = line.split("|");
    topics.push({
      title,
      modules: modules ? modules.split(" ") : [],
      items: items.split(";").map((item) => item.trim()),
    });
  }
  return maps;
})();
