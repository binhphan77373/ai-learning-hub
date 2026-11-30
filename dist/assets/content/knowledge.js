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
@base
Python cốt lõi|PY01|Kiểu dữ liệu và cấu trúc điều khiển; List, dict, set, tuple; Hàm, *args, **kwargs và closure; Decorator và context manager; Lớp, kế thừa và dataclass; Iterator và generator; Xử lý ngoại lệ; Type hint; Đọc ghi file, JSON và CSV
Python cho hệ thống AI|PY05 PY08|Module và package; asyncio; Threading, multiprocessing và GIL; Quản lý bộ nhớ; Profiling với cProfile; Logging; Cấu hình bằng file và biến môi trường; pyproject.toml và đóng gói
Công cụ lập trình|PY02 PY07|Terminal và Bash; Git: commit, branch, merge, rebase, pull request; SSH, tmux và cron; Quản lý môi trường với uv hoặc Conda; Ruff và pre-commit; Docker cơ bản; Jupyter và VS Code
Tính toán khoa học|PY03|NumPy: ndarray, indexing, broadcasting, vector hóa; pandas: DataFrame, groupby, merge, pivot; Dữ liệu thời gian; Giá trị thiếu và trùng; Polars; Matplotlib và Seaborn; Phân tích khám phá (EDA)
SQL và cơ sở dữ liệu|PY04|SELECT, WHERE, JOIN, GROUP BY; Window function; CTE và subquery; Index và EXPLAIN; Transaction; DuckDB, SQLite và PostgreSQL; NoSQL và key-value store; Định dạng Parquet
Cấu trúc dữ liệu và thuật toán|PY06|Mảng, hash map, stack, queue, heap; Danh sách liên kết; Cây, cây nhị phân tìm kiếm, trie; Đồ thị, BFS và DFS; Sắp xếp và tìm kiếm nhị phân; Đệ quy và quy hoạch động; Độ phức tạp Big-O
Kỹ thuật phần mềm|PY05|Kiểm thử với pytest, fixture và mock; CI với GitHub Actions; Thiết kế module và tách lớp; Xử lý lỗi và retry; Code review; Tài liệu README và docstring; Semantic versioning
Web, API và mạng|PY08|HTTP, REST và mã trạng thái; JSON và schema; Xác thực bằng API key, OAuth và JWT; WebSocket và Server-Sent Events; Rate limit và backoff; FastAPI; Gọi dịch vụ AI qua API
@math
Đại số tuyến tính|MA01|Vector, ma trận và phép nhân; Không gian vector, cơ sở và hạng; Định thức và ma trận nghịch đảo; Trị riêng và vector riêng; Phân rã SVD; Phép chiếu và least squares; Chuẩn vector và ma trận; Ma trận đối xứng xác định dương; Tensor
Giải tích|MA03|Giới hạn và đạo hàm; Đạo hàm riêng và gradient; Chain rule; Jacobian và Hessian; Khai triển Taylor; Giải tích ma trận; Tích phân cơ bản
Xác suất|MA02|Không gian xác suất và biến cố; Biến ngẫu nhiên rời rạc và liên tục; Phân phối Bernoulli, nhị thức, Poisson, Gaussian; Kỳ vọng, phương sai và hiệp phương sai; Xác suất có điều kiện và định lý Bayes; Độc lập có điều kiện; Luật số lớn và định lý giới hạn trung tâm; Gaussian nhiều chiều
Thống kê|MA02 MA09|Ước lượng hợp lý cực đại (MLE) và MAP; Độ chệch và phương sai của ước lượng; Khoảng tin cậy; Kiểm định giả thuyết và p-value; Bootstrap; Suy luận trong hồi quy; So sánh nhiều lần; Suy luận Bayes
Tối ưu|MA03 MA06|Gradient descent, SGD và momentum; Adam và các biến thể; Tối ưu lồi; Nhân tử Lagrange và điều kiện KKT; Đối ngẫu; Phương pháp Newton và quasi-Newton; Tối ưu có ràng buộc; Tối ưu không lồi
Lý thuyết thông tin|MA04|Entropy; Cross-entropy; KL divergence; Mutual information; Perplexity; Nén và mã hóa
Tính toán số|MA05|Số dấu phẩy động và sai số làm tròn; Số điều kiện của bài toán; Log-sum-exp và softmax ổn định; Phân rã LU, QR và Cholesky; Kiểm tra gradient bằng sai phân
Toán rời rạc và lý thuyết học|MA07 MA08|Logic và chứng minh; Quy nạp; Tổ hợp; Lý thuyết đồ thị; ERM và PAC learning; VC dimension; Bias–variance; Giới hạn tổng quát hóa
@classic
Tìm kiếm|AI01|Biểu diễn không gian trạng thái; BFS, DFS và uniform-cost search; A* và heuristic chấp nhận được; Tìm kiếm cục bộ: hill climbing, simulated annealing, beam search; Tìm kiếm đối kháng: minimax và alpha-beta
Ràng buộc và tổ hợp|AI02 AI05|Bài toán thỏa mãn ràng buộc (CSP); Backtracking và forward checking; Arc consistency; Constraint programming với CP-SAT; SAT và SMT solver; Lập lịch
Logic và tri thức|AI02 AI09|Logic mệnh đề; Logic vị từ bậc nhất; Suy diễn, hợp giải và unification; Suy diễn tiến và lùi; Ontology và cơ sở tri thức; Lập trình logic với Prolog; Logic mờ; Hệ chuyên gia
Lập kế hoạch tự động|AI06|STRIPS; PDDL; Lập kế hoạch tiến và lùi; Heuristic lập kế hoạch; Lập kế hoạch phân cấp (HTN); Lập kế hoạch khi bất định
Suy luận xác suất|AI03 AI04|Bayesian network; Markov random field; HMM và thuật toán Viterbi; Suy luận chính xác bằng variable elimination; MCMC: Metropolis–Hastings và Gibbs; Suy luận biến phân và ELBO
Trò chơi và đa tác tử|AI08 RL06|Trò chơi dạng chuẩn và dạng mở rộng; Cân bằng Nash; Đấu giá và thiết kế cơ chế; Counterfactual regret minimization; Monte Carlo tree search; Hệ đa tác tử
Tối ưu không cần gradient|AI07|Thuật toán di truyền; Tiến hóa vi phân; CMA-ES; Tối ưu bầy đàn (PSO); Tối ưu đa mục tiêu và Pareto front; NSGA-II
Neuro-symbolic|AI10|Kết hợp mạng nơ-ron với logic; Lập trình logic xác suất; Ràng buộc ký hiệu trong học sâu; Suy luận có thể giải thích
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
@rag
Truy hồi|RA01 RA02 RA06|BM25 và TF-IDF; Dense retrieval; Hybrid search và RRF; Reranking bằng cross-encoder; Viết lại và mở rộng truy vấn
Embedding|RA08|Sentence embedding; Huấn luyện contrastive; Hard negative; Late interaction (ColBERT); Đánh giá bằng MTEB
Lập chỉ mục|RA01 RA05|Chunking theo cấu trúc; Metadata; Vector database: FAISS, Qdrant, pgvector; ANN: HNSW, IVF, PQ; Cập nhật và xóa tài liệu
Sinh có căn cứ|RA03 RA07|Prompt grounding; Trích dẫn tới đoạn nguồn; Từ chối khi thiếu bằng chứng; Contextual retrieval; Truy hồi đoạn cha
RAG nâng cao|RA09 GR05|Agentic RAG; Truy hồi nhiều bước; GraphRAG; Self-RAG; Định tuyến nguồn dữ liệu
Đánh giá|RA04|Recall@k, nDCG và MRR; Faithfulness; Độ đúng trích dẫn; Ragas; Độ trễ và chi phí
Vận hành|RA05|Pipeline nạp dữ liệu; Phân quyền truy cập theo người dùng; Phiên bản tài liệu; Giám sát chất lượng
Đánh giá theo từng tầng truy hồi|RA02 RA04 RA06 RA07|Recall ứng viên đặt giới hạn cho reranker; Cố định candidate set khi đo hiệu ứng reranking; Ánh xạ chunk và đoạn cha về cùng ID bằng chứng; Đo chi phí nạp lại chỉ mục tách khỏi độ trễ truy vấn
@agents
Nền tảng agent|AG01|Tool calling; ReAct; Vòng lặp agent; Workflow và agent tự chủ; Routing và orchestrator
Giao thức và tích hợp|AG02|Model Context Protocol: tools, resources, prompts; Giao thức giữa các agent (A2A); OpenAPI; Xác thực và phân quyền
Trạng thái và bộ nhớ|AG03|Bộ nhớ ngắn hạn và dài hạn; Checkpoint và khôi phục; Human-in-the-loop; Thao tác idempotent
Lập kế hoạch và phối hợp|AG05|Planner–executor; Multi-agent; Reflection; Tree of thoughts; Phân công và bàn giao
Agent chuyên biệt|AG08 LM15 AU06|Agent trình duyệt; Computer use; Agent lập trình; Voice agent
Đánh giá và tối ưu|AG04 AG09|Tỷ lệ hoàn thành tác vụ; Trace và quan sát; Benchmark WebArena, OSWorld, SWE-bench; Tối ưu chương trình LLM với DSPy
An toàn và vận hành|AG06 AG07 SE02|Quyền tối thiểu; Phê duyệt thao tác ghi; Prompt injection; Sandbox; Retry, timeout và khôi phục
Agent harness và context engineering|AG10 AG11|Vòng lặp điều phối model và tool; Ngân sách thực thi và điều kiện dừng; Checkpoint có nguồn và phiên bản; Truy hồi khi cần và compaction; Kiểm tra dữ kiện sau khi nén
Tích hợp và tái sử dụng|AG12|MCP cho công cụ và tài nguyên; Agent Skills cho hướng dẫn theo tác vụ; Agent Card và bàn giao qua A2A; So sánh cùng tác vụ có và không có skill
@gen
Mô hình sinh cơ bản|GE01|Autoencoder và VAE; GAN; Mô hình tự hồi quy; Likelihood và đánh giá
Diffusion|GE02|DDPM và DDIM; Score matching; Classifier-free guidance; Latent diffusion; Scheduler và số bước lấy mẫu
Flow và mô hình năng lượng|GE06|Normalizing flow; Flow matching; Rectified flow; Energy-based model
Điều khiển và tùy biến|GE08|ControlNet; LoRA cho diffusion; DreamBooth; Textual inversion; Inpainting và outpainting
Đa phương thức|GE03 GE05|CLIP; Mô hình vision-language; Chú thích ảnh; Hỏi đáp trên ảnh; Hiểu tài liệu đa phương thức
Âm thanh và video|GE04 GE07|Text-to-speech; Sinh nhạc; Sinh video; World model
Đánh giá và an toàn|GE05 SA06|FID và CLIP score; Đánh giá bằng người; Watermark; Bản quyền và đồng thuận dữ liệu
@rl
Nền tảng|RL01|MDP; Return và value function; Phương trình Bellman; Dynamic programming; Monte Carlo; Temporal difference
Phương pháp dựa trên giá trị|RL02|Q-learning; DQN; Double DQN và Dueling DQN; Replay buffer; Target network
Phương pháp dựa trên chính sách|RL03|REINFORCE; Actor–critic; A2C; PPO; SAC và TD3
Khám phá|RL05|Epsilon-greedy; UCB; Thompson sampling; Khám phá theo tò mò; Multi-armed bandit
Model-based và lập kế hoạch|RL06 RL08|World model; Dreamer; Monte Carlo tree search; AlphaZero và MuZero
Offline RL và imitation|RL04|Behavior cloning; DAgger; Offline RL: CQL, IQL; Inverse RL
Đa tác tử|RL07|Markov game; Huấn luyện tập trung, thực thi phân tán; Tự chơi
RL cho LLM|LM05 SA07|RLHF; Reward model; PPO và GRPO; Reward hacking
@applied
Chuỗi thời gian|AP01 AP08|Xu hướng và mùa vụ; ARIMA và ETS; Mô hình học máy với đặc trưng trễ; N-BEATS và TFT; Mô hình nền tảng chuỗi thời gian; Backtesting rolling-origin; Dự báo xác suất
Hệ gợi ý|AP02 AP07|Collaborative filtering; Matrix factorization; Mô hình two-tower; Xếp hạng; Cold start; LLM trong hệ gợi ý
Phát hiện bất thường|AP05|Phương pháp thống kê; Isolation forest; Autoencoder; Dữ liệu luồng; Ngưỡng cảnh báo
Suy luận nhân quả|AP04 AP09|DAG nhân quả; Confounding; Propensity score; Double machine learning; Uplift modeling
Thử nghiệm|AP06|A/B test; Phân tích power; Guardrail metric; Dừng sớm; Thử nghiệm bandit
Tối ưu ra quyết định|AP10 AI05|Quy hoạch tuyến tính và nguyên; Predict-then-optimize; OR-Tools; Tối ưu tồn kho và lộ trình
Học trên đồ thị|AP03|GNN trong ứng dụng; Dự đoán liên kết; Phát hiện gian lận trên đồ thị
Đánh giá hệ gợi ý theo thời gian|AP02 AP07 AP11|Chọn mốc split toàn cục; Xác định item khả dụng trước thời điểm dự đoán; Giữ candidate set nhất quán giữa reranker; Đo tỷ lệ người dùng và item mới; Báo coverage ngoài Recall và nDCG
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
@research
Đọc và tìm paper|RE01|Cấu trúc một paper; Đọc ba lượt; Tìm paper qua arXiv và Semantic Scholar; Ghi chú và tổng hợp
Thiết kế thí nghiệm|RE01 RE03|Giả thuyết; Baseline mạnh; Ablation; Nhiều seed và độ bất định; Kiểm định thống kê
Tái lập kết quả|RE02|Môi trường và phiên bản; Cấu hình; Báo cáo sai khác với bài gốc
Viết và trình bày|RE04|Viết paper; Hình và bảng; Phản biện và trả lời phản biện; Poster và slide
Benchmark và dữ liệu|RE05|Thiết kế benchmark; Nhiễm bẩn dữ liệu; Datasheet
Cộng đồng mở|RE06|Mã nguồn mở; Hugging Face Hub; Giấy phép
Ngân sách suy luận trong benchmark|RE05 RE07|So cùng model và tập test; Chọn trước giới hạn token và lượt gọi; Chấm bằng công thức cố định khi có đáp án; Đo chất lượng theo nhóm độ khó và chi phí thêm
@data
Lưu trữ|DE01|Data lake, data warehouse và lakehouse; Parquet và Arrow; Iceberg và Delta Lake; Phân vùng dữ liệu
Biến đổi dữ liệu|DE02|ETL và ELT; dbt; Nạp tăng dần; Idempotency; Mô hình dữ liệu hình sao
Chất lượng dữ liệu|DE03|Data contract; Kiểm thử dữ liệu; Join theo thời điểm (point-in-time); Độ tươi của dữ liệu
Xử lý phân tán|DE04|Apache Spark; Partition và shuffle; Data skew
Dữ liệu luồng|DE06|Apache Kafka; Apache Flink; Event time và watermark; Exactly-once
Orchestration|DE05|Airflow; Dagster; Backfill; Lineage
Gán nhãn|DE07|Label Studio; Độ đồng thuận giữa người gán; Confident learning
Thu thập và quản trị|DE08|Crawling có trách nhiệm; Giấy phép dữ liệu; Thông tin cá nhân (PII); Datasheet
@sys
Phần cứng AI|SY01|CPU, GPU, TPU và NPU; Phân cấp bộ nhớ và băng thông; Mô hình roofline; Kết nối NVLink và PCIe
Profiling|SY01|PyTorch Profiler; Nsight Systems; Nút thắt I/O và tiền xử lý
Lập trình GPU|SY06|CUDA; Triton; Kernel fusion; FlashAttention
Compiler|SY02|torch.compile; XLA; TVM; ONNX
Lượng tử hóa|SY03|INT8, FP8 và INT4; PTQ và QAT; Dữ liệu calibration
Serving LLM|SY04 SY07|KV cache; PagedAttention; Continuous batching; Speculative decoding; Prefix caching
Edge và nhúng|SY05 SY08 SY09|TensorRT; ExecuTorch; LiteRT; Jetson; TinyML trên vi điều khiển
Benchmark|SY04|MLPerf; Độ trễ p95 và p99; Throughput; Năng lượng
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
@graph
Lý thuyết đồ thị|GR01 MA08|Biểu diễn đồ thị; Độ đo trung tâm; Phát hiện cộng đồng; Random walk
Embedding đồ thị|GR01 GR06|DeepWalk và node2vec; TransE và RotatE
Graph neural network|GR02|GCN; GraphSAGE; GAT; Message passing; Oversmoothing
Tác vụ trên đồ thị|GR02 GR03|Phân loại nút; Dự đoán liên kết; Phân loại đồ thị; Đồ thị động
Đồ thị tri thức|GR04|RDF; SPARQL; Ontology; Entity resolution
GraphRAG|GR05|Trích xuất thực thể và quan hệ; Truy hồi subgraph; Tóm tắt cộng đồng
@safety
Đánh giá|SA01 SA04|Thiết kế eval theo bối cảnh; Benchmark; LLM-as-judge; Red teaming
Công bằng|SA02|Metric theo nhóm; Đánh đổi giữa các định nghĩa công bằng; Giảm thiên lệch
Quyền riêng tư|SA03|Differential privacy; Federated learning; Ẩn danh hóa dữ liệu
Alignment|SA07|RLHF; Constitutional AI; Reward hacking; Sycophancy; Giám sát có thể mở rộng
Diễn giải|SA08 ML12|Mechanistic interpretability; Probing; Sparse autoencoder
Nguồn gốc nội dung|SA06|Watermark; C2PA; Phát hiện deepfake
Quản trị và pháp lý|SA05 SA09|NIST AI RMF; EU AI Act; ISO/IEC 42001; Quy trình phát hành
Eval harness cho agent|SA10|Tác vụ và fixture có phiên bản; Chấm trạng thái cuối và chẩn đoán theo trace; Nhiều lần chạy trên cùng cấu hình; So hồi quy trên tập giữ riêng
@sec
Mô hình mối đe dọa|SE01|Tài sản cần bảo vệ; Bề mặt tấn công; MITRE ATLAS; OWASP Top 10 cho ứng dụng LLM
Tấn công ứng dụng LLM|SE02|Prompt injection trực tiếp và gián tiếp; Jailbreak; Rò rỉ dữ liệu; Xử lý đầu ra thiếu an toàn
Adversarial ML|SE03|Tấn công né tránh; FGSM và PGD; Adversarial training; Certified robustness
Dữ liệu và quyền riêng tư của mô hình|SE04|Data poisoning; Backdoor; Membership inference; Model inversion và model extraction
Red teaming|SE05|Lập kế hoạch red team; Công cụ garak và PyRIT; Công bố có trách nhiệm
Chuỗi cung ứng|SE06|Rủi ro của pickle và safetensors; Ký và kiểm tra artifact; SBOM; Sandbox khi thực thi
@sci
Mô hình thay thế và thí nghiệm|SC01|Gaussian process; Tối ưu Bayes; Thiết kế thí nghiệm
Vật lý và PDE|SC02|PINN; Neural operator: FNO, DeepONet; Neural ODE
Hóa học và vật liệu|SC03|SMILES; Đồ thị phân tử; GNN; Dự đoán tính chất; Scaffold split
Sinh học|SC04|Cấu trúc protein; AlphaFold; Protein language model; Genomics
Khí hậu và Trái Đất|SC05|Dữ liệu tái phân tích; Dự báo thời tiết bằng ML; Downscaling
Mô hình đẳng biến|DL12|Tính đẳng biến E(3); Mô hình phân tử 3D
@domain
Y tế|DM01|Ảnh y khoa DICOM và NIfTI; Dữ liệu lâm sàng; Quy định thiết bị y tế; Bảo mật dữ liệu bệnh nhân
Tài chính|DM02|Phát hiện gian lận; Rủi ro tín dụng; Giải thích quyết định; Quy định và công bằng
Thương mại điện tử|DM03|Tìm kiếm sản phẩm; Learning to rank; Cá nhân hóa
Viễn thám|DM04|Ảnh vệ tinh đa phổ; Hệ tọa độ; Rò rỉ không gian
Sản xuất|DM05|Bảo trì dự đoán; Survival analysis; Kiểm tra lỗi bằng ảnh
Pháp lý và hành chính|DM06|RAG trên văn bản pháp luật; Trích dẫn điều khoản; Xử lý tiếng Việt
Lĩnh vực khác||Giáo dục: knowledge tracing và cá nhân hóa; Nông nghiệp: giám sát cây trồng; Năng lượng: dự báo phụ tải; Giao thông: dự báo lưu lượng; Bán lẻ: dự báo nhu cầu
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
