# Báo cáo sử dụng AI — AgriAcademy (BTL-31)

**Công cụ AI sử dụng:** Qoder (trợ lý lập trình AI trong IDE), phiên bản dùng trong học kỳ 2026–2027.
**Thời gian sử dụng:** từ khi khởi tạo đồ án đến mốc bàn giao (tháng 11/2026 – 01/2027).
**Phạm vi:** hỗ trợ sinh mã HTML/CSS/JavaScript, soạn dữ liệu mẫu, viết tài liệu và gợi ý kịch bản kiểm thử.

> Ghi chú: báo cáo phản ánh các phiên làm việc ban đầu với 23 màn hình. Sản phẩm hiện có 27 màn hình sau khi bổ sung hệ thống tài khoản (đăng nhập, đăng ký, quên/đặt lại mật khẩu) — xem `docs/screen-list.md`.

---

## 1. Nguyên tắc sử dụng

Nhóm thống nhất coi AI là **công cụ hỗ trợ**, không thay thế việc hiểu và chịu trách nhiệm về sản phẩm:

1. Mọi đoạn mã do AI sinh ra đều được **đọc lại, chạy thử và chỉnh sửa** trước khi đưa vào bản nộp.
2. Nhóm **tự quyết định kiến trúc** (cấu trúc thư mục, mô hình dữ liệu, cách phân quyền) và mô tả yêu cầu cho AI.
3. Không dán dữ liệu cá nhân thật, không dùng nội dung có bản quyền của bên thứ ba.
4. Phần nào AI viết quá phức tạp sẽ được **đơn giản hoá** cho phù hợp trình độ và yêu cầu môn học.

---

## 2. Các hạng mục có sử dụng AI

| # | Hạng mục | Mức độ AI hỗ trợ | Nhóm đã làm thêm |
| --- | --- | --- | --- |
| 1 | Cấu trúc thư mục, app shell (topbar/sidebar/footer) | Sinh mã theo mô tả | Chỉnh menu theo vai trò, kiểm tra responsive |
| 2 | Design system CSS (biến màu, component, badge, toast, modal) | Sinh phần lớn | Chọn bảng màu nông nghiệp, tinh chỉnh khoảng cách, kiểm thử 3 kích thước |
| 3 | `db.json` + seed dữ liệu | Sinh dữ liệu mẫu | Rà soát quan hệ khoá ngoại, bổ sung dữ liệu đang chờ/bị từ chối để đủ trạng thái |
| 4 | Mock API (`api.js`) | Sinh khung | Thiết kế chiến lược merge seed, xử lý `file://`, sự kiện `agri:change` |
| 5 | 23 màn hình HTML | Sinh khung + nội dung | Đặt ID thống nhất, viết nội dung tiếng Việt phù hợp môn học |
| 6 | Module lịch mùa vụ (kéo–thả) | Gợi ý thuật toán | Tự xử lý tính tháng, giới hạn kéo, lưu dữ liệu |
| 7 | Module nhật ký, chẩn đoán, bài tập | Sinh phần lớn | Viết bộ triệu chứng, câu hỏi và lời giải chuyên môn |
| 8 | Phân quyền & trang 403/404 | Sinh khung guard | Chuyển sang mô hình chọn vai trò (bỏ đăng nhập/mật khẩu), kiểm thử từng vai trò và luồng chuyển hướng |
| 9 | Tài liệu (đề cương, kiểm kê màn hình, phân công, báo cáo) | Soạn thảo theo dàn ý của nhóm | Điền tên/MSSV, rà số liệu cho khớp mã nguồn |
| 10 | Kiểm thử | Gợi ý checklist | Tự chạy checklist trên trình duyệt, ghi nhận và sửa lỗi |

---

## 3. Ví dụ câu lệnh (prompt) tiêu biểu

> **Prompt 1 — Kiến trúc:**
> "Thiết kế cấu trúc cho website HTML thuần gồm 23 màn hình, 4 vai trò, dữ liệu mẫu trong db.json, chạy được khi mở trực tiếp từ ổ đĩa. Đề xuất cách tách CSS/JS và cách bảo vệ trang theo vai trò."

> **Prompt 2 — Lịch mùa vụ:**
> "Viết module JS hiển thị lịch 12 tháng, mỗi giai đoạn canh tác (gieo, cây, chăm sóc, bón phân, thu hoạch) là một thanh có thể kéo–thả sang tháng khác. Lưu thay đổi qua AgriAPI."

> **Prompt 3 — Chẩn đoán:**
> "Cho danh sách sâu bệnh gồm cây áp dụng và các triệu chứng. Viết hàm chọn kết quả khớp nhất khi người dùng chọn cây và nhiều triệu chứng, kèm điểm khớp."

> **Prompt 4 — Trạng thái UI:**
> "Rà lại các trang và bổ sung đủ trạng thái: đang tải (skeleton), rỗng, lỗi, vô hiệu hoá, đang chờ, bị từ chối, hoàn thành, lưu trữ."

---

## 4. Những lỗi AI từng gây ra và cách nhóm khắc phục

| Lỗi | Mô tả | Cách khắc phục |
| --- | --- | --- |
| Chọn phần tử sai khi xoá bước | Bộ chọn `#c-steps > div` bắt nhầm khối bao ngoài | Thêm thuộc tính `data-crop-step` và chọn theo thuộc tính |
| Nút "Quay lại danh sách" không hoạt động | Thiếu hàm xử lý | Bổ sung `showPicker()` và gắn cho cả hai nút |
| Ô email hồ sơ trống | Không gán giá trị khi render | Gán `user.email` cho `#p-email` |
| Bảng phủ tháng dựa vào thuộc tính gắn trên mảng | Dễ vỡ khi refactor | Đổi sang mảng đối tượng `{month, year}` |
| Liên kết footer tới trang không tồn tại | Đường dẫn `docs.html` | Trỏ về `notifications.html` |

> Các lỗi trên đều được phát hiện khi nhóm chạy thử và kiểm tra console, không phải bởi AI tự phát hiện.

---

## 5. Kiểm chứng

- Chạy `node --check` cho **toàn bộ** tệp JS → không lỗi cú pháp.
- Kiểm tra `db.json` là JSON hợp lệ và sinh lại `js/data/seed.js` sau mỗi lần sửa.
- Chạy checklist kiểm thử trong `README.md` cho 4 vai trò.
- Soát console trình duyệt trên các trang chính → không có lỗi.

---

## 6. Cam kết

- Nhóm **hiểu và giải thích được** mọi đoạn mã trong bài nộp.
- AI không tạo ra dữ liệu cá nhân thật hay nội dung vi phạm bản quyền.
- Tỷ lệ đóng góp của AI mang tính hỗ trợ; quyết định thiết kế, nội dung chuyên môn nông nghiệp và kiểm thử do nhóm thực hiện.
- Báo cáo này được cập nhật nếu nhóm tiếp tục dùng AI ở giai đoạn sau (Mốc 3).

**Đại diện nhóm:** `………………………`  **Ngày:** `……/……/2026`
