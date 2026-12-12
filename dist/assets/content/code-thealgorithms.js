"use strict";

// Thuật toán AI trong TheAlgorithms/Python (giấy phép MIT), đối chiếu bản 9059f70 ngày 08/12/2026. Repo có hơn
// 1.600 tệp; danh sách này lấy mọi tệp trong machine_learning, neural_network, computer_vision,
// digital_image_processing, audio_filters, genetic_algorithm, fuzzy_logic và linear_algebra, bỏ __init__ và
// tệp kiểm thử. Các mảng còn lại (toán, mật mã, sắp xếp, cấu trúc dữ liệu, Project Euler...) không thuộc lộ trình AI.
(window.AI_CODE_CATALOGS ||= []).push((() => {
  const repo = "https://github.com/TheAlgorithms/Python";
  const base = `${repo}/blob/master/`;

  const groups = [
    {
      id: "supervised",
      name: "Học có giám sát",
      about:
        "Mã Python thuần có doctest, viết để học thuật toán hơn là để dùng thật. Nhóm này gồm hồi quy, cây quyết định, SVM, k-NN và các bộ phân loại khác.",
      tracks: ["ml"],
    },
    {
      id: "unsupervised",
      name: "Phân cụm, luật kết hợp và giảm chiều",
      about:
        "K-means, DBSCAN, mô hình hỗn hợp Gauss, Apriori, PCA, t-SNE và bản đồ tự tổ chức.",
      tracks: ["ml"],
    },
    {
      id: "optimization",
      name: "Tối ưu, hàm mất mát và đánh giá",
      about:
        "Gradient descent, RMSprop, vi phân tự động, hàm mất mát, thước đo hồi quy và học liên kết.",
      tracks: ["ml", "dl"],
    },
    {
      id: "neural",
      name: "Mạng nơ-ron",
      about:
        "Perceptron, lan truyền ngược, CNN, LSTM và attention cửa sổ trượt viết bằng NumPy.",
      tracks: ["dl"],
    },
    {
      id: "activations",
      name: "Hàm kích hoạt và bộ tối ưu",
      about:
        "Mỗi tệp cài đặt một hàm kích hoạt hoặc một bộ tối ưu, kèm ví dụ chạy được.",
      tracks: ["dl"],
    },
    {
      id: "vision",
      name: "Thị giác máy tính và xử lý ảnh",
      about:
        "Lọc ảnh, phát hiện cạnh và góc, ngưỡng, hình thái học, luồng quang học, tăng cường dữ liệu và Vision Transformer.",
      tracks: ["cv"],
    },
    {
      id: "audio",
      name: "Âm thanh",
      about:
        "Đặc trưng MFCC và các bộ lọc âm thanh số.",
      tracks: ["audio"],
    },
    {
      id: "text",
      name: "Văn bản và tìm kiếm tương đồng",
      about:
        "TF-IDF, phân loại văn bản Naive Bayes và tìm vector gần nhất.",
      tracks: ["llm", "rag"],
    },
    {
      id: "classic",
      name: "AI cổ điển và học tăng cường",
      about:
        "Tìm đường A*, thuật toán di truyền, logic mờ, Q-learning và bài toán multi-armed bandit.",
      tracks: ["classic", "rl"],
    },
    {
      id: "linalg",
      name: "Đại số tuyến tính",
      about:
        "Giải hệ phương trình, phân rã ma trận, trị riêng và phép biến đổi hình học.",
      tracks: ["math"],
    },
  ];

  // Mã|nhóm|đường dẫn trong repo|tên|mô tả.
  const items = `
T001|supervised|machine_learning/decision_tree.py|Decision tree|Cây quyết định cho hồi quy, chia nút theo sai số bình phương.
T002|supervised|machine_learning/gaussian_naive_bayes.py|Gaussian naive Bayes|Phân loại Naive Bayes Gauss bằng scikit-learn trên bộ Iris.
T003|supervised|machine_learning/gradient_boosting_classifier.py|Gradient boosting classifier|Bộ phân loại gradient boosting ghép nhiều cây quyết định yếu.
T004|supervised|machine_learning/gradient_boosting_regressor.py|Gradient boosting regressor|Hồi quy gradient boosting bằng nhiều cây quyết định.
T005|supervised|machine_learning/k_nearest_neighbors.py|k-nearest neighbors|Phân loại theo nhãn của k điểm gần nhất.
T006|supervised|machine_learning/linear_discriminant_analysis.py|Linear discriminant analysis|Phân loại bằng LDA, giả định các lớp có phân phối Gauss cùng phương sai.
T007|supervised|machine_learning/linear_regression.py|Linear regression|Hồi quy tuyến tính huấn luyện bằng gradient descent.
T008|supervised|machine_learning/linear_regression_vectorized.py|Vectorized linear regression|Hồi quy tuyến tính viết dạng ma trận với NumPy.
T009|supervised|machine_learning/local_weighted_learning/local_weighted_learning.py|Locally weighted regression|Hồi quy tuyến tính có trọng số, ưu tiên dữ liệu gần điểm cần dự đoán.
T010|supervised|machine_learning/logistic_regression.py|Logistic regression|Phân loại nhị phân bằng hồi quy logistic.
T011|supervised|machine_learning/multilayer_perceptron_classifier.py|Multilayer perceptron classifier|Bộ phân loại perceptron nhiều lớp.
T012|supervised|machine_learning/ordinary_least_squares_regression.py|Ordinary least squares|Hồi quy bình phương tối thiểu thông thường.
T013|supervised|machine_learning/polynomial_regression.py|Polynomial regression|Hồi quy đa thức bằng bình phương tối thiểu.
T014|supervised|machine_learning/random_forest_classifier.py|Random forest classifier|Bộ phân loại rừng ngẫu nhiên.
T015|supervised|machine_learning/random_forest_regressor.py|Random forest regressor|Hồi quy bằng rừng ngẫu nhiên.
T016|supervised|machine_learning/ridge_regression.py|Ridge regression|Hồi quy tuyến tính có chính quy hóa L2.
T017|supervised|machine_learning/sequential_minimum_optimization.py|Sequential minimal optimization|Huấn luyện SVM bằng thuật toán SMO.
T018|supervised|machine_learning/support_vector_machines.py|Support vector machine|Bộ phân loại SVM tuyến tính và có kernel RBF.
T019|supervised|machine_learning/forecasting/run.py|Forecasting for data checks|Dự báo bằng hồi quy tuyến tính, SARIMAX và SVR để phát hiện dữ liệu bất thường.
T020|unsupervised|machine_learning/apriori_algorithm.py|Apriori|Tìm tập mục thường xuất hiện cùng nhau bằng Apriori.
T021|unsupervised|machine_learning/dbscan.py|DBSCAN|Phân cụm theo mật độ, tự phát hiện điểm nhiễu.
T022|unsupervised|machine_learning/dimensionality_reduction.py|PCA and LDA|Giảm chiều dữ liệu bằng PCA và LDA.
T023|unsupervised|machine_learning/frequent_pattern_growth.py|FP-Growth|Tìm tập mục thường gặp bằng cây FP.
T024|unsupervised|machine_learning/gaussian_mixture_model.py|Gaussian mixture model|Phân cụm bằng mô hình hỗn hợp Gauss và thuật toán EM.
T025|unsupervised|machine_learning/k_means_clust.py|K-means|Phân cụm k-means.
T026|unsupervised|machine_learning/k_medoids.py|K-medoids|Phân cụm k-medoids, tâm cụm là điểm dữ liệu thật.
T027|unsupervised|machine_learning/mean_shift.py|Mean shift|Phân cụm mean shift, dời điểm về vùng mật độ cao.
T028|unsupervised|machine_learning/principle_component_analysis.py|Principal component analysis|Giảm chiều bằng PCA.
T029|unsupervised|machine_learning/self_organizing_map.py|Self-organizing map|Bản đồ tự tổ chức (SOM) để phân cụm.
T030|unsupervised|machine_learning/t_stochastic_neighbour_embedding.py|t-SNE|Giảm chiều để trực quan hóa bằng t-SNE.
T031|optimization|machine_learning/automatic_differentiation.py|Automatic differentiation|Minh họa vi phân tự động chế độ ngược.
T032|optimization|machine_learning/data_transformations.py|Normalization and standardization|Đưa dữ liệu về khoảng cố định, hoặc về trung bình 0 và độ lệch chuẩn 1.
T033|optimization|machine_learning/federated_averaging.py|Federated averaging|Gộp trọng số từ nhiều máy khách bằng FedAvg.
T034|optimization|machine_learning/gradient_descent.py|Gradient descent|Tối ưu hàm giả thuyết tuyến tính bằng gradient descent.
T035|optimization|machine_learning/loss_functions.py|Loss functions|Các hàm mất mát: cross-entropy, hinge, Huber, MSE và nhiều hàm khác.
T036|optimization|machine_learning/mini_batch_gradient_descent.py|Mini-batch gradient descent|Gradient descent theo từng lô nhỏ.
T037|optimization|machine_learning/rmsprop.py|RMSprop|Bộ tối ưu RMSprop.
T038|optimization|machine_learning/scoring_functions.py|Regression metrics|Các thước đo MAE, MSE, RMSE và RMSLE.
T039|neural|neural_network/back_propagation_neural_network.py|Backpropagation neural network|Mạng nơ-ron nhiều lớp huấn luyện bằng lan truyền ngược.
T040|neural|neural_network/convolution_neural_network.py|Convolutional neural network|CNN viết từ đầu bằng NumPy.
T041|neural|neural_network/lstm.py|LSTM|Mạng LSTM viết từ đầu cho dữ liệu chuỗi.
T042|neural|neural_network/perceptron.py|Perceptron|Perceptron một lớp cho phân loại nhị phân.
T043|neural|neural_network/simple_neural_network.py|Simple neural network|Mạng một nơ-ron minh họa lan truyền tiến.
T044|neural|neural_network/sliding_window_attention.py|Sliding window attention|Mạng dùng attention cửa sổ trượt cho dữ liệu chuỗi.
T045|neural|neural_network/two_hidden_layers_neural_network.py|Two-hidden-layer neural network|Mạng nơ-ron hai lớp ẩn viết bằng NumPy.
T046|activations|neural_network/activation_functions/binary_step.py|Binary step|Hàm kích hoạt bậc thang: 1 khi đầu vào không âm, 0 khi âm.
T047|activations|neural_network/activation_functions/exponential_linear_unit.py|ELU|Hàm kích hoạt ELU, cong mượt với đầu vào âm.
T048|activations|neural_network/activation_functions/gaussian_error_linear_unit.py|GELU|Hàm kích hoạt GELU dùng trong Transformer.
T049|activations|neural_network/activation_functions/leaky_rectified_linear_unit.py|Leaky ReLU|ReLU cho đi qua một phần nhỏ đầu vào âm.
T050|activations|neural_network/activation_functions/mish.py|Mish|Hàm kích hoạt Mish, x·tanh(softplus(x)).
T051|activations|neural_network/activation_functions/rectified_linear_unit.py|ReLU|Hàm kích hoạt ReLU, max(0, x).
T052|activations|neural_network/activation_functions/scaled_exponential_linear_unit.py|SELU|Hàm kích hoạt SELU giúp mạng tự chuẩn hóa.
T053|activations|neural_network/activation_functions/soboleva_modified_hyperbolic_tangent.py|Soboleva modified tanh|Biến thể tanh có tham số của Soboleva.
T054|activations|neural_network/activation_functions/softplus.py|Softplus|Hàm kích hoạt Softplus, bản mượt của ReLU.
T055|activations|neural_network/activation_functions/softsign.py|Softsign|Hàm kích hoạt Softsign, x / (1 + abs(x)).
T056|activations|neural_network/activation_functions/squareplus.py|Squareplus|Hàm kích hoạt Squareplus, xấp xỉ Softplus chỉ bằng căn bậc hai.
T057|activations|neural_network/activation_functions/swish.py|Swish (SiLU)|Hàm kích hoạt Swish, x·sigmoid(x).
T058|activations|neural_network/optimizers/adagrad.py|Adagrad|Bộ tối ưu Adagrad, learning rate riêng cho từng tham số.
T059|activations|neural_network/optimizers/adam_optimizer.py|Adam|Bộ tối ưu Adam kết hợp momentum và RMSprop.
T060|activations|neural_network/optimizers/momentum_sgd.py|SGD with momentum|SGD có momentum.
T061|activations|neural_network/optimizers/muon_optimizer.py|Muon|Bộ tối ưu Muon trực giao hóa bước cập nhật của ma trận trọng số.
T062|activations|neural_network/optimizers/nesterov_accelerated_sgd.py|Nesterov accelerated gradient|SGD với momentum Nesterov.
T063|vision|computer_vision/flip_augmentation.py|Flip augmentation|Lật ảnh kèm hộp nhãn để tăng cường dữ liệu phát hiện vật thể.
T064|vision|computer_vision/gramian.py|Gram matrices for style|Tái tạo phong cách ảnh bằng ma trận Gram như trong style transfer.
T065|vision|computer_vision/haralick_descriptors.py|Haralick texture descriptors|Đặc trưng kết cấu Haralick từ ma trận đồng xuất hiện.
T066|vision|computer_vision/harris_corner.py|Harris corner detection|Phát hiện góc bằng thuật toán Harris.
T067|vision|computer_vision/horn_schunck.py|Horn–Schunck optical flow|Ước lượng luồng quang học bằng phương pháp Horn–Schunck.
T068|vision|computer_vision/intensity_based_segmentation.py|Intensity-based segmentation|Phân đoạn ảnh theo các ngưỡng cường độ sáng.
T069|vision|computer_vision/mean_threshold.py|Mean thresholding|Nhị phân hóa ảnh xám bằng ngưỡng trung bình.
T070|vision|computer_vision/mosaic_augmentation.py|Mosaic augmentation|Ghép bốn ảnh thành một để tăng cường dữ liệu như YOLOv4.
T071|vision|computer_vision/otsu_threshold.py|Otsu thresholding|Chọn ngưỡng nhị phân hóa tự động bằng phương pháp Otsu.
T072|vision|computer_vision/pooling_functions.py|Max and average pooling|Phép max pooling và average pooling trên ảnh.
T073|vision|computer_vision/vision_transformer.py|Vision Transformer|Vision Transformer (ViT) viết từ đầu: chia ảnh thành patch rồi đưa qua attention.
T074|vision|digital_image_processing/change_brightness.py|Brightness adjustment|Đổi độ sáng ảnh.
T075|vision|digital_image_processing/change_contrast.py|Contrast adjustment|Đổi độ tương phản ảnh.
T076|vision|digital_image_processing/convert_to_negative.py|Image negative|Đảo màu ảnh thành âm bản.
T077|vision|digital_image_processing/dithering/burkes.py|Burkes dithering|Giảm số màu ảnh bằng khuếch tán sai số Burkes.
T078|vision|digital_image_processing/edge_detection/canny.py|Canny edge detection|Phát hiện cạnh bằng thuật toán Canny.
T079|vision|digital_image_processing/filters/bilateral_filter.py|Bilateral filter|Làm mịn ảnh mà vẫn giữ cạnh.
T080|vision|digital_image_processing/filters/convolve.py|2D convolution|Tích chập ảnh với một kernel.
T081|vision|digital_image_processing/filters/gabor_filter.py|Gabor filter|Bộ lọc Gabor để trích đặc trưng kết cấu.
T082|vision|digital_image_processing/filters/gaussian_filter.py|Gaussian blur|Làm mờ ảnh bằng bộ lọc Gauss.
T083|vision|digital_image_processing/filters/laplacian_filter.py|Laplacian filter|Làm nổi cạnh bằng toán tử Laplace.
T084|vision|digital_image_processing/filters/local_binary_pattern.py|Local binary pattern|Mô tả kết cấu bằng mẫu nhị phân cục bộ (LBP).
T085|vision|digital_image_processing/filters/median_filter.py|Median filter|Khử nhiễu muối tiêu bằng bộ lọc trung vị.
T086|vision|digital_image_processing/filters/sobel_filter.py|Sobel filter|Tính gradient và cạnh ảnh bằng toán tử Sobel.
T087|vision|digital_image_processing/histogram_equalization/histogram_stretch.py|Histogram stretching|Kéo giãn histogram để tăng tương phản.
T088|vision|digital_image_processing/index_calculation.py|Vegetation indices|Tính các chỉ số thực vật như NDVI từ ảnh đa phổ.
T089|vision|digital_image_processing/morphological_operations/dilation_operation.py|Dilation|Phép giãn nở hình thái học trên ảnh nhị phân.
T090|vision|digital_image_processing/morphological_operations/erosion_operation.py|Erosion|Phép co hình thái học trên ảnh nhị phân.
T091|vision|digital_image_processing/resize/resize.py|Nearest-neighbor resizing|Đổi kích thước ảnh bằng nội suy láng giềng gần nhất.
T092|vision|digital_image_processing/rotation/rotation.py|Image rotation|Xoay ảnh bằng phép biến đổi affine.
T093|vision|digital_image_processing/sepia.py|Sepia filter|Chuyển ảnh sang tông màu nâu sepia.
T094|audio|machine_learning/mfcc.py|MFCC|Trích đặc trưng MFCC từ tín hiệu âm thanh.
T095|audio|audio_filters/butterworth_filter.py|Butterworth filters|Thiết kế bộ lọc Butterworth thông thấp, thông cao và các loại khác.
T096|audio|audio_filters/equal_loudness_filter.py|Equal-loudness filter|Bộ lọc mô phỏng độ nhạy của tai người theo tần số.
T097|audio|audio_filters/iir_filter.py|IIR filter|Bộ lọc đáp ứng xung vô hạn (IIR).
T098|audio|audio_filters/show_response.py|Filter frequency response|Vẽ đáp ứng biên độ và pha của bộ lọc âm thanh.
T099|text|machine_learning/word_frequency_functions.py|TF-IDF|Tính tần suất từ, tần suất văn bản và TF-IDF.
T100|text|machine_learning/naive_bayes_text_classification.py|Naive Bayes text classifier|Phân loại văn bản bằng Naive Bayes.
T101|text|machine_learning/similarity_search.py|Similarity search|Tìm vector gần nhất theo khoảng cách Euclid và tính cosine similarity.
T102|classic|machine_learning/astar.py|A* search|Tìm đường trên lưới bằng thuật toán A*.
T103|classic|machine_learning/q_learning.py|Q-learning|Học tăng cường Q-learning dạng bảng trên lưới.
T104|classic|machine_learning/mab.py|Multi-armed bandit|Các chiến lược epsilon-greedy, UCB và Thompson sampling cho bài toán bandit.
T105|classic|genetic_algorithm/basic_string.py|Genetic algorithm|Thuật toán di truyền tiến hóa chuỗi ký tự về đích qua chọn lọc, lai ghép và đột biến.
T106|classic|genetic_algorithm/travelling_salesman_problem.py|Genetic algorithm for TSP|Giải bài toán người bán hàng bằng thuật toán di truyền.
T107|classic|fuzzy_logic/fuzzy_operations.py|Fuzzy set operations|Các phép toán trên tập mờ: hợp, giao, phần bù.
T108|classic|fuzzy_logic/fuzzy_set_operations.py|Fuzzy set class|Lớp tập mờ với hàm thuộc tam giác và các phép hợp, giao, phần bù.
T109|linalg|linear_algebra/gauss_jordan.py|Gauss–Jordan elimination|Giải hệ phương trình tuyến tính bằng khử Gauss–Jordan.
T110|linalg|linear_algebra/gaussian_elimination.py|Gaussian elimination|Giải hệ phương trình tuyến tính bằng khử Gauss.
T111|linalg|linear_algebra/jacobi_iteration_method.py|Jacobi iteration|Giải hệ tuyến tính bằng phép lặp Jacobi.
T112|linalg|linear_algebra/lu_decomposition.py|LU decomposition|Phân rã ma trận thành tích ma trận tam giác dưới và tam giác trên.
T113|linalg|linear_algebra/matrix_inversion.py|Matrix inversion|Tính ma trận nghịch đảo.
T114|linalg|linear_algebra/src/conjugate_gradient.py|Conjugate gradient|Giải hệ tuyến tính đối xứng xác định dương bằng gradient liên hợp.
T115|linalg|linear_algebra/src/gaussian_elimination_pivoting.py|Gaussian elimination with pivoting|Khử Gauss có chọn phần tử trụ để ổn định số học.
T116|linalg|linear_algebra/src/lib.py|Vector and matrix library|Lớp Vector, Matrix và các phép toán đại số tuyến tính cơ bản.
T117|linalg|linear_algebra/src/polynom_for_points.py|Polynomial through points|Tìm đa thức đi qua các điểm cho trước.
T118|linalg|linear_algebra/src/power_iteration.py|Power iteration|Tìm trị riêng lớn nhất và vector riêng bằng phép lặp lũy thừa.
T119|linalg|linear_algebra/src/rank_of_matrix.py|Matrix rank|Tính hạng của ma trận.
T120|linalg|linear_algebra/src/rayleigh_quotient.py|Rayleigh quotient|Tính thương Rayleigh của ma trận Hermite.
T121|linalg|linear_algebra/src/schur_complement.py|Schur complement|Tính phần bù Schur của ma trận khối đối xứng.
T122|linalg|linear_algebra/src/transformations_2d.py|2D transformations|Ma trận co giãn, xoay, chiếu và phản xạ trong mặt phẳng.
`
    .trim()
    .split("\n")
    .map((line) => {
      const [id, group, path, name, note] = line.split("|");
      const url = base + path.split("/").map(encodeURIComponent).join("/");
      return { id, group, name, note, meta: path, tags: [], links: [{ kind: "code", url }] };
    });

  return {
    id: "thealgorithms",
    order: 4,
    name: "TheAlgorithms/Python",
    short: "TheAlgorithms",
    icon: "scatter",
    revision: "9059f70",
    updated: "2026-12-08",
    repo,
    groups,
    items,
  };
})());
