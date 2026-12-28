# AgriAcademy — Hệ thống hỗ trợ giảng dạy và học tập môn Nông nghiệp

> Đồ án môn học CSE122 — Nhóm BTL-31
> Kho mã nguồn: https://github.com/vietbachtran159/cse122-agriacademy-team31 (nhánh `main` ổn định, `dev` tích hợp)
> Demo: https://vietbachtran159.github.io/cse122-agriacademy-team31/
> Figma: [design/figma-link.txt](design/figma-link.txt) · Link minh chứng và video: [pages/minh-chung.html](https://vietbachtran159.github.io/cse122-agriacademy-team31/pages/minh-chung.html)
> Minh chứng màn hình: [docs/screen-list.md](docs/screen-list.md) · Báo cáo sử dụng AI: [docs/ai-usage-report.md](docs/ai-usage-report.md)
> Frontend: HTML5 + CSS3 + JavaScript thuần · Backend: Node.js + SQLite (máy chủ xác thực trung tâm)

---

## 1. Giới thiệu

AgriAcademy là website hỗ trợ dạy và học môn Nông nghiệp. Ứng dụng có **hệ thống tài khoản tập trung**: người dùng đăng ký / đăng nhập qua máy chủ trung tâm, mật khẩu được băm và lưu trong cơ sở dữ liệu SQLite, phiên đăng nhập do máy chủ cấp bằng JWT đặt trong cookie HttpOnly. Không có tài khoản giả lập và không lưu tài khoản trong trình duyệt.

| Vai trò | Mô tả | Trang vào mặc định |
| --- | --- | --- |
| **Khách** (chưa đăng nhập) | Xem giới thiệu khóa học, thư viện cây trồng, hướng dẫn mùa vụ | `index.html` |
| **Sinh viên** | Học bài giảng, lịch mùa vụ, nhật ký cây trồng, chẩn đoán sâu bệnh, bài tập tình huống; xem hồ sơ học tập của chính mình | `pages/student-dashboard.html` |
| **Giảng viên** | Quản lý lớp học (thành viên, bài tập, điểm), xem phân tích học tập, quản lý bài giảng, cây trồng, bài tập, chấm bài | `pages/teacher-dashboard.html` |
| **Quản trị viên** | Quản lý toàn bộ lớp học & phân tích toàn hệ thống, phân công giảng viên, quản lý người dùng, duyệt thư viện sâu bệnh | `pages/admin-dashboard.html` |

Đăng ký tự do luôn tạo tài khoản **Sinh viên**; quản trị viên có thể tạo tài khoản với bất kỳ vai trò nào kèm mật khẩu tạm.

> Bốn phương thức truyền đạt kiến thức cốt lõi:
> 1. **Lịch mùa vụ tương tác** — chọn cây trồng, kéo–thả giai đoạn canh tác trên lịch 12 tháng.
> 2. **Nhật ký cây trồng** — sinh viên ghi lại hoạt động chăm sóc theo từng ngày.
> 3. **Chẩn đoán sâu bệnh** — chọn cây + triệu chứng, hệ thống đối chiếu và đề xuất hướng xử lý.
> 4. **Bài tập có lời giải** — bài tập tình huống nhiều bước, chấm điểm tự động kèm giải thích.

---

## 2. Kiến trúc

```
Trình duyệt ──(fetch /api/*, cookie HttpOnly)──► Node.js HTTP server
                                                    ├─ Xác thực: scrypt + JWT HS256, phiên lưu SQLite
                                                    ├─ Người dùng: SQLite (server/data/app.db)
                                                    ├─ Lớp học, thành viên, bài tập, điểm: SQLite
                                                    └─ Tệp tĩnh: HTML/CSS/JS của ứng dụng
```

- **Tài khoản, mật khẩu, phiên đăng nhập** nằm trên máy chủ trung tâm. Mọi người dùng kết nối cùng một máy chủ; không có máy chủ riêng cho từng người.
- **Quản lý lớp học** (lớp, thành viên, bài tập, bài nộp, điểm, nhận xét) lưu trong SQLite và chia sẻ giữa các tài khoản; phân tích học tập được tính trực tiếp từ dữ liệu này, không dùng số liệu giả lập.
- **Dữ liệu học tập cũ** (bài giảng, mùa vụ, nhật ký mẫu, bài tập tình huống…) vẫn lưu trong `localStorage` như đồ án gốc; chức năng cũ giữ nguyên.
- Máy chủ ghi nhận **trạng thái đăng nhập**: bảng `sessions` (thời điểm tạo, hết hạn, hoạt động gần nhất) và `login_events` (mỗi lần đăng nhập thành công/thất bại). Quản trị viên thấy trạng thái “Trực tuyến” nếu phiên hoạt động trong 15 phút gần nhất.

---

## 3. Cấu trúc thư mục

```
agriacademy/
├─ index.html                 # Trang chủ
├─ db.json                    # Dữ liệu mẫu (nguồn seed cho SQLite)
├─ package.json               # npm start, npm run build:static
├─ .github/workflows/pages.yml # Triển khai bản tĩnh lên GitHub Pages
├─ scripts/
│  └─ export-static-db.js     # Xuất snapshot SQLite thành js/data/static-db.js
├─ server/
│  ├─ server.js               # HTTP server: xác thực, quản trị, lớp học & phân tích, tệp tĩnh
│  ├─ db.js                   # SQLite: users, sessions, classes, members, assignments, submissions…
│  ├─ security.js             # scrypt, JWT HS256, sinh token, chính sách mật khẩu
│  └─ data/                   # app.db + jwt.key (tự tạo, không commit)
├─ css/
│  ├─ style.css               # Design system + layout + component chung
│  ├─ modules.css             # Style module nghiệp vụ
│  ├─ analytics.css           # Lớp học, KPI, biểu đồ, bảng xếp hạng, hồ sơ sinh viên
│  ├─ calendar.css            # Lịch mùa vụ
│  ├─ auth.css                # Trang đăng nhập/đăng ký/quên–đặt lại mật khẩu
│  └─ responsive.css          # Điểm ngắt responsive (drawer ≤ 980px)
├─ js/
│  ├─ auth.js                 # Client API xác thực (fetch + cookie), toggle mật khẩu, độ mạnh
│  ├─ auth-pages.js           # Logic 4 trang xác thực
│  ├─ api.js                  # Mock API dữ liệu học tập + cầu nối tài khoản máy chủ
│  ├─ main.js                 # Tiện ích, app shell, bảo vệ trang theo vai trò
│  ├─ charts.js               # Biểu đồ SVG thuần (bar, cột ngang, scatter, line) + tooltip
│  ├─ classes.js              # Client API lớp học, CSV parser, tải xuống báo cáo
│  ├─ static-mode.js          # Adapter API tĩnh cho GitHub Pages (localStorage)
│  ├─ data/seed.js            # Dữ liệu mẫu nhúng sẵn
│  ├─ data/static-db.js       # Snapshot SQLite sinh bởi npm run build:static
│  └─ modules/                # Mỗi trang một module JS
│     ├─ landing.js, visitor.js, dashboard.js, lesson.js,
│     ├─ season-calendar.js, crop-journal.js, pest-diagnose.js,
│     ├─ exercise.js, manage.js, grading.js, admin.js, account.js,
│     ├─ classes.js, class-detail.js, student-profile.js,
│     ├─ crop-sim*.js         # Mô phỏng cây trồng: dữ liệu, vẽ SVG, điều khiển
│     ├─ tomato-*.js          # Vườn ảo – Một vụ cà chua
│     └─ tomato-growth.js     # Mô phỏng sinh trưởng cà chua (video hoạt hình)
├─ assets/tomato/             # 17 video hoạt hình cây cà chua (stages / transitions / drought)
└─ pages/                     # 29 trang chức năng (gồm login, register,
                              #  forgot-password, reset-password, 403…)
```

---

## 4. Cách chạy

### Yêu cầu
- **Node.js ≥ 22.13** (dùng `node:sqlite` ổn định, không cần `npm install` — không có thư viện ngoài).

### Chạy máy chủ
```bash
cd agriacademy
npm start                 # hoặc: node server/server.js
```
Mở **http://localhost:4000/**.

Lần chạy đầu, máy chủ tự tạo `server/data/app.db`, bảng dữ liệu và tạo `jwt.key` (0600), sau đó seed tài khoản từ `db.json`. Mật khẩu seed mặc định là `Agri@123` (đổi bằng biến môi trường `SEED_PASSWORD`).

### Biến môi trường
| Biến | Mặc định | Ý nghĩa |
| --- | --- | --- |
| `PORT` | `4000` | Cổng máy chủ |
| `HOST` | `0.0.0.0` | Địa chỉ lắng nghe (LAN dùng được ngay) |
| `SEED_PASSWORD` | `Agri@123` | Mật khẩu cho tài khoản seed lần đầu |
| `JWT_SECRET` | — | Nếu có, dùng làm khoá ký JWT thay cho `jwt.key` |
| `NODE_ENV` | — | `development`: trả kèm liên kết đặt lại mật khẩu khi quên mật khẩu |
| `COOKIE_SECURE` | — | `1` để bật cờ `Secure` cho cookie (khi chạy sau HTTPS) |

### Tài khoản mẫu
| Vai trò | Email | Tên tài khoản | Mật khẩu |
| --- | --- | --- | --- |
| Quản trị viên | `admin@agri.vn` | `admin` | `Agri@123` |
| Giảng viên | `gv@agri.vn` | `gv` | `Agri@123` |
| Sinh viên | `sv@agri.vn` | `sv` | `Agri@123` |

Tài khoản `sv4@agri.vn` đang bị khóa để minh hoạ trạng thái “Đang khóa”. Có thể đăng nhập bằng **email hoặc tên tài khoản**.

### Đặt lại mật khẩu khi phát triển
Thiết kế đồ án không gửi email thật. Ở chế độ phát triển (`NODE_ENV=development`), trang **Quên mật khẩu** hiển thị liên kết đặt lại kèm token (hết hạn 30 phút, dùng một lần) và máy chủ ghi liên kết ra console. Khi triển khai thật, thay phần này bằng dịch vụ gửi email.

### Bản tĩnh trên GitHub Pages
Kho mã nguồn có sẵn quy trình triển khai tĩnh tại `.github/workflows/pages.yml`. Mỗi lần đẩy lên nhánh `main`, GitHub Actions đóng gói `index.html`, `pages/`, `css/`, `js/` và phát hành tại **https://vietbachtran159.github.io/cse122-agriacademy-team31/**.

Bản tĩnh không chạy Node.js/SQLite. Khi mở từ tên miền `*.github.io` (hoặc thêm `?static=1`), ứng dụng tự bật chế độ demo:

- Dữ liệu ban đầu lấy từ snapshot `js/data/static-db.js`, xuất từ SQLite bằng `npm run build:static`.
- Đăng nhập, lớp học, điểm và bài nộp được mô phỏng trong trình duyệt bằng `js/static-mode.js`; thay đổi chỉ lưu trong `localStorage` của người xem.
- Tài khoản demo dùng chung mật khẩu `Agri@123`: `admin@agri.vn`, `gv@agri.vn`, `sv@agri.vn`.
- Huy hiệu **DEMO TĨNH** ở góc dưới bên trái cho phép đặt lại dữ liệu mẫu. Muốn kiểm thử đầy đủ máy chủ xác thực, chạy `npm start` và mở `http://localhost:4000/`.

---

## 5. Luồng sử dụng

1. Mở trang chủ → **Đăng nhập** hoặc **Đăng ký**. Trang đăng nhập có hiện/ẩn mật khẩu, ghi nhớ đăng nhập (30 ngày), liên kết quên mật khẩu và đăng ký; bố cục responsive cho máy tính, máy tính bảng và điện thoại.
2. Đăng nhập thành công → máy chủ cấp JWT trong cookie `agri_session` (HttpOnly, SameSite=Lax) và ghi nhận phiên; ứng dụng chuyển vào trang tổng quan theo vai trò.
3. **Sinh viên**: Tổng quan → Bài giảng → Lịch mùa vụ → Nhật ký → Chẩn đoán → Bài tập.
4. **Giảng viên**: Tổng quan lớp (kèm biểu đồ so sánh các lớp phụ trách) → **Quản lý lớp học** → chi tiết lớp (phân tích, thành viên, bài tập, chấm điểm) → hồ sơ từng sinh viên → Quản lý bài giảng/cây trồng/bài tập.
5. **Quản trị viên**: Tổng quan hệ thống → **Lớp học** (tất cả lớp, tạo lớp, phân công giảng viên) → chi tiết lớp & phân tích toàn hệ thống → **Người dùng** (thêm, sửa, khóa/mở khóa, xóa, đặt lại mật khẩu tạm) → Duyệt sâu bệnh.
6. **Hồ sơ & Cài đặt**: sửa họ tên, lớp, điện thoại, mã sinh viên (email cố định); đổi mật khẩu (thu hồi các phiên khác); xem thông tin phiên hiện tại; đăng xuất.
7. Mở trang không đúng quyền khi chưa đăng nhập → chuyển tới `login.html?next=…` và quay lại trang đó sau khi đăng nhập; đã đăng nhập nhưng sai vai trò → `pages/403.html`.

---

## 6. Quản lý lớp học & phân tích học tập

### Màn hình
| Trang | Vai trò | Nội dung |
| --- | --- | --- |
| `pages/classes.html` | Giảng viên, Quản trị | Danh sách lớp dạng thẻ: mã lớp, giảng viên, sĩ số, điểm TB, tỷ lệ hoàn thành; tìm kiếm, lọc trạng thái, sắp xếp; tạo/sửa/lưu trữ/xóa lớp; biểu đồ so sánh các lớp |
| `pages/class-detail.html` | Giảng viên, Quản trị | Tổng quan lớp + 6 KPI; biểu đồ điểm, hoàn thành, phân bố điểm, tương quan điểm–tiến độ; bảng xếp hạng; danh sách cần chú ý; hoạt động gần đây; tab Thành viên (thêm/xóa/chuyển lớp, nhập–xuất CSV); tab Bài tập (tạo/sửa/xóa, chấm điểm) |
| `pages/student-profile.html` | Giảng viên, Quản trị; sinh viên xem chính mình | Hồ sơ sinh viên: điểm TB/cao nhất/thấp nhất, tỷ lệ hoàn thành, số bài nộp muộn/thiếu; bảng lịch sử nộp bài; biểu đồ điểm và tiến độ; nhận xét của giảng viên |

### Quy tắc phân tích (tính trực tiếp từ bài nộp thật)
- **Điểm trung bình** chỉ tính bài đã chấm; bài chưa chấm **không bị coi là 0**.
- **Tỷ lệ hoàn thành** = số bài đã nộp (kể cả chờ chấm) / tổng bài tập được giao.
- **Dải hoàn thành**: ≥ 90% · 75–89% · 50–74% · < 50%.
- **Phân bố điểm**: 0–3.9 · 4.0–5.4 · 5.5–6.9 · 7.0–8.4 · 8.5–10.
- **Điểm tổng hợp** (xếp hạng) = điểm TB × 0.7 + (tỷ lệ hoàn thành / 10) × 0.3.
- Lọc theo bài tập và khoảng thời gian; biểu đồ có tooltip tên/MSSV/điểm, bấm để mở hồ sơ sinh viên.
- Bảng xếp hạng của lớp chỉ hiển thị cho giảng viên/quản trị; tùy chọn `showLeaderboard` lưu theo lớp.

### Quyền truy cập
- **Giảng viên** chỉ thấy và thao tác trên lớp mình phụ trách; danh sách lớp tự lọc theo `teacherId`.
- **Quản trị viên** thấy tất cả lớp, được tạo lớp, phân công/đổi giảng viên và xóa lớp.
- **Sinh viên** chỉ xem hồ sơ của chính mình; mọi truy cập lớp/điểm của người khác bị từ chối ở máy chủ (403), không chỉ ẩn giao diện.

### API lớp học
Tất cả yêu cầu cần đăng nhập; `staff` = giảng viên hoặc quản trị.

| Phương thức | Đường dẫn | Quyền | Chức năng |
| --- | --- | --- | --- |
| `GET`/`POST` | `/api/classes` | staff | Liệt kê (lọc theo quyền) / tạo lớp; mã lớp duy nhất |
| `GET`/`PATCH`/`DELETE` | `/api/classes/:id` | staff (xóa: admin) | Chi tiết / sửa / xóa lớp |
| `GET` | `/api/classes/:id/analytics` | staff sở hữu | KPI, biểu đồ, xếp hạng, cảnh báo; lọc `assignment`, `from`, `to`, `sort` |
| `GET`/`POST` | `/api/classes/:id/members` | staff sở hữu | Danh sách / thêm thành viên theo MSSV (duy nhất) |
| `DELETE` | `/api/classes/:id/members/:userId` | staff sở hữu | Xóa khỏi lớp (không xóa tài khoản) |
| `POST` | `/api/classes/:id/members/:userId/move` | staff sở hữu | Chuyển sang lớp khác |
| `POST` | `/api/classes/:id/members/import` | staff sở hữu | Nhập CSV/Excel (tối đa 500 dòng), tự liên kết tài khoản |
| `GET` | `/api/classes/:id/members/export.csv` | staff sở hữu | Xuất danh sách (UTF-8 BOM, mở được Excel) |
| `GET` | `/api/classes/:id/report.csv` | staff sở hữu | Xuất báo cáo điểm & tiến độ từng sinh viên |
| `GET`/`POST` | `/api/classes/:id/assignments` | staff sở hữu | Danh sách / tạo bài tập (hạn nộp YYYY-MM-DD) |
| `PATCH`/`DELETE` | `/api/assignments/:id` | staff sở hữu | Sửa / xóa bài tập |
| `GET` | `/api/assignments/:id/submissions` | staff sở hữu | Bài nộp của bài tập |
| `PATCH` | `/api/submissions/:id/grade` | staff sở hữu | Lưu điểm (0–10) và nhận xét; bỏ trống điểm = chưa chấm |
| `GET` | `/api/students/:id/profile?classId=` | staff hoặc chính sinh viên | Hồ sơ học tập, lịch sử, thống kê |
| `POST` | `/api/students/:id/feedback` | staff | Thêm nhận xét cho sinh viên |
| `GET` | `/api/analytics/classes` | staff | So sánh điểm TB & hoàn thành giữa các lớp |
| `GET` | `/api/staff/teachers` | admin | Danh sách giảng viên để phân công |
| `GET` | `/api/staff/students?q=` | staff | Tìm sinh viên theo tên/MSSV/email khi thêm vào lớp |

---

## 7. API xác thực

Tất cả phản hồi lỗi có dạng `{ "error": { "code", "message", "fields"? } }`.

| Phương thức | Đường dẫn | Quyền | Chức năng |
| --- | --- | --- | --- |
| `POST` | `/api/auth/register` | Công khai | Đăng ký (luôn là sinh viên), tự đăng nhập |
| `POST` | `/api/auth/login` | Công khai | Đăng nhập bằng email/tên tài khoản + mật khẩu |
| `POST` | `/api/auth/logout` | Đã đăng nhập | Thu hồi phiên hiện tại, xóa cookie |
| `GET` | `/api/auth/me` | Đã đăng nhập | Thông tin người dùng + phiên hiện tại |
| `POST` | `/api/auth/forgot-password` | Công khai | Tạo token đặt lại (30 phút, một lần) |
| `POST` | `/api/auth/reset-password` | Công khai | Đặt mật khẩu mới bằng token |
| `GET` | `/api/users` | Đã đăng nhập | Danh bạ người dùng (không có mật khẩu) |
| `PATCH` | `/api/users/me` | Đã đăng nhập | Sửa hồ sơ (không cho đổi email/vai trò/trạng thái) |
| `POST` | `/api/users/me/password` | Đã đăng nhập | Đổi mật khẩu, thu hồi phiên khác |
| `GET`/`POST` | `/api/admin/users` | Quản trị | Liệt kê / tạo tài khoản (kèm vai trò, mật khẩu tạm) |
| `PATCH`/`DELETE` | `/api/admin/users/:id` | Quản trị | Sửa, khóa, đổi vai trò, đặt lại mật khẩu, xóa tài khoản |
| `GET` | `/api/health` | Công khai | Kiểm tra máy chủ |

---

## 8. Bảo mật

- Mật khẩu băm bằng **scrypt** (`scrypt$N$r$p$salt$hash`, N=16384, r=8, p=1, khoá 64 byte), so sánh bằng `timingSafeEqual`.
- JWT **HS256** ký bằng khoá riêng (`server/data/jwt.key`, quyền 0600), chứa `sid` trỏ tới phiên trong SQLite; đăng xuất/khóa/đổi mật khẩu sẽ thu hồi phiên tương ứng.
- Cookie `agri_session`: `HttpOnly`, `SameSite=Lax`, `Path=/`; bật `Secure` khi có HTTPS.
- Token quên mật khẩu chỉ lưu dạng SHA-256, hết hạn sau 30 phút và dùng một lần.
- Giới hạn tần suất đăng nhập/đăng ký/quên mật khẩu theo IP; kiểm tra same-origin cho mọi yêu cầu ghi.
- Máy chủ không phục vụ `server/`, `.git`, tệp ẩn, `*.db`, `*.key`, log và `db.json`.
- Quản trị viên không thể tự khóa/xóa/hạ quyền chính mình; hệ thống luôn giữ ít nhất một quản trị viên hoạt động.

---

## 9. Dữ liệu

| Nhóm | Nơi lưu | Ghi chú |
| --- | --- | --- |
| Tài khoản, phiên, token đặt lại, lịch sử đăng nhập | SQLite `server/data/app.db` | Seed lần đầu từ `db.json` (`users`) |
| Lớp học, thành viên, bài tập, bài nộp, nhận xét | SQLite `server/data/app.db` | Seed 3 lớp mẫu (K67A/K67B/K68A); mã sinh viên duy nhất |
| Bài giảng, cây trồng, mùa vụ, nhật ký, bài tập tình huống, sâu bệnh… | `localStorage` trình duyệt | Nạp từ `db.json`/`js/data/seed.js`; “Khôi phục dữ liệu mẫu” chỉ đặt lại phần này |

Quan hệ chính:
- `classes.teacherId` → `users.id`; `class_members.classId/userId` → `classes/users` (khóa ghép, một sinh viên có thể thuộc nhiều lớp).
- `assignments.classId` → `classes.id`; `submissions.assignmentId/userId` → `assignments/users` (duy nhất theo cặp bài tập–sinh viên); `student_feedback.studentId/authorId` → `users`.
- `users.student_code` có chỉ mục duy nhất (bỏ qua giá trị rỗng) để nhận diện MSSV.
- `seasons.ownerId` → `users.id`, `cropJournals.seasonId/cropId` → `seasons/crops`.
- `submissions.exerciseId` → `exercises.id` (dữ liệu học tập cũ), `notifications.userId` → `users.id`.

### Học liệu giáo trình tích hợp

Toàn bộ 5 giáo trình đã được biên soạn thành 28 bài giảng mới (`l7`–`l34`) và 30 bài tập tình huống (`e4`–`e33`), kèm cây cà phê `c8` và 9 hồ sơ sâu bệnh `p9`–`p17` đang chờ duyệt:

| Chuyên đề | Bài giảng | Nguồn |
| --- | --- | --- |
| Lúa | `l7`–`l11` | Kỹ thuật canh tác lúa |
| Cà chua | `l12`–`l16` | Kỹ thuật trồng và chăm sóc cây cà chua |
| Ngô | `l17`–`l20` | Tài liệu đào tạo nghề kỹ thuật trồng ngô |
| Cà phê tái canh | `l21`–`l26` | Kỹ thuật tái canh cây cà phê |
| Nông nghiệp hữu cơ | `l27`–`l34` | Giáo trình Nông nghiệp hữu cơ |

- Cách sắp xếp mục lục: 28 bài giáo trình được đánh số lại 1–28 (`order` 1–28, `relation: "textbook"`, `sourceId` theo bảng trên) và xếp trước theo từng giáo trình; bài cũ liên quan cùng cây trồng/chủ đề (`l1`, `l2` → Lúa; `l3` → Cà chua; `l5` → Ngô; `l6` → Hữu cơ) gắn `relation: "related"` và nằm ngay sau giáo trình đó; bài ngoài giáo trình (`l4`) gắn `relation: "outside"` và vào mục **Khác**. Logic nhóm nằm ở `js/main.js` (`Agri.groupLessons`, `Agri.orderedLessons`).

- Dữ liệu sinh tự động: `js/data/curriculum.generated.json`; bản sao lưu trước khi gộp: `js/data/seed.backup.js`.
- Mọi số liệu kỹ thuật, trang nguồn, nội dung thiếu và cờ `can_bo_sung` được liệt kê trong [BAO-CAO.md](BAO-CAO.md).
- Nội dung bài giảng mới là văn bản thuần; `js/modules/lesson.js` tự chuyển thành đoạn văn an toàn và ưu tiên bài tập gắn `lessonId`.

---

## 10. Trạng thái giao diện

| Trạng thái | Nơi thể hiện |
| --- | --- |
| **Đang tải** | Nút “Đang đăng nhập…”, skeleton danh sách, “Đang tải…” cho phiên, “Đang tải dữ liệu lớp học…” cho biểu đồ |
| **Rỗng** | Empty state kèm hành động (nhật ký trống, không có tài khoản phù hợp, lớp chưa có thành viên/bài tập…) |
| **Thành công** | Toast xanh, cảnh báo xanh trên trang xác thực |
| **Lỗi** | Toast đỏ + lỗi ngay dưới trường nhập (email trùng, sai mật khẩu…) |
| **Vô hiệu hóa** | Nút bị khóa khi gửi form hoặc chưa đủ điều kiện |
| **Đang chờ** | Badge vàng cho bài nộp / sâu bệnh chờ duyệt |
| **Bị từ chối** | Badge đỏ + lý do từ chối |
| **Hoàn thành** | Badge xanh cho bài đã chấm / mục đã duyệt |
| **Đã hủy / Lưu trữ** | Badge xám cho bản nháp, lớp đã lưu trữ, tài khoản bị khóa |

---

## 11. Kiểm thử nhanh

**Mô phỏng sinh trưởng cà chua** (`pages/visitor-tomato-growth.html`, mở được với mọi vai trò)
- [ ] Bấm "Giai đoạn tiếp" → xem đoạn chuyển tiếp, cây sang giai đoạn sau; "Chạy cả vòng đời" chạy hết 7 giai đoạn.
- [ ] "Ngừng tưới" → cây héo; "Tưới nước" → cây hồi phục; "Để hạn kéo dài" → cây ra hoa còi cọc.

**Tài khoản & phân quyền**
- [ ] Đăng nhập sai mật khẩu → báo lỗi chung “Email/tên tài khoản hoặc mật khẩu không đúng”.
- [ ] Đăng nhập bằng email và bằng tên tài khoản đều được; “Ghi nhớ đăng nhập” kéo dài phiên 30 ngày.
- [ ] Đăng ký trùng email/tên tài khoản → lỗi đúng trường; đăng ký mới tự vào trang sinh viên.
- [ ] Mở trang sinh viên khi chưa đăng nhập → chuyển tới đăng nhập kèm `next`, sau đó quay lại đúng trang.
- [ ] Sinh viên mở trang quản trị/lớp học → `403.html`; quản trị viên mở được mọi trang.
- [ ] Hồ sơ: sửa tên/lớp/điện thoại → tải lại vẫn giữ; email bị khóa.
- [ ] Đổi mật khẩu: sai mật khẩu hiện tại → lỗi tại trường; thành công → mật khẩu cũ hết hiệu lực.
- [ ] Quên mật khẩu → liên kết ở chế độ phát triển → đặt mật khẩu mới → token không dùng lại được.
- [ ] Quản trị: tạo tài khoản (mật khẩu bắt buộc), khóa → đăng nhập bị từ chối, mở khóa → đăng nhập lại được; tự khóa/xóa mình bị chặn.
- [ ] Trang Cài đặt hiển thị thời điểm tạo/hết hạn phiên và nút đăng xuất.
- [ ] Thu nhỏ ≤ 560px: trang đăng nhập chuyển bố cục một cột.

**Lớp học & phân tích**
- [ ] Giảng viên `gv@agri.vn` chỉ thấy 2 lớp phụ trách; quản trị thấy đủ 3 lớp mẫu.
- [ ] Tạo lớp trùng mã → lỗi 409 ngay tại trường Mã lớp; tạo mã mới → lớp xuất hiện với 0 thành viên.
- [ ] Tìm kiếm/lọc trạng thái/sắp xếp lớp hoạt động; lưu trữ và mở lại lớp cập nhật badge.
- [ ] Thêm thành viên theo MSSV trùng trong lớp → báo lỗi; thêm MSSV mới → sĩ số và KPI tăng ngay.
- [ ] Nhập CSV mẫu có dòng trùng/không hợp lệ → xem trước và bảng tổng kết thêm/liên kết/bỏ qua.
- [ ] Xuất CSV danh sách và báo cáo → mở Excel không lỗi font (UTF-8 BOM), đủ cột điểm/hoàn thành.
- [ ] Lọc phân tích theo bài tập và khoảng ngày → KPI, 4 biểu đồ và bảng xếp hạng đổi theo dữ liệu thật.
- [ ] Chấm điểm rồi xóa điểm → bài quay về “chưa chấm”, điểm trung bình bỏ bài đó (không thành 0).
- [ ] Bấm cột/biểu đồ hoặc tên trong bảng → mở hồ sơ sinh viên đúng người; sinh viên chỉ mở được hồ sơ của mình (URL người khác → 403).
- [ ] Thêm nhận xét cho sinh viên → hiển thị trong hồ sơ; sinh viên không thấy form nhận xét.
- [ ] Thu nhỏ cửa sổ ≤ 980px: sidebar thành drawer; bảng/biểu đồ chuyển bố cục một cột ở ≤ 720px.

**Học liệu giáo trình**
- [ ] Trang bài giảng hiển thị đủ 28 bài mới, tiêu đề mục in đậm, xuống dòng đúng.
- [ ] Mục lục bài giảng chia 5 nhóm giáo trình (bài 1–28), mục **Liên quan** nằm sau mỗi giáo trình, mục **Khác** ở cuối; nhãn bài hiển thị “Bài N/28 · Giáo trình …”.
- [ ] Mỗi bài mới có 1 bài tập liên quan đúng `lessonId`; bài cũ vẫn hiển thị bài tập theo cây trồng.
- [ ] Mở `js/data/curriculum.generated.json` thấy đủ nguồn, trang, cờ `can_bo_sung`.
- [ ] Xóa `localStorage` hoặc gọi `AgriAPI.reset()` rồi tải lại: bản ghi mới xuất hiện, bản ghi cũ giữ nguyên.

---

## 12. Ghi chú kỹ thuật

- Frontend không dùng framework/CDN; app shell (`topbar`, `sidebar`, `footer`) render trong `js/main.js`, tự đổi menu theo vai trò.
- Biểu đồ trong `js/charts.js` là **SVG thuần** (bar, cột ngang, scatter, line) có tooltip, hỗ trợ điểm `null`, không thêm thư viện ngoài; mọi số liệu lấy từ API lớp học.
- Phân tích không lưu bảng thống kê riêng: mỗi lần tải/tính lại từ bài nộp hiện tại, nên sửa điểm hay thêm thành viên là số liệu cập nhật ngay.
- CSV dùng UTF-8 BOM + CRLF để mở đúng tiếng Việt trong Excel; bộ đọc CSV trong `js/classes.js` xử lý ô có ngoặc kép, BOM và header tiếng Việt.
- `js/api.js` giữ nguyên API dữ liệu học tập, đồng thời định tuyến các thao tác người dùng sang `/api` máy chủ (cập nhật lạc quan, hoàn tác nếu lỗi).
- Không còn bộ chọn vai trò trải nghiệm hay đăng nhập giả lập; mọi trạng thái đăng nhập đến từ máy chủ.
- Phiên bản tối thiểu của Node được ghi trong `package.json` (`engines`).

---

## 13. Phân công thành viên

| Mã | Họ tên | MSSV | GitHub | Vai trò nhóm |
| --- | --- | --- | --- | --- |
| SV1 | Trần Việt Bách | 2551260989 | `vietbachtran159` | Quản lý kho mã nguồn, dữ liệu, lớp học và Vườn ảo |
| SV2 | Tạ Đình Dương | 2551261017 | `tadinhduong-oss` | Nhóm trưởng · Frontend, mô phỏng cây trồng và demo |
| SV3 | Đỗ Hùng Cường | 2551260996 | `docuong101007-cell` | Hình ảnh bài giảng, giao diện và kiểm thử |

| Thành viên | Phần phụ trách chính |
| --- | --- |
| Trần Việt Bách | Bài giảng, lịch mùa vụ, nhật ký cây trồng, khu vực giảng viên, quản lý lớp học, Vườn ảo cà chua, tích hợp giáo trình |
| Tạ Đình Dương | Điều phối nhóm, mô phỏng cây trồng, chẩn đoán sâu bệnh, trang khách, khu vực quản trị, trang chính sách |
| Đỗ Hùng Cường | 38 ảnh minh họa bài giảng, chấm bài, kiểm thử giao diện |

Chi tiết theo từng hạng mục: [docs/team-assignment.md](docs/team-assignment.md).
