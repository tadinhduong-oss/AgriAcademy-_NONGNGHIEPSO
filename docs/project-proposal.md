# Đề cương đồ án — AgriAcademy (BTL-31)

**Môn học:** CSE122 — Phát triển ứng dụng web
**Tên đề tài:** AgriAcademy — Hệ thống hỗ trợ giảng dạy và học tập môn Nông nghiệp
**Nhóm:** BTL-31
**Hình thức:** Website (HTML5 + CSS3 + JavaScript thuần), máy chủ Node.js + SQLite cho tài khoản/phiên đăng nhập

---

## 1. Lý do chọn đề tài

Môn Nông nghiệp có khối lượng kiến thức gắn chặt với thực tiễn: mùa vụ, chăm sóc cây trồng, phòng trừ sâu bệnh. Tuy nhiên việc dạy–học hiện nay chủ yếu dựa trên giáo trình giấy, thiếu công cụ để sinh viên:

- Theo dõi tiến độ canh tác theo thời gian thực;
- Ghi chép và đối chiếu trải nghiệm chăm sóc cây của mình;
- Tự kiểm tra, tra cứu khi cây có dấu hiệu bất thường.

AgriAcademy ra đời nhằm số hoá 4 hoạt động cốt lõi đó, tạo môi trường học tập tương tác giữa giảng viên và sinh viên.

---

## 2. Mục tiêu

1. Xây dựng website đa vai trò phục vụ Khách, Sinh viên, Giảng viên, Quản trị viên.
2. Hiện thực hoá **4 phương thức truyền đạt kiến thức**:
   - Lịch mùa vụ tương tác (kéo–thả giai đoạn canh tác trên lịch 12 tháng);
   - Nhật ký cây trồng (ghi chép hoạt động theo thời gian);
   - Chẩn đoán sâu bệnh (chọn cây + triệu chứng → gợi ý xử lý);
   - Bài tập tình huống có lời giải (chấm tự động kèm giải thích).
3. Đảm bảo **phân quyền rõ ràng** và xử lý đầy đủ các **trạng thái giao diện** (đang tải, rỗng, thành công, lỗi, vô hiệu hoá, đang chờ, bị từ chối, hoàn thành, đã huỷ/lưu trữ).
4. Giao diện responsive, thân thiện trên máy tính và thiết bị di động.

---

## 3. Phạm vi

**Trong phạm vi:**
- Toàn bộ nghiệp vụ front-end, dữ liệu học tập mẫu trong `db.json`.
- 27 màn hình (1 trang chủ + 4 trang xác thực + 22 trang chức năng) chia theo 4 vai trò.
- Hệ thống tài khoản tập trung: máy chủ Node.js + SQLite, mật khẩu băm scrypt, phiên JWT trong cookie HttpOnly.
- Mock API đọc/ghi dữ liệu học tập qua `localStorage`, có sẵn cấu trúc để chuyển sang REST.

**Ngoài phạm vi (hướng phát triển):**
- Gửi email thật cho luồng quên mật khẩu (hiện hiển thị liên kết ở chế độ phát triển).
- Upload ảnh cây trồng, thông báo thời gian thực, xuất báo cáo PDF/Excel.
- Ứng dụng di động native.

---

## 4. Đối tượng người dùng

| Vai trò | Nhu cầu chính |
| --- | --- |
| **Khách** (chưa đăng nhập) | Tìm hiểu khóa học, tra cứu cây trồng, hướng dẫn mùa vụ; đăng nhập/đăng ký để vào học |
| **Sinh viên** | Học bài giảng, lập lịch mùa vụ, ghi nhật ký, chẩn đoán sâu bệnh, làm bài tập |
| **Giảng viên** | Soạn bài giảng, quản lý dữ liệu cây trồng/sâu bệnh, ra bài tập, chấm điểm |
| **Quản trị viên** | Quản lý tài khoản, duyệt nội dung chuyên môn, giám sát hệ thống |

---

## 5. Chức năng theo vai trò

### Khách
- Giới thiệu khóa học, lộ trình học, số liệu tổng quan.
- Thư viện cây trồng (tìm kiếm, lọc theo vùng/mùa vụ).
- Hướng dẫn mùa vụ theo cây.
- Đăng nhập, đăng ký, quên/đặt lại mật khẩu; sau đăng nhập vào trang tổng quan theo vai trò.

### Sinh viên
- Tổng quan: tiến độ học, lịch mùa vụ sắp tới, bài tập cần làm, nhật ký gần đây.
- Bài giảng: danh sách, đọc nội dung, đánh dấu đã học.
- Lịch mùa vụ: chọn cây, kéo–thả giai đoạn, thêm/xoá lịch.
- Nhật ký cây trồng: CRUD mục ghi chép, thống kê.
- Chẩn đoán sâu bệnh: chọn cây + triệu chứng, nhận kết quả và lịch sử chẩn đoán.
- Bài tập tình huống: làm nhiều bước, nhận lời giải, xem lịch sử điểm.
- Hồ sơ, cài đặt, thông báo.

### Giảng viên
- Tổng quan lớp: thống kê, hàng chờ chấm, tiến độ lớp.
- Quản lý bài giảng (CRUD, xuất bản/nháp).
- Quản lý cây trồng + bước chăm sóc.
- Xây dựng bài tập nhiều bước (câu hỏi, đáp án, lời giải).
- Chấm bài: xem bài nộp, cho điểm, nhận xét.
- Gửi sâu bệnh mới vào thư viện (chờ quản trị duyệt).

### Quản trị viên
- Tổng quan hệ thống: số liệu, hàng chờ duyệt.
- Quản lý người dùng: thêm, sửa vai trò, khóa/mở khóa.
- Duyệt thư viện sâu bệnh: chấp nhận / từ chối kèm lý do.
- Nhật ký hoạt động, thông tin hệ thống.

---

## 6. Kiến trúc kỹ thuật

```
Trình duyệt ──(fetch /api/*, cookie HttpOnly)──► Node.js HTTP server
                                                    ├─ Xác thực: scrypt + JWT HS256
                                                    ├─ SQLite: users, sessions, password_resets, login_events
                                                    └─ Tệp tĩnh: HTML/CSS/JS của ứng dụng

   ┌──────────────┐   nạp   ┌────────────────────┐   dùng   ┌─────────────────────┐
   │   HTML pages │────────▶│ js/modules/*.js     │─────────▶│ js/main.js (UI)     │
   └──────────────┘         └────────────────────┘          └──────────┬──────────┘
                                                                       │ đọc/ghi
                                                          ┌────────────▼────────────┐
                                                          │ js/api.js (dữ liệu học) │
                                                          │ localStorage ⇄ db.json  │
                                                          └─────────────────────────┘
```

- **Design system** bằng CSS custom properties trong `css/style.css`.
- **App shell** (topbar/sidebar/footer) render động theo vai trò; thông tin phiên lấy từ `/api/auth/me`.
- **Bảo vệ trang** phía máy chủ (xác thực JWT, kiểm tra vai trò khi gọi API) kết hợp `Agri.guardPage()` phía trình duyệt; sai quyền → `403.html`, chưa đăng nhập → `login.html?next=…`.
- **Sự kiện** `agri:change` để đồng bộ dữ liệu giữa các trang.

---

## 7. Kế hoạch thực hiện (3 mốc)

> Mốc tự đánh giá theo tiến độ môn học. Sinh viên cần đối chiếu với yêu cầu chấm chính thức của giảng viên.

| Mốc | Hạn | Nội dung | Sản phẩm |
| --- | --- | --- | --- |
| **Mốc 1** | 06/12/2026 | Hoàn thiện đề cương, bảng kiểm kê màn hình, phân công nhóm, dựng nền (design system, db.json, API mock, app shell) | `docs/project-proposal.md`, `docs/screen-list.md`, `docs/team-assignment.md`, `db.json`, `css/*`, `js/api.js`, `js/main.js` |
| **Mốc 2** | 20/12/2026 | Hoàn thiện toàn bộ 27 màn hình và 4 phương thức truyền đạt kiến thức; gắn phân quyền theo vai trò | Toàn bộ `pages/`, `js/modules/*` |
| **Mốc 3** | 03/01/2027 | Kiểm thử toàn bộ luồng, sửa lỗi, báo cáo AI, hoàn thiện tài liệu và bàn giao | `docs/ai-usage-report.md`, `README.md`, `design/figma-link.txt`, bản chạy ổn định |

---

## 8. Rủi ro & biện pháp

| Rủi ro | Ảnh hưởng | Biện pháp |
| --- | --- | --- |
| Thời gian gấp, nhiều màn hình | Trễ mốc | Ưu tiên luồng chính trước, dùng chung component để tăng tốc |
| Dữ liệu mất khi xoá localStorage | Mất bản ghi thử | Có nút "Khôi phục dữ liệu mẫu" + seed nhúng sẵn |
| Phân quyền bị vượt | Sai nghiệp vụ demo | Kiểm tra vai trò ở máy chủ khi gọi API + guard ở mọi trang |
| Khác biệt hiển thị trình duyệt | Lỗi layout | Dùng thuộc tính CSS chuẩn, kiểm thử Chrome/Edge/Firefox |

---

## 9. Tiêu chí nghiệm thu

- Đủ 27 màn hình, đúng phân quyền, không lỗi console.
- 4 phương thức truyền đạt kiến thức hoạt động đầy đủ.
- Mọi trạng thái giao diện được thể hiện.
- Responsive tốt ở 360px / 768px / 1280px.
- Tài liệu đầy đủ, hướng dẫn chạy rõ ràng.
