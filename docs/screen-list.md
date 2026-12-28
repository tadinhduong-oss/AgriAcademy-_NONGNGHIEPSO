# Bảng kiểm kê màn hình — AgriAcademy (BTL-31)

Tổng cộng **34 màn hình**: 1 trang chủ + 4 trang xác thực + 29 trang chức năng. Ứng dụng dùng hệ thống tài khoản tập trung (đăng nhập bằng email/tên tài khoản, phiên JWT trong cookie HttpOnly); mỗi vai trò chỉ vào được nhóm màn hình của mình.

Ký hiệu trạng thái UI: `TL` đang tải · `R` rỗng · `TC` thành công · `L` lỗi · `VH` vô hiệu hoá · `CH` đang chờ · `TC*` bị từ chối · `HT` hoàn thành · `HU` đã huỷ/lưu trữ.

Người phụ trách theo phân công tại [`team-assignment.md`](team-assignment.md).

---

## A. Nhóm Khách (chưa đăng nhập) — công khai & xác thực

| # | Tệp | Màn hình | Vai trò | Chức năng chính | Trạng thái | Module | Người phụ trách |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | `index.html` | Trang chủ | Khách | Hero, số liệu hệ thống, giới thiệu 4 phương thức, xem trước lịch 12 tháng, CTA đăng nhập/đăng ký | — | `landing.js` | Dương |
| 2 | `pages/login.html` | Đăng nhập | Khách | Đăng nhập bằng email/tên tài khoản, hiện–ẩn mật khẩu, ghi nhớ 30 ngày, liên kết quên mật khẩu/đăng ký, `next` sau đăng nhập | `TL`, `L`, `TC` | `auth-pages.js` | Dương |
| 3 | `pages/register.html` | Đăng ký | Khách | Đăng ký tài khoản sinh viên, kiểm tra trùng email/tên tài khoản, độ mạnh mật khẩu, tự đăng nhập | `TL`, `L`, `TC` | `auth-pages.js` | Dương |
| 4 | `pages/forgot-password.html` | Quên mật khẩu | Khách | Gửi yêu cầu đặt lại; chế độ phát triển hiển thị liên kết kèm token (30 phút) | `TL`, `TC`, `L` | `auth-pages.js` | Dương |
| 5 | `pages/reset-password.html` | Đặt lại mật khẩu | Khách | Nhập mật khẩu mới bằng token dùng một lần, xử lý token hết hạn/sai | `TL`, `L`, `TC` | `auth-pages.js` | Dương |
| 6 | `pages/visitor-course-overview.html` | Giới thiệu khóa học | Khách | Lộ trình học, nội dung từng chương, số liệu bài giảng, CTA vào học | — | `visitor.js` | Dương |
| 7 | `pages/visitor-crop-library.html` | Thư viện cây trồng | Khách | Tìm kiếm, lọc theo vùng/mùa vụ, danh sách cây, bước chăm sóc | `R` | `visitor.js` | Dương |
| 8 | `pages/visitor-season-guide.html` | Hướng dẫn mùa vụ | Khách | Chọn cây, xem chi tiết giai đoạn canh tác theo tháng | `R` | `visitor.js` | Dương |
| 9 | `pages/403.html` | Không có quyền | Mọi vai trò | Trang lỗi phân quyền, gợi ý về trang tổng quan đúng vai trò | `L` | (shell) | Dương |
| 10 | `pages/404.html` | Không tìm thấy trang | Mọi vai trò | Trang lỗi đường dẫn | `L` | (shell) | Dương |

---

## B. Nhóm Sinh viên

| # | Tệp | Màn hình | Chức năng chính | Trạng thái | Module | Người phụ trách |
| --- | --- | --- | --- | --- | --- | --- |
| 11 | `pages/student-dashboard.html` | Tổng quan sinh viên | Lời chào, thống kê tiến độ, bài học dở dang, giai đoạn sắp tới, nhật ký gần đây, bài tập cần làm | `TL`, `R` | `dashboard.js` | Bách |
| 12 | `pages/student-lesson-view.html` | Học bài giảng | Danh sách bài, đọc nội dung, chuyển bài trước/sau, đánh dấu hoàn thành, thanh tiến độ | `TL`, `HT` | `lesson.js` | Bách |
| 13 | `pages/student-season-calendar.html` | Lịch mùa vụ tương tác | Chọn lịch, điều hướng tháng, kéo–thả giai đoạn, sửa giai đoạn, thêm/xoá lịch, agenda theo tháng | `TL`, `R`, `TC` | `season-calendar.js` | Bách |
| 14 | `pages/student-crop-journal.html` | Nhật ký cây trồng | Thống kê, tìm kiếm, lọc theo cây, danh sách mục, thêm/sửa/xoá | `TL`, `R`, `TC` | `crop-journal.js` | Bách |
| 15 | `pages/student-pest-diagnose.html` | Chẩn đoán sâu bệnh | Chọn cây + triệu chứng, chạy chẩn đoán, hiển thị kết quả phù hợp nhất, lịch sử chẩn đoán | `VH`, `R`, `TC` | `pest-diagnose.js` | Dương |
| 16 | `pages/student-exercise-do.html` | Bài tập tình huống | Chọn bài, làm từng bước, xem lời giải, lịch sử điểm, nộp bài | `TL`, `VH`, `CH`, `HT` | `exercise.js` | Dương + Bách |

---

## C. Nhóm Giảng viên

| # | Tệp | Màn hình | Chức năng chính | Trạng thái | Module | Người phụ trách |
| --- | --- | --- | --- | --- | --- | --- |
| 17 | `pages/teacher-dashboard.html` | Tổng quan lớp | Thống kê lớp, hàng chờ chấm, tiến độ học viên, hoạt động gần đây | `TL`, `R` | `dashboard.js` | Bách |
| 18 | `pages/teacher-lesson-manage.html` | Quản lý bài giảng | Tìm kiếm, lọc theo trạng thái, thêm/sửa/xoá, xuất bản/nháp | `TL`, `R`, `HU` | `manage.js` | Bách |
| 19 | `pages/teacher-crop-manage.html` | Quản lý cây trồng | Danh sách cây, thêm/sửa/xoá, quản lý các bước chăm sóc | `TL`, `R` | `manage.js` | Bách |
| 20 | `pages/teacher-exercise-build.html` | Xây dựng bài tập | Tạo bài nhiều bước, thêm câu hỏi/đáp án/lời giải, gán cây trồng, lưu nháp | `TL`, `R`, `HU` | `manage.js` | Dương |
| 21 | `pages/teacher-grading.html` | Chấm bài | Thống kê chấm, lọc theo trạng thái/bài tập, xem bài nộp, cho điểm, nhận xét | `TL`, `R`, `CH`→`HT`, `TC*` | `grading.js` | Cường |

---

## D. Nhóm Quản trị viên

| # | Tệp | Màn hình | Chức năng chính | Trạng thái | Module | Người phụ trách |
| --- | --- | --- | --- | --- | --- | --- |
| 22 | `pages/admin-dashboard.html` | Tổng quan hệ thống | Thống kê người dùng/nội dung, hàng chờ duyệt, hoạt động, thông tin hệ thống | `TL`, `R` | `dashboard.js` | Dương |
| 23 | `pages/admin-user-management.html` | Quản lý người dùng | Tìm kiếm, lọc vai trò/trạng thái, thêm/sửa, khóa/mở khóa, đặt lại mật khẩu tạm, trạng thái trực tuyến | `TL`, `R`, `L` | `admin.js` | Dương |
| 24 | `pages/admin-pest-management.html` | Duyệt thư viện sâu bệnh | Lọc trạng thái/cây, xem chi tiết, chấp nhận/từ chối kèm lý do, thêm mới | `TL`, `R`, `CH`, `HT`, `TC*` | `admin.js` | Dương |

---

## E. Nhóm dùng chung (Sinh viên, Giảng viên, Quản trị viên)

| # | Tệp | Màn hình | Chức năng chính | Trạng thái | Module | Người phụ trách |
| --- | --- | --- | --- | --- | --- | --- |
| 25 | `pages/profile.html` | Hồ sơ cá nhân | Ảnh đại diện chữ cái, thông tin vai trò, thống kê, cập nhật họ tên/lớp/điện thoại, đổi mật khẩu, đăng xuất | `TC`, `L` | `account.js` | Dương |
| 26 | `pages/settings.html` | Cài đặt | Tùy chọn thông báo, thông tin phiên hiện tại, khôi phục dữ liệu mẫu | `TC`, `VH` | `account.js` | Dương |
| 27 | `pages/notifications.html` | Thông báo | Lọc theo loại, đánh dấu đã đọc, đánh dấu tất cả, điều hướng tới đối tượng liên quan | `R`, `TL` | `account.js` | Dương |

---

## F. Nhóm lớp học & phân tích học tập (Giảng viên, Quản trị; sinh viên xem hồ sơ mình)

| # | Tệp | Màn hình | Chức năng chính | Trạng thái | Module | Người phụ trách |
| --- | --- | --- | --- | --- | --- | --- |
| 28 | `pages/classes.html` | Quản lý lớp học | Danh sách lớp dạng thẻ (mã, giảng viên, sĩ số, điểm TB, hoàn thành); tìm kiếm/lọc/sắp xếp; tạo, sửa, lưu trữ, xóa lớp; biểu đồ so sánh các lớp | `TL`, `R`, `TC`, `L`, `HU` | `modules/classes.js` | Bách |
| 29 | `pages/class-detail.html` | Chi tiết lớp & phân tích | 6 KPI; biểu đồ điểm, hoàn thành, phân bố điểm, tương quan điểm–tiến độ; lọc theo bài tập/thời gian; bảng xếp hạng; cảnh báo; hoạt động; thành viên (thêm/xóa/chuyển, nhập–xuất CSV); bài tập (tạo/sửa/xóa, chấm điểm) | `TL`, `R`, `TC`, `L`, `CH`→`HT` | `modules/class-detail.js` | Bách |
| 30 | `pages/student-profile.html` | Hồ sơ học tập sinh viên | Điểm TB/cao nhất/thấp nhất, tỷ lệ hoàn thành, số bài muộn/thiếu; lịch sử nộp bài; biểu đồ điểm & tiến độ; nhận xét giảng viên (GV/Admin); sinh viên chỉ xem chính mình | `TL`, `R`, `TC`, `L` | `modules/student-profile.js` | Bách |

---

## G. Nhóm mô phỏng & thông tin (công khai, mở được với mọi vai trò)

| # | Tệp | Màn hình | Chức năng chính | Trạng thái | Module | Người phụ trách |
| --- | --- | --- | --- | --- | --- | --- |
| 31 | `pages/crop-simulation.html` | Mô phỏng cây trồng | 8 cây, mỗi cây 3 kỹ thuật (chiết cành, ghép, cắt tỉa…); kéo hoặc chạy dòng thời gian, tưới, bón, phóng to | — | `crop-sim-data.js`, `crop-sim-draw.js`, `crop-simulation.js` | Dương |
| 32 | `pages/vuon-ao.html` | Vườn ảo cà chua | Một vụ 70 ngày: chọn đất, chăm cây, xử lý sự kiện, thu hoạch, báo cáo lời lỗ, lưu tiến độ | `VH`, `HT` | `tomato-*.js` | Bách |
| 33 | `pages/visitor-tomato-growth.html` | Mô phỏng sinh trưởng cà chua | Xem 7 giai đoạn từ hạt đến quả chín và phản ứng khi thiếu nước | — | `tomato-growth.js` | Dương |
| 34 | `pages/policy.html` | Chính sách & Quy định | Dữ liệu nào được lưu, ai xem được, quy định sử dụng | — | (shell) | Dương |

---

## Ma trận phân quyền

| Nhóm màn hình | Khách | Sinh viên | Giảng viên | Quản trị viên |
| --- | :-: | :-: | :-: | :-: |
| Công khai & xác thực (1–8) | ✔ | ✔ | ✔ | ✔ |
| Trang lỗi (9–10) | ✔ | ✔ | ✔ | ✔ |
| Sinh viên (11–16) | — | ✔ | — | ✔ (admin) |
| Giảng viên (17–21) | — | — | ✔ | ✔ (admin) |
| Quản trị (22–24) | — | — | — | ✔ |
| Lớp học & phân tích (28–30) | — | ✔ (chỉ hồ sơ của mình) | ✔ (lớp phụ trách) | ✔ (tất cả lớp) |
| Mô phỏng & thông tin (31–34) | ✔ | ✔ | ✔ | ✔ |
| Dùng chung (25–27) | — | ✔ | ✔ | ✔ |

> Phiên đăng nhập do máy chủ cấp bằng JWT trong cookie HttpOnly. Chưa đăng nhập mà mở trang chức năng → chuyển tới `login.html?next=…` và quay lại sau khi đăng nhập; đã đăng nhập nhưng sai vai trò → `403.html`. Quản trị viên truy cập được mọi trang chức năng.

---

## Ánh xạ 4 phương thức truyền đạt kiến thức

| Phương thức | Màn hình chính | Dữ liệu | Điểm nhấn tương tác |
| --- | --- | --- | --- |
| Lịch mùa vụ tương tác | #13 (+ #8 xem trước) | `seasons`, `crops` | Kéo–thả giai đoạn giữa các tháng, lưu tức thì |
| Nhật ký cây trồng | #14 (+ #11 tóm tắt) | `cropJournals` | CRUD theo ngày, thống kê tự cập nhật |
| Chẩn đoán sâu bệnh | #15 | `pests`, `diagnoses` | Chấm điểm khớp triệu chứng, lịch sử chẩn đoán |
| Bài tập có lời giải | #16 (+ #20 soạn, #21 chấm) | `exercises`, `submissions` | Chấm từng bước, lời giải, luồng nộp–chấm |

---

## Trạng thái UI — nơi kiểm chứng

| Trạng thái | Màn hình minh hoạ |
| --- | --- |
| Đang tải | #2 (nút “Đang đăng nhập…”), #12, #13, #18, #23 (skeleton khi tải danh sách), #28/#29 (skeleton + “Đang tải dữ liệu lớp học…”) |
| Rỗng | #14 (chưa có nhật ký), #7 (lọc không có kết quả), #21 (không có bài chờ), #28 (chưa có lớp), #29 (lớp chưa có thành viên/bài tập) |
| Thành công | Mọi form (toast xanh), #2–#5 (cảnh báo xanh trên trang xác thực) |
| Lỗi | #25 (thiếu họ tên), #23 (email trùng), #24 (thiếu lý do từ chối), #2 (sai mật khẩu) |
| Vô hiệu hoá | #16 (chưa chọn đáp án), #15 (chưa chọn cây/triệu chứng), #2–#5 (đang gửi form) |
| Đang chờ | #21 (bài nộp `pending`), #24 (sâu bệnh `pending`) |
| Bị từ chối | #24 (mục bị từ chối kèm lý do), #21 (bài bị trả lại) |
| Hoàn thành | #12 (bài đã học), #21 (bài đã chấm), #24 (mục đã duyệt) |
| Đã huỷ / Lưu trữ | #18 (bài giảng nháp), #20 (bài tập lưu nháp), #23 (tài khoản bị khóa) |
