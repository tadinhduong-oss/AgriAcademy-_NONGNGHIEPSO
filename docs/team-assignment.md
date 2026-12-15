# Phân công nhóm — AgriAcademy (BTL-31)

> **Lưu ý:** Điền họ tên và MSSV thật của các thành viên vào bảng dưới trước khi nộp. Phần phân công công việc có thể giữ nguyên hoặc điều chỉnh cho khớp thực tế.

## 1. Thành viên

| Thành viên | Họ tên | MSSV | Vai trò nhóm |
| --- | --- | --- | --- |
| TV1 | `………………………` | `……………` | Nhóm trưởng · Frontend & điều phối |
| TV2 | `………………………` | `……………` | Frontend · Lịch mùa vụ & bài giảng |
| TV3 | `………………………` | `……………` | Frontend · Nhật ký & chẩn đoán sâu bệnh |
| TV4 | `………………………` | `……………` | Dữ liệu, kiểm thử & tài liệu |

---

## 2. Phân công theo hạng mục

| STT | Hạng mục | Người phụ trách | Sản phẩm bàn giao |
| --- | --- | --- | --- |
| 1 | Kiến trúc chung, design system, app shell, phân quyền | TV1 | `css/style.css`, `css/responsive.css`, `js/main.js`, `index.html` |
| 2 | Mock API, mô hình dữ liệu, seed | TV4 (hỗ trợ TV1) | `db.json`, `js/api.js`, `js/data/seed.js` |
| 3 | Máy chủ xác thực trung tâm: SQLite, scrypt, JWT, phiên, API người dùng | TV1 | `server/server.js`, `server/db.js`, `server/security.js` |
| 3b | Trang xác thực (đăng nhập, đăng ký, quên/đặt lại mật khẩu), trang lỗi | TV1 | `pages/login.html`, `register.html`, `forgot-password.html`, `reset-password.html`, `js/auth.js`, `js/auth-pages.js`, `pages/403.html`, `pages/404.html` |
| 4 | Nhóm trang khách | TV4 | 3 trang `visitor-*.html`, `js/modules/landing.js`, `js/modules/visitor.js` |
| 5 | Bài giảng + Tổng quan sinh viên | TV2 | `student-dashboard.html`, `student-lesson-view.html`, `js/modules/dashboard.js`, `js/modules/lesson.js` |
| 6 | **Lịch mùa vụ tương tác** | TV2 | `student-season-calendar.html`, `css/calendar.css`, `js/modules/season-calendar.js` |
| 7 | **Nhật ký cây trồng** | TV3 | `student-crop-journal.html`, `js/modules/crop-journal.js` |
| 8 | **Chẩn đoán sâu bệnh** | TV3 | `student-pest-diagnose.html`, `js/modules/pest-diagnose.js` |
| 9 | **Bài tập có lời giải** | TV4 + TV2 | `student-exercise-do.html`, `js/modules/exercise.js` |
| 10 | Khu vực giảng viên (tổng quan, quản lý bài giảng/cây trồng/bài tập) | TV2 | 5 trang `teacher-*.html`, `js/modules/manage.js` |
| 11 | Chấm bài | TV3 | `teacher-grading.html`, `js/modules/grading.js` |
| 12 | Khu vực quản trị | TV1 | 3 trang `admin-*.html`, `js/modules/admin.js` |
| 13 | Hồ sơ, cài đặt, thông báo, đổi mật khẩu/đăng xuất | TV4 | `profile.html`, `settings.html`, `notifications.html`, `js/modules/account.js` |
| 14 | Kiểm thử luồng, sửa lỗi, báo cáo | Cả nhóm (TV4 tổng hợp) | Checklist kiểm thử, `docs/ai-usage-report.md` |
| 15 | Tài liệu, thuyết trình, bàn giao | TV1 + TV4 | `README.md`, `docs/project-proposal.md`, `docs/screen-list.md`, slide demo |

---

## 3. Tiến độ theo mốc

### Mốc 1 — hạn 06/12/2026
- [ ] Chốt đề tài, đề cương (`docs/project-proposal.md`).
- [ ] Bảng kiểm kê 27 màn hình (`docs/screen-list.md`).
- [ ] Phân công nhóm (`docs/team-assignment.md`).
- [ ] Dựng nền: design system, `db.json` + seed, `api.js`, `main.js`, app shell.
- [ ] Máy chủ xác thực + 4 trang xác thực; khung 3 trang khách + trang chủ.

**Người chịu trách nhiệm chính:** TV1 (điều phối), TV4 (dữ liệu & tài liệu).

### Mốc 2 — hạn 20/12/2026
- [ ] Hoàn thiện **4 phương thức truyền đạt kiến thức** (TV2, TV3, TV4).
- [ ] Hoàn thiện toàn bộ trang sinh viên, giảng viên, quản trị.
- [ ] Gắn phân quyền, trang 403/404.
- [ ] Hồ sơ, cài đặt, thông báo.

**Người chịu trách nhiệm chính:** TV2, TV3, TV1.

### Mốc 3 — hạn 03/01/2027
- [ ] Kiểm thử toàn bộ luồng 4 vai trò, console sạch.
- [ ] Sửa lỗi, hoàn thiện responsive.
- [ ] `docs/ai-usage-report.md` + `README.md` + `design/figma-link.txt`.
- [ ] Chuẩn bị slide và kịch bản demo 10 phút.

**Người chịu trách nhiệm chính:** Cả nhóm, TV4 tổng hợp.

---

## 4. Quy ước làm việc

- **Nhánh Git:** `main` là bản ổn định/phát hành, `dev` là nhánh tích hợp. Mỗi người làm trên `feat/<tên-ngắn>`, gộp vào `dev` qua pull request nhỏ; cuối mốc gộp `dev` → `main`.
- **Đặt tên tệp:** trang `kebab-case.html`, module JS trùng tên nghiệp vụ.
- **ID phần tử:** tiền tố theo trang (`#cal-`, `#journal-`, `#diag-`, `#grading-`, `#user-`…).
- **Dữ liệu:** chỉ sửa qua `AgriAPI`, không sửa `localStorage` trực tiếp.
- **Kiểm tra trước khi gộp:** `node --check` mọi tệp JS, mở thử trang liên quan, không lỗi console.
- **Họp nhóm:** mỗi tuần một buổi, ghi biên bản ngắn.

---

## 5. Quy trình bàn giao

1. Chạy `README.md` mục "Cách chạy" để đảm bảo mở được.
2. Kiểm tra checklist kiểm thử ở mục 7 của `README.md`.
3. Đóng gói toàn bộ thư mục `agriacademy/` (không kèm `node_modules`).
4. Ghi rõ trong bài nộp: tài khoản mẫu từng vai trò (xem `README.md`), đường dẫn Figma (`design/figma-link.txt`), phần trăm đóng góp từng thành viên.

---

## 6. Bảng công việc khởi tạo — dán vào LMS

Mỗi thẻ gồm tên màn hình/chức năng, người phụ trách và hạn hoàn thành. Đủ cả 4 thành viên.

| STT | Thẻ công việc | Người phụ trách | Hạn hoàn thành |
| --- | --- | --- | --- |
| 1 | Tạo kho GitHub công khai `cse122-agriacademy-team31`, nhánh `main` + `dev`, đẩy bộ khung tài liệu | TV1 | 05/12/2026 |
| 2 | Chốt đề tài trên LMS, cập nhật link GitHub và link thiết kế trong mục “Đề tài của nhóm” | TV1 | 05/12/2026 |
| 3 | Hoàn thiện `docs/project-proposal.md` và `docs/screen-list.md` (27 màn hình, 4 vai trò) | TV1 + TV4 | 06/12/2026 |
| 4 | Máy chủ xác thực trung tâm (`server/`) + 4 trang xác thực | TV1 | 10/12/2026 |
| 5 | Trang chủ + Trang tổng quan sinh viên + Học bài giảng | TV2 | 10/12/2026 |
| 6 | Lịch mùa vụ tương tác | TV2 | 13/12/2026 |
| 7 | Nhật ký cây trồng | TV3 | 13/12/2026 |
| 8 | Chẩn đoán sâu bệnh | TV3 | 13/12/2026 |
| 9 | 3 trang Khách (giới thiệu khóa học, thư viện cây, hướng dẫn mùa vụ) + dữ liệu seed | TV4 | 10/12/2026 |
| 10 | Bài tập tình huống (làm bài + lịch sử điểm) | TV4 + TV2 | 16/12/2026 |
| 11 | 5 trang Giảng viên (tổng quan, quản lý bài giảng/cây trồng, soạn bài) | TV2 + TV4 | 20/12/2026 |
| 12 | Chấm bài | TV3 | 20/12/2026 |
| 13 | 3 trang Quản trị (tổng quan, người dùng, duyệt sâu bệnh) | TV1 | 20/12/2026 |
| 14 | Hồ sơ, Cài đặt, Thông báo, đổi mật khẩu/đăng xuất | TV4 | 20/12/2026 |
| 15 | Kiểm thử 4 vai trò, sửa lỗi, hoàn thiện responsive | Cả nhóm (TV4 tổng hợp) | 03/01/2027 |
| 16 | `docs/ai-usage-report.md`, README cuối, slide + kịch bản demo | TV1 + TV4 | 03/01/2027 |
