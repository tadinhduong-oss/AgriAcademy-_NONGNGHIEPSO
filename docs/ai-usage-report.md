# Báo cáo sử dụng AI — AgriAcademy (BTL-31)

**Công cụ AI sử dụng:**
- **Qoder** (trợ lý lập trình AI trong IDE): dựng bộ khung ban đầu, 23 màn hình đầu tiên và tài liệu.
- **Claude** (Claude Code, mô hình Claude Opus 5.5 và 5.6): trang Mô phỏng cây trồng, trang Chính sách & Quy định, sửa giao diện điện thoại, kiểm tra trang web, cập nhật tài liệu. Các commit có Claude hỗ trợ phần lớn ghi dòng `Co-Authored-By: Claude`.

**Thời gian sử dụng:** từ khi khởi tạo đồ án đến mốc bàn giao (tháng 11/2026 – 01/2027).
**Phạm vi:** hỗ trợ sinh mã HTML/CSS/JavaScript, soạn dữ liệu mẫu, viết tài liệu và gợi ý kịch bản kiểm thử.

> Ghi chú: mục 2 đến mục 5 phản ánh giai đoạn đầu với 23 màn hình (Qoder). Phần làm sau với Claude nằm ở mục 6. Sản phẩm hiện có 34 màn hình, xem `docs/screen-list.md`.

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

## 6. Giai đoạn sau: phần có Claude hỗ trợ (12/2026)

### 6.1. Hạng mục

| Hạng mục | AI làm | Nhóm làm |
| --- | --- | --- |
| Mô phỏng cây trồng (`crop-simulation.html`, `crop-sim-*.js`, `simulation.css`) | Viết phần lớn mã: dữ liệu 8 cây, vẽ cây bằng SVG, dòng thời gian, hiệu ứng tưới và bón | Dương đưa ý tưởng và ảnh mẫu, xem từng bản và yêu cầu sửa, quyết định bỏ hướng dùng ảnh thật để quay lại bản vẽ, đổi số giọt nước khi tưới từ 34 thành 80 |
| Trang chủ và bản điện thoại | Viết mã menu trên điện thoại, mục giới thiệu mô phỏng, sửa form đăng ký bị hẹp | Dương yêu cầu và xem lại; Bách gộp vào kho nhóm |
| Trang Chính sách & Quy định, trang gom link minh chứng | Viết nội dung và mã | Dương yêu cầu, cung cấp link và thông tin thành viên |
| Video giảng giải của Dương | Soạn lời nói gợi ý, tóm tắt mã cần giải thích, ghép hai đoạn quay | Dương tự quay, tự trình bày và gõ lại một phần mã |
| Tài liệu (báo cáo này, phân công, danh sách màn hình, README) | Soạn bản cập nhật | Nhóm đọc lại và chịu trách nhiệm nội dung |

> Phần Vườn ảo cà chua, quản lý lớp học (Bách) và ảnh minh họa bài giảng (Cường): người phụ trách bổ sung công cụ AI đã dùng, nếu có, trước khi nộp.

### 6.2. Yêu cầu tiêu biểu

> "Tôi muốn tạo vườn ảo, ở khu vườn đó có thể trồng được nhiều loại cây tôi muốn."

> (kèm ảnh mẫu) "Nhìn như cũ tôi thấy chưa sinh động, bạn có làm cây sinh động và tổng quan như này được không?"

> "Thôi bỏ dự án làm ảnh thật đi, cho về như cũ."

### 6.3. Lỗi trong phần AI viết và cách sửa

| Lỗi | Cách sửa |
| --- | --- |
| Bấm vào điểm trên cây khi thời gian đang chạy thì bị hụt, vì nút bị tạo lại liên tục | Giữ nút cũ và chỉ dời vị trí |
| Đổi kỹ thuật nhưng lệnh hẹn giờ tự chạy cũ vẫn còn | Hủy hẹn giờ trong hàm `stop()` |
| Trên điện thoại, bảng công cụ che mất cây và trang bị tràn ngang | Đưa bảng công cụ xuống dưới khung cây |

> Các lỗi này do Claude tìm ra khi rà soát mã và chạy thử trên trình duyệt.

### 6.4. Kiểm chứng

- Chạy thử trên trình duyệt: 8 cây với 3 kỹ thuật ở đầu, giữa và cuối dòng thời gian, không có lỗi.
- Thử các luồng chính trên bản demo: đăng ký, chẩn đoán, ghi nhật ký, nộp bài, chấm điểm, nhận thông báo.
- Xem các trang ở cỡ điện thoại và máy tính.
- **Chưa kiểm thử** các thay đổi ở mục 6 trên bản có máy chủ Node.js, mới thử trên bản tĩnh.
- Số liệu nông nghiệp trong trang mô phỏng mang tính tham khảo, chưa có nguồn đối chiếu; trang có ghi rõ điều này.

---

## 7. Cam kết

- Nhóm **hiểu và giải thích được** mọi đoạn mã trong bài nộp.
- AI không tạo ra dữ liệu cá nhân thật hay nội dung vi phạm bản quyền.
- Tỷ lệ đóng góp của AI mang tính hỗ trợ; quyết định thiết kế, nội dung chuyên môn nông nghiệp và kiểm thử do nhóm thực hiện.
- Báo cáo này được cập nhật nếu nhóm tiếp tục dùng AI ở giai đoạn sau (Mốc 3).

**Đại diện nhóm:** Tạ Đình Dương (nhóm trưởng)  **Cập nhật lần cuối:** 28/12/2026
