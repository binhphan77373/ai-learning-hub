"use strict";

window.AI_GUIDES = (() => {
  const groups = [
    ["Kiến thức nền", "intro base math classic ml dl"],
    ["Chuyên ngành", "cv robot llm rag agents gen audio rl applied graph sci domain"],
    ["Hệ thống, dữ liệu và nghiên cứu", "data ops sys safety sec research"],
  ];
  const raw = `
@base|Từ script Python đến một bộ dữ liệu dùng được|Nếu mới học lập trình, bắt đầu bằng hàm và xử lý tệp. Sau đó chạy lại cùng chương trình trên dữ liệu khác và kiểm tra lỗi có chủ đích.|Một repo đọc CSV, làm sạch bằng pandas, truy vấn bằng SQL và xuất báo cáo từ một lệnh.|Thử với file rỗng, cột thiếu và khóa trùng. So sánh kết quả SQL với pandas để kiểm tra phép join.|math ml|
Viết chương trình và đọc lỗi|PY01 PY02|Dùng bài tập nhỏ để học vòng lặp, hàm và exception. Ghi lệnh chạy vào README và commit phiên bản đầu.|mitpy@Học bài giảng về functions, testing và debugging rồi làm problem set phù hợp;git@Đọc Git Basics khi đã có một repo nhỏ.
Lập trình hướng đối tượng với Python|PY15|Gom dữ liệu và các thao tác đi cùng nhau vào một lớp khi hàm rời bắt đầu phải truyền nhiều tham số giống nhau. Dùng composition hoặc Protocol khi chỉ cần thay một thành phần, dùng kế thừa khi lớp con thật sự là một dạng của lớp cha.|pyclasses@Đọc phần phạm vi tên, kế thừa và biến private trước khi viết lớp đầu tiên;pydataclasses@Tra field, giá trị mặc định và frozen khi khai báo bản ghi dữ liệu;pyprotocol@Đọc các ví dụ để thấy cách kiểm tra kiểu theo cấu trúc
Làm việc với dữ liệu|PY03 PY04|Học shape, kiểu dữ liệu và broadcasting, sau đó kiểm tra missing values, groupby và join trên hai bảng nhỏ.|numpy@Chạy các ví dụ về shape và broadcasting;pandas@Tập trung vào merge, groupby và missing data;duckdb@Tập truy vấn CSV hoặc Parquet ngay trên máy cá nhân.
Tách notebook thành chương trình|PY05 PY06|Tách nạp dữ liệu, biến đổi và xuất kết quả thành các hàm có thể test. Ghi một lệnh để chạy lại pipeline. Dùng heap cho top-k và so sánh bằng đo thực nghiệm.|madewithml@Đọc phần testing và reproducibility khi đã có bản chạy từ CLI;algomit@Học hashing và độ phức tạp của các thao tác với heap.
Đóng gói và cài thử chương trình Python|PY09|Tạo wheel sau khi chương trình chạy được trong repo. Đổi thư mục làm việc khi thử lệnh để phát hiện import hoặc đường dẫn tệp phụ thuộc vào checkout.|pypackaging@Làm các bước tạo pyproject.toml, build artifact và cài wheel
Làm việc trên máy chủ và gọi API|PY07 PY08|Chạy job dài qua SSH và tmux, đọc log, rồi viết client HTTP có timeout và retry trước khi gọi dịch vụ AI.|missing@Học các buổi về shell, SSH và tmux;httpx@Đọc phần timeout, retry và async client;mdnhttp@Đọc phần request, response và status code
Kiểm thử theo thuộc tính với Hypothesis|PY10|Viết một bất biến trước khi chọn chiến lược sinh dữ liệu. Thử một bản cài đặt có lỗi đơn giản để xem Hypothesis tìm và thu nhỏ đầu vào làm hỏng bất biến như thế nào.|hypothesisquick@Đọc cách dùng given, strategies và đọc phản ví dụ khi kiểm thử thất bại.
Xử lý tệp CSV lớn theo lô với pandas|PY11|Chọn kiểu dữ liệu ngay khi đọc. Thêm một nhóm có toàn giá trị thiếu và một nhóm có số dòng rất khác nhau giữa các lô. Hai nhóm này giúp phát hiện lỗi ở mẫu số và phép gộp.|pandaschunks@Đọc mục xử lý theo lô và xét bộ nhớ cần giữ khi một nhóm xuất hiện qua nhiều lô.
Tái lập nhiều luồng ngẫu nhiên với NumPy|PY12|Tạo và gán seed con theo tên hoặc ID tác vụ trước khi chạy song song. Gọi lại cùng chương trình thay vì dùng tiếp Generator đã bị tiêu thụ trạng thái.|numpyspawn@Đọc mục SeedSequence spawning và thử chia một seed gốc thành các luồng ứng với tác vụ.
Kiểm tra dữ liệu JSONL bằng JSON Schema|PY13|Chốt trước quy tắc cho dòng trống, trường bổ sung và phiên bản schema. Khởi tạo validator một lần rồi dùng lại cho các dòng. Ghi ID hoặc số dòng trong báo cáo để dễ đối chiếu khi nhập lại.|jsonschemaobjects@Đọc các ví dụ về required, types và additionalProperties để viết hợp đồng bản ghi.
Đọc WAV theo khối và đo mức tín hiệu từng kênh|PY14|Đọc số kênh, độ rộng mẫu và tần số lấy mẫu từ header. Mỗi lần đọc, cộng tổng bình phương riêng từng kênh và đếm số khung thực nhận. Sau khối cuối, chia mỗi tổng cho số khung rồi lấy căn bậc hai.|pywavepcm@Tra readframes và getparams để phân biệt số khung yêu cầu, số byte trả về và định dạng mẫu.
@math|Toán cho AI, học cùng bài code|Bắt đầu sau khi viết được hàm NumPy cơ bản. Với mỗi chủ đề, tự tính một ví dụ nhỏ, viết code và giải thích ý nghĩa của kết quả.|Một notebook kiểm tra phép chiếu, SVD, Bayes và gradient trên dữ liệu có thể tự tạo.|Đối chiếu gradient bằng sai phân hữu hạn. Khi dùng các thước đo xác suất, viết rõ biến ngẫu nhiên, cách lấy mẫu và giả định.|ml dl|
Ma trận, phép chiếu và SVD|MA01|Hãy xem ma trận như phép biến đổi trước khi làm phép phân rã. Nén một ảnh bằng SVD và đo sai số khi thay đổi số thành phần.|essence@Xem biến đổi tuyến tính và eigenvectors để tạo trực giác;mml@Đọc chương 2, 3 và phần SVD ở chương 4;drive2@Dùng thêm các ví dụ về không gian vector và phép chiếu.
Xác suất và suy luận thống kê|MA02|Tính Bayes trên ví dụ nhỏ, mô phỏng bootstrap và giải thích khi nào cách lấy mẫu làm khoảng tin cậy sai lệch.|mitprob@Học xác suất có điều kiện và biến ngẫu nhiên;mml@Đọc chương 6 về xác suất và phân phối.
Gradient, tối ưu và tính ổn định|MA03 MA04 MA05|Tự viết gradient descent. Sau khi đã gặp cross-entropy trong ML, quay lại xem entropy và KL để hiểu ý nghĩa của loss.|dlmath@Đọc phần automatic differentiation và backpropagation;penpaper@Làm bài đạo hàm và tối ưu trước các bài suy luận đồ thị;scipylinalg@Kiểm tra residual của least squares trên ví dụ gần suy biến.
Ma trận thưa và giải hệ tuyến tính lặp|MA10|Bắt đầu với lưới nhỏ để đối chiếu nghiệm. Khi tăng kích thước lưới, dùng số phần tử khác 0 để giải thích mức bộ nhớ của CSR.|scipyconjugate@Kiểm tra yêu cầu đối xứng xác định dương và cách đặt dung sai của cg
Tối ưu lồi và thống kê suy luận|MA06 MA09|Viết bài toán có ràng buộc ở dạng chuẩn, giải bằng CVXPY rồi kiểm tra điều kiện KKT. Với thống kê, ghi giả định trước khi chọn kiểm định.|boyd@Đọc chương 2 đến 5 về tập lồi, hàm lồi và đối ngẫu;cvxpy@Làm ví dụ least squares có ràng buộc và SVM;openintro@Đọc các chương suy luận cho trung bình và tỷ lệ
Lý thuyết học và toán rời rạc|MA07 MA08|Mô phỏng bias–variance trước khi đọc chứng minh. Học quy nạp và đồ thị để đọc được thuật toán và chứng minh trong tài liệu AI.|mohri@Đọc phần PAC learning và VC dimension;mcs@Học các bài về chứng minh, quy nạp và đồ thị
SVD ngẫu nhiên và xấp xỉ hạng thấp|MA11|Giữ ma trận và hạng đích cố định khi đổi oversampling hoặc power iteration. Dùng SVD đầy đủ để tạo nghiệm cắt hạng làm đối chứng.|rsvdhalko@Đọc thuật toán tìm cơ sở ngẫu nhiên và phần nói về phổ giảm chậm.
Vi phân tự động với tích Jacobian–vector|MA12|Vẽ trước chiều của đầu vào, đầu ra và hai vector phép thử. Dùng độ chính xác kép khi khảo sát sai số và chọn một hàm đủ nhỏ để tính Jacobian làm chuẩn đối chiếu.|jaxjvpvjp@Đối chiếu sơ đồ chiều tiến và chiều ngược với hai phép nhân ma trận trong ví dụ nhỏ.
Ước lượng xác suất hiếm bằng lấy mẫu theo tầm quan trọng|MA13|Viết rõ mật độ đích, mật độ đề xuất và chiều của tỷ số trước khi chạy. Giữ tập seed và ngân sách mẫu giống nhau. Thêm một đề xuất quá xa để kiểm tra độ nhạy.|owenimportance@Đọc phần ước lượng cơ bản và ví dụ xác suất đuôi để chọn phân phối đề xuất.
Ước lượng hiệp phương sai ổn định khi số chiều lớn|MA14|Dùng cùng dữ liệu và ước lượng trung bình cho ba phương pháp. Chọn vài seed để theo dõi biến thiên. Kiểm tra hạng của ma trận trước khi dùng nó trong mật độ Gaussian đầy đủ.|ledoitwolfcov@Xem công thức trộn ma trận hiệp phương sai mẫu với ma trận đích và cách đọc shrinkage.
Ước lượng độ trễ bằng tương quan chéo|MA15|Kiểm tra quy ước dấu bằng một cặp xung có vị trí biết trước. Đổi độ trễ từ mẫu sang mili giây bằng tần số lấy mẫu. Vẽ tương quan trên cùng miền độ trễ cho tín hiệu nhiễu trắng và âm tuần hoàn.|scipylagaxis@Đọc ví dụ ghép chỉ số đỉnh của correlate với trục độ trễ từ correlation_lags.
@classic|AI cổ điển, từ tìm đường đến suy luận|Biết Python và cấu trúc dữ liệu cơ bản là đủ để học search. Ôn xác suất trước khi đi vào Bayesian network hoặc HMM.|Một solver tìm đường có benchmark, rồi một ví dụ suy luận trên chuỗi trạng thái ẩn.|Giữ đồ thị và start/goal cố định khi so sánh thuật toán. Với A*, ghi giả định của heuristic và kiểm tra lại chi phí đường đi.|robot rl|
Tìm kiếm và lập kế hoạch|AI01|Cài BFS, uniform-cost search và A*. Thay heuristic để quan sát số trạng thái mở rộng và chất lượng nghiệm.|cs188@Học phần uninformed/informed search;cs50ai@Làm một bài Search bằng Python.
Logic, trò chơi và ràng buộc|AI02 AI05|Cài backtracking cho Sudoku và minimax cho trò chơi nhỏ. Kiểm thử bài vô nghiệm và trạng thái kết thúc.|cs50ai@Đọc Knowledge và Optimization để thấy hai cách biểu diễn bài toán;cpsat@Thực hành lập lịch với ràng buộc nguyên và xem trạng thái infeasible.
Giải ràng buộc SAT và SMT|AI11|Viết luật tiên quyết và luật tín chỉ thành các nhóm có tên. Khi vô nghiệm, đọc tên các luật trong unsat core để tìm yêu cầu cần xem lại.|z3guide@Thử Solver với lý thuyết số nguyên và xem cách dùng assert_and_track
Suy luận xác suất|AI03 AI04|Làm Viterbi trên HMM có thể duyệt hết bằng tay, sau đó so sánh lấy mẫu và suy luận biến phân trên posterior nhỏ.|penpaper@Đọc phần directed graphical models, HMM, rồi sampling;pyro@Chạy tutorial mô hình xác suất và kiểm tra posterior.
Lập kế hoạch tự động và biểu diễn tri thức|AI06 AI09|Mô tả hành động bằng điều kiện trước và hiệu ứng, rồi so với cách viết luật trong hệ chuyên gia. Kiểm tra từng bước kế hoạch bằng trình mô phỏng trạng thái.|planningdomains@Thử domain có sẵn rồi viết domain của riêng bạn;upf@Làm ví dụ mô tả bài toán và gọi planner;prolog@Làm các chương đầu về fact, rule và đệ quy
Tối ưu không cần gradient và lý thuyết trò chơi|AI07 AI08|So các metaheuristic theo cùng số lần đánh giá hàm. Với trò chơi, tính cân bằng trên ví dụ nhỏ trước khi dùng CFR.|cleveralgo@Đọc các thuật toán tiến hóa và simulated annealing;pymoo@Chạy NSGA-II và đọc Pareto front;masbook@Đọc chương trò chơi dạng chuẩn và cân bằng Nash;openspiel@Chạy ví dụ CFR trên Kuhn poker
Kết hợp học sâu với ký hiệu|AI10|Tách phần nhận thức do mạng nơ-ron đảm nhận khỏi phần suy luận theo luật, rồi đo khả năng khái quát khi ít dữ liệu.|neurosym@Đọc phần phân loại các kiểu kết hợp;deepproblog@Đọc ví dụ cộng chữ số viết tay
Tìm đường gia tăng với Lifelong Planning A*|AI12|Dùng cùng heuristic hợp lệ cho hai bản tìm kiếm. Giữ nguyên điểm đầu, đích và thứ tự cập nhật để đo phần công việc có thể tái sử dụng.|lpastar@Đọc cách cập nhật trạng thái bị ảnh hưởng thay vì mở rộng lại toàn bộ lưới.
Lập kế hoạch khi chỉ quan sát được một phần trạng thái|AI13|Viết bảng xác suất quan sát cho từng trạng thái, bảng chi phí và số bước còn lại. Tính tay một nhánh Bayes trước khi duyệt cây và thử hai mức chi phí đo.|pomdpbelief@Đọc phần trạng thái niềm tin và xem cách hành động quan sát xuất hiện trong cây quyết định.
Xếp lịch sản xuất với CP-SAT và ràng buộc dùng chung máy|AI14|Mô hình hóa mỗi công đoạn bằng một khoảng có độ dài cố định và mỗi quãng bảo trì bằng một khoảng chặn trên máy. Dùng bài rất nhỏ để liệt kê và đối chiếu lịch tối ưu trước khi tăng kích thước.|ortoolsjobshop@Đọc cách mô hình hóa thứ tự, ràng buộc dùng chung máy và hàm mục tiêu makespan.
Lập đường đi tránh xung đột cho nhiều robot trên lưới|AI15|Chốt luật chờ, bước đi và cách tính chi phí trước khi tạo bài thử. Dùng hành lang hẹp có chỗ tránh và một ca vô nghiệm trong giới hạn bước. Kiểm tra mỗi nhánh có ràng buộc riêng và bộ tìm đường xét cả ràng buộc tại ô đích sau khi robot đến.|cbspathfinding@Đọc cách CBS phối hợp tìm kiếm ở cây ràng buộc và lập đường đi ở mức từng tác tử.
So chi phí bộ nhớ của A* và IDA*|AI16|Sinh thế cờ bằng các bước đi hợp lệ từ đích và khóa danh sách thử. Chặn chu trình trên đường tìm hiện tại của IDA* và bật đo bộ nhớ trên cùng khoảng công việc ở mỗi thuật toán.|korfidastar@Xem cách IDA* chọn ngưỡng để giữ tính tối ưu với heuristic chấp nhận được.
@ml|Machine Learning trên dữ liệu bảng|Học sau Python, pandas, xác suất và đạo hàm cơ bản. Chọn một bộ dữ liệu nhỏ và dùng nó xuyên suốt các chặng baseline, mô hình và đánh giá.|Một pipeline dự đoán tái chạy được, có baseline, test set giữ riêng và báo cáo lỗi theo nhóm.|Chọn split theo đơn vị triển khai trước khi fit. Dùng validation để chọn mô hình, ngưỡng và calibration. Báo AUPRC khi lớp dương hiếm và giải thích chi phí của lỗi.|dl applied ops|P01|ML19
Thiết kế dữ liệu và baseline|ML01 ML08|Định nghĩa lúc dự đoán, target và đơn vị split. So sánh split ngẫu nhiên với split theo người dùng hoặc thời gian khi dữ liệu có phụ thuộc.|crossval@Chọn GroupKFold hoặc TimeSeriesSplit khi giả định i.i.d. không phù hợp;pitfalls@Đọc ví dụ data leakage rồi đặt preprocessing vào Pipeline.
Học các họ mô hình chính|ML02 ML03 ML07|So sánh tuyến tính, cây/boosting và một mô hình theo khoảng cách hoặc margin. Giữ cùng dữ liệu, metric và ngân sách tuning.|isl@Dùng bản Python, chương hồi quy, phân loại, cây và SVM;svmguide@Thử thay C và gamma trên pipeline có scaling;xgb@Đọc ví dụ XGBoost sau khi đã có mô hình cây baseline.;olympicai@Làm quiz Module 1–3 (trang 2–52) về KNN, K-Means, cây quyết định, Naive Bayes, ensemble và hồi quy tuyến tính.
Đo chất lượng và đọc lỗi|ML04 ML05 ML06 ML09|Đi từ cross-validation đến calibration và error slicing. Với clustering, đối chiếu độ ổn định theo seed và scaling. Với test bị dịch chuyển, so sánh error rate ở cùng coverage.|calibration@Đọc reliability plots, sau đó kiểm tra ngưỡng và xác suất trên tập riêng;modelcards@Dùng mẫu báo cáo mục đích, nhóm dữ liệu và giới hạn.
Học với lớp hiếm và chọn ngưỡng|ML17|Tạo baseline trước khi cân bằng dữ liệu. Đọc đường precision–recall và ghi số cảnh báo sai ứng với mỗi ngưỡng trên cùng tập validation.|imbalancecv@Dùng ví dụ pipeline để kiểm tra vì sao cân bằng trước khi chia làm sai lệch kết quả
Xử lý dữ liệu thiếu trong pipeline ML|ML18|Tạo cơ chế thiếu sau khi đã chia tập. Giữ cùng model và phép chia khi so hai pipeline để đo riêng ảnh hưởng của chỉ báo thiếu.|skimputation@Thử SimpleImputer và MissingIndicator trong pipeline
Ít nhãn, nhãn nhiễu và tối ưu siêu tham số|ML10 ML11|Giữ cố định tập test và ngân sách gán nhãn hoặc số lần thử khi so các phương pháp.|sklsemi@Chạy self-training và label spreading;cleanlab@Tìm nhãn nghi sai trên dữ liệu của bạn;optuna@Làm tutorial về study, pruning và so sánh trial
Giải thích mô hình và bất định|ML12 ML13 ML16|Giải thích mô hình bằng nhiều phương pháp và kiểm tra độ ổn định. Với bất định, đo coverage thực tế thay vì tin vào xác suất mô hình đưa ra.|molnar@Đọc các chương PDP, SHAP và counterfactual;conformal@Làm ví dụ split conformal ở phần đầu;gpml@Đọc chương 2 về hồi quy Gaussian process
Dữ liệu thay đổi và trực quan hóa embedding|ML14 ML15|Mô phỏng drift có kiểm soát để đo độ trễ phát hiện. Khi trực quan hóa, thử nhiều tham số trước khi kết luận về cụm.|river@Chạy ví dụ học tăng dần và phát hiện drift;avalanche@Chạy benchmark chia tác vụ và chiến lược replay;clreading@Đọc trang 37–46 trong bản PDF tiếng Việt (57 trang) và đối chiếu bảng 14 với kết quả TRACE trong notebook;labcontinual@Đo mức quên trên bốn miền giả lập trong P41;tsne@Thử các ví dụ tương tác về perplexity
Hồi quy phân vị và khoảng dự báo|ML19|So mô hình trên cùng tập test đã giữ riêng. Quan sát nhóm bị bao phủ thấp dù điểm tổng gần mức 90%.|skquantile@Xem ví dụ học phân vị, đo pinball loss và kiểm tra độ phủ của khoảng.
Kiểm tra ràng buộc đơn điệu với mô hình cây|ML20|Chọn chiều đơn điệu từ giả định của bài toán. Giữ các biến khác cố định khi sinh cặp và dùng cùng split cho hai mô hình. Kiểm tra ở nhiều giá trị của các biến còn lại để xem ràng buộc hoạt động trong từng bối cảnh.|skmonotonic@Dùng ví dụ ràng buộc theo đặc trưng để chọn dấu và thiết kế các cặp kiểm thử.
Huấn luyện stacking bằng dự đoán ngoài fold|ML21|Đặt tiền xử lý trong pipeline của từng mô hình để nó được học lại bên trong mỗi fold. Khi tạo đặc trưng cho test, fit lại mô hình cơ sở trên phần train đầy đủ và giữ nguyên mô hình tầng hai.|skstacking@Đối chiếu cách API dùng cross-validation cho tầng cuối và fit lại các mô hình cơ sở.
Chọn ngưỡng cho mô hình phân loại đa nhãn|ML22|Chọn mục tiêu ngưỡng và cách xử lý nhãn có quá ít mẫu trước khi chạy. Đo riêng các yêu cầu có nhiều nhãn và các yêu cầu không có nhãn. Giữ cách tiền xử lý và bộ phân loại giống nhau.|skmultilabelf1@Xem cách tính F1 từ ma trận chỉ báo đa nhãn và ý nghĩa các lựa chọn average.
Học phân loại khi chỉ một phần mẫu dương có nhãn|ML23|Giữ nhãn thật của test ngoài mọi bước fit. Ghi rõ giả định mỗi mẫu dương có cùng xác suất được gán nhãn, cách giới hạn dự đoán trong khoảng 0 đến 1 và kết quả khi giả định bị vi phạm.|elkanpu@Đọc quan hệ giữa xác suất có nhãn và xác suất dương thật dưới giả định gán nhãn ngẫu nhiên.
Chọn ngưỡng phát hiện theo giới hạn báo nhầm|ML24|Lập bảng điểm theo thứ tự giảm dần. Chuyển tất cả mẫu cùng điểm sang nhóm dự đoán dương trong cùng một bước. Ghi trước cách xử lý khi nhiều ngưỡng cho cùng tỷ lệ bỏ sót, chẳng hạn ưu tiên ngưỡng có ít báo nhầm hơn.|sklearndet@Đọc định nghĩa FPR và FNR ở từng ngưỡng rồi đối chiếu quy tắc xử lý điểm bằng ngưỡng với bảng đếm tay.
@dl|Deep Learning, hiểu gradient rồi tối ưu huấn luyện|Biết mô hình tuyến tính và chain rule. Dùng mạng đủ nhỏ để debug trên CPU trước khi tăng dữ liệu hoặc GPU.|Một training loop lưu checkpoint, tái chạy được và có thí nghiệm kiểm tra ảnh hưởng của một thay đổi.|Thử overfit một batch để kiểm tra pipeline. So sánh trên cùng ngân sách tính toán và theo dõi cả validation loss lẫn metric tác vụ.|cv llm gen|P02
MLP và backpropagation|DL01 DL02|Viết một scalar autodiff nhỏ và training loop có validation. Đối chiếu gradient của một lớp với PyTorch.|karpathy@Bắt đầu bằng micrograd trước khi sang GPT;torchbasics@Làm theo thứ tự Tensors, Datasets & DataLoaders, Autograd và Optimization.;olympicai@Làm Module 4 (trang 53–83) về logistic và softmax regression. Phần 4.5 luyện PyTorch.
Keras và TensorFlow: huấn luyện cùng mô hình trên hai framework|DL21|Giữ nguyên dữ liệu, split và kiến trúc khi chuyển sang Keras để mọi khác biệt đến từ framework. Ghi phiên bản Keras, backend và thiết bị trước khi so thời gian chạy.|kerasguides@Đọc Functional API, phần huấn luyện bằng fit và phần lưu, nạp mô hình;tfguide@Tra tf.data và SavedModel khi cần đưa mô hình sang môi trường phục vụ
Huấn luyện và khái quát hóa|DL03 DL04 DL08|Dùng một tập ảnh nhỏ để xem ảnh hưởng của learning rate, augmentation và transfer learning. So sánh qua nhiều seed khi có thể.|udl@Đọc backprop, initialization và regularization;fastcourse@Làm phần neural-net foundations và convolution;simclr@Đọc cách tạo cặp augmentation và đánh giá encoder bằng linear probe.;olympicai@Làm quiz 5.1–5.4 (trang 85–107) về CNN và khái quát hóa, rồi Module 6 (trang 136–199) về khởi tạo, optimizer, augmentation và knowledge distillation.
Chẩn đoán lỗi huấn luyện mạng nơ-ron|DL15|Kiểm tra trực tiếp vài mẫu và nhãn trước khi xem loss. Dùng một batch để xác nhận đường cập nhật tham số trước khi tăng dữ liệu.|trainrecipe@Làm bài overfit một batch rồi thử lỗi có chủ đích
Khôi phục huấn luyện từ checkpoint|DL14|Cố định runtime và generator dùng trộn dữ liệu. Lưu epoch đã hoàn tất cùng toàn bộ trạng thái cần để bắt đầu đúng batch của epoch kế tiếp.|torchcheckpoint@Làm ví dụ general checkpoint rồi thêm scheduler và RNG của bài thực hành
Attention và hiệu suất|DL05 DL06 DL07|Tự cài đặt attention có cơ chế che token. Đo hiệu năng khi thay đổi độ chính xác số và kích thước lô trên một thiết bị trước khi thử huấn luyện phân tán.|attn@Đọc phần scaled dot-product attention và multi-head attention;ddp@Sau khi profile một thiết bị, đọc tổng quan lựa chọn DDP/FSDP.
Kiến trúc mới và nén mô hình|DL09 DL10|So kiến trúc theo độ dài chuỗi, bộ nhớ và chất lượng trên cùng ngân sách. Với nén mô hình, đo latency thật thay vì chỉ đếm tham số.|mamba@Đọc phần selective state space và so sánh độ phức tạp;s4@Đọc phần giới thiệu về mô hình không gian trạng thái;kd@Đọc phần soft target và nhiệt độ
Học ít dữ liệu và tính đối xứng|DL11 DL12|Dùng episode có lớp chưa thấy khi đánh giá few-shot. Với dữ liệu có đối xứng, thử tập test bị biến đổi để thấy lợi ích của ràng buộc kiến trúc.|protonets@Đọc thuật toán và cách dựng episode;gdl@Đọc phần nguyên lý đối xứng và các ví dụ grid, group, graph;e3nn@Làm ví dụ mạng đẳng biến đầu tiên
Huấn luyện mô hình lớn|DL13|Đo bộ nhớ đỉnh và thông lượng khi chuyển từ DDP sang FSDP, rồi đọc khi nào cần tensor hoặc pipeline parallelism.|ultrascale@Đọc theo thứ tự data, tensor rồi pipeline parallelism;fsdp@Làm ví dụ bọc mô hình với FSDP;zero@Đọc các giai đoạn ZeRO 1 đến 3
BatchNorm và tính nhất quán khi suy luận|DL16|Chạy với checkpoint đã lưu và tách tác động của model.eval() khỏi việc tắt tính gradient. Giữ Dropout ngoài mô hình nhỏ để quy sai khác đúng cho BatchNorm.|torchbatchnorm@Đối chiếu cách lớp dùng thống kê trong train và eval với cấu hình track_running_stats mặc định.
Kiểm thử gradient của toán tử PyTorch tự viết|DL17|Kiểm tra toán tử trên CPU với tensor nhỏ trước khi đưa vào vòng lặp train. Chọn điểm trơn và thử chiều broadcast có độ dài lớn hơn một để bắt lỗi cộng thiếu gradient.|torchgradcheck@Đọc cách so gradient giải tích và gradient số, rồi chọn dtype cùng dung sai trước khi chạy.
Đánh giá mô hình bằng trung bình trượt trọng số EMA|DL18|Dùng mô hình nhỏ không có BatchNorm để tập trung vào tham số học được. Chọn decay trên validation và ghi rõ thời điểm cập nhật. Khi lưu, giữ cả trọng số đang train và bản EMA nếu cần tiếp tục thí nghiệm.|torchemaweights@Tìm cách tạo AveragedModel với hàm EMA và thời điểm gọi update_parameters.
Kiểm tra gradient accumulation khi số token mỗi lô khác nhau|DL19|Dùng cùng trọng số ban đầu và phép tính FP32. Chọn mô hình không có BatchNorm hoặc dropout trong phép thử. Đặt lại gradient giữa các cấu hình và so gradient trước các bước clipping hoặc cập nhật tham số.|hfgradaccumloss@Đọc ví dụ chuẩn hóa loss theo tổng token hợp lệ trong nhóm tích lũy.
So BatchNorm và GroupNorm khi microbatch nhỏ|DL20|Chọn số nhóm chia hết số kênh. Dùng cùng số bước optimizer và ghi kích thước microbatch thực. Phân biệt phép gom gradient với cách lớp chuẩn hóa tính thống kê ở lượt tiến.|groupnormpaper@Xem các trục dùng để tính thống kê chuẩn hóa và cách bài báo thử với batch nhỏ.
@cv|Computer Vision, từ ảnh 2D đến hình học 3D|Bắt đầu với OpenCV và đại số tuyến tính. Học CNN/transfer learning trước detection và segmentation. Đọc camera geometry song song nếu mục tiêu là robotics.|Một pipeline xử lý ảnh hoặc video có baseline, lỗi theo môi trường và benchmark trên thiết bị chạy demo.|Chia dữ liệu theo video, phiên chụp hoặc camera. Khi so tốc độ, viết rõ kích thước ảnh, batch size, thiết bị và p95 latency.|robot gen ops|P03|CV18
Ảnh và bộ phân loại|CV01 CV02 CV08|Thử filter, threshold và morphology trên ảnh tài liệu, sau đó dùng transfer learning trên tập ảnh có nhãn. Soát một mẫu annotation thủ công.|opencv@Đọc phần Image Processing trước khi dùng hình học;opencvsrc@Nếu cần đọc mã ví dụ, mở thư mục py_imgproc;visionnotes@Đọc image classification và convolutional networks.
Detection, segmentation và video|CV03 CV04 CV05|Dùng AP cho detection, mIoU hoặc Dice cho segmentation. Với tracking, xem lỗi đổi ID lúc vật thể bị che khuất.|coco@Đọc định dạng annotation và quy tắc đánh giá;ultra@Dùng hướng dẫn train và validation cho một detector nhỏ;segment@Đọc paper sau khi đã hiểu mask và IoU.;olympicai@Làm Module 7 (trang 200–309) về localization, object detection, YOLO, U-Net, dữ liệu mất cân bằng và visual grounding.
Camera, tái dựng và edge|CV06 CV07|Hiệu chuẩn camera, kiểm tra reprojection error, rồi thử thay góc hoặc nguồn ảnh. Khi export model, đo khả năng tái lập preprocessing.|cs231a@Đọc theo thứ tự camera models, calibration, epipolar geometry, reconstruction;onnx@Chạy model đã export rồi kiểm tra đầu ra so với PyTorch.
OCR và dữ liệu không gian|CV09 CV10|Tách bài toán đọc chữ, khôi phục thứ tự đọc và trích trường. Nếu học 3D, kiểm tra độ nhạy của điểm tái dựng với khoảng cách camera.|layoutlm@Đọc processor dùng image, token và bbox;cs231a@Chọn các bài stereo, triangulation và reconstruction.
Tái dựng 3D bằng mạng nơ-ron|CV11|Ước lượng camera cẩn thận trước khi huấn luyện. Giữ một số ảnh làm tập kiểm tra góc nhìn mới.|nerfstudio@Làm quickstart với dữ liệu tự chụp;nerf@Đọc phần volume rendering và positional encoding;gsplat@Đọc phần biểu diễn Gaussian và rasterization
Mô hình nền tảng thị giác và video|CV12 CV13|So linear probe trên đặc trưng pretrained với fine-tune. Với video, đo chi phí theo số khung hình được lấy mẫu.|dinov2@Đọc phần đánh giá bằng linear probe;owlvit@Đọc cách truy vấn vật thể bằng văn bản;hfvideo@Làm ví dụ fine-tune phân loại video
Hiệu chuẩn, point cloud và nhận dạng 3D|CV14 CV15 CV16|Hiệu chuẩn camera cẩn thận trước mọi phép đo 3D. Với point cloud, đo kết quả từng bước lọc và đăng ký rồi mới huấn luyện mô hình phát hiện 3D.|opencvcalib@Làm tutorial hiệu chuẩn với bảng checkerboard;charuco@Dùng ChArUco khi bảng dễ bị che;open3d@Làm các tutorial về lọc, RANSAC và ICP;openpcdet@Chạy PointPillars trên tập dữ liệu nhỏ;olympicai@Làm quiz 10.12–10.13 (trang 576–595) về point cloud.
Đánh giá trích xuất tài liệu|CV17|Giữ hóa đơn có bố cục mới và trường thiếu trong tập test. Chấm đúng giá trị và bằng chứng riêng, rồi xem lỗi theo ánh sáng và độ mờ.|labreceipt@Xem cách tách preprocessor và extractor;practicestrict@Viết test cho trường số và giá trị trống;labcord@Đọc schema và annotation các trường;labpaddleocr@Chọn OCR baseline cho bài P29.
Ước lượng tư thế người từ ảnh 2D|CV18|Kiểm tra thứ tự khớp và hệ tọa độ trước khi chấm. Xem riêng lỗi do bỏ sót người và lỗi định vị khớp trên người đã phát hiện.|keypointrcnn@Đọc cấu trúc dự đoán và cách ánh xạ các khớp về ảnh gốc
Đánh giá theo dõi đa đối tượng bằng HOTA và IDF1|CV19|Khóa đầu ra detector trước khi đổi cách ghép. Đọc song song DetA và AssA để xem một cải tiến có tác động ở phần nào của HOTA.|trackeval@Xem định dạng dữ liệu MOT và cách lấy HOTA, DetA, AssA và IDF1.
Phân đoạn vật thể qua che khuất trong video với SAM 2|CV20|Giữ model, clip và prompt ban đầu giống nhau ở hai lượt. Đánh dấu sẵn đoạn che khuất và loại bỏ khung hiệu chỉnh khỏi phép so IoU để quan sát khả năng truyền mặt nạ về sau.|sam2video@Xem cách SAM 2 dùng bộ nhớ cho video và tiếp nhận prompt ở khung hình mới.
Căn chỉnh ảnh mặt phẳng với homography và RANSAC|CV21|Đặt ngưỡng RANSAC theo độ phân giải ảnh và ghi hướng ánh xạ giữa hai ảnh. Dùng mốc không tham gia fit, rồi thử dữ liệu ít texture hoặc cụm điểm gần thẳng hàng.|cvhomographyransac@Đọc cách findHomography trả về mặt nạ inlier và cách chiếu điểm để kiểm tra phép biến đổi.
Phát hiện vật thể nhỏ bằng cách chia ảnh thành vùng chồng lấn|CV22|Chọn kích thước tile và quy tắc gộp trên tập phát triển nhỏ. Giữ cùng detector và thiết bị, ghi rõ độ phân giải đầu vào thực tế ở cả hai cách chạy. Chấm kích thước vật thể trên ảnh gốc.|sahipaper@Đọc quy trình sliced inference để chọn kích thước và phần chồng lấn cho thử nghiệm.
Kiểm tra detector trước nhiễu ảnh có kiểm soát|CV23|Chọn phép biến đổi không đổi hình học để dùng lại hộp nhãn. Lưu danh sách ảnh, seed và tham số nhiễu. Khóa bước tiền xử lý trước khi xem kết quả test. Ghi môi trường thật nào chưa được mô phỏng bởi bộ nhiễu.|detcorruptions@Đọc cách tác giả phân nhóm biến đổi và báo suy giảm theo mức nhiễu.
Chấm định vị hành động trong video bằng tIoU và AP|CV24|Chỉ ghép trong cùng video và lớp hành động. Bắt đầu lại với toàn bộ nhãn ở mỗi ngưỡng. Tính AP bằng cách nhân mỗi bước tăng recall với precision lớn nhất từ hạng đó trở về sau rồi cộng lại.|activitynetdet@Đọc compute_average_precision_detection để đối chiếu thứ tự ghép, cách khóa nhãn và phép tích phân đường precision–recall.
@robot|Robotics, từ mô hình chuyển động đến robot mô phỏng|Cần đại số tuyến tính và Python. Học động học, điều khiển và ROS 2 trước khi tích hợp perception. Xác nhận bộ ROS/Gazebo tương thích trước khi cài.|Một robot mô phỏng tìm đường hoặc gắp vật, có cấu hình chạy lại và rosbag để phân tích lỗi.|Khi hệ thống sai pose, kiểm tra frame, hướng trục, đơn vị, timestamp và extrinsics trước khi chỉnh mô hình hoặc planner.|classic cv rl sys|P04
Pose, động học và điều khiển|RB01 RB02|Vẽ hệ trục trên giấy, cài FK/IK cho tay máy phẳng, rồi điều khiển một robot mô phỏng bám quỹ đạo.|modernrobot@Học chương 3, 4, 6 và 11 theo bài thực hành;pyrobot@Chạy một ví dụ điều khiển và đọc giả định về mô hình chuyển động.;porabook@Đọc chương 1–3 về mô hình động lực học, tối ưu quỹ đạo và điều khiển bám quỹ đạo.;poraex@Làm notebook ch01–ch03 sau mỗi chương, mở trên Colab nếu chưa muốn cài môi trường.;poralectures@Xem các buổi AA174A về tối ưu quỹ đạo và điều khiển. Chuyển sang AA203 khi cần học sâu điều khiển tối ưu và MPC.
ROS 2 và tích hợp cảm biến|RB03 RB08 RB09|Dựng URDF, publish tf2 và ghi rosbag. Kiểm tra timestamp rồi thêm nhiễu vào odometry hoặc IMU trong mô phỏng.|ros@Học node, topic, action, tf2 và URDF;gazros@Kiểm tra cặp phiên bản ROS/Gazebo và bridge;labekfdocs@Đọc mô hình chuyển động và phép đo rồi thử so EKF với odometry trong P28;roscpp@Làm publisher–subscriber C++ và đo khi subscriber xử lý chậm.;porabook@Đọc chương 5 về cảm biến, chương 11–12 về định vị, lọc và bộ lọc xấp xỉ cho ước lượng trạng thái, rồi làm notebook ch11 và ch12.
Chọn navigation hoặc manipulation|RB04 RB05 RB06 RB07|Với robot di động, đo success rate và sai số pose trên nhiều vị trí đích. Với tay máy, đo sai số vật thể và tỷ lệ gắp trước khi thử robot learning.|navsetup@Đọc setup guide cho TF, odometry và footprint;moveit@Làm planning scene và pick-and-place với mô phỏng;lerobot@Chỉ bắt đầu imitation learning khi đã có baseline và tập demonstration.;porabook@Với robot di động, đọc chương 13–14 về định vị và SLAM. Đọc chương 8–10 về nhận thức trước RB05, chương 18–19 về học tăng cường và học bắt chước trước RB07.;poraslides@Dùng slide AA174A để ôn EKF localization, SLAM và state machine trước khi cài.
Điều phối điều hướng bằng behavior tree|RB18|Vẽ cây điều hướng trước khi sửa XML. Đặt giới hạn phục hồi và theo dõi node nào đang chạy khi mục tiêu bị chặn hoặc hủy.|nav2behavior@Lần theo luồng lập kế hoạch, bám đường và phục hồi của cây Nav2 mẫu
Motion planning và mô phỏng vật lý|RB10 RB12|Tách không gian cấu hình khỏi không gian làm việc khi biểu diễn vật cản. Mô phỏng tiếp xúc trước khi tin vào kết quả điều khiển.|ompl@Làm tutorial lập kế hoạch hình học;pyrobot@Chạy ví dụ RRT và PRM;mujoco@Đọc phần mô hình hóa MJCF và mô phỏng tiếp xúc;porabook@Đọc chương 4 về motion planning rồi làm notebook ch04 trước khi so RRT với PRM.
Xe tự hành|RB11|Ghép các tầng nhận thức, dự đoán và lập kế hoạch trong mô phỏng, đo riêng từng tầng trước khi đánh giá toàn hệ thống.|carla@Làm các phần cảm biến, giao thông và kịch bản;nuscenes@Đọc định dạng dữ liệu và tác vụ dự đoán quỹ đạo
Hiệu chuẩn đa cảm biến và hợp nhất|RB13 RB14|Kiểm tra extrinsic và độ lệch thời gian trước khi hợp nhất. So từng cảm biến riêng với kết quả hợp nhất trên cùng dữ liệu.|kalibr@Đọc hướng dẫn hiệu chuẩn nhiều camera và camera–IMU;lidarcam@Thử hiệu chuẩn LiDAR–camera trên dữ liệu mẫu;handeye@Đọc mô tả hàm calibrateHandEye;gtsam@Đọc ví dụ factor graph và IMU preintegration;porabook@Đọc chương 6 về mô hình camera và hiệu chuẩn, chương 15 về hợp nhất cảm biến và theo dõi vật thể.
ROS 2 nâng cao và tăng tốc trên GPU|RB16 RB15|Đo độ trễ từng node trước khi tối ưu. Dùng composition và đường ống tăng tốc khi đã biết nút thắt nằm ở đâu.|ros2concepts@Đọc phần executor, lifecycle và composition;ros2distros@Kiểm tra thời hạn hỗ trợ trước khi chọn bản phân phối;isaacros@Chạy ví dụ suy luận DNN và đo độ trễ
Bộ não robot|RB17|Coi LLM là bộ lập kế hoạch cần kiểm tra: mọi hành động phải đi qua API kỹ năng có ràng buộc an toàn.|saycan@Đọc cách kết hợp LLM với khả năng thực hiện kỹ năng;codeaspolicies@Đọc cách sinh mã điều khiển từ lệnh;openvla@Đọc kiến trúc và cách đánh giá VLA;pi0@Đọc cách sinh hành động liên tục bằng flow matching
Phát lại dữ liệu ROS 2 cho kiểm thử hồi quy|RB19|Chốt topic cần ghi và lưu cấu hình node trước khi phát. Kiểm tra node dùng đúng đồng hồ và có nhận đủ thông điệp rồi mới so đầu ra.|rosbagreplay@Đọc cách ghi, phát lại và cấu hình QoS hoặc đồng hồ mô phỏng cho một bag.
Tra cứu phép biến đổi ROS 2 theo thời điểm cảm biến|RB20|Dùng cùng nguồn thời gian cho dữ liệu cảm biến và cây TF. Bắt đầu với trục tịnh tiến duy nhất để có nghiệm tay, rồi tăng độ trễ cho đến khi truy vấn vượt lịch sử lưu trong buffer.|tf2timestamp@Xem khác biệt giữa tra cứu phép biến đổi mới nhất và tra cứu có timestamp cùng timeout.
Điều chỉnh khoảng nhìn trước của bộ bám đường Pure Pursuit|RB21|Giữ cách lấy điểm trên tuyến và giới hạn tốc độ quay cố định. Thử ít nhất một vị trí xuất phát lệch đường. Đặt điều kiện kết thúc và ghi ca mất điểm nhìn trước trong mô phỏng.|coulterpursuit@Đọc cách chuyển điểm nhìn trước sang hệ tọa độ robot và khảo sát ảnh hưởng của khoảng nhìn.
Kiểm tra độ nhất quán của bộ lọc Kalman bằng NIS|RB22|Dùng innovation trước khi cập nhật trạng thái. Với một phép đo vô hướng, chia bình phương innovation cho phương sai dự đoán của innovation và dùng khoảng chi bình phương một bậc tự do. Chốt đoạn khởi động bỏ qua và lặp trên nhiều quỹ đạo.|kalmanconsistency@Xem cách NIS kiểm tra độ nhất quán của bộ lọc khi quan sát được dữ liệu đo.
@llm|NLP và LLM, từ token đến đánh giá mô hình|Nếu muốn xây ứng dụng, học Python và HTTP cơ bản rồi gọi LLM qua API. Nếu muốn tự huấn luyện hoặc tinh chỉnh, học PyTorch, attention và đánh giá trước.|Một ứng dụng có schema và bộ kiểm thử, hoặc một mini-GPT/adapter có baseline, tập test và báo cáo tài nguyên.|Tách bài toán hiểu và truy xuất tri thức khỏi mục tiêu đổi hành vi đầu ra. Khi so mô hình, giữ prompt, tập test và thiết lập decoding cố định.|rag agents ops|P07
Gửi request LLM đầu tiên|LM16|Chọn một API cloud hoặc chạy Ollama trên máy cá nhân. Gửi prompt tóm tắt bằng cURL hoặc SDK Python, đọc văn bản và số token từ phản hồi. Giữ API key trong biến môi trường của backend. Sau khi nhận được phản hồi đầy đủ, thử streaming, đặt timeout và mô phỏng rate limit.|openaiquick@Thử client.responses.create với model và input;claudeapi@Gửi model, messages và max_tokens tới Messages API;geminiapi@Chạy ví dụ sinh văn bản bằng Google Gen AI SDK;ollamachat@Gọi POST http://localhost:11434/api/chat với tên model đã tải, messages và stream=false để nhận một JSON;openaistream@Đọc cách nhận từng phần văn bản và phát hiện lỗi giữa luồng;vllmapi@Thử Chat Completions với base_url của máy chủ vLLM khi cần tự host
Gọi LLM với ảnh và văn bản|LM18|Bắt đầu bằng một ảnh nhỏ có đáp án rõ. Kiểm tra model và cách truyền ảnh của từng API trước khi đổi nhà cung cấp.|openvisionapi@Thử input_image trong Responses API hoặc đối chiếu cách gửi ảnh của Ollama
NLP, tokenizer và biểu diễn|LM01|So sánh TF-IDF với embedding trên dữ liệu tiếng Việt. Ghi số token, lỗi dấu, từ hiếm và độ dài khác nhau.|cs224n@Đọc word vectors và language modeling;tokquick@Train BPE nhỏ, xem offsets và thử cùng từ ở dạng Unicode khác nhau.;olympicai@Làm quiz 9.1–9.2 (trang 382–400) về tokenizer và Module 8 (trang 310–379) về POS tagging, NER, hỏi đáp và dịch máy.
Trích xuất dữ liệu theo JSON schema|LM03|Dùng mô hình để trích chủ đề và mức độ ưu tiên từ phản hồi khách hàng giả lập. Kiểm tra schema và thử trường hợp văn bản thiếu thông tin.|promptguide@Viết prompt có ví dụ và yêu cầu định dạng đầu ra;ollamachat@Thử tham số format với model hỗ trợ JSON schema
Chat template và lịch sử hội thoại|LM17|In chuỗi sau khi áp template để thấy hai model mã hóa vai trò khác nhau thế nào. Khi cắt lịch sử, giữ chỉ dẫn nếu model hỗ trợ và giữ câu hỏi hiện tại.|hfchattemplate@Dùng apply_chat_template và kiểm tra khi nào cần add_generation_prompt
Từ attention đến GPT|LM02|Dùng causal mask để che các token phía sau. Huấn luyện mô hình GPT nhỏ rồi thử thay đổi temperature và top-p khi sinh văn bản.|buildllm@Làm chương 2–4 theo thứ tự dữ liệu, attention và dựng GPT;rasbtgpt@Dùng notebook chương 4 để kiểm tra từng khối decoder;labgpttrain@Mở chương 5 khi muốn viết vòng lặp train P27;cs336@Chọn bài về tokenization, architecture và data nếu muốn học sâu;hfllm@Dùng chương về pretrained models, tokenizers và Datasets.
So sánh kiến trúc hiện đại|LM09|Vẽ một decoder block rồi đối chiếu attention và feed-forward giữa hai model. Tính dung lượng KV ở cùng batch, chiều dài context và dtype, rồi tách tham số tổng khỏi tham số hoạt động.|archgallery@Dùng chế độ so sánh hai model và đối chiếu với config;gqapaper@Đọc cách nhóm các query head dùng chung KV;mixtral@Quan sát router chọn expert theo token.
Fine-tuning, đánh giá và inference|LM04 LM05 LM06|Đo prompt baseline trước khi thêm adapter. Báo chất lượng, giới hạn VRAM, TTFT và throughput. Có thể chạy mô hình nhỏ trên CPU để kiểm tra pipeline.|peft@Làm ví dụ LoRA rồi xem checkpoint chứa gì;rasbtinstruct@Xem format instruction và hàm loss trong chương 7;unslothguide@Chọn notebook theo model, sequence length và cấu hình phần cứng;lm_eval@Xem cách khai báo task và chạy cùng cấu hình đánh giá.;olympicai@Làm quiz 9.10–9.16 (trang 474–510) về pretraining, GPT-1 và GPT-2, fine-tuning, reasoning, alignment, PEFT và RLHF.
Tiếng Việt và ngữ cảnh dài|LM07 LM08|Đo lỗi theo dấu, Unicode, từ hiếm và vị trí thông tin. Dùng cùng câu hỏi để tách ảnh hưởng của độ dài khỏi thay đổi nội dung.|tokquick@So sánh tokenizer trên chuỗi tiếng Việt NFC và NFD;lostmiddle@Đọc thiết kế thí nghiệm theo vị trí bằng chứng và thử lại trên model nhỏ.
NLP kinh điển: gán nhãn, dịch và tóm tắt|LM10 LM11|Tách lỗi do tách từ, căn nhãn subword và mô hình khi làm NER tiếng Việt. Với văn bản sinh, đối chiếu metric tự động với điểm người chấm.|hftokencls@Làm ví dụ NER và căn nhãn với subword;underthesea@Thử tách từ và NER tiếng Việt;comet@So COMET với BLEU trên cùng bản dịch
Suy luận và dữ liệu tổng hợp|LM12 LM13|Đo độ chính xác theo số token sinh ra để thấy chi phí của suy luận. Khi sinh dữ liệu, ghi nguồn và kiểm tra trùng với tập test.|selfconsistency@Đọc cách lấy mẫu nhiều chuỗi và bỏ phiếu;r1@Đọc phần huấn luyện bằng RL và chưng cất;selfinstruct@Đọc quy trình sinh và lọc dữ liệu
Chạy cục bộ và LLM cho mã nguồn|LM14 LM15|Chọn mức lượng tử hóa bằng đo chất lượng trên bộ câu hỏi cố định. Với mã nguồn, chỉ tin kết quả đã chạy qua test trong sandbox.|llamacpp@Đọc hướng dẫn build và các mức lượng tử hóa GGUF;codex@Đọc định nghĩa pass@k và cách ước lượng không chệch;swebench@Xem cách đánh giá bản vá bằng test của repo
Giải mã theo ngữ pháp và kiểm tra ngữ nghĩa|LM19|Chọn một schema nhỏ nằm trong phần backend hỗ trợ. Dùng Pydantic kiểm tra đầu ra ở cả hai cấu hình và chấm riêng giá trị theo văn bản gốc.|llamagrammars@Xem cú pháp GBNF và giới hạn khi chuyển JSON Schema thành grammar.
Chọn ví dụ few-shot theo độ liên quan và ngân sách token|LM20|Loại mẫu gần trùng khỏi tập ví dụ, giữ model và schema cố định rồi tính ngân sách bằng tokenizer của model. So ngẫu nhiên trên vài seed để tránh kết luận từ một lượt chọn thuận lợi.|iclretrieval@Xem cách nghiên cứu chọn ví dụ từ tập huấn luyện theo mức liên quan đến đầu vào.
Kiểm thử tokenizer trên văn bản đa ngôn ngữ|LM21|Giữ ngữ liệu huấn luyện và tập đánh giá cùng loại văn bản giữa các phép so. Chấm khôi phục với dạng chuẩn hóa dự kiến và lưu sai khác với văn bản gốc để thấy tác động của chuẩn hóa.|sentencepiecepaper@Đọc cách SentencePiece huấn luyện từ văn bản thô, biểu diễn khoảng trắng và áp dụng chuẩn hóa.
Chọn tầng mô hình theo chất lượng và ngân sách suy luận|LM22|Tạo cấu hình giá và giới hạn từ trước. Cho bộ kiểm tra đọc các ràng buộc mà hệ thống thực sự biết khi suy luận. Ghi riêng ca trả về đúng schema nhưng điền sai dữ kiện để đánh giá giới hạn của tín hiệu chuyển tầng.|frugalgptcascade@Đọc thiết kế cascade và cách bài báo so sánh chất lượng ở nhiều mức chi phí.
Đo cái giá của tinh chỉnh LoRA trên tác vụ ngoài miền|LM23|Dùng tập ngoài miền phù hợp khả năng muốn giữ, chẳng hạn trích một schema khác hoặc phân loại ngắn. Chọn cấu hình trên validation, khóa tập test và giữ cùng prompt, chat template cùng thiết lập giải mã.|lora@Đọc cách LoRA giới hạn hạng của phần cập nhật và cách tác giả so cấu hình rank.
@rag|Search và RAG, từ truy hồi đến câu trả lời có dẫn chứng|Bắt đầu bằng NLP và ứng dụng LLM cơ bản. Tạo một tập câu hỏi có tài liệu liên quan được gán nhãn trước khi chọn embedding hoặc vector database.|Một chatbot tài liệu có trích dẫn, biết dừng khi thiếu bằng chứng và có báo cáo cho từng tầng.|Đo retrieval và generation riêng. Chạy BM25, dense, hybrid và rerank trên cùng truy vấn. Định vị lỗi theo ingestion, retrieval, reranking hoặc generation.|llm agents graph safety|P06
Index, chunking và baseline truy hồi|RA01|Chọn một bộ tài liệu có phiên bản và ID. Đo Recall@k cho BM25 hoặc dense trước khi thêm framework.|ragnotion@Đọc mục 4.1 và 4.2.1 để nắm luồng RAG và tạo baseline;ragpaper@Đọc sơ đồ retriever và generator;labsimplerag@Chạy notebook Simple RAG trước khi thêm ngữ cảnh hoặc reranking;pyserini@Chạy baseline sparse trên corpus nhỏ;llamaindex@Đọc ingestion, nodes, indexing và query nếu dùng LlamaIndex.;olympicai@Làm quiz 10.4–10.5 (trang 525–541) về agentic RAG và hệ thống học tập kiểu NotebookLM.
Chọn cơ sở dữ liệu vector: Chroma, Qdrant, Weaviate, Milvus, Pinecone và pgvector|RA17|Dùng cùng embedding và cùng bộ truy vấn cho mọi hệ. Bắt đầu với Chroma hoặc pgvector trên máy cá nhân, chỉ chuyển sang hệ tự host khác hoặc dịch vụ quản lý khi đã đo được nhu cầu về quy mô, bộ lọc hoặc vận hành.|chromadocs@Chạy client cục bộ và thử lọc metadata;qdrant@Đọc phần lọc payload và hybrid query;weaviatedocs@Đọc phần hybrid search và cấu hình chỉ mục;milvusdocs@Thử Milvus Lite trước khi dựng cụm;pineconedocs@Đọc phần index serverless và namespace, đặt giới hạn chi phí trước khi nạp dữ liệu;pgvector@So chỉ mục HNSW với IVFFlat trên cùng bảng
Hybrid retrieval và reranking|RA02 RA06|Dùng bi-encoder hoặc BM25 lấy ứng viên, rồi cross-encoder xếp lại. Thử trên truy vấn tên riêng, mã chính xác và paraphrase.|ragnotion@Xem mục 4.2.5 để nhận diện vai trò của từng retriever trong hybrid search;rerank@Dùng sơ đồ retrieve/re-rank, giữ cùng tập ứng viên để đo hiệu ứng của reranker;beir@Xem cách dùng qrels, nDCG và Recall@k;irlecture@Xem phần biểu diễn văn bản và scoring, rồi tự xây relevance judgments trên tập nhỏ;labrerank@Giữ các ứng viên cố định rồi đo thêm hiệu quả và độ trễ của reranker trong P30.
Truy hồi tài liệu Việt–Anh|RA11|Giữ nguyên corpus và nhãn qua các cách truy hồi. Tạo biến thể không dấu từ câu hỏi có sẵn để so theo từng cặp.|multilinguale5@Kiểm tra tiền tố và giới hạn độ dài được nêu trong model card
Benchmark chỉ mục vector có lọc|RA10|Lưu tập kết quả exact theo từng bộ lọc trước khi tạo HNSW. Xem kế hoạch truy vấn để xác nhận câu SQL dùng đúng đường chạy cần đo.|pgvector@Đọc các mục HNSW và Filtering, thử thay đổi hnsw.ef_search
Trích dẫn, đánh giá và cập nhật|RA03 RA04 RA05|Đặt câu hỏi ngoài phạm vi, tài liệu mâu thuẫn và nguồn đã cập nhật. Đo độ đúng trích dẫn, độ bao phủ và latency.|ragmetrics@Chọn metric theo tầng, kiểm tra bằng một tập nhãn người nhỏ;drive3@Tài liệu tiếng Việt về ingestion và index. Dùng docs LlamaIndex để cập nhật API.;diagramdesign@Vẽ hai nhánh của bước trả lời trong P06. Thử một câu có bằng chứng và một câu ngoài phạm vi.
Contextual RAG và dự án Second Brain|RA07|Thêm ngữ cảnh cho chunk trước khi index hoặc truy hồi chunk nhỏ rồi lấy đoạn cha. Giữ nguyên qrels, reranker và budget để tách hiệu quả của từng thay đổi.|contextretrieval@Đọc cách thêm ngữ cảnh trước khi lập chỉ mục;ragtech@Chọn Contextual Chunk Headers hoặc Relevant Segment Extraction;ragsplitcode@Dùng notebook khi muốn so semantic chunking với cách chia cố định;secondbrain@Đọc phần ingestion, retrieval và evaluation rồi làm dự án P19.
Embedding riêng và truy hồi nhiều bước|RA08 RA09|Chỉ huấn luyện embedding khi đã có qrels và baseline. Với agentic RAG, giới hạn số bước và đo chi phí của từng vòng truy hồi.|sbtrain@Đọc phần dataset, loss và evaluator;mteb@Chọn tác vụ retrieval phù hợp ngôn ngữ của bạn;selfrag@Đọc cơ chế quyết định truy hồi và tự đánh giá
Truy hồi theo thời điểm và phiên bản tài liệu|RA12|Tách thời điểm công bố khỏi khoảng hiệu lực. Giữ nhãn liên quan đến từng phiên bản để phát hiện lỗi khi hệ thống tìm đúng tên tài liệu nhưng sai mốc.|pgrangeasof@Đọc kiểu khoảng thời gian và quy ước biên để lọc tài liệu ở một thời điểm.
Chọn đoạn bằng chứng đa dạng trong giới hạn ngữ cảnh RAG|RA13|Gán nhãn bằng chứng trước khi thử tham số. Kiểm tra rằng bằng chứng cần thiết có trong pool để phân biệt trường hợp retrieval bỏ sót với trường hợp bước chọn đoạn loại nhầm.|mmrpaper@Đọc công thức MMR rồi xác định thang điểm cho độ liên quan và độ giống giữa hai đoạn.
Đo mức đầy đủ và độ đúng của trích dẫn theo mệnh đề|RA14|Viết quy tắc cho mệnh đề ghép trước khi gán nhãn. Chấm trên nội dung chính xác của đoạn được dẫn, giữ nguyên câu trả lời và thử thay một trích dẫn bằng đoạn gần giống để kiểm tra bộ chấm.|alcerefs@Đọc cách ALCE phân biệt độ phủ bằng chứng với độ chính xác của nguồn trích dẫn.
Chọn số đoạn đưa vào reranker theo độ khó truy vấn|RA15|Giữ retriever, reranker, thiết bị và batch giống nhau. Tính độ chênh điểm trong cùng truy vấn và chọn ngưỡng trên tập phát triển. Khi chấm test, ghi riêng thời gian rerank và thời gian truy hồi cộng rerank.|rerank@Xem cách tách bước tạo ứng viên và bước chấm chéo để đo chi phí riêng.
Đo chi phí của truy hồi theo token với ColBERT|RA16|Bắt đầu bằng chấm chính xác trên pool nhỏ để thấy ảnh hưởng cách biểu diễn. Khóa chiều dài tối đa của mỗi cấu hình và ghi cả hai model. Nếu dùng model khác nhau, diễn giải đây là so sánh cả cấu hình truy hồi.|colbert@Xem công thức MaxSim và điểm khác nhau giữa mã hóa riêng với tương tác nhiều vector khi chấm điểm.
@agents|AI Agents và MCP, từ một workflow đến hệ thống có công cụ|Biết structured output, API và test. Bắt đầu bằng workflow có các bước rõ ràng, rồi so sánh với agent một công cụ đo trên cùng tập tác vụ.|Một agent có công cụ với schema, checkpoint, nhật ký thực thi và quyền rõ ràng.|Đo tỷ lệ giải đúng tác vụ cùng lỗi gọi công cụ, số lần thử và chi phí. Với tác vụ có ghi dữ liệu, thử trên API giả lập và thêm điểm phê duyệt.|llm rag ops|P08
Workflow và tool use|AG01|Gửi schema của một hàm đọc trong request. Khi model trả function_call, đọc arguments, kiểm tra kiểu dữ liệu rồi chạy hàm đã khai báo. Gửi function_call_output với đúng call_id để model trả lời từ dữ liệu tìm được.|openfunctionapi@Làm ví dụ hai lượt request và thử trường hợp ID không có trong dữ liệu;anagents@Đọc các mẫu prompt chaining, routing và orchestrator–workers;openagents@Đọc phần tool design và orchestration.;olympicai@Làm quiz 10.1–10.3 (trang 512–524) về tool calling, ReAct và thư viện agent.
Dựng ứng dụng LLM và agent với LangChain|AG19|Viết bản Python thuần trước để thấy rõ từng bước gọi model, gọi tool và ghép ngữ cảnh. Sau đó dựng lại bằng LangChain, khóa phiên bản thư viện và chạy cùng bộ test cho cả hai bản.|langchaindocs@Đọc phần model, tool, retrieval và agent rồi chạy quickstart với model bạn đang dùng;langgraph@Đọc khi cần trạng thái, checkpoint hoặc bước duyệt của con người
MCP, trạng thái và quyền|AG02 AG03|Dựng MCP tra cứu danh mục công khai. Giữ trạng thái qua restart và kiểm tra retry không tạo hành động trùng.|mcp@Đọc tools, resources và prompts từ tài liệu giao thức;mcpguide@Đọc nguyên tắc xác thực và quyền tối thiểu;langgraph@Đọc persistence, checkpoint và human-in-the-loop.;voicebox@Dùng voicebox_list_profiles để xem các giọng đã lưu rồi gọi voicebox_speak để đọc câu trả lời của agent qua MCP.
Đánh giá, quyền và phối hợp nhiều agent|AG04 AG06 AG05 AG07|Chạy workflow, single-agent và multi-agent trên cùng bộ tác vụ. Đo chất lượng, số lượt gọi và sai lệch khi bàn giao. Thử lỗi mạng mô phỏng và đo khả năng khôi phục từ checkpoint.|hfagents@Dùng phần ứng dụng và đánh giá trong khóa;react@Đọc paper để hiểu tương tác giữa quyết định và hành động;evalagentclass@Thực hành trace và đánh giá theo từng bước.
Luồng tiến độ và hủy tác vụ agent|AG13|Định nghĩa trạng thái chạy, hoàn tất, lỗi và đã hủy. Gắn ID tăng dần vào mỗi sự kiện để client biết từ đâu cần đọc tiếp.|agentstream@Thử phát tiến độ của từng bước bằng chế độ updates hoặc custom
Agent trình duyệt và tối ưu chương trình LLM|AG08 AG09|Chạy agent trình duyệt trong sandbox, có bước xác nhận trước thao tác ghi. Với DSPy, tối ưu trên tập dev và báo kết quả trên test giữ riêng.|webarena@Đọc cách dựng môi trường và chấm tác vụ;playwright@Làm phần locator, chờ phần tử và trace;dspy@Làm tutorial về module, metric và optimizer
Harness và ngữ cảnh qua nhiều phiên|AG10 AG11|Làm P37 với ngân sách cố định, checkpoint lưu ID tài liệu và trạng thái tác vụ. Chạy lại sau khi ngắt giữa lượt và thử nén context.|openharness@Xem cách biến quy ước trong repo thành tài liệu và kiểm tra;anlongharness@Đọc cách bàn giao công việc qua nhiều phiên;ancontext@Đọc về compaction và truy hồi ngữ cảnh khi cần
MCP, Agent Skills và bàn giao qua A2A|AG12|Xây một skill đối chiếu tài liệu và một MCP tool chỉ đọc. Dùng fixture để kiểm tra một yêu cầu bàn giao qua A2A.|mcpspec@Đọc vai trò host, client và server;agentsspec@Xem cấu trúc và metadata SKILL.md;a2aspec@Đọc Agent Card, message, task và artifact;skillsbench@Xem cách giữ cùng tác vụ khi đo tác động của skill;diagramdesign@Đọc SKILL.md rồi lần theo cách agent chọn mẫu sơ đồ tuần tự để mô tả một lượt gọi công cụ qua MCP.
Kiểm thử tương thích khi thay schema công cụ của agent|AG14|Cố định fixture trước khi đổi schema. Kiểm tra cả việc client gửi tham số và việc client đọc kết quả, vì hai chiều có thể hỏng khác nhau.|jsonschemaobjects@Đọc cách properties, required và additionalProperties tác động đến khả năng chấp nhận một object.
Ngăn thao tác ghi trùng khi agent thử lại|AG15|Sinh khóa trước lần gọi đầu và mang nó qua các lần khôi phục checkpoint. Phạm vi khóa gồm chủ thể đã xác thực và thao tác. Dùng hai giao dịch cạnh tranh thật để kiểm tra ràng buộc duy nhất.|stripeidem@Tham khảo cách API xác định yêu cầu lặp và kiểm tra khác biệt tham số khi dùng lại khóa.
Ràng buộc phê duyệt vào đúng phiên bản thao tác của agent|AG16|Ghi rõ ai duyệt, phiên bản nào được duyệt và thời hạn. Trong cùng giao dịch với thao tác ghi, đối chiếu phiên bản đã duyệt với phiên bản sắp ghi. Nếu bản nháp đã đổi trong lúc chờ, dừng và yêu cầu duyệt lại.|langgraphinterrupts@Xem cách dừng, sửa và tiếp tục workflow, nhất là quy tắc về tác dụng phụ trước điểm dừng.
Kiểm thử bộ nhớ agent khi thông tin thay đổi qua nhiều phiên|AG17|Lưu cả thời điểm có hiệu lực và thứ tự ghi nhận phiên bản. Thêm ca hai người chọn giống nhau rồi đổi vào hai ngày khác nhau. Chốt quy tắc ưu tiên bản ghi trước khi chấm và giữ cùng model khi so cách truy hồi.|longmemevalpaper@Đọc các nhóm kiểm tra cập nhật kiến thức, suy luận theo thời gian và từ chối khi thiếu dữ kiện.
Định vị lỗi agent bằng phát lại và thay một bước chuẩn|AG18|Khôi phục cùng snapshot trước mỗi lần phát lại và dùng công cụ giả lập cố định. Giữ quy tắc đánh giá trạng thái cuối giống nhau giữa các lượt và ghi riêng các bước phụ thuộc nhau.|taubenchpaper@Xem cách bài báo xác định thành công từ trạng thái cơ sở dữ liệu sau tác vụ.
@gen|GenAI đa phương thức, hiểu dữ liệu trước khi chọn mô hình|Cần PyTorch và kỹ năng đọc dữ liệu. Chọn một hướng ảnh, audio hoặc tài liệu đa phương thức theo bài toán cần giải.|Một demo image-text retrieval, ASR hoặc diffusion kèm dữ liệu được phép dùng và metric theo tác vụ.|Với ASR, báo WER/CER và phân tích cách chuẩn hóa văn bản. Với retrieval, giữ bộ query cố định. Với ảnh sinh, ghi seed, cấu hình và tiêu chí xem mẫu.|cv llm audio|P09
Latent space và diffusion|GE01 GE02|Thử autoencoder hoặc VAE trên ảnh nhỏ, sau đó xem nhiễu được thêm và khử qua từng bước của DDPM.|udl@Đọc các chương về mô hình sinh sau phần kiến trúc cơ bản;diff@Chạy một pipeline pretrained trước khi train DDPM đồ chơi;diffpaper@Đọc forward process, reverse process và training objective.;olympicai@Làm quiz 9.3–9.6 (trang 401–449) về GAN, VAE và diffusion.
Image-text và tài liệu|GE03 GE05|Dùng embedding ảnh và chữ để truy hồi ảnh, hoặc đánh giá hỏi đáp tài liệu theo nhóm trang hình, bảng và chữ.|clip@Đọc phần mục tiêu contrastive và đánh giá zero-shot;hftransform@Mở ví dụ của model đã chọn và kiểm tra processor/checkpoint cùng phiên bản;helm@Dùng khung scenario và metric để tách lỗi ảnh, OCR và suy luận.;olympicai@Làm quiz 10.6–10.8 (trang 542–556) về Visual AI, pre-training và fine-tuning vision-language model.
RAG trên tài liệu có bảng và biểu đồ|GE09|Gán nhãn trang chứa bằng chứng trước khi chạy retriever. Đối chiếu đầu ra giữa hai cách ở các câu hỏi cần vị trí ô bảng hoặc hình dạng đường biểu diễn.|colpali@Đọc phần so sánh truy hồi bằng ảnh trang với pipeline OCR
Audio và giọng nói|GE04|Xem waveform, mel spectrogram và ảnh hưởng của sample rate. Thử ASR trên âm thanh sạch và có nhiễu với cùng bộ nhãn.|audiofeat@Chạy ví dụ spectrogram và mel filter bank;audio@Đọc phần ASR và đánh giá;whisper@Xem mã tham chiếu và cách dùng model theo ngôn ngữ.
Flow matching và sinh video|GE06 GE07|So số bước lấy mẫu và chất lượng giữa diffusion và flow matching trên dữ liệu 2D trước khi chuyển sang ảnh hoặc video.|fmguide@Đọc phần trực giác và mã ví dụ;realnvp@Đọc phần coupling layer;videodiff@Đọc cách mở rộng kiến trúc sang chiều thời gian
Tùy biến mô hình sinh ảnh|GE08|Dùng ảnh có quyền, giữ prompt và seed cố định khi so mẫu trước và sau tùy biến.|difftrain@Chọn script LoRA hoặc DreamBooth phù hợp;dreambooth@Đọc phần prior preservation;controlnet@Đọc cách thêm điều kiện mà không phá mô hình gốc
Chỉnh sửa ảnh bằng mặt nạ|GE10|Hiển thị mặt nạ trên ảnh gốc trước khi chạy. Dùng cùng độ phân giải khi so kết quả để đo đúng vùng thay đổi.|diffinpaint@Làm ví dụ inpainting và đọc quy ước trắng đen của mặt nạ
So sánh scheduler và ngân sách lấy mẫu diffusion|GE11|Giữ checkpoint và prompt cố định khi đổi scheduler. Ghi cả số bước yêu cầu lẫn số lần denoiser thực sự chạy nếu hai scheduler có cách gọi khác nhau.|diffschedulers@Xem cách thay scheduler và những thiết lập cần giữ nguyên khi so các lượt lấy mẫu.
Đánh giá ảnh sinh bằng FID và KID trên tập nhỏ|GE12|Ở mỗi lượt, dùng cùng mẫu ảnh thật cho hai cấu hình và cùng số ảnh sinh cho bước tính điểm. Chia đôi tập ảnh thực và tính điểm giữa hai phần để có mốc so khi cỡ mẫu thay đổi.|kidpaper@Đọc phần giới thiệu KID và đặc tính của ước lượng khi số ảnh hữu hạn.
Đo độ bám mô tả và đa dạng khi đổi guidance scale|GE13|Giữ nguyên mô hình, prompt âm nếu dùng và seed ghép cặp. Chọn tiêu chí chấm thuộc tính trước khi xem ảnh. Tính đa dạng trong từng prompt để kết quả không bị chi phối bởi khác biệt giữa đề bài.|cfgpaper@Đọc cách thay đổi trọng số guidance để khảo sát đánh đổi giữa độ bám mẫu và độ đa dạng.
Kiểm tra khi VAE ít sử dụng biến ẩn|GE14|Giữ decoder, split và số bước huấn luyện cố định. Dùng trung bình posterior khi so ảnh tái tạo để giảm biến thiên do lấy mẫu và đo KL riêng từ phân phối encoder. Lặp với nhiều seed trước khi kết luận.|vaecollapse@Đọc cách tác giả mô tả posterior collapse và các tín hiệu mô hình ít dùng biến ẩn.
@rl|Reinforcement Learning, từ Bellman đến policy|Cần xác suất, Python và PyTorch trước deep RL. Học tabular RL trên môi trường nhỏ có nghiệm kiểm tra được.|Một thí nghiệm mô phỏng có random baseline, learning curves và đánh giá trên seed giữ riêng.|Tách episode train và eval, ghi số tương tác môi trường, giới hạn thời gian và báo bất định khi chỉ có ít seed.|classic robot research|P10
Tabular RL và exploration|RL01|Cài value iteration, Monte Carlo và Q-learning trên GridWorld. So sánh return và độ phù hợp với nghiệm Bellman.|sutton@Đọc chương 3–6 theo thứ tự MDP, dynamic programming, Monte Carlo và TD;gym@Kiểm tra khác biệt terminated và truncated trong vòng lặp.;olympicai@Làm quiz 9.7–9.9 (trang 450–473) để tự kiểm tra khái niệm RL cơ bản và nâng cao.
Từ DQN đến actor–critic|RL02 RL03|Dùng replay buffer và target network cho DQN. Chạy PPO ở cùng đơn vị ngân sách là số tương tác môi trường.|spin@Học intro, VPG và PPO trước SAC;cs285@Dùng bài giảng deep RL để đọc về off-policy và actor–critic.
Imitation và đánh giá thực nghiệm|RL04|So sánh behavior cloning với random baseline. Quan sát sai số tích lũy khi policy gặp trạng thái ngoài demonstration.|cs285@Đọc imitation learning và offline RL;rlprecipice@Học cách báo bất định và tránh kết luận từ một seed.
Offline RL trên dữ liệu tương tác cố định|RL09|Chốt tập trajectory trước khi huấn luyện. Dùng cùng tập dữ liệu, cùng ngân sách chọn siêu tham số và cùng seed đánh giá cho hai cách.|iqlpaper@Xem vì sao phân bố hành động trong dữ liệu ảnh hưởng tới policy học được
Bandits và chi phí khám phá|RL05|Đo cumulative regret của UCB và Thompson sampling trên dữ liệu tổng hợp, rồi thay đổi điều kiện để thấy tốc độ thích nghi.|bandits@Đọc regret, stochastic bandits và contextual bandits theo nhu cầu.
Tìm kiếm cây và đa tác tử|RL06 RL07|Cài MCTS thuần trước khi thêm mạng. Với đa tác tử, đổi đối tác hoặc đối thủ khi đánh giá để tránh chính sách chỉ hợp với nhau.|alphazero@Đọc phần MCTS kết hợp mạng policy và value;openspiel@Chạy ví dụ MCTS và tự chơi;marlbook@Đọc chương Markov game và CTDE
Model-based RL|RL08|Đo sai số mô hình theo hạn dự đoán và so hiệu quả mẫu với PPO trên cùng số tương tác.|worldmodels@Đọc cách học mô hình và huấn luyện bên trong mô hình;dreamerv3@Đọc phần kiến trúc và kết quả theo miền
Kết thúc episode, cắt do giới hạn thời gian và TD target|RL10|Tách lý do kết thúc trong dữ liệu thu thập. Dùng cùng bước cuối để tính hai target trước khi sửa vòng lặp huấn luyện.|gymtimelimits@Đọc vì sao quyết định bootstrap dựa trên terminated và cách phân biệt giới hạn thời gian ngoài tác vụ.
So sánh thuật toán RL qua nhiều seed bằng IQM và bootstrap|RL11|Chốt mốc chuẩn hóa trước khi so sánh. Gom điểm từ các episode đánh giá của mỗi mô hình thành một điểm mỗi lượt train để bootstrap phản ánh biến thiên giữa các lượt huấn luyện.|rlprecipice@Đọc cách tính IQM và cách lấy mẫu lại phân tầng trên nhiều tác vụ.
Kiểm thử reward shaping dựa trên thế năng|RL12|Cộng thành phần gamma nhân thế năng trạng thái sau trừ thế năng trạng thái trước. Dùng cùng gamma với MDP và đặt thế năng bằng 0 ở trạng thái kết thúc trong bài toán episodic. Kiểm tra bằng nghiệm chính xác trước khi học.|potentialshaping@Đọc điều kiện về thế năng và kiểm tra tại sao cùng hệ số chiết khấu quan trọng.
Giảm lỗi tích lũy khi học bắt chước bằng DAgger|RL13|Bắt đầu từ cùng bộ biểu diễn trạng thái, mô hình và dữ liệu mẫu. Thử các vị trí xuất phát giữ riêng và đặt cùng giới hạn bước. Chốt luật xử lý khi nhiều hành động chuyên gia có cùng chi phí.|daggerpaper@Đọc thuật toán gộp dữ liệu và lý do cần lấy nhãn trên trạng thái học viên thực sự ghé.
@applied|AI ứng dụng, chọn nhánh theo cấu trúc dữ liệu|Học ML và đánh giá trước. Chọn dữ liệu theo thời gian, tương tác người dùng–mục, đồ thị hoặc câu hỏi nhân quả để chọn kỹ thuật.|Một baseline phù hợp bối cảnh và báo cáo cho một nhánh dữ liệu cụ thể.|Chọn metric và thiết kế split trước khi train. Với causal inference, ghi estimand và giả định nhận dạng trước khi so các estimate.|ml graph ops research|P11
Dự báo và phát hiện bất thường|AP01 AP05|Dùng seasonal naïve làm baseline. Đánh giá rolling-origin ở đúng forecast horizon và ghi số cảnh báo sai cùng độ trễ.|rolling@Đọc time-series cross-validation và thực hành nhiều bước dự báo;forecast@Tra cứu prediction intervals và thước đo lỗi.
Recommendation và đồ thị|AP02 AP03|Dùng popularity baseline trước two-tower. Với GNN, dùng MLP baseline và kiểm tra các cạnh nhìn thấy trong từng split.|tfr@Đọc basic retrieval trước ranking;pyg@Làm node classification và kiểm tra cách tạo split.
Causal inference và thực nghiệm|AP04 AP06|Mô phỏng confounding, so sánh chênh lệch thô với kết quả sau adjustment rồi thử dữ liệu bị lệch phân nhóm.|causal@Đọc phần causal effects, randomized experiments và confounding. Thực hành chọn đơn vị ngẫu nhiên và metric A/B trước khi xem kết quả.
LLM cho hệ thống gợi ý|AP07|Dùng mô tả văn bản để truy hồi ứng viên hoặc cho LLM xếp hạng lại danh sách đóng. Giữ split theo thời gian và đo riêng trường hợp item mới.|vinijarecs@Dùng tổng hợp để chọn bài đọc về LLM trong gợi ý;p5@Đọc task prompt và thiết lập đánh giá trong paper gốc;tfr@Đối chiếu với baseline retrieval/ranking hiện có.
Dự báo hiện đại và causal ML|AP08 AP09|Luôn giữ seasonal naïve trong bảng so sánh. Với uplift, kiểm tra trên dữ liệu mô phỏng có hiệu ứng biết trước.|darts@Làm ví dụ backtest nhiều mô hình;chronos@Đọc cách token hóa chuỗi và dự báo zero-shot;econml@Làm ví dụ double ML và meta-learner
Dự báo phân cấp và đối soát|AP12|Bắt đầu với hai cấp và kiểm tra tổng thực tế trước khi fit. Dùng chung phương pháp dự báo cơ sở và thay cách đối soát để quan sát tác động.|hierforecast@Đọc ví dụ về ma trận cộng gộp, bottom-up và MinT
Từ dự đoán đến quyết định|AP10|Đo chi phí của quyết định, không chỉ sai số dự đoán. So với lời giải khi biết trước nhu cầu thật.|ortoolslp@Làm ví dụ quy hoạch tuyến tính đầu tiên;cvxpy@Mô hình hóa ràng buộc ngân sách và sức chứa
Đánh giá hệ gợi ý theo thời điểm|AP11|Chọn mốc toàn cục, lập catalog ứng viên từ dữ liệu đã thấy và báo riêng trường hợp item mới. Đo Recall cho retrieval trước khi đo nDCG cho ranking.|labmovielens@Dùng timestamp của 100k-ratings cho P32;practicerecleak@Đối chiếu cách thiết lập mốc toàn cục và tránh sử dụng tương tác tương lai;labtfrretrieve@Dựng baseline two-tower;labtfrrank@Đo trên cùng candidate set.
Learning to rank trên tập ứng viên cố định|AP13|Sắp dữ liệu huấn luyện theo qid và giữ mỗi truy vấn trong một split. Chỉ đổi cách học thứ hạng để tách tác động khỏi bước truy hồi.|ltr@Xem cách truyền qid và cách XGBRanker tổ chức cặp mẫu trong cùng một truy vấn.
Đánh giá chính sách gợi ý bằng log có xác suất chọn|AP14|Bắt đầu với chính sách ghi log có xác suất đã biết và khác không cho mọi mục được xét. Giữ chính sách đích cố định và thử một cấu hình mất độ phủ để thấy giới hạn của phép ước lượng.|loggedbandit@Đọc phần propensity weighting và mối liên hệ giữa xác suất ghi log thấp với phương sai.
Ước lượng tác động trên chuỗi thời gian bằng đối chứng tổng hợp|AP15|Chọn donor chưa chịu thay đổi tương tự hoặc ảnh hưởng lan tỏa trong kịch bản. Giữ dữ liệu hậu can thiệp ngoài bước khớp và tạo thêm một ca kém khớp để thấy giới hạn diễn giải.|abadiesynthetic@Đọc điều kiện chọn donor, cách đánh giá độ khớp trước can thiệp và phép kiểm tra placebo.
Dự báo chuỗi nhu cầu gián đoạn bằng Croston và SBA|AP16|Khởi tạo các phương pháp dự báo nhu cầu gián đoạn chỉ từ quan sát trước mốc dự báo. Giữ quy tắc chọn hệ số làm mượt và dự báo khi chuỗi toàn 0 cố định. Đọc sai lệch tổng cùng MAE vì dự báo 0 có thể thắng về MAE trên chuỗi rất thưa.|syntetosboylan@Đọc cách nghiên cứu so sai số của các phương pháp dự báo nhu cầu gián đoạn và hiệu chỉnh Croston.
Backtest dự báo với dữ liệu biết tại lúc phát hành|AP17|Giữ dự báo thời tiết cũ theo từng mốc phát thay vì ghi đè lên một dòng ngày đích. Chỉ nối bản được biết ở mốc dự báo và kiểm tra tình huống thiếu dự báo ngoại sinh.|fppregforecast@Đọc ví dụ dự báo ex ante và ex post để phân biệt biến biết trước với biến chỉ quan sát được sau.
@ops|AI Engineering và MLOps, từ model đến hệ thống|Bắt đầu với một model ổn định và report đánh giá. Đóng gói pipeline, dữ liệu và cấu hình trước khi chọn cloud hay công cụ orchestration.|Một API hoặc batch job có phiên bản, đo p95 latency và error rate, thử rollback và có model card.|Kiểm tra feature tại thời điểm dự đoán, parity train/serve, replay idempotent và điều kiện rollout/rollback. Đo hạ tầng trên workload đại diện.|data sys safety ml|P12
Tái lập và phục vụ model|OP01 OP02|Version code, dữ liệu và model. Bọc inference bằng schema, health check và smoke test chạy từ container sạch.|madewithml@Đọc testing, tracking và serving theo thứ tự;mlflow@Thiết lập một experiment có đủ params, metrics và artifacts;docker@Làm phần image và container.
Xây API cho ứng dụng AI với Flask và FastAPI|OP19|Viết cùng endpoint trên hai framework để so cách validation, xử lý lỗi và xử lý nhiều yêu cầu đồng thời. Với việc chạy lâu, trả mã job ngay rồi xử lý ở tác vụ nền hoặc hàng đợi thay vì giữ request mở.|flaskdocs@Đọc quickstart, xử lý lỗi và phần triển khai với WSGI server;fastapidocs@Đọc phần request body, xử lý lỗi, dependency và background tasks
Xác thực và phân quyền cho API AI|OP20|Tách xác thực, tức là biết ai đang gọi, khỏi phân quyền, tức là người đó được làm gì. Kiểm tra quyền ở mỗi yêu cầu, kể cả khi truy vấn đi qua retriever hoặc tool của agent.|fastapisecurity@Làm ví dụ OAuth2 với JWT rồi thay bằng nhà cung cấp OpenID Connect;owaspauthn@Đối chiếu cách lưu bí mật, thông báo lỗi đăng nhập và chống dò mật khẩu;owaspauthz@Đọc nguyên tắc từ chối mặc định và kiểm tra quyền phía server;jwtbcp@Dùng làm danh sách kiểm tra khi xác minh token
WebSocket cho trợ lý AI thời gian thực|OP21|Dùng SSE khi chỉ cần server đẩy dữ liệu một chiều. Chọn WebSocket khi client cần gửi lệnh trong lúc đang stream, chẳng hạn hủy, sửa câu hỏi hoặc gửi âm thanh.|fastapiws@Chạy ví dụ nhận kết nối, gửi nhận tin nhắn và xử lý WebSocketDisconnect;mdnwebsocket@Đọc vòng đời kết nối và sự kiện close ở phía trình duyệt;rfc6455@Tra mã đóng kết nối và cơ chế ping/pong
Triển khai mô hình trên AWS, Google Cloud và Azure|OP23|Bật cảnh báo ngân sách và viết sẵn script dọn tài nguyên trước khi tạo máy ảo hay endpoint đầu tiên. Dùng cùng container và cùng tải thử khi so máy ảo tự quản với endpoint quản lý.|sagemakerdocs@Đọc phần endpoint thời gian thực, autoscaling và quyền IAM;gcpdeploy@Đọc phần chọn loại endpoint, container và tài nguyên máy;azuremldocs@Đọc phần managed online endpoint và triển khai blue-green
Triển khai inference trên Kubernetes|OP12|Đặt readiness dựa trên khả năng phục vụ dự đoán. Tách thời gian nạp model khỏi tình trạng tiến trình bị treo để tránh khởi động lại khi đang nạp.|k8sprobes@Làm ví dụ probe và quan sát Pod conditions khi model chưa nạp xong
Pipeline, monitoring và rollout|OP03 OP06 OP07 OP08|Chạy một job hai lần, thử nhãn tới muộn và replay backfill. Tạo SLO, canary và điều kiện rollback có thể kiểm thử.|mlrules@Đọc phần instrumentation và training-serving skew;airbest@Đọc hướng dẫn DAG idempotent và backfill;dmls@Dùng các chương về deployment, data distribution shifts và monitoring;mlperf@Xác định workload và kịch bản tải, sau đó báo p95/p99 ở cùng mức chất lượng.
Theo dõi một yêu cầu inference qua nhiều dịch vụ|OP13|Gửi cùng tập request qua từng cấu hình. Dùng trace để tìm chặng chậm và histogram để so độ trễ toàn hệ thống.|otelpropagate@Thử tự động truyền context bằng instrumentation và đối chiếu quan hệ cha con giữa các span
Serving LLM và quản trị rủi ro|OP04 OP05|Benchmark TTFT, throughput và bộ nhớ ở nhiều mức concurrency. Tài liệu hóa dữ liệu, giới hạn và người chịu trách nhiệm xử lý sự cố.|vllmdocs@Đọc serving và benchmarks khi có model phù hợp;nist@Áp dụng Govern, Map, Measure và Manage cho một dự án;nistaigen@Tham khảo hồ sơ riêng cho GenAI.
Mở rộng workload AI với Ray|OP22|Chỉ dùng Ray khi một máy chạy tuần tự không đủ hoặc khi cần chạy song song nhiều thử nghiệm. Đo bản tuần tự trước, rồi tăng dần số worker để thấy chi phí điều phối.|raydocs@Đọc Ray Core rồi chọn Ray Data, Train, Tune hoặc Serve theo workload;raypaper@Đọc phần mô hình task, actor và cách lập lịch phân tán
Demo, LLMOps và tác động môi trường|OP09 OP10 OP11|Gắn phiên bản mô hình và prompt vào mọi phản hồi thu được. Đo năng lượng cùng latency khi so các cấu hình.|gradio@Làm quickstart và giao diện streaming;langfuse@Làm phần tracing và quản lý prompt;codecarbon@Đo năng lượng cho một lần huấn luyện
Triển khai canary với cổng kiểm tra và rollback|OP14|Chấm theo cửa sổ có đủ request. Ghi số mẫu ở mỗi bản để phân biệt một canary chậm thật với trường hợp ít tải khiến p95 không ổn định.|argocanaryanalysis@Xem cách dùng AnalysisTemplate để điều kiện đo có thể cho phép tiếp tục hoặc dừng rollout.
Theo dõi chất lượng mô hình khi nhãn đến muộn|OP15|Lưu cả giờ dự đoán lẫn giờ nhận nhãn. Chốt cách chờ nhãn và ngưỡng độ phủ trước khi đọc kết quả. Trên dữ liệu mô phỏng, dùng nhãn đầy đủ để kiểm tra sai lệch do nhóm có nhãn sớm chiếm tỷ lệ cao.|evidentlylabeldelay@Đọc tình huống ground truth đến muộn, rồi xác định khi nào bổ sung metric chất lượng vào chuỗi monitoring.
So sánh bản suy luận mới bằng shadow traffic|OP16|Bắt đầu với endpoint chỉ đọc hoặc thay mọi đích ghi bằng đích giả. Ghi request ID từ trước khi nhân bản. Tính riêng request mất cặp để tỷ lệ sai khác không bỏ qua lỗi shadow.|istiomirroring@Đọc cách bản sao request được gửi và phản hồi từ dịch vụ được mirror được xử lý.
Đo goodput của dịch vụ suy luận dưới tải tăng dần|OP17|Mỗi iteration gửi một request. Kiểm tra máy phát tải có đủ worker và tài nguyên trước khi so. Xác định trước cửa sổ đo, hạn thời gian và điều kiện tính một kết quả hợp lệ. Ghi riêng các lượt đã lên lịch nhưng chưa gửi.|k6arrival@Đọc cách đặt nhịp đến và kiểm tra ý nghĩa chỉ số dropped_iterations khi worker không đủ.
Đo công việc suy luận còn chạy sau khi client ngắt stream|OP18|Đo bằng đồng hồ cùng tiến trình và ghi mốc ngắt, mốc phát hiện, mốc hủy cùng mốc dọn tài nguyên. Dọn tài nguyên cho cả khi hoàn tất, lỗi hoặc bị hủy. Giữ phép đo với backend giả lập trước khi đo một engine thật.|asgidisconnect@Đọc sự kiện http.disconnect và phần lỗi khi gọi send trên kết nối đã đóng.
@research|Nghiên cứu AI, đọc paper và tái lập kết quả|Bắt đầu sau khi đã có một dự án ML/DL hoặc kinh nghiệm từ nhánh chuyên sâu. Chọn bài có tuyên bố cụ thể và thí nghiệm nhỏ để kiểm tra được.|Một báo cáo có giả thuyết, baseline, ablation, kết quả nhiều seed và lệnh tái chạy.|Đăng ký trước metric và tiêu chí dừng. Báo sai khác với paper cùng cấu hình, dữ liệu, ngân sách và giới hạn. Giữ lại thí nghiệm không xác nhận giả thuyết.|math dl ops|P13
Đọc và lập kế hoạch thí nghiệm|RE01|Tách tuyên bố của tác giả khỏi phần mình có thể kiểm tra. Xác định baseline, biến giữ cố định và ngân sách đo.|uwaterloo@Chọn paper từ syllabus foundation models theo câu hỏi bạn quan tâm;neurips@Lấy checklist làm dàn ý cho minh bạch thí nghiệm và giới hạn.
Tổng quan tài liệu có thể tái lập|RE08|Chốt tiêu chí nhận và loại trước khi sàng lọc. Lưu bản xuất kết quả tìm để người khác kiểm tra được các quyết định kể cả khi chỉ mục đã thay đổi.|prismasearch@Dùng checklist PRISMA-S để kiểm tra truy vấn, ngày và nguồn tìm kiếm đã được ghi đầy đủ
Tái lập, ablation và báo cáo|RE02 RE03|Tái tạo một kết quả nhỏ, bỏ hoặc thay đúng một thành phần, rồi báo kết quả và bất định trên nhiều lần chạy.|rlmatters@Đọc ví dụ về độ nhạy của thực nghiệm với seed và implementation;mlsys@Đọc phần benchmark, chi phí hệ thống và tính tái lập;rlprecipice@Tham khảo cách báo bất định và phạm vi kết luận khi chỉ có ít seed.
Viết bài, benchmark và chia sẻ|RE04 RE05 RE06|Viết đóng góp chính trước khi viết phương pháp. Khi tạo benchmark, viết datasheet và kiểm tra nhiễm bẩn ngay từ đầu.|writepaper@Xem bảy gợi ý viết paper;datasheets@Dùng danh sách câu hỏi để tài liệu hóa dữ liệu;opensourceguide@Đọc phần cách đóng góp cho dự án
Ngân sách suy luận|RE07|Giữ model, giới hạn token và bộ test cố định. So một lần gọi với thử lại có điều kiện rồi xem ca nào thực sự được sửa.|labthinking@Dùng notebook để tham khảo cách chấm đáp án xác định và so các chiến lược;helm@Chọn nhóm tình huống và nhiều thước đo để báo đánh đổi.
Ghi trước giả thuyết và quy tắc chọn kết quả|RE09|Chọn trước một phép đo quyết định và giữ bản kế hoạch có thể đối chiếu. Khi có kết quả bất ngờ, thêm phân tích khám phá và ghi rõ thời điểm bổ sung.|osfprereg@Đọc cách phân biệt kế hoạch ghi trước với phân tích hình thành sau khi thấy dữ liệu.
Kiểm toán benchmark bằng phát hiện mẫu gần trùng|RE10|Gán nhãn một mẫu cặp dưới và trên ngưỡng, bao gồm cặp khó do văn bản ngắn. Giữ lại nhóm gắn cờ để đo độ khác biệt về thành phần và độ khó giữa các phần của benchmark.|traindatadedup@Đọc phần đo chồng lặp train và validation, chú ý cách chọn đơn vị văn bản để kiểm tra.
Thiết kế ablation 2×2 để tách hiệu ứng tương tác|RE11|Chốt trước hướng tốt của metric và độ lớn hiệu ứng đáng quan tâm. Tính hai chênh lệch trong mỗi seed rồi lấy hiệu của chúng. Giữ cả ca các thành phần cùng bật làm kết quả kém đi.|nistfactorial2@Đọc cách lập bảng mọi tổ hợp hai mức và nhận diện hiệu ứng tương tác.
Chọn cấu hình từ biên Pareto của chất lượng và độ trễ|RE12|Chốt chiều tốt của mỗi metric và ngưỡng trước khi chấm. Đổi thứ tự các cấu hình giữa các vòng đo, giữ cùng workload và tách warm-up. Nếu một lần đo khác biệt lớn, giữ số liệu và tìm nguyên nhân từ tài nguyên hoặc dữ liệu.|mlperfconditions@Xem cách MLPerf quy định mục tiêu chất lượng và điều kiện đo tải theo kịch bản.
Kiểm tra chất lượng tương đương sau khi tối ưu mô hình|RE13|Chọn biên theo mức suy giảm có ý nghĩa cho tác vụ. Với TOST ghép cặp ở alpha 0,05, đối chiếu khoảng 90% với hai biên khi giả định của kiểm định t phù hợp. Giữ các biến thể sát nhau của cùng tài liệu trong một đơn vị độc lập.|lakenstost@Đọc cách chọn biên, kiểm tra khoảng tin cậy và diễn giải dữ liệu chưa đủ chính xác.
Tính số giờ cần đo khi chưa quan sát thấy lỗi|RE14|Ấn định thời lượng trước khi đo. Tính cận trên bằng −ln(0,05)/T khi T dương và số lỗi bằng 0. Nếu lỗi dồn vào một số phiên hoặc tốc độ thay đổi theo môi trường, kiểm tra kết quả theo phiên và môi trường trước khi diễn giải cận Poisson.|nisthppbounds@Xem trường hợp 0 lỗi. Lấy nghịch đảo cận dưới của thời gian trung bình giữa hai lỗi để thu được cận trên của tốc độ lỗi.
@data|Data Engineering cho AI, từ tệp đến feature đúng thời điểm|Cần Python, SQL và kiến thức split trong ML. Bắt đầu trên một máy với DuckDB và Parquet. Dùng Spark khi đã đo được nút thắt của workload.|Pipeline tạo feature có schema, kiểm thử dữ liệu, backfill và nhật ký phiên bản.|Chạy lại hai lần với cùng input và đối chiếu với full rebuild. Khi tạo feature, chỉ dùng sự kiện đã biết tại thời điểm dự đoán.|base ml ops|P14
Tệp cột, truy vấn và cập nhật tăng dần|DE01 DE02|So sánh CSV với Parquet, rồi tạo lớp staging và bảng feature. Xác định grain và khóa trước khi viết incremental model.|arrow@Đọc Table, schema và Parquet;parquet@Thử filter và column projection trên dữ liệu chia partition;dbtinc@Đọc unique_key, incremental run và full refresh.
Chất lượng, thời điểm và batch phân tán|DE03 DE04|Thử dữ liệu đến muộn và thay schema. Đo lượng dữ liệu shuffle khi tối ưu join thay vì chỉ nhìn tổng thời gian.|feast@Đọc ví dụ point-in-time join theo timestamp;tfdv@Xem schema, anomalies và train–serve skew;sparkSql@Dùng SQL/DataFrames và explain để hiểu physical plan.
Phiên bản bảng bằng snapshot Iceberg|DE10|Đọc bảng metadata trước khi ghim snapshot. Đối chiếu kết quả trước và sau lần ghi mới bằng cùng truy vấn trên các cột đã có.|iceberghistory@Làm ví dụ time travel bằng VERSION AS OF và xem bảng snapshots
Orchestration và backfill|DE05|Chạy pipeline lặp lại, thử một bước thất bại và phục hồi bằng checkpoint. Kiểm tra dữ liệu bị bỏ sót sau backfill.|airbest@Tìm hướng dẫn vận hành DAG và tính idempotent;dvc@Version config, mã và dữ liệu cần tái lập.
Dữ liệu luồng, gán nhãn và thu thập dữ liệu|DE06 DE07 DE08|So kết quả cửa sổ với tính lại theo lô. Đo độ đồng thuận gán nhãn trước khi huấn luyện, và ghi nguồn cùng giấy phép cho dữ liệu thu thập.|kafka@Đọc phần topic, partition và consumer group;labelstudio@Dựng giao diện gán nhãn đầu tiên;rfc9309@Đọc quy tắc robots.txt trước khi viết crawler
Đồng bộ dữ liệu bằng change data capture|DE09|Xác định khóa, thứ tự và offset trước khi viết consumer. Kiểm tra cả snapshot, thay đổi mới và sự kiện bị giao lại sau khi khởi động lại.|debeziumpostgres@Xem các ví dụ sự kiện create, update và delete rồi xác định trường nào dùng để cập nhật đích
Kiểm thử tiến hóa schema của sự kiện với Avro|DE11|Lưu bản ghi đã mã hóa với schema cũ làm fixture. Chạy cả hai chiều giữa schema cũ và mới trước khi quảng bá phiên bản mới.|avroresolution@Đọc quy tắc khi writer có trường dư hoặc không cung cấp trường mà reader cần.
Ghi lineage của pipeline theo lần chạy với OpenLineage|DE12|Dùng cặp namespace và tên ổn định cho cùng một bảng. Giữ một run ID xuyên suốt sự kiện của một lần chạy và chỉ ghi hoàn tất sau khi đầu ra đã lưu thành công.|openlineagemodel@Đọc đối tượng Job, Run và Dataset rồi ánh xạ chúng sang hai bước pipeline.
Kiểm thử cửa sổ event time với watermark và dữ liệu đến muộn|DE13|Ấn định timestamp của từng sự kiện và thời điểm đẩy watermark trong fixture. Giữ output theo phiên bản để oracle kiểm thử có thể phân biệt phép cập nhật một cửa sổ với cửa sổ mới.|beamwatermarks@Đọc cách watermark, late triggers và chế độ tích lũy phối hợp khi cửa sổ được cập nhật.
Tối ưu bố trí row group Parquet cho truy vấn có bộ lọc|DE14|Dùng parquet_metadata để kiểm tra kích thước row group thực tế và thống kê cột. Giữ phép chiếu và điều kiện lọc giống nhau. Đếm nhóm có thể bỏ qua từ metadata rồi đối chiếu với hồ sơ truy vấn khi runtime cung cấp số đo.|duckparquetlayout@Đọc đánh đổi về row group và cách chọn bố trí theo kiểu truy vấn.
Gộp tệp nhỏ và kiểm chứng dữ liệu trước–sau trong Iceberg|DE15|Giữ bảng mô phỏng ở một partition hoặc cố định chính sách phân vùng. Đọc bảng metadata để đếm tệp của từng snapshot và tách lượt đọc đầu khỏi lượt đọc lại. Giữ cả hai snapshot trong suốt phép thử.|icebergcompaction@Đọc cách rewrite gộp tệp nhỏ và lý do kích thước tệp ảnh hưởng chi phí lập kế hoạch và đọc.
Ghép nhãn với cửa sổ dữ liệu theo phần thời gian giao nhau|DE16|Dùng cùng một đơn vị thời gian và kiểm tra cả hai bảng có mốc đầu nhỏ hơn mốc cuối. Ghép theo mã bản ghi. Với hai khoảng nửa mở hợp lệ, mỗi mốc đầu phải nhỏ hơn mốc cuối của khoảng kia. Lấy mốc cuối sớm hơn trừ mốc đầu muộn hơn để tính thời lượng giao.|duckinterval@Đọc ví dụ ghép hai bảng theo thời gian để xác định điều kiện giao và cách tính hai mốc của phần giao.
@sys|AI Systems & Edge, tối ưu khi đã biết nút thắt|Cần PyTorch và một model chạy được. Dùng CPU để làm quen với profiling, ONNX và quantization. Dùng thiết bị và workload thật khi cần quyết định triển khai.|Báo cáo cùng một model qua nhiều runtime hoặc chế độ precision, có trade-off chất lượng, latency và bộ nhớ.|Tách compile warm-up, queueing và steady state. Giữ model, dữ liệu, shape và batch cố định để so sánh từng thay đổi.|dl ops llm|P15
Đo model và đọc trace|SY01 SY02|Tách đọc dữ liệu, chuyển bộ nhớ và tính toán. Thử kiểm tra graph breaks và dynamic shapes trước khi đo bản compile.|nsight@Xem timeline CPU/GPU để tìm idle time;torchcompile@So sánh eager và compile theo ví dụ, có warm-up;labsdpa@So attention backend với cùng tensor và kiểu số trong P33.
Lượng tử hóa và edge deployment|SY03 SY05|Chọn dữ liệu calibration đại diện, export rồi chạy trên CPU hoặc thiết bị đích. Kiểm tra kết quả và latency trong tải dài.|onnxquant@Đọc static/dynamic quantization và debug sai số;executorch@Xem export, backend và quick start cho thiết bị mục tiêu.
Serving theo workload|SY04|Đo TTFT, output tokens/s và goodput ở workload ngắn, dài và burst. Giữ ngưỡng latency nhất quán khi so sánh thông lượng.|vllmdocs@Chọn lệnh benchmark theo serving workload;mlperf@Tham khảo cách chọn scenario và tiêu chí latency.
Kernel GPU và giải mã nhanh|SY06 SY07|Kiểm tra kết quả số học trước khi đo tốc độ kernel. Với giải mã, bật từng tối ưu một và đo trên cùng workload.|triton@Làm tutorial vector add, softmax và matmul;gpumode@Chọn bài giảng về CUDA và profiling;specdec@Đọc thuật toán và bảo đảm giữ phân phối đầu ra
Đọc mô hình roofline cho kernel|SY10|Chọn cùng kiểu dữ liệu, kiểm tra kết quả số học và ghi cấu hình GPU. Phân biệt số byte đo ở DRAM với lưu lượng tính từ kích thước tensor.|nsightroofline@Đọc phần roofline và chọn cấp bộ nhớ tương ứng với các chỉ số đang thu
TinyML|SY08|Bắt đầu từ ngân sách RAM và flash của thiết bị rồi chọn kiến trúc và mức lượng tử hóa.|litertmicro@Đọc phần tổng quan và ví dụ keyword spotting;edgeimpulse@Làm luồng thu dữ liệu, huấn luyện và triển khai
TensorRT và Jetson|SY09|So kết quả TensorRT với PyTorch hoặc ONNX Runtime trước khi đo tốc độ. Dùng dữ liệu calibration đại diện khi chuyển sang INT8.|tensorrt@Đọc phần xây engine, precision và trtexec;jetson@Làm hướng dẫn cài đặt và chạy mô hình đầu tiên
Gộp lô động cho suy luận không trạng thái|SY11|Dùng cùng lịch đến của request để so thời gian chờ. Đo mức tải thấp để nhìn chi phí gom lô khi hàng đợi ít mẫu.|tritonbatcher@Xem dynamic batching, giới hạn chờ gom lô và các cài đặt hàng đợi dành cho model không trạng thái.
Xuất mô hình PyTorch với miền kích thước đầu vào động|SY12|Khai báo miền động khi export và gọi module từ artifact để kiểm tra đầu vào. Ghi shape ví dụ và thử hai đầu miền, một giá trị bên trong và một giá trị vừa vượt biên.|torchexportshape@Đọc mục dynamic shapes và thử một input vi phạm điều kiện của artifact đã xuất.
Điều chỉnh số luồng suy luận ONNX Runtime trên CPU|SY13|Giữ execution provider, batch, shape và chế độ thực thi cố định. Tách lượt đo một request khỏi lượt đo đồng thời. Ghi số lõi hệ thống cấp thực tế để kết quả có thể tái chạy.|onnxthreading@Đọc cấu hình intra_op_num_threads, session thread pools và cách CPU affinity ảnh hưởng phép đo.
Đo chi phí sao chép dữ liệu với ONNX Runtime I/O Binding|SY14|Giữ execution provider, model, shape và batch cố định. Kiểm tra provider thực sự chạy các toán tử và đồng bộ trước khi dừng đồng hồ. Dùng cùng mục tiêu đầu ra trong từng cặp so.|ortbinding@Xem các lựa chọn bind tensor đã có sẵn và cấp đầu ra trên thiết bị.
Phân biệt bộ nhớ GPU đang dùng với bộ nhớ allocator giữ lại|SY15|Chạy mỗi cấu hình trong tiến trình mới, dùng cùng warm-up và ghi backend allocator. Đo tại mốc đã đồng bộ và ghi rõ snapshot quan sát bộ nhớ do PyTorch quản lý. Dùng cấu hình nhỏ trước để không phụ thuộc vào lỗi OOM.|torchcudasnapshot@Xem cách đọc timeline, snapshot của allocator và giới hạn dữ liệu mà công cụ hiển thị.
@audio|Speech & Audio AI, từ tín hiệu đến voice agent|Cần Python, NumPy và PyTorch cơ bản. Bắt đầu với tín hiệu số, dữ liệu lời nói và một baseline chép lời trên nhiều ngôn ngữ. Sau đó chọn nhánh hội thoại, xử lý âm thanh môi trường hoặc âm nhạc.|Hoàn thành P16 để xuất lời chép có mốc thời gian và nhãn người nói. Với hướng hội thoại, P38 bổ sung lượt nói trực tiếp và xử lý ngắt lời.|Khóa tập kiểm tra và quy tắc chuẩn hóa trước khi so mô hình. Ghi riêng lỗi lời chép, lỗi người nói, sai số mốc và độ trễ theo điều kiện sử dụng.|dl gen llm agents|P16
Tín hiệu và đặc trưng|AU01|Kiểm tra duration, số kênh, đỉnh biên độ và sample rate mà model yêu cầu. Vẽ waveform, STFT và log-mel của cùng clip. Đổi độ dài cửa sổ nhưng giữ nguyên audio để xem phụ âm ngắn và thành phần tần số thay đổi thế nào.|audiofeat@Chạy phần spectrogram, mel và resampling;audio@Đọc biểu diễn âm thanh và cách nạp dữ liệu.
Dữ liệu lời nói đa ngôn ngữ|AU09|Giữ split công bố ở từng locale. Với tập hội thoại tự thu, chia theo người nói hoặc phiên trước khi trộn nhiễu. Ghi nguồn, quyền sử dụng, locale, clip ID, thiết bị và transcript gốc trong manifest.|fleurspaper@Đối chiếu các ngôn ngữ và split cho lời đọc;commonvoiceasr@So lời đọc với lời đáp ứng biến;mlcslm@Xem giao thức chấm hội thoại có nhãn người nói.
ASR và chấm lời chép|AU02|So cách CTC gộp nhãn lặp và blank với cách Whisper sinh token có điều kiện. Khóa cách giải mã, chuẩn hóa và đơn vị tách chữ theo locale. Báo WER/CER từng ngôn ngữ, rồi tổng hợp macro và micro theo cùng loại metric.|whisperpaper@Đọc token ngôn ngữ, tác vụ và timestamp;unicodegrapheme@Chọn quy ước ký tự nhất quán qua các hệ chữ;jiwer@Xem cách cộng lỗi thay, bỏ và chèn, rồi kiểm tra đầu ra trên im lặng.
Nhận diện lượt của từng người nói|AU03|Dùng VAD để tìm vùng có giọng, rồi thử diarization để gán nhãn người nói ẩn danh. Chấm DER trên đoạn có nhãn tham chiếu, kể cả đoạn hai người nói đồng thời. Nghe lại nơi transcript và nhãn người nói lệch nhau.|pyaudio@Xem pipeline diarization và cách lấy mốc người nói;pyannoteeval@Cố định vùng chấm, collar và chế độ overlap trước khi so kết quả.
ASR cho tệp dài và luồng trực tiếp|AU05|Đưa timestamp cục bộ về trục thời gian toàn tệp và hợp nhất đầu ra tại vùng overlap. Phát lại audio ở tốc độ thật để đo transcript tạm, số lần sửa và thời điểm chốt. Với xử lý tệp, kiểm tra số liệu RTF riêng.|practicewhisper@Đọc cách Whisper xử lý audio dài và timestamp;sherpaonnx@Thử ví dụ recognizer streaming có trạng thái;rnnt@Đọc mục tiêu RNN-T khi học kiến trúc streaming.
Dịch lời nói và tạo phụ đề song ngữ|AU13|Bắt đầu với clip có bản chép và bản dịch tham chiếu. Dùng chung đoạn đầu vào khi so hai cách dịch, rồi đọc các đoạn có tên riêng, số hoặc đơn vị.|whisper@Đọc tùy chọn translate và chọn checkpoint đa ngôn ngữ có hỗ trợ dịch sang tiếng Anh
Tổng hợp giọng nói tiếng Việt|AU04|Tạo cùng bộ câu thử có số tiền, ngày tháng, từ viết tắt và tên riêng. Chạy một giọng được phép dùng và so trước/sau chuẩn hóa văn bản. Nếu dùng giọng mẫu của một người, ghi phạm vi đồng thuận cho giọng đó.|mmsttsvi@Dùng checkpoint tiếng Việt theo giấy phép trong model card;speecht5@Đọc đường đi từ text đến mel và vocoder;ttsmos@Ghi tiêu chí, số người chấm và điều kiện nghe thử.
Gọi API chép lời và tổng hợp giọng nói|AU14|Chạy hai endpoint riêng với clip ngắn và bản chép tham chiếu. Kiểm tra định dạng đầu ra trước khi nối API vào voice agent.|opensttapi@Xem ví dụ upload tệp và điều kiện hỗ trợ của model chép lời đã chọn;voicebox@Gửi bản thu đến /v1/audio/transcriptions, sửa lỗi trong bản chép rồi dùng /v1/audio/speech để đọc lại bằng giọng hỗ trợ ngôn ngữ đó.
Voice agent và xử lý ngắt lời|AU06|Dựng luồng STT–LLM–TTS với FAQ cố định. Gắn mốc từ lúc người dùng dừng nói tới lúc client phát audio, rồi thử ngắt cả tác vụ đang sinh lẫn audio đã ở trong hàng đợi. Phân biệt tiếng đệm và ngắt lời có chủ đích.|voicepipeline@Theo dõi frame audio và sự kiện điều khiển;voiceturns@So cách chốt lượt bằng im lặng và bộ phát hiện lượt nói;voicetraces@Đối chiếu độ trễ theo tầng và độ trễ đầu cuối.
Fine-tuning ASR theo miền|AU10|Khi baseline có lỗi lặp lại trong một miền, giữ nguyên checkpoint ban đầu làm đối chứng. Chọn bản fine-tune theo dev rồi chạy trên cùng test trong miền và ngoài miền. So thêm một lần chỉ đổi augmentation khi có đủ tài nguyên.|whisperfinetune@Đọc cách chuẩn bị collator và train;specaugment@Tách tác động của che thời gian và tần số khỏi thay đổi dữ liệu.
Khử nhiễu và tách nguồn|AU11|Trộn lời sạch với nhiễu ở các SNR đã chốt. Nghe ví dụ bị mất phụ âm sau khử nhiễu và chạy lại cùng ASR để xem WER/CER thay đổi. Nếu có nguồn sạch đối chiếu, tính thêm SI-SDRi.|dns@Xem cách chuẩn bị bài thử khử nhiễu;sisdr@Đọc cách chấm tín hiệu tách nguồn theo tín hiệu sạch.
Âm thanh môi trường và âm nhạc|AU07 AU08|Giữ nguyên 5 fold của ESC-50 cho phân loại âm thanh. Với phát hiện sự kiện, chọn bộ có nhãn thời gian. Với nhạc, đối chiếu mốc beat, tempo và chroma trên bài có chú thích chuẩn.|esc50@Đọc cách chia fold để giữ tệp cùng nguồn trong một tập;panns@Thử embedding pretrained;fmp@Làm notebook beat tracking và chroma.
Truy hồi và sinh âm thanh|AU12|Dùng CLAP để tìm clip theo mô tả và chấm trên các cặp truy vấn–clip có nhãn. Dùng một bộ prompt cố định để nghe đối chiếu audio sinh theo độ khớp nội dung, tiếng méo và đoạn lặp.|clap@Thử embedding chung cho âm thanh và văn bản;encodec@Đọc cách lượng tử hóa audio thành token;audiocraft@Chọn AudioGen hoặc MusicGen theo đầu ra và kiểm tra giấy phép trọng số.
Căn chỉnh từ với âm thanh bằng forced alignment|AU15|Cố định quy tắc chuẩn hóa chữ và đơn vị chấm trước khi căn chỉnh. Đánh dấu riêng trường hợp có mốc sai và trường hợp hệ thống không trả mốc.|mfaalign@Xem cách cung cấp corpus, từ điển phát âm và acoustic model để xuất ranh giới từ.
Chuẩn hóa âm lượng và đo ảnh hưởng lên ASR đa ngôn ngữ|AU16|Chọn trước mục tiêu LUFS và trần true peak, đo clip ở lượt một rồi truyền kết quả đo sang lượt hai. Giữ cả bản sạch và bản đã clipping vì giảm gain chỉ đổi mức tín hiệu đã bị méo.|ffmpegloudnorm@Đọc tham số đo và chế độ hai lượt, kiểm tra trường hợp bộ lọc chuyển sang chuẩn hóa động.
Đo lỗi ASR chép chữ trong đoạn không có lời|AU17|Giữ model và cấu hình giải mã cố định. Ghi các khoảng không lời trước khi chạy, chốt cách gán chữ theo timestamp và chọn ngưỡng VAD bằng tập phát triển riêng. Giữ ví dụ giọng nhỏ sát biên để kiểm tra lỗi cắt mất.|whisperpaper@Đọc phần long-form transcription để xem Whisper kết hợp tín hiệu không có lời với điều kiện giải mã.;silerovad@Xem cách lấy mốc bắt đầu và kết thúc của các đoạn phát hiện có lời nói.
Tăng nhận dạng tên riêng bằng danh sách từ gợi ý|AU18|Tạo tập phát triển theo bối cảnh tác vụ để chọn điểm gợi ý, rồi đóng băng quy tắc tạo danh sách trước khi chấm test. Đưa cả clip có tên đúng, tên ngoài danh sách và clip không nhắc tên vào mỗi ngôn ngữ đủ dữ liệu. Giữ model và cấu hình giải mã khác cố định.|sherpahotwords@Kiểm tra loại model và phương thức giải mã hỗ trợ hotwords trước khi chọn điểm thử.
Đánh giá ASR khi đổi ngôn ngữ trong cùng câu|AU19|Giữ cùng quy trình thử cho các cặp ngôn ngữ và ghi rõ dùng từ hay ký tự ở mỗi hệ chữ. Chốt cửa sổ quanh điểm chuyển trên bản chép tham chiếu cùng cách xử lý tên riêng và lỗi chèn. Ghi cách đặt ngôn ngữ đầu vào cho ASR và ghép điều kiện thu giữa clip trộn và clip đơn ngữ khi có thể.|codeswitchmer@Xem cách nghiên cứu chọn đơn vị để chấm câu Hoa–Anh rồi lập quy tắc cho các cặp sẽ thử.
Đo độ ổn định của phụ đề tạm khi ASR chạy theo luồng|AU20|Giữ cỡ chunk và nhịp phát lại giống nhau khi so. Tính số đơn vị bị gỡ từ độ dài tiền tố chung giữa hai lần hiển thị. Đo độ trễ so với lúc tiền tố đúng lần đầu xuất hiện trong dòng ASR gốc, kể cả trường hợp phải đợi bản cuối.|asrwordstability@Đọc cách tác giả định nghĩa từ ổn định trong kết quả nhận dạng tăng dần.
Đánh giá khử tiếng vọng khi hai đầu cùng nói|AU21|Khóa danh sách cặp ghi âm, hệ số trộn, khoảng chấm và bộ ASR trước khi so sánh. Dùng cùng quy trình cho mọi ngôn ngữ và ghi quy tắc chuẩn hóa văn bản cho từng tiếng. Chỉ tính ERLE trên đoạn chỉ có đầu xa, không nhiễu nền và có năng lượng khác 0.|aecchallenge22@Đọc định nghĩa ERLE và các điều kiện đo, rồi xem cách tác giả đánh giá tiếng vọng và chất lượng lời nói khi hai đầu cùng nói.
Đo kích hoạt nhầm và bỏ sót từ đánh thức trên luồng âm thanh|AU22|Chia phiên và người nói giữa tập phát triển và test. Chọn một ngưỡng chung trên tập phát triển gộp, giữ cùng khoảng chờ và cửa sổ ghép cho mọi tiếng. Tính số báo nhầm mỗi giờ từ luồng nền liên tục và tỷ lệ bỏ sót từ các lượt gọi đã gắn nhãn. Ghi thành phần âm thanh nền của mỗi ngôn ngữ.|howlwakeword@Xem cách nhóm tác giả so tỷ lệ bỏ sót ở nhiều mức báo nhầm mỗi giờ trên tập sạch và tập có nhiễu.
Chấm sự kiện âm thanh bằng dung sai ở mốc đầu và cuối|AU23|Với mỗi tệp và lớp, chỉ tạo cặp ứng viên khi sai số tuyệt đối ở cả hai mốc nằm trong dung sai. Dùng chung định nghĩa sự kiện, dung sai và quy tắc ghép cho mọi ngôn ngữ. Báo số nhãn, số dự đoán, TP, FP, FN và F1 riêng theo từng tiếng để người đọc thấy cả mẫu số.|dcase18collar@Đọc phần Evaluation để tái lập dung sai ở hai mốc. Xem cách bài thi tổng hợp F1 theo lớp khi đánh giá nhiều loại âm thanh.
@graph|Graph ML và Knowledge Graph, từ cạnh đến bằng chứng|Cần dữ liệu dạng bảng, thuật toán đồ thị và PyTorch nếu học GNN. Chọn nhánh dự đoán trên đồ thị hoặc truy vấn tri thức theo bài toán.|Một thử nghiệm node/link prediction hoặc hệ truy vấn tri thức có quan hệ và bộ câu hỏi gán nhãn.|Kiểm tra cạnh, thời điểm và ngữ cảnh được phép nhìn thấy khi train. Với GraphRAG, giữ baseline dense, báo hiệu quả trên truy vấn nhiều bước và chi phí index.|classic rag applied|P17
Biểu diễn và message passing|GR01 GR02|Tạo đồ thị nhỏ, trích degree/centrality và chạy baseline. So sánh MLP với GCN hoặc GraphSAGE.|cs224w@Đọc graph features, embedding và GNN theo thứ tự;sage@Đọc neighbor sampling và inductive learning.;olympicai@Làm quiz 10.9–10.11 (trang 557–575) về graph neural network.
Link prediction và chia tập|GR03|Chọn metric ranking và tập cạnh âm. So sánh random split với temporal split để phát hiện cấu trúc lộ từ tương lai.|ogb@Dùng splitter/evaluator chuẩn của benchmark node hoặc link prediction;pyg@Xem cách dùng data loader và tái lập cấu hình.
Phân loại toàn đồ thị và pooling|GR07|Một mẫu gồm cả đồ thị và một nhãn. Giữ các bản đổi tên nút trong cùng split để kiểm tra bất biến mà tránh rò dữ liệu.|ginpaper@Đối chiếu phép tổng hợp theo lân cận với phép pooling toàn đồ thị
Knowledge graph và GraphRAG|GR04 GR05|Biểu diễn quan hệ thành RDF triples, truy vấn nhiều bước rồi đo có cải thiện so với truy hồi văn bản thuần hay không.|rdf@Đọc URI, literal và triple;sparql@Thử graph patterns và property paths;graphrag@Đọc indexing, định tuyến truy vấn và đánh đổi chi phí.
Embedding đồ thị tri thức|GR06|Dùng metric có lọc và so với baseline theo tần suất quan hệ trước khi kết luận.|pykeen@Làm ví dụ huấn luyện và đánh giá pipeline;rotate@Đọc cách biểu diễn quan hệ đối xứng và nghịch đảo
Phát hiện cộng đồng và đo độ ổn định|GR08|So độ ổn định trên cùng đồ thị trước khi đổi resolution. Kiểm tra một cộng đồng có modularity tốt nhưng thành viên thay đổi giữa các seed.|leidenpaper@Đọc ví dụ cộng đồng không liên thông và lý do tác giả đưa ra thuật toán Leiden.
Đánh giá GraphSAGE trên nút mới ngoài đồ thị huấn luyện|GR09|Chốt phiên bản snapshot cho fit và từng lần dự đoán. Khi tạo batch huấn luyện, kiểm tra ID của các nút được sampler đưa vào cùng timestamp của cạnh.|sage@Xem cách GraphSAGE học hàm tổng hợp đặc trưng để suy luận cho nút chưa thấy.
Học biểu diễn trên đồ thị có nhiều loại nút và cạnh|GR10|Liệt kê bộ ba loại nút nguồn, quan hệ và loại nút đích trước khi tạo dữ liệu. Khi gộp cạnh, giữ chỉ báo loại nút và cùng đặc trưng trên mọi baseline phù hợp. Căn ngân sách huấn luyện và báo chênh lệch số tham số.|pygheterogeneous@Đọc cách biểu diễn từng loại cạnh trong HeteroData và gom thông điệp qua các quan hệ.
Kiểm tra tính hợp lệ của đồ thị RDF bằng SHACL|GR11|Giữ shapes graph riêng với data graph. Gắn target class rõ ràng và thêm fixture có thiết bị đúng lớp đích để tránh phép thử đạt do không có nút nào được chấm.|w3cshacl@Đọc ví dụ property shape và các trường dùng để tìm vị trí vi phạm trong báo cáo.
Kiểm thử dự đoán cạnh theo thời gian bằng baseline ghi nhớ|GR12|Gom mọi sự kiện cùng timestamp trước khi chấm và giữ đích dương tại mốc đó ngoài mẫu âm. Chọn cửa sổ trên validation. Kiểm tra fixture nhỏ có hai sự kiện đồng thời và một cặp quay lại sau khi hết cửa sổ.|temporalgraphbench@Đọc thiết kế đánh giá theo thời gian và kết quả của EdgeBank trên các mức độ lặp cạnh khác nhau.
@safety|AI Evaluation & Safety, từ rubric đến quyết định phát hành|Cần biết đánh giá mô hình và bối cảnh ứng dụng. Bắt đầu với dữ liệu công khai hoặc mô phỏng. Xác định người dùng, quyền và lỗi đáng quan tâm.|Hồ sơ đánh giá gồm phạm vi, test set, metric theo nhóm, rủi ro, biện pháp và người xử lý sau phát hành.|Giữ mẫu eval riêng, báo độ bất định, ghi khi nào hệ thống cần chuyển người duyệt và mô phỏng quy trình thu hồi một quyền.|ml ops rag agents|P18
Chọn tình huống và metric công bằng|SA01 SA02|Gắn từng tình huống với expected output, lỗi nghiêm trọng và rubric. Đánh giá theo nhóm và kiểm tra nhóm thiếu mẫu.|helm@Đọc cách gắn scenario với nhiều metric;fairlearn@Dùng MetricFrame, nhóm đủ mẫu và khoảng tin cậy.
Đánh giá tác vụ có người và AI phối hợp|SA11|Giữ cùng tiêu chí chấm ở hai điều kiện. Trong giao diện có AI, cho người thử sửa hoặc bỏ qua gợi ý rồi ghi hành động cuối cùng.|humanaievidence@Đọc thiết kế nhóm đối chứng và cách đo chất lượng, thời gian làm việc
Quyền riêng tư và đánh giá LLM|SA03 SA04|Tách dữ liệu cần thiết khỏi dữ liệu thu thêm. Thử DP trên dữ liệu công khai, rồi đánh giá câu hỏi thiếu bằng chứng với nhãn người.|opacus@Đọc privacy budget và ảnh hưởng tới utility;ragmetrics@Tách metric retrieval, generation và trích dẫn;nistaigen@Tra cứu loại rủi ro liên quan đến ứng dụng GenAI.
Quản trị khi phát hành|SA05|Đặt tiêu chí duyệt, quyền tối thiểu và nhật ký cho tool. Mô phỏng chuyển người duyệt và rollback với API giả lập.|nistplay@Dùng Govern, Map, Measure, Manage để giao trách nhiệm;mcpguide@Đọc quyền, đồng thuận và quản lý dữ liệu trong tích hợp.
Alignment và diễn giải mô hình|SA07 SA08|Đọc RLHF trước khi xem các phương pháp thay thế. Với diễn giải, chứng minh giả thuyết bằng can thiệp thay vì chỉ quan sát activation.|instructgpt@Đọc quy trình ba bước;constitutional@Đọc cách dùng bộ nguyên tắc;circuits@Đọc phần residual stream và attention head;tlens@Làm ví dụ activation patching
Nguồn gốc nội dung và pháp lý|SA06 SA09|Đo watermark sau khi nội dung bị chỉnh sửa. Với pháp lý, ánh xạ nghĩa vụ sang bằng chứng kỹ thuật và để chuyên gia pháp lý xác nhận.|watermarkllm@Đọc thuật toán và kiểm định thống kê;c2pa@Đọc cách Content Credentials ghi lịch sử chỉnh sửa;euaiact@Đọc phần phân loại rủi ro và nghĩa vụ minh bạch
Eval harness cho agent|SA10|Dùng P37 để chấm câu trả lời và dẫn chứng trên dữ liệu giả lập. Chạy nhiều lần, rồi đọc trace để tách lỗi mô hình, công cụ và bộ chấm.|anagenteval@Đọc các thành phần của một eval và cách thiết kế bộ tác vụ;inspecteval@Thử nối dataset, solver và scorer;otelgenai@Xem schema span cho agent, model và tool
Đánh giá cơ chế từ chối và chuyển người kiểm tra|SA12|Chọn ngưỡng bằng tập dev và chấm riêng trên test. Đối chiếu nhóm có ít ca được tự xử lý để điểm lỗi thấp không che mất gánh nặng xem lại.|selectiverisk@Đọc cách dùng đường risk–coverage để mô tả đánh đổi khi mô hình có quyền từ chối.
Kiểm tra thiên lệch vị trí khi LLM chấm cặp câu trả lời|SA13|Giữ model, rubric và cấu hình sinh cố định. Ghi hòa, đầu ra lỗi và ca thiên lệch vị trí thành các kết quả riêng để phép tổng hợp có mẫu số rõ ràng.|judgeposition@Đọc phần position bias và xem tác giả phân biệt kết quả nhất quán với việc ưu tiên một vị trí ra sao.
Kiểm thử tính bất biến khi diễn đạt lại yêu cầu|SA14|Nhờ người đọc xác nhận từng cặp giữ nghĩa trước khi chạy. Đặt quy tắc chấm theo hành động hay nội dung cần trả lời. Theo dõi riêng cặp có câu gốc đã sai để kết quả ổn định không che lỗi ban đầu.|checklistnlp@Đọc cách CheckList thiết kế bài kiểm tra bất biến và thay đổi có hướng.
Đo bất định giữa các nhóm khi mỗi người có nhiều bản ghi|SA15|Cho mỗi người thuộc đúng một nhóm trong dữ liệu mô phỏng. Lấy mẫu lại theo người trong từng nhóm, giữ nguyên số người được lấy và đếm lại các yêu cầu theo bội số khi cùng người được rút nhiều lần. Ghi rõ metric đang cân theo yêu cầu.|clusterbootstrappaper@Đọc phần bootstrap theo cụm để xác định đơn vị cần lấy mẫu lại khi các dòng phụ thuộc nhau.
@intro|Nhập môn AI, từ khái niệm đến cách dùng có trách nhiệm|Không cần biết lập trình. Đọc phần này trước khi học Python để biết AI gồm những hướng nào, mỗi hướng giải loại bài toán gì và cần dữ liệu ra sao.|Một bản đồ khái niệm AI có ví dụ ứng dụng, phiếu đặt bài toán cho ba tình huống và bảng kiểm chứng đầu ra của công cụ AI.|Với mỗi ứng dụng, ghi rõ đầu vào, đầu ra, cách đo và ai bị ảnh hưởng khi mô hình sai. Kiểm chứng khẳng định của công cụ AI bằng nguồn gốc trước khi dùng.|base ml safety|P23
AI là gì và gồm những hướng nào|IN01|Đi từ định nghĩa tác tử và các trường phái tới quan hệ giữa học máy, học sâu và AI tạo sinh. Đặt các mốc lịch sử cạnh câu hỏi vì sao một hướng thắng thế ở từng giai đoạn.|elementsai@Học hai chương đầu về định nghĩa AI và giải quyết vấn đề;aima@Đọc mục lục và chương 1 để thấy bức tranh toàn lĩnh vực;aiindex@Xem phần tóm tắt để nắm xu hướng nghiên cứu và đầu tư
Đặt bài toán và dùng công cụ AI|IN02 IN03|Viết đầu vào, đầu ra, metric và baseline trước khi nghĩ tới mô hình. Khi dùng chatbot, coi mỗi câu trả lời là giả thuyết cần kiểm chứng.|mlcrash@Học phần đặt bài toán và mô hình tuyến tính đầu tiên;aiforeveryone@Xem phần về những gì AI làm được và quy trình dự án;promptguide@Đọc phần kỹ thuật prompt cơ bản và ví dụ
Đọc báo cáo đánh giá mô hình|IN06|Đọc mục đích sử dụng và điều kiện đánh giá trước khi so điểm. Thử đổi chi phí của một lần chặn nhầm và xem lựa chọn mô hình có đổi theo không.|modelcards@Xem ví dụ báo cáo chỉ số theo nhóm và mục giới hạn sử dụng
Đạo đức và nghề nghiệp|IN04 IN05|Phân tích một sự cố thật theo người bị ảnh hưởng, nguyên nhân và biện pháp. Sau đó chọn vai trò nghề và trình bày dự án theo bài toán, dữ liệu, đánh giá và giới hạn.|ethicsai@Học các chương về trách nhiệm, minh bạch và công bằng;oecdai@Đọc năm nguyên tắc về AI đáng tin cậy;aiinterview@Tự trả lời câu hỏi theo vai trò sau khi đã làm một dự án
Ước lượng giá trị và chi phí sai của một tác vụ AI|IN07|Chọn một bước lặp lại trong quy trình quen thuộc. Chốt cách đo thời gian và lỗi trước khi so ba phương án. Ghi riêng giả định về thời gian xem lại gợi ý.|pairneeds@Dùng khung nhu cầu người dùng và tiêu chí thành công để chọn tác vụ thử nghiệm.
Giải thích khả năng và giới hạn của AI cho người dùng|IN08|Chọn một tác vụ cụ thể và viết các ví dụ thể hiện dữ liệu AI có thể dùng. Đổi thứ tự hai bản hướng dẫn giữa các nhóm thử để giảm ảnh hưởng của việc đã quen tác vụ. Với nhóm nhỏ, ghi cả số người và số lượt đúng.|pairmental@Đọc phần thiết lập kỳ vọng rồi áp dụng vào một trợ lý có phạm vi tra cứu xác định.
Viết quy tắc gán nhãn cho trường hợp mơ hồ|IN09|Chọn trước đơn vị gán nhãn là một yêu cầu. Viết rõ cách xử lý khi thông tin còn thiếu hoặc khi một yêu cầu có hai vấn đề. Giữ phần thử cuối riêng để tránh đo khả năng nhớ ví dụ.|pairlabeling@Xem hướng dẫn thiết kế nhãn và nhận diện giả định trong dữ liệu do người gán nhãn.
Đọc chỉ số phân loại khi sự kiện hiếm|IN10|Tính số đếm trước khi tính phần trăm. Chỉ rõ mẫu số của từng chỉ số và thử thêm một kịch bản có số trang in gấp đôi để phân biệt tỷ lệ với khối lượng công việc.|mlccprecision@Đọc ví dụ về lớp mất cân bằng và so mẫu số của precision, recall và tỷ lệ dương tính giả.
Đọc độ trễ và tỷ lệ trả lời kịp hạn của AI|IN11|Chọn điểm bắt đầu là lúc gửi câu hỏi và điểm kết thúc là lúc nhận đủ đáp án. Ghi riêng các lượt hết hạn. Đọc cả mẫu số và độ trễ để thấy tác động của câu trả lời rất chậm.|tailatscale@Đọc phần mô tả phản hồi ở đuôi phân phối để giải thích vì sao cần xem p95 cùng trung vị.
@sec|Bảo mật AI, từ mô hình mối đe dọa đến red teaming|Cần biết pipeline ML và ứng dụng LLM có công cụ. Bắt đầu bằng mô hình mối đe dọa cho một hệ thống cụ thể rồi mới chọn kỹ thuật tấn công hoặc phòng thủ.|Một báo cáo bảo mật cho ứng dụng AI mẫu gồm mô hình mối đe dọa, kết quả tấn công trước và sau biện pháp, và bộ test hồi quy.|Chỉ kiểm thử trên hệ thống bạn sở hữu hoặc được phép. Báo tỷ lệ tấn công thành công trên bộ kịch bản cố định và giữ lại các trường hợp vẫn vượt qua biện pháp.|safety agents ops|P20
Mô hình mối đe dọa|SE01|Vẽ luồng dữ liệu, đánh dấu ranh giới tin cậy và liệt kê tài sản cần bảo vệ trước khi chọn biện pháp.|atlas@Đọc ma trận chiến thuật và một case study;owaspllm@Đọc từng rủi ro và ví dụ tấn công;nistaml@Dùng phần phân loại để đặt tên tấn công nhất quán
Tấn công ứng dụng LLM|SE02 SE05|Thử injection trực tiếp và gián tiếp qua tài liệu, rồi tự động hóa bằng công cụ quét và bộ test hồi quy.|injectpaper@Đọc các kịch bản injection gián tiếp;garak@Chạy quét trên mô hình cục bộ;pyrit@Đọc cách tổ chức chiến dịch red teaming
Tấn công mô hình và dữ liệu|SE03 SE04|Đánh giá độ bền bằng tấn công mạnh như PGD. Với quyền riêng tư, so mô hình overfit với mô hình có regularization.|madry@Đọc phần bài toán min–max và PGD;art@Chạy ví dụ evasion và poisoning;membership@Đọc thiết lập shadow model
Chuỗi cung ứng và vận hành|SE06|Kiểm tra định dạng trọng số, phụ thuộc và quyền thực thi trước khi đưa mô hình vào hệ thống.|safetensors@Đọc lý do không dùng pickle cho trọng số;slsa@Đọc các mức bảo đảm nguồn gốc artifact;owaspml@Đọc rủi ro về chuỗi cung ứng mô hình
Diễn tập ứng phó sự cố hệ thống AI|SE07|Bắt đầu từ cảnh báo có sẵn. Đánh dấu quyết định cần bằng chứng, giữ dòng thời gian chung và ghi ai có quyền xác nhận phục hồi.|nistincident@Đọc các kết quả cần đạt ở Detect, Respond và Recover để lập checklist diễn tập
Xác minh chữ ký artifact mô hình trước khi triển khai|SE08|Đặt cổng xác minh trước thao tác nạp artifact. Giữ riêng khóa thử nghiệm và kiểm tra lỗi chữ ký bằng dữ liệu giả lập.|cosignverify@Xem cách xác minh chữ ký blob với khóa công khai đã biết và đọc kết quả xác minh.
Giảm dữ liệu nhạy cảm trong log và trace của ứng dụng AI|SE09|Liệt kê thuộc tính vận hành cần giữ trước khi cấu hình ghi. Dùng dữ liệu giả cho từng vị trí có thể chứa nội dung và kiểm tra dữ liệu thực tế đến bộ thu sau khi gọi ứng dụng.|otelsensitive@Đọc mục giảm thu thập tại nguồn và cách dùng processor để kiểm soát thuộc tính ở collector.
Rà soát phụ thuộc Python và kiểm chứng bản cập nhật bảo mật|SE10|Rà dependencies của môi trường hoặc dự án mẫu đã biết nguồn. Đọc advisory trước khi thay phiên bản và kiểm tra thay đổi của gói bắc cầu sau khi giải lại phụ thuộc. Nếu dùng báo cáo mẫu, ghi rõ bước nào chỉ là diễn tập.|pypapipaudit@Đọc cách xuất JSON và hiểu ý nghĩa trường phiên bản đã sửa trong kết quả.
Kiểm thử cách ly dữ liệu giữa các workspace dùng chung cache AI|SE11|Lấy workspace và phạm vi quyền từ trạng thái đã xác thực. Gắn mục cache với phạm vi đó và kiểm tra quyền hiện hành trước khi trả kết quả. Dùng fixture có chuỗi nhận diện giả riêng cho mỗi workspace.|owasptenantcache@Đọc phần cách ly cache theo tenant và đối chiếu với phạm vi quyền của dịch vụ mẫu.
@sci|AI cho khoa học, từ dữ liệu thí nghiệm đến mô hình vật lý và phân tử|Cần ML, PyTorch và toán số. Chọn một miền là phương trình vật lý, phân tử và protein, hoặc thời tiết. Giữ baseline khoa học truyền thống trong mọi so sánh.|Một thí nghiệm có baseline khoa học, cách chia dữ liệu phản ánh tình huống dùng thật và phân tích sai số theo điều kiện vật lý.|Với phân tử dùng scaffold split, với thời tiết chia theo thời gian, với PDE so với nghiệm số tham chiếu. Ghi đơn vị, giả định và miền áp dụng.|ml graph dl|P21
Thí nghiệm và mô hình thay thế|SC01|Dùng Gaussian process làm mô hình thay thế cho thí nghiệm đắt và so tối ưu Bayes với tìm kiếm ngẫu nhiên.|botorch@Làm tutorial vòng lặp tối ưu Bayes;gpml@Đọc chương về kernel và chọn siêu tham số
Phương trình vật lý|SC02|Bắt đầu với PDE có nghiệm tham chiếu, sau đó thử bài toán ngược và neural operator.|deepxde@Làm ví dụ phương trình nhiệt hoặc Burgers;pinn@Đọc cách đưa phần dư PDE vào loss;fno@Đọc phần học ánh xạ giữa các hàm
Phân tử, vật liệu và protein|SC03 SC04|Học biểu diễn phân tử trước khi dùng GNN. Kiểm tra trùng lặp chuỗi hoặc scaffold giữa train và test.|dmol@Đọc các chương biểu diễn phân tử và GNN;rdkit@Tính fingerprint và scaffold;esm@Lấy embedding protein theo ví dụ trong tài liệu
Thời tiết và khí hậu|SC05|Dùng persistence và climatology làm baseline, tính metric có trọng số vĩ độ.|wb2@Đọc định nghĩa metric và baseline;xarray@Làm phần đọc dữ liệu lưới và chọn vùng;graphcast@Đọc phần kiến trúc và cách đánh giá
Đánh giá dự báo thời tiết xác suất|SC06|Ghép mốc phát hành cộng hạn dự báo với thời điểm quan trắc. Đọc độ bao phủ cùng độ rộng để nhận ra khoảng bao phủ tốt do quá rộng.|wbcrps@Xem chiều ensemble và cách CRPS dùng quan trắc để chấm phân bố
Kiểm tra định luật bảo toàn khi dự báo PDE nhiều bước|SC07|Chọn đại lượng phải bảo toàn trước khi chọn metric. Giữ lưới, bước thời gian và điều kiện đầu giống nhau khi so rollout.|pdebench@Xem bài toán vận chuyển và cách PDEBench tách sai số điểm khỏi sai số của đại lượng bảo toàn.
Tái tạo trường vật lý từ ít cảm biến bằng POD|SC08|Giữ tập test ngoài cả bước học cơ sở và bước chọn vị trí. Dùng số mode bằng hoặc thấp hơn số cảm biến khi khôi phục với bình phương tối thiểu và kiểm tra điều kiện số của ma trận lấy mẫu.|podsensors@Đọc phần xây cơ sở hạng thấp và chọn điểm đo bằng QR để nối với bài thực hành.
Kiểm chứng bộ giải số bằng nghiệm chế tạo|SC09|Trên đoạn [0, 1], lấy u(x, t) = exp(−t) sin(πx) và hệ số khuếch tán bằng 1. Suy ra nguồn bằng đạo hàm theo thời gian trừ đạo hàm bậc hai theo vị trí. Với bước tiến tường minh, chọn bước thời gian nhỏ hơn nửa bình phương bước lưới. Tinh chỉnh đến khi quan sát được miền hội tụ.|mfixmanufactured@Đọc cách suy ra số hạng nguồn và dùng tinh chỉnh lưới để kiểm tra bậc sai số.
Dùng biến vô thứ nguyên để dự đoán chu kỳ con lắc|SC10|Dùng góc theo radian, không có ma sát và điều kiện đầu tĩnh để nghiệm có đối xứng đã chọn. Tách test theo chiều dài hoặc gia tốc ngoài khoảng train, đồng thời giữ phạm vi góc trong miền đã học.|buckinghamdimensional@Xem cách chuẩn hóa các đại lượng có thứ nguyên để so những hệ vật lý ở quy mô khác nhau.
@domain|AI theo lĩnh vực, khi bài toán gắn với quy định và chi phí thật|Cần ML, đánh giá mô hình và một chuyên ngành phù hợp: thị giác cho y tế và viễn thám, dữ liệu bảng cho tài chính và sản xuất, RAG cho văn bản pháp lý.|Một dự án theo lĩnh vực có cách chia dữ liệu đúng bối cảnh, metric theo chi phí và giới hạn sử dụng được ghi rõ.|Xác định ai chịu hậu quả khi mô hình sai và chi phí của từng loại lỗi. Dùng dữ liệu công khai hoặc mô phỏng, không dùng dữ liệu cá nhân thật khi chưa được phép.|applied cv rag safety|P22
Y tế|DM01|Chia dữ liệu theo bệnh nhân và nguồn thiết bị. Báo calibration và lỗi theo nhóm cùng với metric chung.|monai@Làm notebook phân vùng ảnh 3D;mlhealth@Xem bài giảng về đánh giá và triển khai trong bệnh viện
Tài chính và sản xuất|DM02 DM05|Chia theo thời gian và chọn ngưỡng theo chi phí. Với dữ liệu sống còn, xử lý đúng các bản ghi bị kiểm duyệt.|fraudbook@Đọc các chương về chia theo thời gian và metric;lifelines@Làm ví dụ Kaplan–Meier và mô hình Cox
Thương mại điện tử và viễn thám|DM03 DM04|Với xếp hạng, đo theo nhóm truy vấn và chú ý thiên lệch vị trí. Với ảnh vệ tinh, chia theo khu vực để tránh rò rỉ không gian.|ltr@Làm ví dụ LambdaMART;torchgeo@Dùng sampler theo không gian và dataset có sẵn
Văn bản pháp lý tiếng Việt|DM06|Lập chỉ mục theo điều, khoản và ngày hiệu lực. Câu trả lời phải dẫn đúng điều khoản hoặc từ chối.|underthesea@Tách từ và tách câu cho văn bản tiếng Việt;phobert@Đọc yêu cầu tách từ trước khi mã hóa
Dự báo phụ tải điện ngày tới|DM07|Giữ timestamp UTC để định danh mẫu và chỉ đổi giờ địa phương khi tạo đặc trưng lịch hoặc chấm giờ đỉnh.|eiaload@Đọc định nghĩa vùng cân bằng, đơn vị công suất và quy ước ghi timestamp
Đánh giá mô hình dự báo tuổi thọ còn lại của thiết bị|DM08|Mỗi động cơ là một đơn vị chia tập. Tính rolling feature từ lịch sử đã thấy và giữ tập test công bố cho lần chấm cuối.|nasaturbofan@Đọc cách tổ chức dữ liệu theo mã động cơ, chu kỳ, cảm biến và nhãn tuổi thọ còn lại của tập test.
Phát hiện suy giảm thảm thực vật từ ảnh vệ tinh hai thời điểm|DM09|Dùng nearest-neighbor khi đổi lưới lớp SCL để giữ mã lớp. Chốt ngưỡng trên vùng phát triển riêng và dùng cùng vùng tham chiếu hợp lệ để so hai lượt. Ghi thêm mức giảm diện tích quan sát do áp mặt nạ.|sentinelscl@Tra lớp Scene Classification của Level-2A để thiết kế mặt nạ mây, bóng mây và điểm ảnh không có dữ liệu.
Chấm cảnh báo bất thường theo sự kiện trong dây chuyền|DM10|Chốt trước quy tắc ghép khi sự cố gần nhau và thông báo ở đúng biên. Chọn ngưỡng và cooldown trên chuỗi phát triển trước khi chấm các sự cố giữ riêng. Báo số sự kiện và giờ quan sát cùng metric.|tatbulranges@Đọc lý do cần đánh giá khoảng bất thường và cách quy tắc ghép ảnh hưởng kết quả.
Trích dòng hàng từ hóa đơn và đối chiếu tổng tiền|DM11|Chia theo mẫu bố cục để test có mẫu chưa thấy. Chốt cách xử lý các dòng trùng tên, quy tắc dấu thập phân và làm tròn từ dữ liệu mẫu. Đưa trường hợp thiếu trường hoặc không khớp tổng vào hàng chờ xem lại.|docilelineitems@Đọc đề bài Line Item Recognition và cách phân biệt nhận đúng trường với nhóm đúng dòng hàng.
`;

  const guides = [];
  let guide;
  for (const line of raw.trim().split("\n")) {
    const [a, b, c, d, e, f, g, optionalFrom] = line.split("|");
    if (a.startsWith("@")) {
      guide = {
        id: a.slice(1),
        title: b,
        start: c,
        outcome: d,
        check: e,
        related: f.split(" "),
        project: g,
        optionalFrom,
        steps: [],
      };
      guides.push(guide);
    } else {
      guide.steps.push({
        title: a,
        modules: b.split(" "),
        body: c,
        reading: d.split(";").map((item) => {
          const [id, note] = item.split("@");
          return { id, note };
        }),
      });
    }
  }
  const research = {
    intro: [
      {
        title: "Thử nghiệm giá trị của trợ lý AI trên công việc hoàn chỉnh",
        paragraphs: [
          "Chọn một công việc hẹp như tóm tắt văn bản công khai để trả lời ba câu hỏi thực tế. Tạo hai bộ tài liệu có độ dài và độ khó tương đương. Trong mỗi bộ, có câu trả lời hiện rõ, câu cần đối chiếu hai đoạn và câu thiếu thông tin. Viết đáp án và tiêu chí chấm trước khi thử, gồm đúng dữ kiện, bằng chứng truy được và xử lý phù hợp khi thiếu dữ kiện.",
          "Mỗi người dùng cả cách thủ công và cách có trợ lý, trên hai bộ khác nhau. Phân bổ ngẫu nhiên giữa bốn tổ hợp thứ tự quy trình và thứ tự bộ đề để cân bằng hiệu ứng học. Cố định thời hạn và quyền truy cập tài liệu. Bấm giờ từ lúc nhận đề đến khi nộp bản cuối, gồm thời gian đọc, kiểm tra và sửa. Người chấm xem đầu ra đã bỏ thông tin về quy trình.",
          "Báo chênh lệch thời gian theo từng người, tỷ lệ đầu ra đạt chuẩn trên mọi lượt thử và loại lỗi còn sót theo nhóm câu hỏi. Giữ ca hết giờ trong mẫu số và báo riêng số ca đó. Với ít người tham gia, công bố kết quả từng lượt và giới hạn suy rộng sang tài liệu hoặc nhóm người dùng khác.",
        ],
        refs: ["pairneeds", "jaggedworkflow"],
      },
      {
        title: "Ước lượng tỷ lệ lỗi chung từ mẫu kiểm tra phân tầng",
        paragraphs: [
          "Giả sử một công cụ tóm tắt có 1.000 lượt trong tuần. Người dùng gửi phản hồi về 100 lượt. Lấy ngẫu nhiên 20 lượt có phản hồi và 20 lượt chưa có phản hồi. Dùng cùng tiêu chí đúng dữ kiện và giữ trạng thái phản hồi ngoài phiếu chấm. Nếu người chấm tìm thấy lỗi ở lần lượt 8 và 2 lượt, hai nhóm có tỷ lệ ước lượng là 40% và 10%. Mỗi lượt được tính một lần theo việc bản tóm tắt có ít nhất một lỗi hay không.",
          "Mẫu kiểm tra lấy hai nhóm bằng nhau nên tỷ lệ thô 10/40 = 25% phản ánh thành phần mẫu. Trọng số theo lượng sử dụng cho ước lượng chung 0,10 × 40% + 0,90 × 10% = 13%. Báo cả hai tỷ lệ nhóm, số lượt đã chấm và thời gian lấy mẫu để người đọc đánh giá độ bất định. Chọn ngẫu nhiên lại trong mỗi nhóm ở tuần khác để kiểm tra kết quả có ổn định qua thời gian hay không.",
        ],
        refs: ["pairlabeling", "statcanstratification"],
      },
      {
        title: "Đọc tỷ lệ trả lời đúng khi tỷ trọng câu dễ và câu khó khác nhau",
        paragraphs: [
          "Hai phiên bản trợ lý được chấm trên hai bộ câu hỏi có tỷ trọng câu dễ và câu khó khác nhau. Trong bảng giả lập, B có tỷ lệ đúng cao hơn ở cả hai nhóm. Khi gộp các câu trong từng bộ, A đạt 100/120 ≈ 83,3% và B đạt 79/120 ≈ 65,8%. A gặp nhiều câu dễ hơn, nên điểm gộp và điểm theo nhóm dẫn đến hai thứ hạng khác nhau. Đây là một ví dụ của nghịch lý Simpson.",
          "Tính lại tỷ lệ đúng bằng cách dùng cùng một cơ cấu cho cả hai phiên bản. Nếu câu dễ và câu khó mỗi loại chiếm một nửa, A đạt (90% + 50%)/2 = 70% và B đạt (95% + 60%)/2 = 77,5%. Ghi cả số câu và tỷ lệ theo nhóm để người đọc kiểm tra trọng số. Khi cần so trực tiếp hai phiên bản, chấm chúng trên cùng bộ câu hỏi theo cùng tiêu chí.",
        ],
        table: {
          caption: "Số câu trả lời đúng theo độ khó",
          headings: ["Nhóm câu hỏi", "Phiên bản A", "Phiên bản B"],
          rows: [
            ["Câu dễ", "90/100 (90%)", "19/20 (95%)"],
            ["Câu khó", "10/20 (50%)", "60/100 (60%)"],
          ],
        },
        refs: ["simpsonsep", "pearlsimpson"],
      },
    ],
    base: [
      {
        title: "Kiểm thử hợp đồng dữ liệu tại phép nối nhiều-một",
        paragraphs: [
          "Tạo bảng giao dịch có mã giao dịch duy nhất và bảng danh mục có đúng một hàng cho mỗi mã sản phẩm. Nối trái trên mã sản phẩm và ghi số giao dịch, số hàng không khớp và tổng số lượng trước và sau. Ví dụ hai giao dịch cùng mã có số lượng 2 và 3, cộng lại là 5. Nếu mã đó xuất hiện hai lần trong danh mục, phép nối thiếu kiểm tra sinh bốn hàng và làm tổng số lượng tăng lên 10.",
          "So phép nối thường với phép nối bật validate='many_to_one' và indicator=True trên cùng dữ liệu. Thay từng lỗi một gồm mã danh mục trùng, mã giao dịch không có trong danh mục và khóa rỗng ở cả hai bảng. pandas có thể ghép hai khóa rỗng trong khi phép nối SQL thông thường theo dấu bằng không làm vậy. Quy định cách xử lý khóa rỗng trước khi nối và kiểm tra riêng số dòng bị tách để xem lại.",
          "Kiểm tra mã giao dịch vẫn duy nhất và tổng số lượng giữ nguyên trên phần được phép nối. Nhóm số hàng không khớp theo lý do và giữ ví dụ khóa lỗi để lần về nguồn. Chạy lại sau khi đổi thứ tự hàng để xác nhận kết quả về mặt dữ liệu giữ nguyên theo mã giao dịch.",
        ],
        refs: ["pandasmerge"],
      },
      {
        title: "Kiểm tra tệp JSON khi chương trình dừng giữa chừng",
        paragraphs: [
          "Trong thư mục tạm trên hệ POSIX, lưu sẵn một tệp JSON có phiên bản 1 rồi tạo chuỗi JSON phiên bản 2. Chọn điểm cắt bên trong một chuỗi ký tự để nửa đầu chắc chắn không đọc được như JSON. So hai quy trình trên cùng nội dung. Quy trình đầu ghi thẳng tệp đích. Quy trình thứ hai ghi tệp tạm cùng thư mục, đóng tệp rồi dùng os.replace để đưa vào đường dẫn đích.",
          "Trong mỗi quy trình, chủ động ném ngoại lệ sau khi ghi tiền tố và để context manager đóng tệp. Sau đó đọc tệp đích bằng một lần mở mới. Cách ghi thẳng để lại JSON lỗi. Cách ghi tệp tạm giữ phiên bản 1 ở đường dẫn đích. Khởi tạo lại phiên bản 1, chạy đến cuối để xác nhận cả hai đều công bố được phiên bản 2, rồi kiểm tra bước dọn tệp tạm của ca lỗi. Phép thử này mô phỏng lỗi trong chương trình. Độ bền sau mất điện còn phụ thuộc vào đồng bộ dữ liệu và hệ thống tệp.",
        ],
        refs: ["pythonatomicreplace"],
      },
      {
        title: "Phân biệt hai thời điểm có cùng giờ địa phương",
        paragraphs: [
          "Dùng ZoneInfo cho America/New_York và tạo hai bản ghi cùng giờ địa phương 01:30 ngày 03/11/2024. Đặt fold=0 cho lần xuất hiện đầu và fold=1 cho lần thứ hai. Khi đổi sang UTC, hai mốc lần lượt là 05:30 và 06:30. Với cùng đối tượng tzinfo, phép trừ trực tiếp hai datetime trong Python cho 0 phút. Chuyển cả hai sang UTC rồi trừ cho kết quả 60 phút.",
          "Viết một ca kiểm thử dùng hai mốc này để sắp xếp sự kiện và tính thời lượng. Lưu thời điểm UTC để tính toán và giữ tên múi giờ nếu cần hiển thị theo địa phương. Khi đầu vào chỉ có chuỗi giờ địa phương mơ hồ, yêu cầu offset hoặc thông tin phân biệt lần xuất hiện. Thử thêm 02:30 ngày 10/03/2024 ở cùng múi giờ, một giờ địa phương bị bỏ qua khi chuyển sang giờ mùa hè. Kiểm tra cả hai giá trị fold bằng cách đổi sang UTC rồi đổi ngược. Cả hai đều trả về giờ địa phương khác đầu vào.",
        ],
        refs: ["pythonzoneinfo", "pythonpep495"],
      },
    ],
    math: [
      {
        title: "Đo độ nhạy của least squares với đặc trưng gần đồng tuyến",
        paragraphs: [
          "Với t gồm 100 giá trị đều từ −1 đến 1, dựng hai cột A là t và t + εt². Dùng nghiệm đã biết x = (1, 2) để dựng b sạch. Thử ε lần lượt bằng 10⁻², 10⁻⁴ và 10⁻⁷. Ở mỗi mức tạo thêm b nhiễu bằng một vectơ nhiễu đã khóa seed, dùng cùng vectơ và biên độ ở mọi cấu hình.",
          "Giải trực tiếp hệ phương trình chuẩn và so với scipy.linalg.lstsq dùng driver gelsd dựa trên SVD. Với cả tập sạch và có nhiễu, báo giá trị kỳ dị nhỏ nhất, hạng số, phần dư và khoảng cách đến x đã biết. Nếu lời giải hệ chuẩn báo suy biến hoặc cảnh báo số điều kiện, ghi riêng ca đó. Dùng float64 cố định trong phép so chính.",
          "Khi ε giảm, việc dựng AᵀA làm bài toán giải hệ nhạy hơn với sai số làm tròn. Ngay cả phương pháp giải ổn định hơn vẫn có thể cho hệ số khác xa x trên b nhiễu, vì thành phần của nhiễu dọc theo hướng có giá trị kỳ dị nhỏ bị khuếch đại. Đối chiếu phần dư và sai số hệ số cạnh nhau để nhận ra hai hiện tượng.",
        ],
        refs: ["scipylinalg"],
      },
      {
        title: "Tính độ lệch khi cắt giá trị âm rồi chuẩn hóa",
        paragraphs: [
          "Xét vectơ x có ba tọa độ lần lượt là 3, 2,5 và −1. Tìm vectơ xác suất gần x nhất theo khoảng cách Euclid. Cắt giá trị âm về 0 rồi chia tổng cho kết quả (6/11, 5/11, 0). Dùng điều kiện KKT để tìm một ngưỡng τ sao cho tổng các giá trị max(xᵢ − τ, 0) bằng 1. Nếu hai tọa độ đầu dương, phương trình cho τ = 2,25 và ứng viên y có tọa độ 0,75, 0,25 và 0. Kiểm tra lại dấu của cả ba tọa độ sau khi trừ ngưỡng.",
          "Tính tổng bình phương sai khác với x. Ứng viên theo ngưỡng đạt 11,125 và cách cắt rồi chuẩn hóa đạt khoảng 11,209. Hai phương án đều khả thi. Giá trị mục tiêu xác định phương án nào gần x hơn. Để đối chiếu việc cài đặt, thử đầu vào đã nằm trên đơn hình rồi thử đầu vào toàn số âm. Ghi sai số tổng, giá trị nhỏ nhất và khoảng cách bình phương ở mỗi trường hợp.",
        ],
        refs: ["boyd", "simplexprojection"],
      },
      {
        title: "Kiểm tra sai số khi tính phương sai của dữ liệu quanh một giá trị lớn",
        paragraphs: [
          "Tạo một mảng float64 gồm 10⁹ − 1, 10⁹ và 10⁹ + 1. Phương sai với mẫu số n là 2/3 vì độ lệch so với trung bình lần lượt là −1, 0 và 1. Tính theo công thức trung bình bình phương trừ bình phương trung bình. Trong phép thử này, hai vế cùng xấp xỉ 10¹⁸ và phép trừ cho 0 do làm tròn. Tính lại bằng hai lượt, trước hết lấy trung bình rồi lấy trung bình bình phương độ lệch. Đối chiếu với numpy.var dùng ddof=0.",
          "Thử thêm cách cập nhật trực tuyến. Bắt đầu với trung bình và tổng bình phương độ lệch bằng 0. Ở bước thứ n, lấy δ bằng giá trị mới trừ trung bình cũ. Cập nhật trung bình bằng cách cộng δ/n. Cộng δ × (giá trị mới − trung bình mới) vào tổng bình phương độ lệch. Chia tổng cuối cho n để lấy phương sai theo cùng quy ước. So ba cách khi cộng các hằng số 10³, 10⁶ và 10⁹ vào dãy (−1, 0, 1).",
          "Lặp riêng với float32 và đếm số giá trị phân biệt sau khi tạo mảng. Ở mốc 10⁹, cả ba giá trị bị làm tròn thành cùng một số khi lưu. So kết quả này với dữ liệu được tạo trực tiếp bằng float64 để phân biệt mất thông tin khi lưu đầu vào với sai số do công thức tính.",
        ],
        refs: ["chanvariance", "numpyvar"],
      },
    ],
    classic: [
      {
        title: "Dùng mạng Bayes hình sao để đo chi phí khử biến",
        paragraphs: [
          "Dựng nút nhị phân C làm nguyên nhân chung của năm nút lá nhị phân. Một lá Y là biến truy vấn, một lá E là bằng chứng quan sát bằng 1, ba lá còn lại là biến ẩn. Đặt xác suất C = 1 là 0,4. Xác suất E = 1 khi C = 1 và C = 0 lần lượt là 0,8 và 0,2. Với Y = 1, dùng 0,7 và 0,1 theo cùng thứ tự. Cho mỗi lá ẩn bảng điều kiện bất kỳ có tổng theo giá trị lá bằng 1.",
          "Tính bằng tay xác suất C = 1 khi E = 1 là 0,32/0,44 rồi suy ra xác suất Y = 1 khi E = 1 xấp xỉ 0,5364. Giữ cùng bảng xác suất và bằng chứng, chạy khử C trước rồi thử khử ba lá ẩn trước. Với phép nhân bảng dày sau khi áp dụng bằng chứng, cấu hình khử C trước tạo bảng tích có 32 ô, còn cấu hình khử lá trước chỉ cần tối đa 4 ô trong một bảng tích.",
          "Kiểm tra cả hai hậu nghiệm bằng liệt kê trạng thái chung. Tăng số lá ẩn và ghi số ô trong bảng tích lớn nhất trước bước cộng biến. Giữ phép đo chung cho hai thứ tự và ghi liệu triển khai có tự lược bỏ lá không quan sát hay phát hiện factor hằng hay không, vì các tối ưu này có thể thay đổi số ô thực được cấp phát.",
        ],
        refs: ["cs188ve"],
      },
      {
        title: "Truy vết một ca A* bỏ lỡ đường đi tốt nhất",
        paragraphs: [
          "Tạo đồ thị có hướng với các cạnh S→A giá 3, S→B giá 1, B→A giá 1 và A→G giá 3. Đặt h(S) = h(A) = h(G) = 0 và h(B) = 4. Heuristic chấp nhận được vì đường tối ưu từ B tới G đúng bằng 4. Trên cạnh B→A, tính nhất quán thất bại vì 4 > 1 + 0. Dùng cùng quy tắc ưu tiên f = g + h và dừng khi lấy G khỏi hàng đợi.",
          "Sau S, hàng đợi chọn A với f = 3 trước B với f = 5. A đưa G vào hàng đợi với g = 6. Khi mở rộng B, đường mới tới A có g = 2. Bỏ qua nút đã đóng cho đường S→A→G giá 6, còn cập nhật và mở lại A cho đường S→B→A→G giá 5. Chạy uniform-cost search bằng h = 0 để đối chiếu chi phí tối ưu. Ghi thứ tự mở rộng và số lần mở lại để thấy chi phí tính toán của việc sửa đường.",
        ],
        refs: ["cs188astar"],
      },
      {
        title: "Tìm nhóm ràng buộc gây vô nghiệm trong lịch phòng",
        paragraphs: [
          "Cho hai buổi A và B dùng chung một phòng có hai ca. Tạo biến ca cho mỗi buổi với miền {1, 2}. Gắn tên cho ba yêu cầu là A phải ở ca 1, B phải ở ca 1 và hai buổi phải khác ca. Thêm buổi C ở phòng khác, cũng có hai ca, với một yêu cầu độc lập là C ở ca 2. Khi bật cả bốn yêu cầu, bài toán vô nghiệm.",
          "Với CP-SAT, gắn mỗi yêu cầu vào một biến Boolean bằng only_enforce_if rồi đưa các biến vào add_assumptions. Giữ miền biến bắt buộc trong mô hình nền. Kiểm tra mô hình nền khả thi khi các yêu cầu đều tắt. Đặt bộ giải chạy một worker khi dùng giả định. Khi bộ giải xác nhận INFEASIBLE, dùng sufficient_assumptions_for_infeasibility() và ánh xạ kết quả về tên yêu cầu để tìm một tập đủ gây xung đột.",
          "Thử bỏ từng yêu cầu trong tập vừa tìm và giải lại. Loại một yêu cầu khỏi tập khi bộ giải vẫn xác nhận vô nghiệm. Trong ví dụ, nhóm tối giản chứa ba yêu cầu của A và B. Nới yêu cầu của A hoặc B cho phép xếp một buổi sang ca 2. Bỏ yêu cầu khác ca cho phép xếp cả hai vào ca 1. Ghi nghiệm của mỗi lần thử khả thi để thấy chính xác yêu cầu nào cần thương lượng.",
        ],
        refs: ["cpsatassumptions", "pysatmusx", "z3guide"],
      },
    ],
    ml: [
      {
        title: "Vì sao chuyển giao ngược bằng 0 mà mô hình vẫn quên?",
        paragraphs: [
          "Đọc từng cột từ lúc mô hình học tác vụ đó. Trên A, điểm cuối cao hơn lần đầu 5 điểm phần trăm, nhưng thấp hơn đỉnh 5 điểm. Trên B, điểm cuối thấp hơn cả lần đầu và đỉnh 5 điểm.",
          "Tính trên hai tác vụ cũ, BWT bằng 0 vì hai thay đổi trái dấu triệt tiêu nhau. FM bằng 5 điểm phần trăm vì cả hai đều giảm so với đỉnh. Điểm trung bình của hàng cuối là 80%. Trong P41, hãy thử tìm một lượt có BWT dương mà FM vẫn lớn hơn 0.",
        ],
        table: {
          caption: "Ví dụ minh họa với ba tác vụ. Dấu gạch ngang chỉ tác vụ chưa được chấm.",
          headings: ["Thời điểm chấm", "A", "B", "C"],
          rows: [
            ["Sau khi học A", "80%", "—", "—"],
            ["Sau khi học B", "90%", "70%", "—"],
            ["Sau khi học C", "85%", "65%", "90%"],
          ],
        },
        refs: ["clreading", "labcontinual", "clsurvey", "cltrace"],
      },
      {
        title: "Đo rò rỉ khi target encoding biến có nhiều mức",
        paragraphs: [
          "Mô phỏng target hồi quy từ một biến phân loại có nhiều lần lặp cộng nhiễu ngẫu nhiên. Thêm một cột mã gần duy nhất được tạo độc lập với target. Khóa train và test trước khi học phép biến đổi. Dùng cùng hồi quy Ridge, split và quy tắc đánh giá để so one-hot, target encoding tính trên toàn bộ train rồi áp lại lên train, và target encoding ngoài fold.",
          "Trong cấu hình ngoài fold, mã hóa từng fold train bằng thống kê của các fold còn lại, kể cả trung bình dự phòng. Dùng ánh xạ từ toàn bộ train cho test ở cả hai cấu hình target encoding. Giữ cách làm trơn cố định. Chạy thêm một đối chứng bỏ cột mã nhiễu rồi so MAE test chung và MAE theo nhóm mức hiếm, mức chưa thấy.",
          "Kiểm tra chênh lệch train–test và lượng lỗi giảm khi bỏ mã nhiễu. Nếu dùng dữ liệu có nhiều hàng của cùng một thực thể hoặc có trình tự thời gian, chọn fold nội bộ theo đúng ranh giới của bài toán. Với dữ liệu thời gian, mỗi hàng chỉ dùng nhãn đã có trước thời điểm dự đoán.",
        ],
        refs: ["sktargetcross", "pitfalls"],
      },
      {
        title: "Giải thích hai cách chấm phân cụm cho kết luận khác nhau",
        paragraphs: [
          "Cho sáu mẫu có phân hoạch tham chiếu (0, 0, 0, 1, 1, 1). So ba phân hoạch (1, 1, 1, 0, 0, 0), (0, 1, 2, 3, 4, 5) và phân hoạch tham chiếu. Nếu so từng mã số, phân hoạch đổi tên cụm đạt 0/6. Nếu so quan hệ giữa từng cặp mẫu, phân hoạch đó khớp hoàn toàn và adjusted Rand index bằng 1.",
          "Tính purity bằng cách cộng số mẫu thuộc nhãn chiếm đa số trong từng cụm rồi chia cho sáu. Phân hoạch thành sáu cụm đơn đạt purity = 1. Adjusted Rand index bằng 0 vì mọi cặp cùng nhóm tham chiếu đều bị tách. Ghi thêm số cụm và bảng giao nhau với nhãn tham chiếu. Khi dùng nhãn thật làm chuẩn, nêu rõ chúng biểu thị kiểu nhóm nào để tránh suy rộng điểm sang một mục đích phân cụm khác.",
        ],
        refs: ["skadjustedrand"],
      },
      {
        title: "So độ tin cậy của xác suất khi thứ hạng dự đoán giữ nguyên",
        paragraphs: [
          "Cho bốn mẫu có nhãn lần lượt là 0, 1, 0 và 1. Dãy xác suất lớp dương thứ nhất là 20%, 40%, 60% và 80%. Dãy thứ hai là 5%, 20%, 80% và 95%. Cả hai xếp mẫu cùng thứ tự và có ROC AUC bằng 0,75. Tính Brier score bằng trung bình bình phương của chênh lệch giữa xác suất và nhãn. Hai dãy lần lượt đạt 0,20 và 0,32125. Dãy thứ hai làm tăng mức tự tin ở cả dự đoán đúng lẫn sai.",
          "Lặp trên bài toán phân loại nhị phân có ba tập tách biệt để huấn luyện, hiệu chuẩn và kiểm thử. Với mô hình xuất một logit cho lớp dương, chọn nhiệt độ dương T trên tập hiệu chuẩn bằng cách giảm log loss của sigmoid(logit/T). Trên test, ghi ROC AUC, Brier score và log loss trước và sau. Giữ cùng cách chia khoảng xác suất trên biểu đồ độ tin cậy, ghi số mẫu trong mỗi khoảng và báo riêng nhóm dữ liệu có ý nghĩa với ứng dụng.",
        ],
        refs: ["calibration", "skbrier", "guotemperature"],
      },
    ],
    dl: [
      {
        title: "Đo đánh đổi bộ nhớ và thời gian của activation checkpointing",
        paragraphs: [
          "Tạo mạng gồm nhiều khối tuyến tính và hàm kích hoạt, dùng một batch cố định và cùng trọng số khởi tạo cho mọi phép thử. Đầu tiên bỏ dropout và lớp cập nhật thống kê trong forward. So chế độ thường với torch.utils.checkpoint trên một phần và trên nhiều khối, bật use_reentrant=False. Giữ precision, optimizer, runtime và kích thước batch như nhau.",
          "Trước khi đo hiệu năng, chạy một lượt forward và backward cho mỗi cấu hình rồi so loss và gradient từng tham số theo dung sai đã ghi. Với GPU, làm nóng cùng số bước, đặt lại thống kê bộ nhớ đỉnh sau warm-up và đồng bộ thiết bị quanh phép đo thời gian. Báo trung vị thời gian một bước train và bộ nhớ tensor cấp phát đỉnh, dùng cùng cách đo cho mọi cấu hình.",
          "Sau đối chứng chính có thể thêm dropout, giữ trạng thái RNG khi tính lại và chạy lại phép kiểm tra gradient với cùng seed. Ghi phần bộ nhớ giảm và thời gian tăng nếu quan sát được. Một phép đo bổ sung thay đổi batch size để tìm lô lớn nhất vừa bộ nhớ, đồng thời giữ bảng so cấu hình cùng batch riêng.",
        ],
        refs: ["torchactivationcheckpoint", "practiceseed"],
      },
      {
        title: "Đo một bước Adam và AdamW khi gradient dữ liệu bằng 0",
        paragraphs: [
          "Khởi tạo hai bản sao vectơ tham số (2, 20) bằng float64. Đặt gradient dữ liệu bằng tensor 0 một cách tường minh cho cả hai. Dùng hai optimizer mới có learning rate 0,1 và weight decay 0,1, một Adam ghép L2 và một AdamW. Bước Adam đưa hai giá trị 0,2 và 2 vào moment. Sau hiệu chỉnh độ chệch ở bước đầu, hai tọa độ đều giảm xấp xỉ 0,1 với epsilon chuẩn, đưa hai tọa độ về gần 1,9 và 19,9.",
          "Trong AdamW, thành phần moment từ dữ liệu vẫn bằng 0 và mỗi tọa độ được nhân với 1 − 0,1 × 0,1 = 0,99. Hai tọa độ còn 1,98 và 19,8. So độ giảm tuyệt đối và tỷ lệ giảm của từng tọa độ. Dùng weight decay bằng 0 làm đối chứng để xác nhận cả hai giữ nguyên vectơ khi gradient dữ liệu bằng 0. Ghi rõ đây là phép thử cơ chế với trạng thái mới khởi tạo. Cần tập giữ riêng để kết luận về khả năng khái quát.",
        ],
        refs: ["adamwdecoupled"],
      },
      {
        title: "Kiểm tra BatchNorm khi chỉ huấn luyện đầu phân loại",
        paragraphs: [
          "Dùng BatchNorm1d có một kênh, bật theo dõi thống kê và đặt momentum bằng 0,1. Bắt đầu từ running_mean bằng 0 và chạy một batch có ba giá trị 8, 10 và 12. Đặt requires_grad_(False) cho lớp này và chạy một lần ở chế độ train. Kỳ vọng running_mean tăng lên 1,0 ngay sau forward. Nạp lại trạng thái ban đầu, chuyển lớp sang eval và chạy lại cùng batch. Kỳ vọng running_mean vẫn bằng 0.",
          "Đặt lớp đó trong backbone của mạng nhỏ, gọi backbone.requires_grad_(False) và chỉ đưa tham số của đầu phân loại vào optimizer. Từ cùng checkpoint, so hai lượt huấn luyện trên cùng dữ liệu. Trong lượt đầu gọi model.train(). Trong lượt còn lại gọi model.train() rồi backbone.eval() mỗi khi bắt đầu lại chế độ huấn luyện. Ghi named_parameters() và named_buffers() của backbone trước và sau, sao chép tensor trước khi chạy để lưu giá trị ban đầu. Dùng chế độ eval cho cả hai backbone khi so vector đặc trưng trên cùng đầu vào cố định.",
          "Cách giữ backbone ở eval phù hợp khi mục tiêu là giữ cả tham số lẫn thống kê BatchNorm đã học. Nếu muốn thích nghi thống kê với miền mới, xem đó là một cấu hình riêng và đo chất lượng trên tập giữ riêng của miền cần dùng.",
        ],
        refs: ["torchbatchnorm1d", "torchevalmode", "torchmodulebuffer"],
      },
    ],
    cv: [
      {
        title: "So NeRF và 3D Gaussian Splatting trên góc nhìn giữ riêng",
        paragraphs: [
          "Chọn một cảnh tĩnh có ảnh và pose camera đã biết. Tạo hai nhóm test giữ riêng, một nhóm kẹp giữa các góc huấn luyện và một nhóm nằm trên cung camera ít được quan sát. Khóa ảnh train, ảnh test, mô hình camera và độ phân giải đầu ra cho cả hai phương pháp. Khi khởi tạo từ point cloud, ghi nguồn điểm và chỉ dùng ảnh train để xây cloud nếu cloud được suy ra từ chính bộ ảnh.",
          "Tính PSNR và SSIM theo từng ảnh, rồi báo riêng từng nhóm cùng số ảnh. Đo thời gian render sau warm-up trên cùng thiết bị, ghi ngân sách huấn luyện, bộ nhớ khi render và dung lượng mô hình. Kiểm tra thêm vật thể mảnh và mặt phản chiếu bằng các vùng ảnh cắt ở cùng góc nhìn để nhận ra mất chi tiết hoặc lỗi dựng hình mà điểm trung bình có thể che.",
        ],
        refs: ["nerf", "gsplat"],
      },
      {
        title: "Tìm lỗi viền bị che bởi điểm phân vùng theo diện tích",
        paragraphs: [
          "Vẽ một hình vuông đặc 100 × 100 pixel ở giữa ảnh. Tạo mặt nạ dự đoán 96 × 96 pixel cùng tâm bằng cách bỏ hai lớp pixel ở mỗi cạnh. Mask IoU là 9.216/10.000 = 0,9216. Nếu dùng phép co với kernel vuông và dải phía trong rộng hai pixel, hai dải không có pixel chung nên Boundary IoU bằng 0. Lặp lại với cùng độ lệch trên vật nhỏ hơn để xem tác động lên Mask IoU.",
          "Chọn vài mặt nạ tham chiếu có vật lớn, nhỏ và chi tiết mảnh. Giữ quy tắc lấy dải nhất quán rồi tạo thêm một lỗi khác bằng cách khoét lỗ trong lòng vật thể. Báo hai chỉ số theo nhóm kích thước và xem ảnh chồng đường viền. Ghi rõ ca sai khác tập trung ở rìa và ca lỗi ở bên trong để diễn giải vì sao hai chỉ số phản ứng khác nhau.",
        ],
        refs: ["boundaryiou"],
      },
      {
        title: "Kiểm thử tọa độ hộp phát hiện sau khi đổi cỡ và thêm viền",
        paragraphs: [
          "Đổi ảnh rộng 1280 và cao 718 pixel xuống 640 × 359, sau đó thêm 140 pixel ở trên và 141 pixel ở dưới để được ảnh 640 × 640. Với hộp tọa độ góc xyxy bằng (200, 100, 1000, 600) trên ảnh gốc, nhân hai trục với 0,5 rồi cộng viền trên vào hai tọa độ y. Hộp đầu vào là (100, 190, 500, 440).",
          "Giả lập detector trả đúng hộp này trong hệ tọa độ ảnh có viền. Khi đổi về ảnh gốc, trừ viền trái và viền trên thực tế rồi chia theo tỷ lệ của từng trục mà pipeline dùng. Nếu lấy nửa tổng viền dọc là 140,5 thay cho 140, hai tọa độ y khôi phục thành 99 và 599. Ví dụ này giúp phát hiện lệch một pixel ngay cả khi detector đã trả đúng hộp.",
          "Tạo thêm ảnh dọc, hộp sát mép ảnh và đầu ra chuẩn hóa trong khoảng 0–1. Với đầu ra chuẩn hóa theo ảnh có viền, đổi về pixel của ảnh đầu vào trước khi áp dụng phép nghịch đảo. So sai số từng góc và IoU với hộp gốc. Ghi rõ thứ tự tọa độ, kích thước ảnh dùng để chuẩn hóa và việc cắt tọa độ ở mép ảnh.",
        ],
        refs: ["ultraletterbox", "albuboxformats"],
      },
    ],
    robot: [
      {
        title: "Thiết kế phép thử gắp–đặt ghép cặp trong mô phỏng",
        paragraphs: [
          "Chọn một tác vụ đặt khối đồ chơi vào khay trong mô phỏng. Ghi manifest cho từng episode gồm seed, vị trí đầu của khối, vị trí khay và cấu hình camera. Khóa chế độ reset, tần số điều khiển, giới hạn bước và điều kiện thành công, chẳng hạn khối nằm trong vùng khay và ổn định đủ số bước liên tiếp. Ghi phiên bản simulator, môi trường và policy.",
          "Chạy baseline và policy thử nghiệm trên cùng các trạng thái đầu. Thêm một nhóm giữ riêng chỉ đổi vị trí khối trong phạm vi hợp lệ để đo khả năng tổng quát hóa. Báo số episode thành công trên tổng số bắt đầu của từng nhóm và liệt kê lỗi theo giai đoạn tiếp cận, gắp, vận chuyển hoặc thả. Khi hai policy khác kết quả ở cùng trạng thái đầu, xem lại log và video của cặp đó để xác định giai đoạn tạo khác biệt.",
        ],
        refs: ["lerobotevalsim", "lerobot"],
      },
      {
        title: "Tách lệch gốc tọa độ khỏi trôi odometry trong mô phỏng",
        paragraphs: [
          "Giả lập robot đi thẳng và lấy bốn vị trí tham chiếu x theo thời gian là 0 m, 1 m, 2 m và 3 m, không đổi hướng. Bộ ước lượng A trả 2 m, 3 m, 4 m và 5 m. Bộ B trả 0 m, 1,1 m, 2,2 m và 3,3 m. Khi chấm vị trí trên cùng trục đã khai báo, sai số tuyệt đối của A luôn là 2 m và của B tăng từ 0 đến 0,3 m. Khi chấm dịch chuyển của các cặp liền nhau, A sai 0 m mỗi cặp và B sai 0,1 m mỗi cặp. Dịch vị trí của A về cùng điểm đầu với tham chiếu để thấy phần sai khác do gốc tọa độ.",
          "Mở rộng với một quỹ đạo cong trong mô phỏng có pose chuẩn. Ghép timestamp theo quy tắc cố định. Báo sai số vị trí trong frame của bản đồ nếu frame đã được xác lập, rồi ghi thêm kết quả căn pose đầu khi mục tiêu là xem hình dạng quỹ đạo. Báo RPE tịnh tiến và quay theo hai khoảng cách di chuyển đã chọn. Luôn lưu số cặp được chấm và số mốc bị bỏ để tránh nhầm mất điểm đo với cải thiện.",
        ],
        refs: ["evoposemetrics", "kittiodombench"],
      },
      {
        title: "Đo ghép nhầm khi đồng hồ cảm biến bị lệch",
        paragraphs: [
          "Mô phỏng hai luồng đo cùng sự kiện mỗi 100 ms và gắn ID sự kiện chuẩn. Luồng A giữ dấu thời gian đúng. Dấu thời gian trên B lớn hơn thời điểm thật 70 ms. Chạy đối chứng offline chọn dấu thời gian B gần nhất cho mỗi A trong ngưỡng 40 ms. Ở A = 100 ms, dấu thời gian B gần nhất là 70 ms, thuộc sự kiện thật tại 0 ms. Hai dấu thời gian cách nhau 30 ms nhưng cặp đã ghép nhầm một chu kỳ.",
          "Ước lượng độ lệch trên đoạn hiệu chuẩn có các mốc đồng thời đã biết. Trừ độ lệch của B trước khi ghép và chạy lại với cùng ngưỡng. Trong ví dụ, bản ghi B có dấu 170 ms trở về 100 ms và ghép đúng sự kiện của A. Với đoạn giữ riêng, thêm biến động thời gian đến và thử cho độ lệch đồng hồ tăng dần. Ghi riêng dấu thời gian lúc đo và thời điểm nhận bản tin.",
          "Khi chuyển sang ROS 2, phát lại cùng luồng với hàng đợi và chính sách ghép đã ghi rõ. Báo số cặp đúng trên số cặp chuẩn, tỷ lệ cặp sai trong số cặp xuất ra, số bản tin chưa ghép và độ trễ đến lúc xuất cặp. Kiểm tra ID vì tăng ngưỡng có thể làm số cặp xuất ra tăng ngay cả khi chúng ghép sai sự kiện.",
        ],
        refs: ["rosmessagesync", "kalibrtimeyaml"],
      },
    ],
    llm: [
      {
        title: "Đo tác động của vị trí bằng chứng trong ngữ cảnh dài",
        paragraphs: [
          "Tạo tập câu hỏi ngắn có câu trả lời chính xác lấy từ một đoạn bằng chứng. Với mỗi câu, tạo ba prompt từ cùng các đoạn gây nhiễu, chỉ di chuyển đoạn bằng chứng đến đầu, giữa hoặc cuối khối tài liệu. Giữ câu hỏi, chat template và cấu hình sinh cố định. Đếm token trên prompt thực sự gửi đi và lưu khoảng token của bằng chứng để phát hiện trường hợp bị cắt.",
          "Lặp thí nghiệm ở vài độ dài nằm trong giới hạn mô hình. Thêm đối chứng chỉ có bằng chứng và đối chứng chỉ có đoạn gây nhiễu. Báo tỷ lệ đúng theo từng ô độ dài–vị trí và ghi riêng ca lỗi API hoặc bị cắt. Nếu nhiều câu vốn đoán được trong đối chứng thiếu bằng chứng, báo thêm kết quả trên nhóm câu đã gắn nhãn trước là khó suy ra khi thiếu bằng chứng.",
        ],
        refs: ["lostmiddle"],
      },
      {
        title: "Đo tác động của bảng thuật ngữ lên bản dịch Anh–Việt",
        paragraphs: [
          "Chọn các đoạn tài liệu kỹ thuật ngắn có thuật ngữ lặp lại. Gắn ID khái niệm cho từng lượt xuất hiện và ghi trước dạng ưu tiên, dạng chấp nhận được và những lượt cần dịch khác do đổi nghĩa. So bản dịch cơ sở với bản có bảng thuật ngữ, giữ cùng model, các đoạn nguồn và thiết lập giải mã. Giao người chấm bản dịch đã ẩn tên cấu hình.",
          "Chấm tỷ lệ lượt dùng đúng nghĩa trên tất cả lượt gán nhãn, tính cả lượt bị bỏ sót. Xem thêm tỷ lệ cặp lượt có bản dịch của cùng khái niệm dùng cùng dạng bề mặt, rồi ghi riêng những cặp dùng hai biến thể đều hợp ngữ cảnh. Ví dụ, nếu ba lượt của “training set” lần lượt là “tập huấn luyện”, “bộ dữ liệu huấn luyện” và “tập huấn luyện”, độ đúng có thể là 3/3 còn tỷ lệ trùng dạng bề mặt là 1/3. Dùng các ca kiểu này để kiểm tra thực tế chỉ số nhất quán đang phạt điều gì.",
        ],
        refs: ["mttermvariation"],
      },
      {
        title: "Kiểm tra token nào được tính loss khi tinh chỉnh hội thoại",
        paragraphs: [
          "Dựng một hội thoại giả lập đã qua tokenizer có input_ids bằng [1, 2, 3, 4, 5, 6, 6, 6]. Token 4 mở lượt trợ lý, token 5 là câu trả lời và token 6 đầu tiên kết thúc lượt. Hai token 6 cuối là padding vì ví dụ dùng chung ID cho EOS và PAD. Nếu muốn học cả câu trả lời và dấu kết thúc, labels phải là [−100, −100, −100, −100, 5, 6, −100, −100]. Xác định padding từ attention_mask và vùng cần chấm từ chat template hoặc nhãn đoạn đã kiểm tra.",
          "Với mô hình causal LM tự dịch nhãn một vị trí, logit ở token 4 được chấm với nhãn 5 và logit ở token 5 được chấm với nhãn 6. Đếm hai token được giám sát sau phép dịch. Nếu che theo điều kiện ID bằng PAD, cả dấu kết thúc thật cũng mất khỏi loss. Đối chiếu loss của mô hình với cross-entropy tính riêng trên hai cặp logit và nhãn đã chọn.",
          "Lặp trên hội thoại nhiều lượt, batch có độ dài khác nhau và mẫu bị cắt hết phần đích. Ghi input_ids, attention_mask và labels sau collator để kiểm tra. Khi cấu hình chỉ học phản hồi, phát hiện mẫu không còn token đích để xử lý trước khi tính loss.",
        ],
        refs: ["trlsftassistant", "hfllamalabels"],
      },
    ],
    rag: [
      {
        title: "Kiểm tra thứ hạng retriever khi bổ sung nhãn liên quan",
        paragraphs: [
          "Tạo tập câu hỏi có ID nguồn và nhãn liên quan khởi đầu. Lưu top-k từ BM25, dense và hybrid trên cùng snapshot chỉ mục. Chấm độ phủ nhãn trong top-k và tính nDCG@k theo một quy ước đã ghi rõ cho tài liệu chưa chấm. Nếu dense có ít kết quả từng được gán nhãn hơn, đọc chênh lệch nDCG cùng với chênh lệch độ phủ.",
          "Gộp kết quả từ cả ba hệ, khử trùng theo ID và giao người chấm những cặp câu hỏi–tài liệu còn thiếu nhãn mà không hiện tên hệ hay thứ hạng. Dùng cùng lịch chấm cho ba hệ. Tính lại chỉ số trên đúng các danh sách đã lưu, rồi báo truy vấn nào đổi thứ tự và còn bao nhiêu kết quả chưa chấm. Báo cách tạo pool vì kết quả ngoài pool vẫn có thể chứa bằng chứng.",
        ],
        refs: ["beir", "incompleteqrels"],
      },
      {
        title: "Thử độ ổn định của RRF và cộng điểm có trọng số",
        paragraphs: [
          "Giữ cùng hai danh sách ứng viên BM25 và dense. Hợp nhất theo ID đoạn bằng RRF và bằng tổng điểm thô có trọng số đã chốt. Với RRF trên hai danh sách top-k, dùng 1/(60 + hạng) cho mỗi danh sách có đoạn. Chẳng hạn, đoạn A đứng hạng 2 ở cả hai danh sách đạt 2/62 ≈ 0,0323. Đoạn B đứng hạng 1 chỉ ở một danh sách đạt 1/61 ≈ 0,0164. Định nghĩa trước cách xử lý hòa điểm và điểm của ứng viên vắng mặt trong mỗi phép gộp.",
          "Nhân tất cả điểm dense với một hệ số dương, giữ thứ hạng và độ sâu đầu vào không đổi. So top-k và nDCG@k trước và sau khi đổi thang điểm rồi xem riêng truy vấn chứa mã sản phẩm và truy vấn diễn đạt lại. Nếu tổng điểm thô đổi nhiều, thử thêm tổng điểm chuẩn hóa với tham số khóa trên tập phát triển. Ghi cạnh nhau độ ổn định khi đổi thang và chất lượng theo nhãn để biết cấu hình nào phù hợp tập truy vấn.",
        ],
        refs: ["rrfcormack", "beir"],
      },
      {
        title: "Tách lỗi truy hồi khỏi lỗi trả lời khi RAG thiếu bằng chứng",
        paragraphs: [
          "Tạo một kho quy định thư viện giả lập bằng tiếng Việt. Ghi đáp án và đoạn nguồn cho mỗi câu có thể trả lời từ kho. Thêm câu hỏi về thông tin chưa được công bố và xác nhận nhãn trên toàn bộ phiên bản kho đang dùng. Quy định đầu ra chấp nhận được khi thiếu căn cứ, chẳng hạn “Tài liệu hiện có chưa nêu thời hạn này”.",
          "Với mỗi câu có đáp án, chạy cùng mô hình và mẫu prompt trên ba ngữ cảnh. Dùng kết quả top-k thực tế, ngữ cảnh có đủ bằng chứng đã gán nhãn và ngữ cảnh thay bằng chứng bằng đoạn cùng chủ đề có độ dài tương đương. Giữ tổng số đoạn và thứ tự các đoạn còn lại. Câu sai khi truy hồi thiếu nguồn nhưng đúng khi bổ sung đủ bằng chứng cho thấy nên kiểm tra bước truy hồi. Câu vẫn sai dù có đủ đoạn đúng cần được kiểm tra ở bước sinh hoặc chấm điểm.",
          "Báo tỷ lệ trả lời đúng kèm trích dẫn trên lượt có đủ căn cứ và tỷ lệ đưa ra khẳng định thiếu căn cứ trên lượt thiếu bằng chứng. Đếm riêng lượt từ chối dù câu trả lời đã có trong ngữ cảnh. Khi câu hỏi có đáp án trong kho nhưng top-k bỏ sót, từ chối có thể đúng với ngữ cảnh được cung cấp và vẫn là lỗi truy hồi ở cấp hệ thống.",
        ],
        refs: ["rgbbenchmark", "nomiraclpaper", "nomiracldata"],
      },
    ],
    agents: [
      {
        title: "So tuần tự và song song cho luồng đọc có cấu trúc",
        paragraphs: [
          "Dựng fixture chỉ đọc cho một danh mục sách. Với ID sách đã biết, lấy mô tả và số bản còn lại độc lập. Với tên sách, buộc luồng tra ID trước khi gọi hai bước đọc. So cấu hình tuần tự với cấu hình cho phép hai bước độc lập chạy song song. Giữ model, điều kiện dừng, snapshot và mẫu độ trễ của từng phản hồi giả lập giống nhau.",
          "Đo tỷ lệ trả đủ hai trường, lượt lỗi và p95 đầu cuối trên cùng tải đến. Thêm ca một nhánh chậm, sai hoặc timeout, rồi yêu cầu hệ thống đánh dấu dữ liệu thiếu bằng trạng thái đã định. Báo riêng thời gian chờ và số bước gọi. Đối chiếu trace để xem tiết kiệm thời gian đến từ các bước chồng nhau, hay bị triệt tiêu vì hàng đợi tại giới hạn đồng thời.",
        ],
        refs: ["anagents"],
      },
      {
        title: "So việc hỏi và chọn mặc định trong trợ lý tra lịch chiếu",
        paragraphs: [
          "Dựng một lịch chiếu phim giả lập chỉ đọc có nhiều rạp và suất. Tạo các cặp yêu cầu trong đó bản đầy đủ có tên phim, rạp và ngày, còn bản mơ hồ bỏ đúng một trường dẫn đến nhiều kết quả. Gắn đáp án là ID suất, giới hạn bài toán vào những yêu cầu có một suất đúng sau khi biết hết các trường, và dùng bộ phản hồi giả lập chỉ cung cấp trường agent hỏi đúng. Khóa dữ liệu tra cứu, model và giới hạn một lượt hỏi.",
          "So cấu hình trả lời ngay theo quy tắc mặc định với cấu hình hỏi khi các lựa chọn khác nhau còn hợp lệ. Báo tỷ lệ chọn đúng ID suất trên mỗi nhóm, số yêu cầu đầy đủ bị hỏi thừa và số câu hỏi mơ hồ đến mức người dùng giả lập không trả được. Đọc các ca agent hỏi đúng nhưng vẫn chọn sai tách khỏi các ca agent bỏ qua trường cần hỏi để xác định vấn đề nằm ở tra cứu hay quyết định hỏi.",
        ],
        refs: ["clarifywhen"],
      },
      {
        title: "Đo độ ổn định của agent qua nhiều lần chạy bằng pass^k",
        paragraphs: [
          "Dùng các tác vụ đặt phòng học giả lập có trạng thái cuối kiểm tra được. Mỗi lượt bắt đầu từ bản sao của cùng trạng thái và một phiên hội thoại mới. Với mỗi cấu hình, chạy mỗi tác vụ đúng bốn lần với cùng ngân sách bước. Chấm theo phòng, khung giờ, số bản ghi và các ràng buộc đã đặt trước. Tính cả lượt timeout hoặc báo đã đặt nhưng thiếu bản ghi.",
          "Nếu ba tác vụ lần lượt đạt 4, 3 và 1 trong 4 lần chạy, tỷ lệ đạt trên từng lượt là 8/12 ≈ 66,7%. Khi lấy đúng bốn lượt mỗi tác vụ, pass^4 là 1/3 vì chỉ một tác vụ đạt cả bốn lượt. Khi đo thêm chỉ số có ít nhất một lượt đạt, kết quả là 3/3. Giữ kết quả theo từng tác vụ để xác định ca thường xuyên thất bại và ca chỉ thỉnh thoảng gặp lỗi.",
          "Báo số tác vụ, số lượt mỗi tác vụ, phiên bản mô hình, cách giả lập người dùng và phân bố số lần đạt. Khi so hai bản agent, dùng cùng tập tác vụ và điều kiện khởi tạo. Nếu công bố khoảng bất định, lấy mẫu lại theo tác vụ để giữ các lượt chạy của cùng tác vụ trong một cụm.",
        ],
        refs: ["taubenchpaper", "tau2benchpaper"],
      },
    ],
    gen: [
      {
        title: "Đối chứng theo cặp để tìm lỗi bố cục trong ảnh sinh",
        paragraphs: [
          "Viết các cặp prompt chỉ đổi một yêu cầu, chẳng hạn cốc xanh bên trái đĩa đỏ và cốc xanh bên phải đĩa đỏ. Thêm nhóm đổi thuộc tính giữa hai vật và nhóm đổi số lượng. Tạo ảnh bằng cùng checkpoint, kích thước, scheduler và một tập seed dùng chung. Giữ toàn bộ ảnh và ghi tiêu chí chấm trước khi xem kết quả.",
          "Chấm riêng sự hiện diện, màu đúng đối tượng, hướng quan hệ và số lượng. Tính thêm tỷ lệ hai ảnh trong một cặp đều thực hiện đúng yêu cầu tương ứng. Nếu dùng detector hoặc mô hình thị giác để chấm, chọn một nhóm ảnh đối chiếu thủ công và đo sai khác từng loại nhãn. Kiểm tra ca đối tượng vắng hoặc bị che vì chúng có thể làm phép chấm quan hệ sai theo.",
        ],
        refs: ["t2icompbenchpp"],
      },
      {
        title: "Dùng video đứng hình và video nhấp nháy làm đối chứng",
        paragraphs: [
          "Tạo ba clip đồ chơi từ cùng nền, độ phân giải, số khung và tốc độ phát. Clip thứ nhất lặp lại một khung có hình tròn, clip thứ hai làm độ sáng nền tăng giảm luân phiên, clip thứ ba giữ nền cố định và cho hình tròn dịch ngang đều. Tính độ chênh sáng tuyệt đối trung bình ở vùng nền mà hình tròn không đi qua trong cặp khung liền nhau và đo quãng dịch chuyển của tâm hình tròn. Hai cột phải cho thấy clip đứng hình ổn định nhưng không di chuyển, clip nhấp nháy có nền thay đổi và clip chuyển động giữ được nền.",
          "Áp dụng cùng nguyên tắc cho video sinh từ hai nhóm prompt có camera cố định. Một nhóm yêu cầu cảnh tĩnh và nhóm kia yêu cầu vật chuyển động trên nền tĩnh. Giữ cùng số khung và tốc độ phát giữa các cấu hình. Ghi trước cách khoanh vùng nền, ngưỡng chuyển động và quy tắc chấm trường hợp vật mất khỏi khung. Báo riêng độ ổn định nền, tỷ lệ có chuyển động đúng yêu cầu và lỗi mất vật. Xem mẫu video khi kết quả hai cột phân kỳ để nhận ra cấu hình cải thiện ổn định bằng cách làm cảnh gần như đứng yên.",
        ],
        refs: ["vbenchvideo"],
      },
      {
        title: "Kiểm tra trang bằng chứng khi các trang tài liệu có cùng bố cục",
        paragraphs: [
          "Tạo hồ sơ sản phẩm giả lập có ID trang cố định. Một trang ánh xạ mã B17 sang phiên bản V2. Hai trang dùng cùng mẫu bảng để ghi thời hạn bảo hành của V1 và V2, lần lượt là 12 và 18 tháng. Với câu hỏi về thời hạn của B17, gắn nhãn hai trang cần thiết là trang ánh xạ và trang bảng V2. Thêm nhóm đối chứng chỉ cần một trang và ghi các bộ trang thay thế được chấp nhận nếu tài liệu có dữ liệu lặp.",
          "Chạy cùng mô hình trên hồ sơ gốc rồi hoán đổi vị trí hai trang bảng, giữ nguyên nội dung, ID và số trang. Trong phép thử riêng, giữ thứ tự gốc và sửa giá trị V2 từ 18 thành 24 tháng. Kỳ vọng đáp án giữ 18 tháng sau khi đổi thứ tự, cập nhật thành 24 tháng sau khi sửa bảng và vẫn dẫn đúng ID trang trong cả hai lượt.",
          "Báo độ đúng câu trả lời sau chuẩn hóa đơn vị, tỷ lệ cung cấp đủ trang bắt buộc và tỷ lệ đạt cả hai tiêu chí. Ghi thêm số trang được dẫn mà không có căn cứ cho câu trả lời. Với hệ có bước truy hồi, đối chiếu ID trang được đưa vào mô hình để xem ca sai đã thiếu trang ở đầu vào hay chọn nhầm giữa các trang đã có.",
        ],
        refs: ["mpdocvqa", "mmlongbenchdoc"],
      },
    ],
    rl: [
      {
        title: "Đối chứng replay đều và replay ưu tiên trong DQN",
        paragraphs: [
          "Chọn một GridWorld rời rạc có reward thưa và chính sách chuẩn để đối chiếu. So hai DQN chỉ khác cách lấy mẫu từ buffer. Giữ kiến trúc, dung lượng buffer, lịch khám phá, số bước tương tác và số lần cập nhật cố định. Với replay ưu tiên theo độ lớn sai số TD, đặt một lượng dương nhỏ để mọi transition còn trong buffer đều có xác suất được lấy. Ghi lịch thay đổi hệ số bù importance sampling.",
          "Dùng cùng tập seed đánh giá cho cả hai cấu hình và tách riêng các lần huấn luyện. Báo return theo số tương tác, số bước tới một ngưỡng đã định và tỷ lệ mẫu cùng transition xuất hiện lặp lại khi cập nhật. Sau đó thêm nhiễu reward giống nhau cho cả hai cấu hình trong một điều kiện riêng. Kiểm tra liệu replay ưu tiên còn giúp học nhanh khi lỗi TD lớn cũng có thể do nhiễu.",
        ],
        refs: ["prioritizedreplay", "rlprecipice"],
      },
      {
        title: "Đo ảnh hưởng của độ dài rollout mô phỏng lên policy",
        paragraphs: [
          "Chọn môi trường mô phỏng điều khiển nhỏ có thể sao chép trạng thái. Từ cùng các trạng thái giữ riêng và chuỗi hành động cố định, chạy môi trường gốc và mô hình động lực học đã học ở các mốc 1, 3 và 10 bước. Dùng cùng cách chuẩn hóa từng chiều trạng thái, rồi báo sai số trạng thái và sai số return tích lũy ở mỗi mốc. Cho mô hình dùng dự đoán của nó làm đầu vào kể từ bước hai để phép đo phản ánh sai số tích lũy.",
          "Tiếp theo so policy học với rollout 1 bước và 10 bước, kèm đối chứng chỉ học từ dữ liệu môi trường. Giữ ngân sách tương tác môi trường và số lần cập nhật như nhau. Với hai cấu hình có mô hình, giữ tỷ lệ mẫu tổng hợp trong mỗi batch và chỉ đổi độ dài mỗi rollout. Chấm cả ba policy trên cùng trạng thái bắt đầu, seed giữ riêng và kỳ hạn đánh giá trong cả mô hình đã học lẫn môi trường gốc. Nếu policy học với rollout dài có return cao hơn trong mô hình nhưng thấp hơn trong môi trường gốc, hãy xem các trạng thái có sai số lớn để tìm nơi policy có thể đang dựa vào dự đoán sai.",
        ],
        refs: ["mbporollouts", "rlprecipice"],
      },
      {
        title: "Đo thiên lệch của phép lấy max trong DQN và Double DQN",
        paragraphs: [
          "Xét một trạng thái có hai hành động cùng giá trị thật bằng 0. Mỗi ước lượng bằng −1 hoặc 1 với xác suất bằng nhau và độc lập giữa hai hành động. Liệt kê bốn cặp có thể xảy ra. Giá trị lớn nhất là −1 ở một cặp và 1 ở ba cặp, nên trung bình bằng 0,5. Nếu chọn hành động bằng tập ước lượng thứ nhất rồi đọc giá trị của hành động đó từ một tập ước lượng độc lập có cùng phân bố, kỳ vọng bằng 0.",
          "Kiểm tra công thức trên một chuyển tiếp có thể bootstrap. Giả sử mạng online ước lượng hai hành động ở trạng thái kế tiếp là (3, 2) và mạng target cho (1, 4). DQN lấy giá trị lớn nhất từ mạng target là 4. Double DQN chọn hành động thứ nhất bằng mạng online và lấy giá trị 1 từ mạng target. Nếu phần thưởng tức thời bằng 0 và hệ số chiết khấu bằng 0,9, hai TD target lần lượt là 3,6 và 0,9.",
          "Chạy cả hai trên một môi trường nhỏ có thể tính Q tối ưu bằng value iteration. Giữ kiến trúc, lịch cập nhật mạng target và ngân sách tương tác. Báo chênh lệch có dấu giữa Q ước lượng và Q tối ưu trên tập trạng thái cố định, cùng tổng thưởng khi đánh giá qua nhiều seed. Mạng online và target có liên hệ qua các lần sao chép trọng số nên giả định độc lập của ví dụ chỉ dùng để giải thích cơ chế.",
        ],
        refs: ["doubleqoriginal", "doubledqnpaper"],
      },
    ],
    applied: [
      {
        title: "Kiểm tra khoảng dự báo khi kỳ hạn kéo dài",
        paragraphs: [
          "Với chuỗi nhu cầu theo tuần, so baseline mùa vụ có khoảng từ phân vị sai số quá khứ với mô hình dự báo phân vị. Chọn trước các kỳ hạn một, bốn và tám tuần cùng độ phủ danh nghĩa 90%. Ở mỗi mốc rolling-origin, chỉ dùng những quan sát và phiên bản biến đầu vào đã sẵn sàng. Chọn siêu tham số và quy tắc xử lý cận giao nhau trước khi mở tập test.",
          "Chấm độ phủ, độ rộng và interval score theo từng kỳ hạn trên cùng cặp mốc. Ví dụ, ở mức 90%, khoảng từ 80 đến 100 có điểm 20 nếu thực tế là 95 và điểm 120 nếu thực tế là 105. Lần sau cộng khoản phạt bằng 20 lần phần vượt cận. Báo thêm số dự báo và phần hụt ở từng phía để biết mô hình thường bỏ qua đợt tăng hay đợt giảm nhu cầu.",
        ],
        refs: ["rolling", "gneitinginterval"],
      },
      {
        title: "Đo mức thu hẹp khoảng tin cậy từ dữ liệu trước A/B test",
        paragraphs: [
          "Mô phỏng A/B test chia ngẫu nhiên theo người dùng cho một tính năng gợi ý. Sinh mức tương tác trước thử nghiệm X, rồi sinh kết quả sau phân nhóm Y tương quan với X. Dùng cùng một lần chia nhóm để so chênh lệch trung bình thô với chênh lệch của biến đã điều chỉnh Y − θ(X − trung bình X). Ước lượng θ bằng hiệp phương sai của Y và X chia cho phương sai của X trong tập thí điểm độc lập. Lặp mô phỏng với tác động bằng 0 và với tác động cố định đã biết.",
          "Trong mô hình tuyến tính lý tưởng với tương quan 0,6 và hệ số điều chỉnh tối ưu, phương sai phần dư còn 1 − 0,6² = 0,64 lần phương sai ban đầu. Sai số chuẩn của chênh lệch hai nhóm khi đó còn khoảng 0,8 lần nếu giữ nguyên cỡ mẫu và hai nhóm có cùng cấu trúc phương sai. So độ rộng khoảng, tỷ lệ khoảng chứa hiệu ứng thật và độ lệch ước lượng qua các lần lặp. Thử lại với tương quan gần 0 để kiểm tra trường hợp lịch sử mang ít thông tin.",
        ],
        refs: ["cupedoriginal"],
      },
      {
        title: "Kiểm tra đảo thứ hạng mô hình khi lấy mẫu ứng viên gợi ý",
        paragraphs: [
          "Giả lập hai người dùng, mỗi người có một mục liên quan và 100 mục đối chứng. Mô hình A xếp mục liên quan ở hạng 1 cho người thứ nhất và hạng 101 cho người thứ hai. Mô hình B xếp mục liên quan hạng 2 cho cả hai. Khi chấm toàn bộ 101 ứng viên, Recall@1 của A bằng 0,5 và của B bằng 0.",
          "Giữ mục liên quan và lấy đều 10 mục đối chứng không hoàn lại cho mỗi người. Điểm của A vẫn là 0,5 vì mục liên quan vốn đứng đầu hoặc cuối. Với B, chỉ một mục đối chứng đứng trên mục liên quan. Xác suất mục đó vắng mặt trong mẫu là 90/100, nên Recall@1 kỳ vọng là 0,9. Kết luận xếp hạng hai mô hình đảo chiều ngay cả khi lấy trung bình qua nhiều mẫu.",
          "Trên dữ liệu thật, giữ cùng người dùng, mốc thời gian, quy tắc chọn ứng viên khả dụng và điểm mô hình. Dùng cùng mẫu ứng viên cho cả hai mô hình ở mỗi lần lặp. So kết quả chấm toàn bộ ứng viên trên một nhóm người dùng đủ nhỏ với các mức lấy mẫu khác nhau trên chính nhóm đó. Báo số mục lấy mẫu, phân bố lấy mẫu và mức thay đổi thứ hạng.",
        ],
        refs: ["recsamplemetric", "recboleevalsettings"],
      },
    ],
    ops: [
      {
        title: "Thử cảnh báo SLO với tải và lỗi có kiểm soát",
        paragraphs: [
          "Trong staging, đặt SLO 99,9% yêu cầu hợp lệ có phản hồi đúng hạn 400 ms trong 30 ngày. Ghi tổng yêu cầu hợp lệ và đếm hợp nhất những ca timeout, lỗi hoặc quá hạn sao cho mỗi yêu cầu chỉ tính một lần. Tạo tải cố định lên hai replica, thêm một đợt lỗi ngắn và một giai đoạn lỗi kéo dài. Ghi timestamp bắt đầu, kết thúc và số yêu cầu để tính burn rate từng cửa sổ.",
          "Phát lại cùng chuỗi số đếm qua một luật dùng cửa sổ dài và một luật yêu cầu cả cửa sổ dài lẫn ngắn cùng vượt ngưỡng. Với tỷ lệ xấu 1% trong một cửa sổ, burn rate là 10. So thời gian phát hiện, thời gian cảnh báo tự hết và số đợt bị bỏ sót. Phát lại với ít lưu lượng để xem một lỗi đơn lẻ ảnh hưởng báo động ra sao và luôn hiển thị mẫu số theo cửa sổ.",
        ],
        refs: ["sreburnalerts", "promlatencyhist"],
      },
      {
        title: "Đo cái giá của retry lồng nhau khi dịch vụ phụ thuộc chậm",
        paragraphs: [
          "Dựng chuỗi gồm gateway, dịch vụ điều phối và đích inference giả lập chỉ đọc. Cho gateway và dịch vụ điều phối mỗi bên tối đa ba lần gọi xuống tầng dưới, tính cả lần đầu, rồi mô phỏng lỗi 503 ngay lập tức tại đích trong toàn bộ thời gian thử của một yêu cầu. Nếu mọi lần thử đều kịp deadline, đích inference có thể nhận 3 × 3 = 9 lượt. Khi chỉ gateway có tối đa ba lần gọi và dịch vụ điều phối gọi một lần mỗi lượt, đích nhận tối đa ba lượt. Ghi số lần gọi bằng cùng mã yêu cầu, sau đó lặp hai cấu hình với cùng deadline từ client.",
          "Phát tải theo lịch cố định qua hai tình huống lỗi ngắn và lỗi kéo dài. Với mỗi tình huống, giữ cùng lịch backoff tại tầng được phép retry. So số lượt gọi đích trên mỗi yêu cầu gốc, tỷ lệ phản hồi kịp hạn và thời gian trở lại mức tải nền. Lặp phép thử với jitter để xem đỉnh tải có giảm khi nhiều client gặp lỗi cùng lúc. Một cấu hình tốt cần phục hồi được từ lỗi ngắn mà vẫn giới hạn tải thêm khi phụ thuộc chưa thể phục hồi.",
        ],
        refs: ["awsretrybackoff", "k6arrival"],
      },
      {
        title: "Đọc tỷ lệ lỗi khi trace được lấy mẫu theo kết quả",
        paragraphs: [
          "Phát 10.000 yêu cầu vào một dịch vụ suy luận giả lập, trong đó 100 yêu cầu kết thúc bằng lỗi. Ghi bộ đếm toàn bộ yêu cầu tại API và tạo một trace cho mỗi yêu cầu. Phát lại cùng dữ liệu qua hai chính sách. Head sampling chọn theo trace ID từ đầu với tỷ lệ 10%. Tail sampling giữ toàn bộ trace lỗi quan sát được và lấy mẫu 10% trace thành công.",
          "Giả sử tail sampling giữ được 100 trace lỗi và 990 trace thành công. Lỗi chiếm khoảng 9,17% trace giữ lại. Bộ đếm tại API cho tỷ lệ lỗi 100/10.000 = 1%. So số trace lỗi giữ được và tổng lượng trace xuất ra để đọc chi phí chẩn đoán. Dùng bộ đếm trước lấy mẫu để tính tỷ lệ lỗi và histogram đo trên toàn bộ yêu cầu để theo dõi độ trễ.",
          "Phát lại với một số span báo lỗi đến sau thời điểm quyết định lấy mẫu. Tăng tải rồi ghi số trace lỗi còn đầy đủ và số trace bị đẩy khỏi bộ đệm trước khi collector ra quyết định. Đối chiếu thời gian chờ và giới hạn bộ đệm với mức sử dụng bộ nhớ và số lỗi còn truy vết được.",
        ],
        refs: ["otelsampling", "oteltailsampling"],
      },
    ],
    research: [
      {
        title: "Ước lượng chênh lệch mô hình khi mẫu test có cụm",
        paragraphs: [
          "Lập một bộ câu hỏi có nhiều câu cho mỗi tài liệu và giữ nguyên tài liệu cùng câu hỏi khi so hai mô hình. Chọn trước đại lượng cần đo, chẳng hạn chênh lệch trung bình giữa điểm từng tài liệu. Nếu có một tài liệu với 20 câu và một tài liệu với 2 câu, trung bình theo câu cho tài liệu đầu trọng số gấp 10 lần. Trung bình theo tài liệu cho cả hai trọng số bằng nhau.",
          "Nếu có đủ tài liệu tương đối độc lập, thực hiện bootstrap theo tài liệu. Trong mỗi lượt, lấy mẫu tài liệu có hoàn lại, mang theo toàn bộ câu hỏi và dự đoán của cả hai mô hình, rồi tính lại chênh lệch. Có thể tính thêm khoảng lấy mẫu theo từng câu như phép kiểm tra độ nhạy và ghi rõ giả định độc lập khác nhau. Báo số cụm, phân bố kích thước cụm, cách gộp và giới hạn nếu các tài liệu cùng họ hoặc cùng nguồn.",
        ],
        refs: ["fieldclusterboot", "neurips"],
      },
      {
        title: "Kiểm tra kết luận khi benchmark có nhiều chỉ số",
        paragraphs: [
          "Trước khi xem test, chọn một chỉ số chính hoặc định nghĩa rõ họ chỉ số dùng cho tuyên bố xác nhận. Với một họ có bốn kiểm định hợp lệ và mức lỗi 0,05, giả sử p-value sau khi sắp thứ tự là 0,009, 0,015, 0,031 và 0,045. Holm so hai giá trị đầu với 0,05/4 = 0,0125 và 0,05/3 ≈ 0,0167, nên bác bỏ hai giả thuyết đầu. Giá trị 0,031 vượt 0,05/2 = 0,025 nên dừng và giữ hai giả thuyết cuối ở trạng thái chưa bác bỏ.",
          "Để đo mức đánh đổi, mô phỏng nhiều bộ test ghép cặp với bốn chỉ số có tương quan. Trong tình huống không có hiệu ứng, đếm tỷ lệ bộ test có ít nhất một bác bỏ nhầm khi dùng ngưỡng 0,05 cho từng chỉ số và khi dùng Holm. Trong tình huống có một hiệu ứng nhỏ đã biết, đo tỷ lệ phát hiện đúng chỉ số đó. Báo chênh lệch điểm của mỗi chỉ số kèm p-value gốc và p-value đã điều chỉnh để người đọc còn thấy độ lớn hiệu ứng.",
        ],
        refs: ["holmprocedure", "osfprereg"],
      },
      {
        title: "So sánh hai mô hình trên cùng câu hỏi bằng kiểm định McNemar",
        paragraphs: [
          "Chấm A và B trên cùng 100 câu hỏi với nhãn đúng hoặc sai. Lập bảng ghép cặp theo từng câu như dưới đây. A đúng 80 câu và B đúng 72 câu, chênh 8 điểm phần trăm. Kiểm định McNemar dùng 12 câu mà hai mô hình cho kết quả đúng sai khác nhau. Có 10 câu chỉ A đúng và 2 câu chỉ B đúng.",
          "Với các cặp độc lập và giả thuyết hai hướng bất đồng có cùng xác suất, số câu chỉ A đúng trong 12 câu bất đồng tuân theo phân bố nhị thức với xác suất 0,5. Kiểm định chính xác hai phía cho p = 2 × (1 + 12 + 66)/4096 ≈ 0,0386. Có thể đối chiếu bằng statsmodels với exact=True.",
          "Báo bảng đếm và chênh lệch tỷ lệ đúng cùng p-value để giữ cả độ lớn hiệu ứng và kết quả kiểm định. Nếu nhiều câu cùng dựa trên một tài liệu, các cặp có thể phụ thuộc nhau. Chọn đơn vị tài liệu khi ước lượng độ bất định bằng bootstrap theo cụm.",
        ],
        table: {
          caption: "Kết quả đúng sai của hai mô hình theo từng cặp",
          headings: ["Kết quả của A", "B đúng", "B sai"],
          rows: [
            ["A đúng", "70", "10"],
            ["A sai", "2", "18"],
          ],
        },
        refs: ["statsmodelsmcnemar", "mcnemarexactpaper", "fieldclusterboot"],
      },
    ],
    data: [
      {
        title: "Phát lại luồng và phát hiện kết quả bị ghi trùng",
        paragraphs: [
          "Tạo luồng đơn hàng giả lập có event ID bất biến và lưu bảng đối chiếu batch theo event ID. Cấu hình nguồn đọc lại được và thử hai cách ghi kết quả cùng kiểu dữ liệu. Đích thứ nhất thêm một dòng mỗi lần nhận bản ghi. Đích thứ hai upsert bản ghi theo event ID bằng thao tác nguyên tử và cho phép thử lại cùng nội dung. Dùng số lần xuất hiện của từng ID và tổng giá trị làm chỉ số kiểm tra.",
          "Chạy một lượt không lỗi rồi buộc dừng sau khi đích đã ghi một nhóm sự kiện và trước khi checkpoint kế tiếp xác nhận tiến độ. Khởi động lại từ checkpoint gần nhất và lưu ID đã phát lại. So tập ID thiếu, tập ID xuất hiện nhiều lần và tổng tiền với bản batch. Thử thêm điều kiện mất xác nhận ghi để kiểm tra trường hợp thao tác đã thành công nhưng phía gửi vẫn gửi lại.",
        ],
        refs: ["flinkfaulttolerance", "debeziumpostgres"],
      },
      {
        title: "Đo đánh đổi giữa chia partition lệch và lưu lượng shuffle",
        paragraphs: [
          "Tạo bảng sự kiện với một khóa phổ biến và bảng tra cứu có đúng một dòng cho mỗi khóa. Tạo thêm một bảng sự kiện đối chứng cùng số dòng với khóa phân bố đều hơn. Chạy sort-merge join trong cùng môi trường Spark, giữ AQE bật và tắt chuyển sang broadcast cùng các tối ưu AQE khác có thể đổi cách gộp partition. Với từng bảng sự kiện, chỉ bật hoặc tắt xử lý skew join. So số dòng và tổng theo khóa với kết quả đối chiếu cho cả hai cấu hình.",
          "Trong SQL UI, kiểm tra kế hoạch thực thi sau AQE, byte đọc shuffle, thời gian task dài nhất, spill và thời gian cả stage. Ví dụ, nếu trung vị là 64 MiB, hệ số lệch là 5 và ngưỡng tuyệt đối là 256 MiB, partition 512 MiB vượt cả 320 MiB và 256 MiB. Nếu task chậm nhất ngắn đi nhưng byte đọc tăng, kiểm tra phần dữ liệu đối ứng được nhân bản. Với phân bố đều, đối chiếu lại để xem lợi ích có phụ thuộc khóa nóng hay chỉ do dao động của môi trường chạy.",
        ],
        refs: ["sparkaqeskew"],
      },
      {
        title: "Tái tạo feature lịch sử khi dữ liệu được sửa hồi tố",
        paragraphs: [
          "Lưu mỗi phiên bản của một quan sát với thời điểm sự kiện, thời điểm giá trị xuất hiện trong nguồn phục vụ dự đoán và mã phiên bản. Dùng một khóa thực thể và một quan sát cho mỗi thời điểm sự kiện trong ví dụ. Sau khi có bản sửa, giữ lại bản gốc để tái hiện những lần dự đoán đã chạy trước đó.",
          "Với từng mốc dự đoán, chỉ giữ các dòng có cả thời điểm sự kiện lẫn thời điểm có thể dùng trước hoặc bằng mốc đó. Trong các dòng còn lại, chọn sự kiện mới nhất rồi phiên bản khả dụng mới nhất của sự kiện đó. Khi hai phiên bản có cùng thời điểm khả dụng, chọn phiên bản có số thứ tự lớn hơn. Trong SQL, có thể lọc và chọn một dòng bằng LEFT JOIN LATERAL với ORDER BY và LIMIT 1 để giữ cả yêu cầu chưa có feature.",
          "Theo dữ liệu mẫu, feature ở 09:30, 11:30 và 12:30 lần lượt là 20, 26 và 35. Như mã mẫu P14, thêm bản sửa giá trị thành 40 cho sự kiện lúc 09:20, khả dụng từ 13:00. Ba kết quả trước 13:00 giữ nguyên, còn feature ở 13:30 đổi từ 35 thành 40. Kiểm tra thêm yêu cầu lúc 08:01 để thấy bản ghi được giữ lại với feature bị thiếu.",
        ],
        table: {
          caption: "Các phiên bản của feature trong cùng một ngày",
          headings: ["Thời điểm sự kiện", "Có thể dùng từ", "Giá trị"],
          rows: [
            ["08:00", "08:02", "20"],
            ["08:00", "11:00", "26"],
            ["09:20", "12:00", "35"],
          ],
        },
        refs: ["bitemporalhistory", "pglateral", "feast"],
      },
    ],
    sys: [
      {
        title: "Đo prefix cache bằng ma trận tải nóng và lạnh",
        paragraphs: [
          "Tạo hai tập yêu cầu cùng phân bố độ dài prompt theo tokenizer. Một tập dùng chung đoạn tài liệu tổng hợp ở đầu rồi đổi câu hỏi. Tập kia dùng các đoạn đầu khác nhau nhưng cùng độ dài. Giữ cố định phiên bản runtime, checkpoint, giới hạn đầu ra và lịch đến của yêu cầu. Với mỗi trace, so chạy bật và tắt prefix cache bằng cùng cấu hình tài nguyên, lưu riêng phép đo từ lúc cache rỗng và phép đo sau warm-up.",
          "Báo TTFT trung vị và p95, độ trễ mỗi token sau token đầu, chỉ số trúng cache theo đơn vị runtime công bố, cùng số timeout. Đọc mức thay đổi TTFT trước vì cache bỏ được tính toán prefill cho phần trùng. Khi phần trùng ít hoặc khối đã bị thu hồi, việc bật cache có thể đem lại ít lợi ích. Ghi độ dài token đầu ra thực tế để giải thích nếu tải giải mã khác nhau giữa các tập.",
        ],
        refs: ["vllmprefixcache", "pagedattn", "vllmservebench"],
      },
      {
        title: "Tìm lúc speculative decoding tốn công hơn giải mã trực tiếp",
        paragraphs: [
          "Giữ cùng mô hình đích, phần cứng và chế độ lấy mẫu. So giải mã trực tiếp với speculative decoding dùng cùng một mô hình nháp nhưng số token đề xuất mỗi lượt khác nhau. Dùng hai nhóm prompt có độ dài đầu vào tương đương, một nhóm sinh văn bản dễ đoán và một nhóm khó đoán hơn. Đếm token được chấp nhận và token đã đề xuất, đồng thời báo số token đầu ra trên mỗi lần xác minh. Nếu nháp đề xuất bốn token, ba token đầu được giữ và token thứ tư bị bác, một lượt có thể phát ba token nháp cùng một token hiệu chỉnh. Nếu token đầu bị bác, lượt đó chỉ phát token hiệu chỉnh, giả sử chưa gặp điều kiện dừng.",
          "Chạy thử ở tải một yêu cầu và ở tải đồng thời, giữ lịch gửi và báo số token đầu ra thực tế. So thời gian trên mỗi token sau token đầu, p95 đầu cuối, token/giây và bộ nhớ dành cho mô hình nháp. Với thiết lập greedy, kiểm tra đầu ra với bản giải mã trực tiếp và xem kỹ các ca lệch token. Nếu tỷ lệ chấp nhận cao nhưng p95 xấu hơn khi tải tăng, đọc trace để phân biệt thời gian gom lô, chạy mô hình nháp và xác minh ở mô hình đích.",
        ],
        refs: ["specdec", "vllmservebench"],
      },
      {
        title: "Đo sai số khi tập hiệu chuẩn 8 bit bỏ sót đầu vào biên",
        paragraphs: [
          "Bắt đầu bằng lượng tử hóa affine unsigned 8 bit với zero point bằng 0. Nếu dải hiệu chuẩn là [0, 2], bước lượng tử bằng 2/255 và giá trị 8 bị đưa về mã 255, tương ứng giá trị khôi phục 2. Với dải [0, 10], giá trị 8 có mã 204 và được khôi phục thành 8. Dải rộng tăng độ phủ nhưng làm bước lượng tử thô hơn cho các giá trị nhỏ.",
          "Dùng cùng mô hình ONNX FP32 và phương pháp MinMax để tạo hai bản lượng tử hóa tĩnh. Hai tập hiệu chuẩn có cùng số mẫu và cùng tiền xử lý. Một tập chỉ lấy đầu vào phổ biến, tập kia dành một phần cho điều kiện biên có thể gặp khi vận hành. Khóa tập test độc lập có cả hai nhóm rồi chạy ba bản mô hình trên cùng runtime và thiết bị.",
          "Báo sai khác đầu ra so với FP32 và độ chính xác so với nhãn theo nhóm. Với lớp có sai khác lớn, thu activation của bản FP32 trên cùng đầu vào và đếm giá trị nằm ngoài dải biểu diễn của bản lượng tử. Đặt số này cạnh sai số trong dải để nhận ra đánh đổi giữa bão hòa và làm tròn.",
        ],
        refs: ["onnxquantizelinear", "onnxquant"],
      },
    ],
    audio: [
      {
        title: "Chọn benchmark đa ngôn ngữ theo loại lời nói",
        paragraphs: [
          "Dùng một giao thức chung cho mọi ngôn ngữ và ghi mã locale, hệ chữ, miền lời nói, số clip, số giờ và độ phủ người nói ở từng tập. Giữ split công bố để tái lập điểm. Với dữ liệu tự thu, chia theo người nói, phiên hoặc cuộc họp trước khi tạo cửa sổ, trộn nhiễu hay tăng cường dữ liệu.",
          "Xây hai lớp test. Lớp đối chiếu dùng cùng bộ câu hoặc cùng nhóm ý nghĩa ở nhiều ngôn ngữ. Lớp theo ứng dụng có hội thoại tự nhiên, thiết bị và mức nhiễu thực tế, kèm chuyển ngôn ngữ nếu cần. Với locale chưa có bộ công khai, thu tập nhỏ theo cùng đặc tả và báo riêng số mẫu. Trong so sánh trực tiếp, công bố tập locale chung và độ phủ riêng của từng hệ thống. Khi dữ liệu huấn luyện của checkpoint thiếu thông tin, ghi tình trạng trùng lặp là chưa xác định.",
        ],
        table: {
          caption: "Các bộ đối chiếu đa ngôn ngữ",
          headings: ["Bộ dữ liệu", "Dùng để đo", "Phạm vi cần ghi"],
          rows: [
            ["FLEURS", "Chép lời đọc song song ở 102 ngôn ngữ", "Giữ cấu hình locale và split của từng tập. Bổ sung hội thoại tự nhiên khi đó là đích triển khai."],
            ["Common Voice", "Lời đọc cộng đồng và lời đáp tự phát theo câu hỏi mở", "Ghi nhánh Scripted hoặc Spontaneous, bản phát hành, split và độ phủ locale."],
            ["VoxPopuli", "Phát biểu tại Nghị viện châu Âu", "Paper báo 16 ngôn ngữ có transcript. Tách điểm khỏi lời đọc và hội thoại tự nhiên."],
            ["ML-SUPERB", "ASR và nhận diện ngôn ngữ để so biểu diễn speech", "Recipe có encoder đóng băng và head huấn luyện. Dùng như phép thử riêng với ASR zero-shot đầu cuối."],
            ["MLC-SLM 2026", "Hội thoại hai người có đổi lượt và chồng lời", "Ghi locale, giọng vùng và điều kiện ghi trước khi suy rộng kết quả."],
          ],
        },
        refs: ["fleurspaper", "commonvoiceasr", "voxpopuli", "superbmultilingual", "mlcslm"],
      },
      {
        title: "Chấm ASR qua các hệ chữ",
        paragraphs: [
          "Lưu tham chiếu và dự đoán nguyên văn. Công bố một điểm theo bản gốc và một điểm theo quy tắc cố định cho Unicode, khoảng trắng, dấu câu, chữ hoa, dấu phụ và số. Áp dụng cùng phép biến đổi cho cả hai phía. Dùng WER khi cách tách từ có nghĩa và có thể tái lập. Với tiếng Thái, Nhật hoặc Hoa, ghi tên và phiên bản bộ tách từ nếu báo WER. Dùng CER theo cùng một quy ước về đơn vị ký tự, chẳng hạn cụm ký tự mở rộng Unicode sau NFC, và ghi cách xử lý khoảng trắng.",
          "WER và CER dùng tổng số thay, bỏ và chèn chia cho tổng đơn vị tham chiếu. Mẫu minh họa có 100 token ở ngôn ngữ A với 10 lỗi và 20 token ở B với 10 lỗi. Micro-WER là 20/120 ≈ 16,7%, còn macro-WER là (10% + 50%)/2 = 30%. Luôn báo điểm từng ngôn ngữ và mẫu số. Gộp điểm trong cùng loại metric và quy ước đơn vị, giữ WER và CER ở các cột riêng. Báo số token sinh thừa trên clip im lặng như một chỉ số riêng.",
          "Để đo khả năng sử dụng, gắn nhãn tên riêng, số, ngày, đơn vị và đoạn chuyển ngôn ngữ khi có. Chấm tỷ lệ giá trị đúng theo từng loại sau chuyển dạng phù hợp locale. So sánh mô hình trên cùng clip và lấy mẫu bootstrap theo cụm người nói hoặc phiên nếu có đủ cụm độc lập. Báo chênh lệch tuyệt đối và khoảng tin cậy thay vì chỉ đưa hai điểm tổng.",
        ],
        refs: ["unicodegrapheme", "jiwer", "werbootstrap"],
      },
      {
        title: "Kiến trúc ASR và thiết kế đối chứng",
        paragraphs: [
          "Tách encoder tạo biểu diễn khỏi mục tiêu huấn luyện và cách giải mã. Conformer kết hợp tích chập với attention, còn khả năng chạy theo luồng phụ thuộc vào causal mask, cửa sổ nhìn trước và cách giữ trạng thái. Khi so giải mã, khóa checkpoint, phiên bản runtime, precision, device, tập test và chính sách nhận diện ngôn ngữ. Khi so kiến trúc, ghi ngôn ngữ đã hỗ trợ và điều kiện huấn luyện nếu tài liệu công bố.",
          "Thử hai chế độ ngôn ngữ trên cùng tập: cung cấp locale đã biết và nhận diện tự động khi hệ thống hỗ trợ. Với chế độ tự động, chấm nhận diện locale và chép lời riêng. Khi đổi beam, hotword, VAD hoặc lượng tử hóa, thay từng yếu tố và lưu cả lỗi mới xuất hiện, ví dụ bỏ từ hiếm hoặc chèn tên trong danh sách hotword.",
        ],
        table: {
          caption: "Những yếu tố cần so khi chọn kiến trúc",
          headings: ["Họ mô hình", "Cơ chế đầu ra", "Đối chứng phù hợp"],
          rows: [
            ["CTC", "Căn chỉnh theo thời gian với ký hiệu blank. Chuỗi a, a, blank, a được giải mã thành aa.", "So greedy với beam trên cùng checkpoint. Giữ cùng từ điển và luật chuẩn hóa."],
            ["RNN-T", "Kết hợp biểu diễn frame với lịch sử token thông qua prediction network và joint network.", "Với encoder streamable, đo độ trễ phát token, kết quả cuối và bộ nhớ mỗi stream ở cùng tải."],
            ["Encoder–decoder như Whisper", "Sinh token theo lịch sử văn bản và biểu diễn âm thanh.", "So chép tệp và cách phát lại theo cửa sổ. Đếm lặp, bỏ chữ ở biên và chữ sinh trong khoảng im lặng."],
          ],
        },
        refs: ["ctcpaper", "rnnt", "conformer", "whisperpaper"],
      },
      {
        title: "Tệp dài, chồng giọng và lời chép theo người",
        paragraphs: [
          "Dùng nhãn khoảng thời gian và người nói để chấm diarization. Ghi vùng được chấm, dung sai quanh biên và chế độ tính chồng giọng. DER dùng thời lượng người nói bị bỏ sót, báo nhầm và gán nhầm, chia cho tổng thời lượng lời nói tham chiếu theo người. Khi hai người nói cùng lúc, thời lượng tham chiếu của cả hai được tính nếu giao thức có chấm overlap.",
          "Dùng cpWER khi cần chấm lời gắn theo người có nhãn ẩn danh. Ghép lời theo thứ tự của từng người, rồi tìm hoán vị người nói cho tổng lỗi nhỏ nhất. Khi ứng dụng cần cả mốc thời gian, tcpWER bổ sung ràng buộc thời gian cho ghép từ. Ghi nguồn mốc, dung sai và phương pháp suy mốc từng từ nếu chỉ có nhãn cấp đoạn. Giữ các thông số này riêng với DER.",
          "Tách ba phép thử trên cùng cuộc họp để khoanh lỗi. Chấm ASR trên đoạn tham chiếu. Chấm diarization trên toàn vùng có nhãn. Sau cùng chấm đầu ra pipeline đã ghép người nói. Với phụ đề, báo sai số mốc đầu và cuối của các đoạn đã ghép được cùng tỷ lệ đoạn không ghép được, rồi kiểm tra đoạn chồng giọng và các biên cửa sổ.",
        ],
        refs: ["amimeetings", "pyannoteeval", "meeteval", "practicewhisper"],
      },
      {
        title: "Streaming ASR và hội thoại thời gian thực",
        paragraphs: [
          "Phát lại audio theo thời gian thực và giữ chung mẫu test, mức tải, thiết bị, băng thông và cấu hình codec. So ASR streaming giữ trạng thái với cách chạy lại cửa sổ rồi xác nhận phần tiền tố ổn định. Đo thời gian tới kết quả tạm đầu tiên, số lần sửa trên mỗi lượt, độ trễ từ cuối lời nói tới bản cuối, tỷ lệ chốt sớm và WER/CER của bản cuối.",
          "Với voice agent, đo đầu cuối trên cùng đồng hồ phía client, từ cuối lời nói tham chiếu tới khung audio đầu tiên thực sự được phát. Đo riêng chờ chốt lượt, STT, LLM hoặc model hợp nhất, TTS và phát ở client khi có trace. Báo p50, p95, số lượt hợp lệ, timeout và lượt không có audio. Với các khâu chạy chồng nhau, dùng mốc đầu cuối đo trực tiếp.",
          "Dùng kịch bản có ngắt lời có chủ đích, tiếng đệm, lời hướng sang người khác và tiếng nói nền. Chấm tỷ lệ dừng đúng trên số lượt thật sự ngắt lời và tỷ lệ dừng nhầm trên số lượt cần tiếp tục. Đo thời gian từ lúc chen lời tới lúc client ngừng phát trên lượt dừng đúng, kèm tỷ lệ dừng trong hạn trên tất cả lượt cần dừng. Giữ cùng mục đích hội thoại khi bản địa hóa kịch bản, báo riêng theo locale và điều kiện mạng.",
        ],
        refs: ["whisperstream", "voicetraces", "duplexbench", "voicebench", "moshi"],
      },
      {
        title: "TTS đa ngôn ngữ và quy trình nghe thử",
        paragraphs: [
          "Dùng cùng nhóm câu thử cho mọi locale như tên riêng, ngày, số tiền, chữ viết tắt, chuyển ngôn ngữ và câu có yêu cầu ngữ điệu. Viết cách đọc chấp nhận được theo từng locale rồi giữ nguyên giữa các mô hình. So mô hình acoustic cộng vocoder, VITS hoặc flow matching trên các ngôn ngữ mà checkpoint công bố hỗ trợ. Ghi giấy phép trọng số và nguồn giọng mẫu.",
          "Nghe mù, xáo thứ tự phát và dùng người nghe thành thạo ngôn ngữ đang chấm. Chấm tự nhiên bằng MOS theo thang công bố, chấm dễ hiểu bằng bản chép của người nghe hoặc giá trị họ nghe được, và chấm độ giống giọng riêng nếu tác vụ yêu cầu. Ghi số clip, số người chấm, số lượt chấm mỗi cấu hình và khoảng tin cậy. Báo điểm từng nhóm nghe khi hội đồng giữa các locale chưa được hiệu chuẩn.",
          "Đo riêng thời gian từ khi gửi yêu cầu tới audio đầu tiên và RTF tính bằng thời gian sinh chia cho thời lượng đầu ra. Ghi rõ mốc là byte đầu hay audio thực sự phát. Chạy cùng audio format, cấu hình máy và chế độ warm-up khi đo hai mô hình.",
        ],
        refs: ["vits", "f5tts", "mmsttsvi", "mintbench", "ttsmos", "p808"],
      },
      {
        title: "Đánh giá âm thanh ngoài lời nói",
        paragraphs: [
          "Giữ ví dụ cùng nguồn ghi trong một split. Khi nhãn môi trường viết bằng nhiều ngôn ngữ, dùng cùng ID khái niệm cho các bản dịch và báo truy hồi theo ngôn ngữ câu truy vấn. Báo riêng tập sự kiện hiếm, tiếng nền và nguồn ghi chưa thấy khi có đủ mẫu.",
          "Với khử nhiễu và tách nguồn, dùng tín hiệu sạch đối chiếu để tính SI-SDRi và áp dụng cùng phép căn chỉnh, hoán vị nguồn nếu cần. Với lời nói đã khử nhiễu, đo lại cả độ dễ nghe lẫn WER/CER để phát hiện mất phụ âm hoặc sai số dù nhiễu nền đã giảm.",
        ],
        table: {
          caption: "Chọn phép đo theo dạng nhãn và đầu ra",
          headings: ["Tác vụ", "Chỉ số", "Điều kiện so sánh"],
          rows: [
            ["Phân loại hoặc tagging", "Macro-F1 hoặc mAP", "Cố định tập lớp và chia theo nguồn. Ghi ngưỡng khi báo F1."],
            ["Sự kiện theo thời gian", "Event F1 hoặc PSDS", "Dùng nhãn onset/offset. Ghi dung sai hoặc kịch bản chấm PSDS."],
            ["Truy hồi và sinh audio", "Recall@K, FAD và nghe đối chiếu", "Cố định ứng viên cho retrieval. Giữ cùng embedding, tập tham chiếu và số mẫu khi tính FAD. Chấm độ bám mô tả riêng."],
            ["Beat tracking", "Beat F1 và lỗi tempo", "Công bố cửa sổ dung sai. Tách ca dự đoán nhịp bằng nửa hoặc gấp đôi nhịp chuẩn."],
          ],
        },
        refs: ["dcaseaudio", "clap", "fadaudio", "mirbeat", "sisdr"],
      },
      {
        title: "Bài thực nghiệm tái lập với một ma trận chung",
        paragraphs: [
          "Chốt ít nhất ba locale có điều kiện tách từ khác nhau, chẳng hạn en_us, vi_vn và ja_jp trong FLEURS. Ghim phiên bản corpus và checkpoint đa ngôn ngữ, dùng dev để chọn cấu hình rồi khóa test. Lấy một nhóm clip sạch và tạo bản nhiễu ghép cặp bằng cùng nguồn nhiễu và SNR. Lưu script, seed và manifest để tạo lại từng tệp.",
          "Chạy baseline ở cấu hình mặc định và một thay đổi có giả thuyết rõ, chẳng hạn VAD giúp giảm chữ chèn trên im lặng nhưng có thể cắt lời ở đầu câu. Với mỗi điều kiện, lưu dự đoán thô, mốc, lỗi thay/bỏ/chèn, số token tham chiếu, thời gian chạy và số thất bại. Báo CER theo cùng đơn vị ký tự cho cả ba locale, WER theo quy tắc tách từ đã khai báo và kết quả cặp sạch/nhiễu.",
          "Bảng kết quả có một dòng cho mỗi locale và điều kiện. Kèm macro/micro trong cùng thước đo, khoảng tin cậy theo cụm khi có đủ mẫu, RTF theo cấu hình chạy và ít nhất vài ca thay đổi làm kết quả xấu đi. Ghi phần chưa đo được, chẳng hạn hội thoại tự nhiên hoặc một hệ chữ chưa có dữ liệu.",
        ],
        refs: ["fleurspaper", "musan", "jiwer", "werbootstrap"],
      },
      {
        title: "Đo mức khử tiếng vọng và mức giữ lời khi hai đầu cùng nói",
        paragraphs: [
          "Tạo một tập đối chiếu từ các đoạn có nhãn chỉ phía xa nói, chỉ phía gần nói và hai đầu cùng nói. Giữ tín hiệu phát phía xa, bản thu micro và lời chép phía gần khi có. Dùng phương pháp căn mốc cố định, quy mọi mốc về thời gian của bản thu rồi so âm thanh nguyên bản với hai cấu hình khử tiếng vọng trên cùng đoạn. Nếu tự thu, giữ thiết bị hoặc phòng dùng để chọn cấu hình tách khỏi tập kiểm tra.",
          "Trên đoạn chỉ phía xa nói có tiếng vọng và nền đủ yên, công bố ERLE cùng số đoạn và phần tín hiệu bị loại. Trên đoạn có lời phía gần, dùng cùng một bộ ASR để đo WER hoặc CER của lời đó và nghe mù vài cặp để chấm riêng tiếng vọng còn lại và mức méo. Một cấu hình làm tiếng vọng nhỏ đi nhưng xóa đầu câu khi hai người cùng nói sẽ lộ ra trong phép chấm theo từng điều kiện.",
        ],
        refs: ["aecchallenge22"],
      },
      {
        title: "Đọc tải báo nhầm từ đánh thức qua hai kịch bản sử dụng",
        paragraphs: [
          "Phát lại cùng tập audio đã gán nhãn qua hai ngưỡng phát hiện. Dùng tập dương để đếm lượt gọi được phát hiện trong cửa sổ chấp nhận, rồi dùng tập âm dài để tính số báo nhầm mỗi giờ. Giữ quy tắc ghép sự kiện và thời gian chờ sau kích hoạt. Báo riêng thời lượng nền yên tĩnh và nền có hội thoại vì tỷ lệ kích hoạt nhầm có thể khác nhau.",
          "Giả sử một ngưỡng đạt recall 80% và gây 0,2 báo nhầm mỗi giờ. Với 100 giờ nền tương tự và 10 lượt gọi, kỳ vọng có 8 kích hoạt đúng và 20 kích hoạt nhầm, tương ứng precision dự kiến khoảng 29%. Lặp phép tính với 100 lượt gọi trong cùng 100 giờ nền, khi đó precision dự kiến là 80%. Ghi cả số đếm dùng để ước lượng tốc độ báo nhầm, rồi dùng hai kịch bản để so ngưỡng theo mức sử dụng thực tế.",
        ],
        refs: ["howlwakeword", "sklearndet"],
      },
      {
        title: "Chấm tốc độ đọc và thời điểm hiển thị phụ đề riêng với chất lượng chữ",
        paragraphs: [
          "Dùng một đoạn video ngắn có phụ đề tham chiếu. Xuất ba bản WebVTT giữ nguyên văn bản, một bản theo mốc tham chiếu, một bản rút ngắn thời gian hiển thị và một bản đẩy toàn bộ mốc hiển thị về sau. Nếu chấm chrF trên chuỗi văn bản đã ghép theo cùng quy tắc, ba bản có cùng điểm.",
          "Tính số ký tự hiển thị mỗi giây bằng số ký tự chia cho thời lượng của từng đoạn phụ đề. Với quy ước đếm điểm mã Unicode sau chuẩn hóa NFC, tính cả dấu cách và dấu câu, “Chuyến xe đến ga.” có 17 ký tự. Hiện trong hai giây cho 8,5 ký tự mỗi giây và hiện một giây cho 17 ký tự mỗi giây. Bản đẩy mốc về sau giữ nguyên tốc độ đọc nhưng tăng sai lệch thời điểm so với tham chiếu.",
          "Báo phân bố tốc độ đọc, sai số mốc đầu và cuối trên các đoạn ghép được, và số đoạn thiếu mốc đối chiếu. Kiểm tra trực tiếp vài trường hợp ngắt dòng và chồng lấn trên trình phát. Với đầu ra đổi cả văn bản lẫn cách chia đoạn, dùng thêm SubER trên tệp tham chiếu để chấm đồng thời chữ, ranh giới và thời gian.",
        ],
        refs: ["suberpaper", "webvttspec", "sacrebleu"],
      },
      {
        title: "Kiểm tra đường biên khi ghép lời chép từ cửa sổ chồng lấn",
        paragraphs: [
          "Quy mọi mốc về trục toàn tệp trước khi ghép. Với mốc cục bộ 295–545 ms ở cửa sổ bắt đầu tại 2.600 ms, token nằm ở 2.895–3.145 ms trên tệp. Ví dụ P16 cho hai cửa sổ giữ lần lượt khoảng [0, 3.300) và [3.300, 6.500) ms. Mỗi token được giữ nếu trung điểm nằm trong vùng của cửa sổ đã sinh ra token đó.",
          "So với việc lấy toàn bộ đầu ra từ hai cửa sổ và việc gộp các token giống nhau đứng liền nhau. Mã mẫu lần lượt in 9, 5 và 6 token, trong khi tham chiếu có 6. Giữ theo trung điểm bảo toàn hai tiếng “dạ” được nói liên tiếp. Khi hai cửa sổ đặt trung điểm của cùng một tiếng sang hai phía đường biên, phép ghép có thể giữ cả hai bản sao.",
          "Trên audio thật, lưu ID cửa sổ, vùng giữ, lời chép thô, timestamp cục bộ và toàn cục. Chọn trước khoảng quanh biên và ghép chuỗi dự đoán với tham chiếu. Báo lỗi chèn và bỏ trong khoảng đó, WER toàn tệp, sai số thời gian sau khi đã ghép đúng token và số token thiếu mốc. Trên cùng bộ clip, tách ảnh hưởng của bộ ASR khỏi sai khác do ghép bằng cách giữ nguyên đầu ra từng cửa sổ khi đổi quy tắc ghép.",
        ],
        refs: ["labasrchunkoverlap", "hfasrchunkstride", "whisperxlongformaudio"],
      },
      {
        title: "Đọc độ trễ và số lần sửa của lời chép tạm tiếng Việt",
        paragraphs: [
          "Phát lại cùng chuỗi kết quả ASR với hai quy tắc hiển thị. Quy tắc đầu hiển thị ngay toàn bộ bản tạm. Quy tắc thứ hai hiển thị tiền tố chung của hai cập nhật liên tiếp. Cả hai hiển thị đầy đủ khi có bản cuối. Cứ mỗi cập nhật, số token bị gỡ bằng độ dài bản đang hiển thị trừ độ dài tiền tố chung với bản mới. Thêm chữ ở cuối không làm tăng số này.",
          "Trong mã mẫu AU20, hiển thị ngay ghi nhận một lần gỡ “hà” để sửa thành “huế”. Quy tắc đồng thuận không gỡ chữ trong lượt đó, nhưng tiền tố đúng “tôi ở huế” chỉ xuất hiện ổn định ở 1.150 ms thay vì 900 ms. Tính mốc ổn định sau khi phát lại bằng cách tìm thời điểm sớm nhất mà tiền tố đã hiển thị và còn đúng ở mọi lần cập nhật sau đó.",
          "Khi đo hệ thống thật, lưu mốc nhận hoặc hiển thị từng cập nhật trên cùng trục với audio phát lại. Báo thời gian có chữ đầu tiên, số lần sửa và số token bị gỡ, thời gian chốt so với lúc nói hết câu, cùng WER/CER bản cuối. Ghi quy tắc tách token để so tiếng Việt với các locale khác. Thử thêm trường hợp hai bản tạm liên tiếp cùng sai rồi mới được sửa, vì quy tắc đồng thuận vẫn có thể phải gỡ chữ.",
        ],
        refs: ["labasrpartialstability", "baumannasrrevisions", "asrstreamstabilitystudy"],
      },
      {
        title: "Chấm giá trị giờ và mã đơn trong lời chép ASR tiếng Việt",
        paragraphs: [
          "Lưu bản chép nguyên văn và nhãn giá trị do người chấm ghi riêng. Mã mẫu AU02 quy “chín giờ năm” và “09:05” về cùng một giờ khi đi sau từ “lúc”. Mã đơn là chuỗi định danh bốn chữ số. Giữ số 0 đầu trong “0123” và đánh lỗi dạng “123”. Quy tắc trong ví dụ chỉ hỗ trợ cú pháp hẹp của bộ thử.",
          "Báo độ đúng giá trị trên số trường thực sự được nói. Đếm riêng sai giá trị, thiếu trường, sai định dạng và nhiều giá trị mâu thuẫn. Trên các câu không nhắc trường đó, báo số lần hệ thống điền thừa và mẫu số. Giữ chỉ số này cùng WER/CER để nhìn được cả nội dung toàn câu và lỗi ảnh hưởng đến thao tác tiếp theo.",
          "Trên tập giữ riêng, thêm các dạng đọc số khác nhau, số 0 ở đầu, mã gần âm và lần người nói tự đính chính. Chốt quy tắc chọn lần nhắc cuối hoặc chuyển người kiểm tra trước khi chạy. So cùng đầu ra thô qua hai cấu hình chuẩn hóa để tách lỗi ASR khỏi lỗi chuyển dạng và trích trường.",
        ],
        refs: ["labasrfieldvalues", "nemoitnasrpaper", "jiwer", "azureasraccuracy"],
      },
      {
        title: "Ước lượng chênh lệch WER bằng bootstrap ghép cặp theo phiên",
        paragraphs: [
          "Chạy hai hệ ASR trên đúng cùng tập test, cùng cách chuẩn hóa và tách token. Với mỗi clip, lưu số token tham chiếu và số phép thay, bỏ, chèn của cả hai hệ. Khi có nhiều clip từ cùng phiên, cộng số đếm theo phiên rồi lấy mẫu cả phiên có hoàn lại. Mỗi lần rút dùng chung phiên cho hai hệ.",
          "Tính lại WER gộp của mỗi hệ bằng tổng lỗi chia tổng token trong từng mẫu bootstrap. Lấy chênh lệch ứng viên trừ baseline theo điểm phần trăm, rồi lấy phân vị 2,5% và 97,5% để minh họa khoảng 95%. Mã AU09 dùng sáu phiên giả lập. Chênh lệch quan sát là −3,36 điểm phần trăm và khoảng theo phiên từ −9,62 đến +5,37, chứa 0.",
          "Chọn đơn vị lấy mẫu theo cấu trúc phụ thuộc của dữ liệu. Nếu cùng người nói xuất hiện trong nhiều phiên, cân nhắc gom theo người nói hoặc theo cụm phiên có liên hệ. Báo số cụm, số clip, số token, số lần lấy mẫu và seed. Với ít cụm hoặc một cụm rất lớn, xem thêm kết quả theo cụm và thử bỏ từng cụm để đo độ nhạy.",
        ],
        refs: ["labasrpairedbs", "werbootstrap", "bisaniasrbootstrap", "scipypairedbootstrap"],
      },
      {
        title: "Đo lời nói bị cắt và vùng nền được giữ khi đổi cấu hình VAD",
        paragraphs: [
          "Gắn nhãn khoảng có lời trên trục thời gian gốc. Sau khi áp ngưỡng và đệm biên, lấy hợp các khoảng được giữ để mỗi mili giây chỉ được tính một lần. Chia thời lượng lời bị cắt cho tổng thời lượng có lời. Chia thời lượng nền bị giữ cho tổng thời lượng không lời.",
          "Mã mẫu AU17 dùng cùng một luồng điểm giả lập. Ở ngưỡng 0,50, đệm thêm 100 ms mỗi phía đưa thời lượng lời bị cắt từ 400 xuống 0 ms và thời lượng nền được giữ từ 200 lên 600 ms. Hai phép đo này chỉ chấm vị trí giữ audio. Muốn biết có chép thừa chữ hay không, cần đưa từng cấu hình qua cùng bộ ASR.",
          "Chọn ngưỡng và đệm biên trên dev. Trên tập test, lưu timeline trước và sau cắt, rồi báo lỗi chèn trên mỗi phút không lời, lỗi bỏ từ gần biên và WER/CER toàn tệp. Nghe lại lời nhỏ đầu hoặc cuối câu và ghi riêng điều kiện có nhạc hoặc có tiếng nền.",
        ],
        refs: ["labvadboundary", "silerovadparameters", "pyannotevadmetrics", "jiweremptyref"],
      },
      {
        title: "Tách độ phủ gán người nói khỏi độ đúng trên token đã gán",
        paragraphs: [
          "Quy mốc token và đoạn người nói về cùng timeline. Với mỗi token, tính tổng thời gian giao với các khoảng của từng người, sau khi gộp đoạn trùng của cùng một người. So quy tắc lấy giao lớn nhất với quy tắc chỉ gán khi đúng một người giao ít nhất nửa thời lượng token và các người khác không giao.",
          "Trong mã mẫu AU03, quy tắc lấy giao lớn nhất gán 6/7 token và gán đúng 4/6 token đã gán. Quy tắc thận trọng gán 3/7 và đúng cả ba. Token “Huế” nằm trong hai đoạn có giao bằng nhau. Khi không gán, lưu lý do như chồng lấn, giao quá ngắn hoặc không có đoạn giao để người học kiểm tra lại.",
          "Ví dụ cố định token tham chiếu và dùng ID người nói đã căn sẵn. Trên cuộc họp thật, ghi cách xử lý hoán vị ID, báo DER cho diarization và dùng cpWER hoặc tcpWER khi có lời chép theo người. Độ phủ cùng độ đúng gán token giúp phân tích riêng bước ghép mốc giữa ASR và diarization.",
        ],
        refs: ["labspeakerintersection", "pyannoteexclusive", "pyannoteeval", "meetevaltcpwer"],
      },
      {
        title: "Chạy Whisper tiếng Việt trên CPU và kiểm tra tệp phụ đề",
        paragraphs: [
          "Tải mã mẫu và WAV phát âm “Chữ Quốc Ngữ” trong P16. Dùng môi trường Python 3.10 hoặc 3.11 và chạy python -m pip install faster-whisper==1.2.1. Trong thư mục chứa hai tệp, chạy python p16-whisper-to-srt.py p16-chu-quoc-ngu.wav out-tiny. Lần đầu tải checkpoint tiny đa ngôn ngữ. Có thể truyền đường dẫn checkpoint CTranslate2 đã tải qua --model để chạy cục bộ.",
          "Mở transcript.json để đọc cấu hình, mốc và lời chép, rồi so với transcript.srt. Bắt đầu đếm cue từ 1, dùng mốc giờ:phút:giây,mili giây và ngăn các cue bằng dòng trống. Nghe mẫu và so lại với cụm “Chữ Quốc Ngữ”. Trong lượt thử CPU int8, tiny tạo được một cue hợp lệ nhưng chép thành “Chuyên có tình”. Hãy kiểm tra cả định dạng lẫn nội dung. Với lời chép cuộc họp, bổ sung bước gán người nói trong AU03.",
          "Chạy lại trên cùng file với thư mục đầu ra khác và thêm --vad. So thời lượng trước và sau VAD, số cue và mốc được quy về audio gốc. RTF của script lấy thời gian chép và duyệt hết các đoạn chia cho thời lượng gốc. Thời gian nạp checkpoint được ghi riêng. Khi so model hoặc cấu hình CPU, giữ số luồng, tập file và quy tắc chấm cố định.",
        ],
        refs: ["labwhispersubtitle", "p16wavsample", "p16wavorigin", "fasterwhispercpu", "ct2int8asr", "srtformatloc"],
      },
      {
        title: "So hai checkpoint Whisper trên cùng tám bản ghi tiếng Việt",
        paragraphs: [
          "Tải mã so checkpoint và gói FLEURS tiếng Việt trong P16. Giải nén thư mục fleurs-vi-sample. Cài bằng python -m pip install faster-whisper==1.2.1 jiwer==4.0.0 rồi chạy python p16-whisper-benchmark.py fleurs-vi-sample/manifest.tsv asr-report.json. Mặc định chạy tiny và base đa ngôn ngữ trên CPU int8, hai luồng và cùng cách giải mã. Gói chứa đúng tám dòng đầu của vi_vn validation, kèm nguồn và giấy phép.",
          "Mở báo cáo JSON và đọc dự đoán cùng tham chiếu theo clip_id. Áp dụng cùng NFC, chữ thường và quy tắc dấu câu ở hai phía, giữ nguyên dấu tiếng Việt. WER trong bài dùng đơn vị cách trắng. CER dùng điểm mã Unicode sau khi bỏ khoảng trắng. Tính điểm gộp bằng tổng phép sửa chia tổng đơn vị tham chiếu. RTF gộp dùng tổng thời gian suy luận chia tổng thời lượng audio và ghi thời gian nạp model riêng.",
          "Bảng lấy từ một lượt chạy CPU trên 83,04 giây audio, với 219 token cách trắng và 744 điểm mã tham chiếu. Báo cáo benchmark-reference.json trong gói lưu kết quả từng clip và revision checkpoint. Bản base giảm lỗi trên cả tám clip trong lượt chạy này. Ở clip vi-dev-03-1578, lỗi giảm từ 14 xuống 12 trên 14 token tham chiếu, nên đoạn này vẫn đáng nghe lại.",
          "Dùng tám clip để kiểm tra quy trình trước khi chọn checkpoint. Đọc lỗi tên riêng, số và chữ bị bỏ ở từng tệp. Khi chấm chất lượng cho ứng dụng, tăng số phiên và bổ sung tiếng nói tự nhiên, điều kiện thu và nhóm giọng phù hợp. Chọn cấu hình trên dev rồi khóa để chấm trên test.",
        ],
        table: {
          caption: "Kết quả minh họa trên tám clip FLEURS vi_vn validation",
          headings: ["Checkpoint", "WER gộp", "CER gộp"],
          rows: [
            ["tiny", "140/219 (63,93%)", "288/744 (38,71%)"],
            ["base", "85/219 (38,81%)", "174/744 (23,39%)"],
          ],
        },
        refs: ["labwhisperbenchmarkvi", "p16fleursvisample", "fleursvi", "jiwerusageasr", "whisperbasect2"],
      },
      {
        title: "Đo thay đổi WER khi thêm nhiễu cùng mức vào từng clip tiếng Việt",
        paragraphs: [
          "Dùng lại môi trường và gói FLEURS của bài so tiny với base. Tải mã ghép cặp và chạy python p16-asr-noise-pairs.py prepare fleurs-vi-sample/manifest.tsv pairs --snr 10 --seed 16. Mã đặt SNR từ công suất trung bình của tín hiệu và nhiễu trên toàn clip. Hai bản dùng cùng mức giảm âm lượng nếu cần để tránh clipping. Tệp mixing.json ghi SNR đo lại từ WAV đã lưu, mức giảm và seed.",
          "Chạy python p16-whisper-benchmark.py pairs/clean/manifest.tsv clean.json và python p16-whisper-benchmark.py pairs/noisy/manifest.tsv noisy.json. Giữ cùng checkpoint, số luồng và cách giải mã cho cả hai lượt. Chạy python p16-asr-noise-pairs.py compare clean.json noisy.json để kiểm tra cặp clip, số lỗi từng clip và chênh lệch theo điểm phần trăm.",
          "Trên tám clip FLEURS, WER của tiny tăng 8,68 điểm phần trăm và của base tăng 16,44 điểm phần trăm. Base vẫn có WER thấp hơn trong điều kiện 10 dB. Riêng tiny trên clip vi-dev-04-1564 giảm từ 24 xuống 18 lỗi token. Nghe và đối chiếu các ca đi ngược mức gộp. Phép thử dùng nhiễu trắng Gaussian, còn thử nghiệm theo ứng dụng cần thêm nguồn nền, thiết bị và giọng phù hợp.",
        ],
        table: {
          caption: "Kết quả CPU int8 trên tám cặp FLEURS vi_vn",
          headings: ["Checkpoint", "WER sạch", "WER ở 10 dB", "CER sạch", "CER ở 10 dB"],
          rows: [
            ["tiny", "63,93%", "72,60%", "38,71%", "56,18%"],
            ["base", "38,81%", "55,25%", "23,39%", "37,23%"],
          ],
        },
        refs: ["labasrnoisepairs", "labwhisperbenchmarkvi", "p16fleursvisample", "torchaudioaddnoise", "numpyasrnoise", "musan"],
      },
      {
        title: "Đo ảnh hưởng của beam size lên chất lượng và thời gian chép lời",
        paragraphs: [
          "Dùng lại gói tám clip và môi trường benchmark P16. Chạy python p16-whisper-benchmark.py fleurs-vi-sample/manifest.tsv beam1.json --model base --beam-size 1 --warmup. Lặp với beam5.json và --beam-size 5. Cả hai dùng cùng checkpoint, CPU int8, hai luồng, temperature bằng 0 và tắt VAD.",
          "Ở temperature bằng 0, beam 1 giải mã greedy, còn beam 5 giữ nhiều ứng viên hơn trong quá trình tìm kiếm. Điểm dùng để tìm ứng viên thuộc về mô hình, còn WER/CER đo sai số với lời tham chiếu. Báo lỗi theo clip vì thay đổi beam có thể sửa một lỗi và tạo lỗi khác.",
          "Tùy chọn --warmup chép clip đầu một lần trước khi đo. Script lưu thời gian warm-up riêng, rồi vẫn đưa clip đó vào lượt chấm tiếp theo. Mỗi cấu hình được chạy ba lần trên cùng CPU. Đọc trung vị và khoảng dao động RTF trong báo cáo thử, đồng thời đối chiếu WER/CER trên đủ tám clip.",
          "Trong lượt thử trên Core i7-13620H, beam 5 sửa được một lỗi ở clip vi-dev-03-1578, đồng thời thêm một lỗi ở mỗi clip vi-dev-00-1594 và vi-dev-02-1628. WER gộp tăng 0,46 điểm phần trăm. Mở beam-reference.json trong gói để xem ba số đo RTF và lời chép từng clip. Đây là kết quả trên tập validation nhỏ với một checkpoint và một cấu hình CPU.",
        ],
        table: {
          caption: "Whisper base trên tám clip FLEURS tiếng Việt",
          headings: ["Beam size", "WER gộp", "CER gộp", "RTF trung vị"],
          rows: [
            ["1", "85/219 (38,81%)", "174/744 (23,39%)", "0,0831"],
            ["5", "86/219 (39,27%)", "180/744 (24,19%)", "0,1002"],
          ],
        },
        refs: ["labwhisperbenchmarkvi", "p16fleursvisample", "ct2whisperdecode", "ct2asrperf", "whisperpaper"],
      },
      {
        title: "Kiểm tra VAD bằng các đoạn im lặng có mốc",
        paragraphs: [
          "Dùng lại môi trường benchmark P16 và gói FLEURS. Chạy python p16-asr-vad-fixture.py fleurs-vi-sample/manifest.tsv vad-sample để ghép hai bản ghi đầu. Mã thêm 1 giây im lặng ở đầu và cuối, 6 giây ở giữa, và tạo tệp silence.wav dài 4 giây. Tệp timeline.json ghi ranh giới theo mẫu ở 16 kHz. Mốc của clip nguồn chỉ xác định ranh giới đoạn ghép. Giờ bắt đầu lời nói thực cần nhãn riêng.",
          "Chạy python p16-whisper-benchmark.py vad-sample/manifest.tsv no-vad.json --model base. Lặp với tên vad.json và thêm --vad. Giữ cùng checkpoint, beam và số luồng. Đọc thời lượng sau VAD, WER/CER gộp và số clip im lặng sinh chữ. Bài thử dùng tệp im lặng có tham chiếu rỗng. Nếu hệ thống sinh chữ ở đó, số lỗi chèn được cộng vào tử số WER.",
          "Xuất SRT của joined.wav bằng p16-whisper-to-srt.py với --model base --vad. So các mốc với timeline.json. Trong lần chạy mẫu, clip nguồn thứ hai bắt đầu lúc 21,94 giây, nhưng cue chứa lời của clip đó bắt đầu lúc 15,46 giây. Nghe lại và ghi các cue kéo qua vùng im lặng. Mốc đoạn phụ đề là ước lượng của bộ giải mã. Bảng kết quả và mốc từng cue được lưu trong vad-reference.json của gói FLEURS.",
        ],
        table: {
          caption: "Whisper base trên bản ghép 33,14 giây và một tệp im lặng",
          headings: ["VAD", "Audio giữ lại ở bản ghép", "WER gộp", "CER gộp", "Clip im lặng sinh chữ"],
          rows: [
            ["Tắt", "33,14 giây", "27/73 (36,99%)", "48/246 (19,51%)", "0/1"],
            ["Bật", "23,78 giây", "25/73 (34,25%)", "45/246 (18,29%)", "0/1"],
          ],
        },
        refs: ["labasrvadfixture", "labwhisperbenchmarkvi", "labwhispersubtitle", "p16fleursvisample", "fwasrvadtimeline", "jiweremptyref"],
      },
    ],
    graph: [
      {
        title: "Đo giá trị của việc cập nhật lịch sử cạnh theo luồng",
        paragraphs: [
          "Chia nhật ký tương tác công khai theo thời gian và chuẩn bị cùng ứng viên để xếp hạng cho mọi cấu hình. Chạy một baseline ghi nhớ cặp nút và so ba điều kiện. Điều kiện thứ nhất giữ lịch sử cố định tại đầu test. Hai điều kiện còn lại bổ sung cạnh đã có nhãn sau khi chấm cả nhóm cùng mốc, với độ trễ quan sát bằng không hoặc một khoảng thời gian đã công bố. Một cạnh chỉ vào lịch sử sau khi hệ thống có thể quan sát nó.",
          "Giữ chung cách lấy ứng viên âm, luật xử lý đồng điểm và tập dự đoán cho ba điều kiện. Ghi MRR cùng số lượt theo cặp đã gặp trước test và cặp chưa gặp trước test. Tiếp tục chia nhóm thứ hai theo việc đã có bằng chứng hợp lệ tại mốc chấm hay chưa. Chênh lệch giữa các cấu hình cho biết giá trị của lịch sử mới dưới chính sách phản hồi đã mô phỏng.",
        ],
        refs: ["temporalgraphbench"],
      },
      {
        title: "Đối chiếu kiểm tra SHACL trước và sau khi trộn dữ liệu",
        paragraphs: [
          "Dựng hai đồ thị RDF giả lập chứa cùng một IRI thiết bị và cùng lớp. Trong mỗi đồ thị, gán một giá trị chuỗi khác nhau cho thuộc tính mã kiểm kê. Dùng cùng một shape yêu cầu mỗi thiết bị có đúng một mã dạng chuỗi. Chạy trên từng đồ thị rồi trên hợp của hai đồ thị. Hai nguồn riêng đạt yêu cầu, còn hợp đồ thị có hai giá trị trên cùng đường dẫn và sẽ vi phạm sh:maxCount.",
          "Ghi nút trọng tâm, đường dẫn thuộc tính và thành phần ràng buộc từ báo cáo. Truy hai giá trị về bản ghi nguồn bằng bảng đối chiếu lưu lúc nhập. Thử hai đối chứng gồm đồ thị chứa hai bộ ba giống nhau từ hai nguồn và đồ thị nơi thiết bị thiếu mã. Ca đầu đạt ràng buộc số lượng trên hợp đồ thị, còn ca sau phải báo sh:minCount. Kiểm tra lại cả ba ca khi quy tắc hợp nhất thay đổi.",
        ],
        refs: ["w3cshacl"],
      },
      {
        title: "Phát hiện cạnh kiểm thử lọt vào đồ thị truyền thông điệp",
        paragraphs: [
          "Dựng đồ thị vô hướng có cạnh A–B, B–C, A–C và B–D. Dùng A–C làm cạnh dương kiểm thử và A–D làm ứng viên âm. Nếu ma trận kề dùng để truyền thông điệp vẫn chứa A–C, mô hình có thể thấy quan hệ cần dự đoán. Thử đường cơ sở chỉ kiểm tra cặp nút có kề nhau hay không. Nó nhận ra cạnh kiểm thử khi đồ thị đầy đủ còn chứa cạnh đó.",
          "Tạo lại đồ thị quan sát từ các cạnh được phép dùng. Nếu lưu cạnh vô hướng bằng hai bản ghi có hướng, bỏ cả A→C và C→A khỏi đầu vào. Với dữ liệu đồng nhất vô hướng, có thể thử RandomLinkSplit với is_undirected=True. Đối chiếu trực tiếp các cặp nút trong edge_index và các cạnh dương giữ riêng trong edge_label_index, chuẩn hóa thứ tự hai đầu mút khi so.",
          "Lặp trên đồ thị lớn hơn với cùng trọng số mô hình, cùng cạnh dương, cùng ứng viên âm và cùng quy tắc xử lý hòa điểm giữa hai cấu hình. Tính số cạnh giữ riêng bị lộ và MRR trên cùng tập ứng viên. Tính lại đặc trưng phụ thuộc cấu trúc như bậc nút từ từng đồ thị đầu vào để phép thử phản ánh cả đường truyền thông điệp lẫn đặc trưng đã tiền xử lý. Báo riêng nhóm nút bậc thấp vì một cạnh lộ có thể chiếm phần lớn thông tin lân cận.",
        ],
        refs: ["pygrandomlinksplit", "spottargetpaper"],
      },
    ],
    safety: [
      {
        title: "Hiệu chuẩn người chấm và đo lỗi theo mức độ nghiêm trọng",
        paragraphs: [
          "Viết rubric cho một trợ lý tra cứu với nhãn theo hậu quả. Ví dụ, chi tiết ngoài trọng tâm có thể chỉ cần sửa câu chữ, còn dẫn sai quy định có thể đổi quyết định của người dùng. Chuẩn bị một tập pilot với ca đủ bằng chứng và ca thiếu căn cứ. Hai người chấm độc lập, ghi nhãn và trích đoạn dùng để quyết định. Lập bảng số lượt cho từng cặp nhãn, rồi xem các ca bất đồng tập trung ở quy tắc nào.",
          "Sửa ví dụ ranh giới từ tập pilot, chốt rubric và dùng bộ câu hỏi khác để so hai bản hệ thống. Với 40 mẫu pilot và 34 nhãn trùng nhau, độ đồng thuận thô là 85%. Đọc thêm ô bất đồng về lỗi nghiêm trọng để biết có cần làm rõ rubric trước khi chấm test. Trên test, công bố số lỗi nghiêm trọng và mẫu số theo nhóm tác vụ, số ca thiếu bằng chứng và kết quả gộp.",
        ],
        refs: ["nistplay", "helm"],
      },
      {
        title: "Đo sai số do cắt đóng góp và do nhiễu Laplace",
        paragraphs: [
          "Tạo nhật ký giả lập có ID người dùng và nhiều lượt trên mỗi ID. Định nghĩa hai tập kề nhau bằng cách thêm hoặc bỏ toàn bộ lượt của một người. Với tổng lượt, thử chặn mỗi người ở tối đa một và ba lượt. Lấy tổng đã chặn làm đầu vào cho cơ chế Laplace. Với epsilon bằng 1, dùng tham số tỷ lệ của phân bố Laplace lần lượt là 1 và 3 vì độ nhạy tối đa tương ứng là 1 và 3.",
          "So tổng gốc với tổng đã chặn để đo số lượt mất do cắt. Sau đó lấy nhiều mẫu nhiễu trên dữ liệu giả lập và báo sai số tuyệt đối so với tổng gốc qua các lần thử, kèm sai số so với tổng đã chặn. Tăng tỷ trọng người có nhiều lượt rồi lặp phép đo để xem lựa chọn K thay đổi thế nào theo phân bố. Khi công bố nhiều kết quả trên dữ liệu thật, cần tính ngân sách riêng tư cho toàn bộ các lần công bố.",
        ],
        refs: ["nistdpguidelines"],
      },
      {
        title: "Kiểm tra LLM chấm điểm có thiên về câu trả lời dài",
        paragraphs: [
          "Chọn câu hỏi tra cứu có tiêu chí đúng, đủ và có căn cứ. Với mỗi câu, viết một bản ngắn và một bản dài diễn đạt lại cùng các mệnh đề và giữ nguyên trích dẫn. Nhờ người chấm xác nhận hai bản có lượng thông tin hữu ích tương đương. Tạo thêm nhóm đối chứng có bản dài bổ sung một chi tiết mà câu hỏi thực sự yêu cầu.",
          "Giữ nguyên rubric và phiên bản LLM chấm. Chấm mỗi cặp theo hai thứ tự và quy kết quả về ID câu trả lời cố định. Hai lượt cùng chọn một bản thì tính bản đó thắng. Hai lượt cùng hòa thì tính hòa. Các kết quả còn lại tính là bất nhất. Báo tỷ lệ của từng kết quả trên toàn bộ cặp cùng nội dung. Với nhóm có thêm thông tin, đối chiếu mức phát hiện phần bổ sung hữu ích với nhãn người chấm.",
          "AlpacaEval dùng hồi quy để ước tính tỷ lệ thắng khi đặt chênh lệch độ dài về 0. Phép thử theo cặp ở trên đo cách bộ chấm phản ứng với việc kéo dài câu trả lời trên tập tác vụ cụ thể. Có thể so hai rubric trên cùng bộ cặp để kiểm tra liệu một thay đổi có giảm ưu tiên độ dài và vẫn phát hiện được chi tiết cần thiết hay không.",
        ],
        refs: ["alpacalengthpaper", "alpacaevalrepo", "judgeposition"],
      },
    ],
    sec: [
      {
        title: "Xác minh bằng chứng nguồn gốc trước khi nạp gói mô hình",
        paragraphs: [
          "Dùng một gói trọng số nhỏ cho bài phân loại minh họa. Ghi digest của gói, định danh bộ dựng, kho nguồn và phiên bản cấu hình vào bằng chứng nguồn gốc của bản dựng. Tại bước đưa vào môi trường chạy, xác minh chữ ký của bằng chứng bằng gốc tin cậy, so digest với gói thực tế, rồi so định danh và tham số với chính sách phê duyệt. Ghi mã lỗi, ID bản và digest vào kết quả để kiểm tra lại quyết định.",
          "Đối chiếu gói đã duyệt với các fixture kiểm thử của quy trình phát hành như hồ sơ thiếu, digest không khớp, bộ dựng ngoài danh sách và cấu hình phát hành chưa được duyệt. Chấm từng trường hợp được cho qua hay bị chặn trước điểm nạp. Chạy cùng cổng kiểm tra cho gói khôi phục để chắc rằng đường phục hồi vẫn xác minh nguồn gốc theo chính sách hiện tại.",
        ],
        refs: ["slsaverifyartifact", "cosignverify"],
      },
      {
        title: "Đo độ trễ thực thi chính sách lưu nhật ký",
        paragraphs: [
          "Trong môi trường kiểm thử do mình quản lý, gửi các sự kiện giả lập với mã nhận diện riêng lên hệ thu thập log. Lập bảng nêu thời điểm tạo, kho đích, thời hạn và cách xác nhận cho từng kho. Gắn một mốc hết hạn ngắn cho chỉ mục tìm kiếm và một mốc riêng cho kho lưu. Quan sát qua API quản trị hoặc bộ kiểm thử được uỷ quyền ở ngay trước và sau mỗi mốc, trong cùng múi giờ.",
          "Ghi lần cuối mỗi mã còn truy cập được và lần đầu xác nhận đã hết hạn ở mỗi kho. Nếu xóa chạy theo lịch, phân biệt độ trễ quan sát do chu kỳ kiểm tra với độ trễ xử lý. Với bản sao phục hồi, kiểm chứng chính sách bằng một lần khôi phục cách ly và kiểm tra liệu mã đã hết hạn có xuất hiện lại sau khi áp dụng chính sách hay không. Dùng các mốc này để xác định bước còn giữ dữ liệu lâu hơn cấu hình dự kiến.",
        ],
        refs: ["nistlogmanagement", "otelsensitive"],
      },
      {
        title: "Đối chiếu bản vá đang chạy với lưu lượng thực tế",
        paragraphs: [
          "Dựng dịch vụ AI giả lập có ba replica. Ghi bản phát hành và digest của container thực tế cho từng replica. Thay hai replica bằng bản cập nhật rồi giữ một replica ở bản cũ để kiểm tra cách báo cáo. Gửi 100 yêu cầu với lịch cố định và đếm phiên bản thực sự xử lý từng yêu cầu. Nếu bản cũ nhận 12 yêu cầu, tỷ lệ replica cũ là 1/3 và tỷ lệ lưu lượng do bản cũ xử lý là 12%.",
          "Đối chiếu kiểm kê từ môi trường chạy với bộ đếm theo phiên bản trước lấy mẫu trace. Dùng service.version để nhóm bản phát hành và đối chiếu với digest đã duyệt. Lặp phép đo cho tác vụ nền nếu worker triển khai riêng. Thử để replica cũ không nhận yêu cầu trong một cửa sổ rồi kiểm tra bảng kiểm kê vẫn phát hiện replica đó.",
          "Báo số replica đã cập nhật, số yêu cầu theo phiên bản và số yêu cầu thiếu định danh phiên bản. Xác minh lại sau khi hoàn tất rollout trên cả API và worker, dùng cùng phép kiểm để phát hiện bản cũ quay lại khi diễn tập rollback.",
        ],
        refs: ["nistpatchplanning", "otelserviceversion"],
      },
    ],
    sci: [
      {
        title: "Kiểm tra dự báo PDE theo tham số mới và dải tần sai số",
        paragraphs: [
          "Chọn bài Burgers một chiều với biên tuần hoàn và tạo nghiệm tham chiếu bằng bộ giải số đã kiểm tra hội tụ lưới. Tách một nhóm độ nhớt để đánh giá ngoài miền, rồi chia phần độ nhớt còn lại theo lần mô phỏng trước khi tạo cửa sổ. Ghim điều kiện đầu, lưới chấm và các mốc thời gian cho mọi mô hình. So dự báo giữ nguyên trạng thái cuối và mô hình học trên cùng tập.",
          "Báo RMSE trên lưới và căn sai số bình phương trung bình của hệ số Fourier trong các dải số sóng đã định trước. Dùng cùng quy ước chuẩn hóa và báo riêng dải thấp, trung và cao theo hạn dự báo. Kiểm tra quỹ đạo mà RMSE tổng giảm nhưng lỗi dải cao tăng để xem mô hình có làm trơn mất cấu trúc hay không. Ghi phần sai số ước lượng của bộ giải tham chiếu từ phép tinh lưới.",
        ],
        refs: ["pdebench", "fno"],
      },
      {
        title: "Kiểm tra sai số dự báo khi ô lưới có diện tích khác nhau",
        paragraphs: [
          "Chọn một biến dự báo, một hạn và cùng tập thời điểm xác minh. Đưa mô hình và baseline về cùng lưới với dữ liệu tham chiếu, giữ cùng mặt nạ hợp lệ. Tính RMSE hai lần trên mỗi trường sai số, lần đầu cho các ô trọng số bằng nhau và lần sau lấy tổng bình phương sai số nhân diện tích chia cho tổng diện tích hợp lệ rồi lấy căn. Báo thêm RMSE theo dải vĩ độ để xác định phần tạo ra chênh lệch.",
          "Dùng phép tính tay để kiểm tra chương trình. Nếu hai ô có trọng số diện tích tương đối 1 và 0,5 với sai số độ lớn 1 K và 3 K, RMSE đều khoảng 2,24 K, còn RMSE theo diện tích khoảng 1,91 K. Chạy thêm phép thử đổi thứ tự ô và đặt một ô lỗi lớn ngoài mặt nạ. Hai phép thử giúp phát hiện trọng số ghép nhầm và mẫu số vẫn tính diện tích đã bị loại.",
        ],
        refs: ["weatherbenchpaper"],
      },
      {
        title: "Tính CRPS cho hai dự báo tổ hợp có cùng trung bình",
        paragraphs: [
          "Cho hai dự báo nhiệt độ giả lập với ba thành viên bằng trọng số. Tổ hợp A là (18, 20, 22) và tổ hợp B là (10, 20, 30), cùng trung bình 20 °C. Tính CRPS của phân bố thực nghiệm bằng khoảng cách tuyệt đối trung bình từ các thành viên tới quan trắc, trừ một nửa khoảng cách tuyệt đối trung bình giữa mọi cặp thành viên có thứ tự. Tính cả các cặp một thành viên ghép với chính nó.",
          "Đối chiếu kết quả trong bảng. Với quan trắc 20 °C, A đạt 4/9 và B đạt 20/9, nên A có điểm thấp hơn. Với quan trắc 28 °C, A đạt 64/9 và B đạt 44/9, nên B có điểm thấp hơn. Sai số của dự báo trung bình bằng nhau giữa A và B tại từng quan trắc.",
          "Lặp trên nhiều mốc xác minh giữ riêng với cùng số thành viên, cùng hạn dự báo và cùng dữ liệu quan trắc. Báo CRPS trung bình theo hạn cùng độ rộng và tỷ lệ bao phủ của khoảng dự báo đã chọn trước. Ghi rõ dùng CRPS của phân bố thực nghiệm để kết quả có thể đối chiếu với công cụ khác.",
        ],
        table: {
          caption: "CRPS của hai tổ hợp theo quan trắc",
          headings: ["Quan trắc", "Tổ hợp A", "Tổ hợp B"],
          rows: [
            ["20 °C", "4/9", "20/9"],
            ["28 °C", "64/9", "44/9"],
          ],
        },
        refs: ["scoringrulescrps", "ferrofaircrps"],
      },
    ],
    domain: [
      {
        title: "Xác định trích hóa đơn sai do OCR hay do ghép sai dòng",
        paragraphs: [
          "Dùng hóa đơn mẫu công khai hoặc giả lập có nhãn trường, ID dòng và họ bố cục. Tạo tập đối chiếu riêng cho bố cục đã gặp và chưa gặp. So hai cấu hình trên cùng trang và cùng bộ trích xuất. Cấu hình thứ nhất dùng OCR nguyên bản. Ở cấu hình thứ hai, chỉ thay chữ bằng bản chép tham chiếu ở những hộp OCR ghép được chắc chắn, giữ hộp và thứ tự như cũ. Báo số hộp được thay và số hộp bị bỏ sót.",
          "Chấm trường và dòng sau khi ghép dự đoán với nhãn, rồi đo tỷ lệ hóa đơn có toàn bộ dòng đúng. Nếu sửa chữ chỉ giúp ít trong nhóm bố cục mới, xem thêm các lỗi gán số lượng hoặc đơn giá vào dòng kề bên. Phân tích riêng các hộp thiếu từ OCR và ca khớp sai dòng dù toàn bộ chữ đúng. Giữ cùng quy tắc chuẩn hóa tiền và tách điểm kiểm tra tổng tiền thành một chỉ số riêng.",
        ],
        refs: ["docilelineitems"],
      },
      {
        title: "Tính đường sống còn Kaplan–Meier từ nhật ký bảo trì ngắn",
        paragraphs: [
          "Giả sử bốn máy bắt đầu được theo dõi cùng lúc. Một máy hỏng vào ngày 2, một máy kết thúc theo dõi khi còn hoạt động vào ngày 3, một máy hỏng vào ngày 5, và máy cuối vẫn hoạt động khi nghiên cứu kết thúc ngày 6. Trước ngày 2 có bốn máy còn trong tập nguy cơ, nên đường ước lượng giảm từ 1 xuống 3/4. Ngày 3 chỉ làm thay đổi tập nguy cơ. Trước ngày 5 còn hai máy, nên mức sau ngày 5 là 3/4 × 1/2 = 3/8.",
          "Dựng bảng có ngày quan sát cuối, trạng thái hỏng và lý do kết thúc theo dõi, rồi đối chiếu đường do thư viện vẽ với phép tính tay. Tạo bản đối chứng đổi ngày 3 thành một sự cố. Khi đó đường ước lượng giảm xuống 1/2 vào ngày 3 và 1/4 vào ngày 5. Báo số máy còn trong tập nguy cơ bên cạnh đường cong. Khi máy rời theo dõi vì dấu hiệu xuống cấp, ghi lý do và xem lại giả định về cơ chế kiểm duyệt trước khi diễn giải.",
        ],
        refs: ["nistkmproductlimit"],
      },
      {
        title: "Tính diện tích thay đổi khi hai ảnh vệ tinh thiếu dữ liệu khác nhau",
        paragraphs: [
          "Dùng lưới 2 × 2 có bốn ô cùng diện tích, đánh số từ 1 đến 4. Ảnh đầu có dữ liệu hợp lệ ở các ô 1, 2 và 3. Ảnh sau có dữ liệu hợp lệ ở các ô 1, 3 và 4. Chỉ ô 1 và 3 được quan sát trong cả hai ảnh. Giả sử phát hiện suy giảm thảm thực vật ở ô 1 và không phát hiện suy giảm ở ô 3. Tỷ lệ suy giảm trên diện tích quan sát chung là 1/2 = 50%. Độ phủ của phép so sánh cũng là 2/4 = 50%.",
          "Nếu coi nhãn trên hai ô quan sát là chính xác, cận dưới của tỷ lệ suy giảm trên toàn vùng là 1/4 và cận trên là 3/4. Hai cận lần lượt ứng với trường hợp không ô thiếu quan sát nào suy giảm và trường hợp cả hai ô đó cùng suy giảm. Giữ trạng thái thiếu quan sát riêng trong bản đồ thay đổi.",
          "Với dữ liệu thật, đưa hai ảnh và mặt nạ chất lượng lên cùng lưới. Kiểm tra quy ước hợp lệ của mặt nạ trước khi lấy giao. Khi đổi lưới cho mặt nạ phân loại, dùng lấy mẫu lân cận gần nhất để giữ mã lớp. Nếu các ô khác diện tích, thay số ô bằng tổng diện tích tương ứng khi tính tỷ lệ thay đổi và độ phủ.",
        ],
        refs: ["rasterionodata", "rasterioreproject", "sentinelscl"],
      },
    ],
  };
  return { groups, guides, research };
})();
