# Sáu bài thực hành AI Engineering

Bạn cần Python 3.11 trở lên. Giải nén tệp ZIP, mở cửa sổ dòng lệnh tại thư mục chứa tệp này rồi chạy các lệnh bên dưới. Nếu máy bạn dùng lệnh `python` để chạy Python 3, hãy thay `python3` bằng `python`.

Các ví dụ chạy được khi không có Internet, GPU hay khóa API. Với tùy chọn `-S`, các ví dụ chỉ dùng thư viện chuẩn và bỏ qua phần so sánh với scikit-learn và tiktoken.

Với mỗi bài, hãy dự đoán kết quả và thử tự viết phần mã chính trước khi xem mã mẫu. Chạy ví dụ, thay **một** tham số rồi chạy lại. Ghi lại lệnh đã dùng, giá trị trước và sau khi thay đổi, kết quả đo được và điều bạn muốn tìm hiểu thêm. Để đọc phần lý thuyết, nhấn **Ctrl+K** trong AI Learning Hub và nhập mã bài.

## 1. Tốc độ học thay đổi điều gì? · AE0108

```bash
python3 -S gradient-descent.py 0.15 0.5 1 1.1 > loss.csv
python3 -S AE0108/optimizers.py
```

Cho hàm mất mát L(w) = w² và trọng số ban đầu w = 4. Viết công thức cập nhật w rồi đối chiếu các giá trị trong `loss.csv` với đồ thị trên trang. Với tốc độ học η = 0,5, trọng số về 0 ngay sau bước đầu tiên. Với η = 1, trọng số đổi dấu sau mỗi bước và L(w) luôn bằng 16. Dùng hệ số (1 − 2η) để giải thích hai kết quả này. Ví dụ thứ hai dùng hàm Rosenbrock hai biến nên bạn cần thử lại để tìm tốc độ học phù hợp.

## 2. Hồi quy tuyến tính có dự đoán tốt hơn cách lấy trung bình? · AE0202

```bash
python3 -S AE0202/linear_regression.py
```

Mã mẫu tạo 100 điểm theo công thức y = 3x + 7 rồi thêm nhiễu ngẫu nhiên (seed = 42). Sửa mã để chỉ dùng 80 điểm đầu cho việc huấn luyện. Tính trung bình của y trên 80 điểm này và dùng giá trị đó làm dự đoán cố định cho 20 điểm còn lại. Trên cùng 20 điểm kiểm tra, so sánh sai số tuyệt đối trung bình (MAE) của cách dự đoán cố định với MAE của mô hình hồi quy.

## 3. Có khôi phục được nguyên văn câu tiếng Việt sau khi tách token? · AE1001

```bash
python3 -S AE1001/main.py
```

Thêm câu “Cú La Bàn học máy.” vào `test_sentences` trong `demo_encode_decode`. So sánh số byte UTF-8 với số token và kiểm tra `decode(encode(s)) == s`. Thử thêm một câu có dấu tương tự vào dữ liệu huấn luyện rồi đo lại.

## 4. MCP trả về lỗi gì khi yêu cầu thiếu trường bắt buộc? · AE1306

```bash
python3 -S AE1306/main.py
python3 -S -m unittest discover -s AE1306/tests -v
```

Đọc bài kiểm thử `test_missing_capabilities_are_not_inferred`. Gửi một yêu cầu `tools/list` hợp lệ và lưu phản hồi. Sao chép yêu cầu, xóa trường `io.modelcontextprotocol/clientCapabilities` trong `params._meta` rồi gửi lại. So sánh hai phản hồi và kiểm tra xem lần thứ hai có trả về mã lỗi `-32602` hay không. Ví dụ này mô phỏng phiên bản giao thức dùng trong bài học ngay trên máy của bạn.

## 5. Khi nào agent dừng gọi công cụ? · AE1401

```bash
python3 -S AE1401/main.py
python3 -S -m unittest discover -s AE1401/tests -v
```

Trong mã mẫu, agent chạy theo kịch bản cố định, gọi công cụ năm lần rồi trả về `138.0`. Đổi `max_turns=10` thành `max_turns=3` và chạy lại. Đếm số lần gọi công cụ và kiểm tra xem agent có dừng với thông báo `budget exhausted` hay không. Viết thêm một bài kiểm thử cho giới hạn ba lượt. Khôi phục giá trị ban đầu trước khi chạy lại bộ kiểm thử.

## 6. Chọn cấu hình triển khai · AE1701

```bash
python3 -S AE1701/main.py
```

Ghi lại chi phí mỗi ngày và thời gian chờ token đầu tiên ở phân vị 99 (TTFT p99). Trong lần gọi `simulate` đầu tiên, giữ nguyên mức tải và chỉ đổi `sla_ttft_ms` từ 200 xuống 150. Chạy lại và so sánh chi phí của các cấu hình có TTFT p99 dưới 150 mili giây. Giá và độ trễ trong ví dụ chỉ dùng để minh họa.

## Nguồn và giấy phép

Sáu thư mục AE dùng mã và kiểm thử từ [AI Engineering from Scratch](https://github.com/rohitg00/ai-engineering-from-scratch/tree/33726353c8f555baa3bc2800ae3e5a920983af5a), © 2026 Rohit Ghumare, giấy phép MIT kèm trong `LICENSE`. AI Learning Hub bổ sung bài tập, hướng dẫn và `gradient-descent.py`.
