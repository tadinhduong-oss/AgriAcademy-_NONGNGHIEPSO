# BÁO CÁO TÍCH HỢP GIÁO TRÌNH VÀO AGRIACADEMY

Ngày thực hiện: 10/12/2026
Phạm vi: toàn bộ 5 tệp giáo trình được cung cấp, đưa vào ứng dụng web tĩnh AgriAcademy.

## 1. Kết quả tổng quan

| Hạng mục | Số lượng |
|---|---|
| Bài giảng mới | 28 (l7–l34) |
| Bài tập tình huống mới | 30 (e4–e33) |
| Tổng số bước bài tập | 119 |
| Cây trồng mới | 1 (c8 – Cà phê vối) |
| Sâu bệnh mới | 9 (p9–p17, trạng thái `pending`) |
| Tệp dữ liệu sinh tự động | `js/data/curriculum.generated.json` |
| Bản sao lưu trước khi gộp | `js/data/seed.backup.js` |

Tổng dữ liệu sau khi gộp: 8 cây trồng, 34 bài giảng, 17 sâu bệnh, 33 bài tập. Toàn bộ bản ghi cũ (c1–c7, l1–l6, p1–p8, e1–e3) được giữ nguyên, không sửa nội dung và không đổi ID.

## 2. Quy ước nguồn và số trang

- Số trang trong bài giảng và báo cáo này tính theo **thứ tự trang của tệp PDF** (1, 2, 3…), không phải số in ở chân trang.
- Riêng tài liệu **Kỹ thuật tái canh cây cà phê**, số in ở chân trang nhỏ hơn số trang PDF 2 đơn vị (trang PDF 8 = trang in 6). Báo cáo dùng số trang PDF để người đọc mở đúng vị trí.
- Mọi số liệu kỹ thuật dưới đây đều lấy từ giáo trình. Không có số liệu nào được suy đoán hoặc bịa đặt.
- Nội dung bài giảng là văn bản thuần (không HTML, không script). Giao diện tự chuyển xuống dòng và in đậm tiêu đề mục.

## 3. Danh mục bài giảng mới

| ID | Bài giảng | Nguồn | Trang | can_bo_sung |
|---|---|---|---|---|
| l7 | Thời vụ và kỹ thuật làm đất trồng lúa | Kỹ thuật canh tác lúa | 1–2 | false |
| l8 | Gieo sạ, cấy và kỹ thuật làm mạ | Kỹ thuật canh tác lúa | 2–5 | false |
| l9 | Làm cỏ, khử lẫn và quản lý nước ruộng lúa | Kỹ thuật canh tác lúa | 5–6, 10–11 | false |
| l10 | Bón phân cho lúa cấy và lúa sạ | Kỹ thuật canh tác lúa | 6–9 | false |
| l11 | Phun thuốc BVTV, thu hoạch và bảo quản lúa | Kỹ thuật canh tác lúa | 11–12 | false |
| l12 | Điều kiện ngoại cảnh và thời vụ trồng cà chua | Kỹ thuật trồng và chăm sóc cây cà chua | 1–2 | false |
| l13 | Chuẩn bị cây giống và kỹ thuật trồng cà chua | Kỹ thuật trồng và chăm sóc cây cà chua | 1–2 | false |
| l14 | Bón phân và tưới nước cho cà chua | Kỹ thuật trồng và chăm sóc cây cà chua | 2–3 | false |
| l15 | Làm giàn, tỉa nhánh và rung hoa cho cà chua | Kỹ thuật trồng và chăm sóc cây cà chua | 3–4 | false |
| l16 | Phòng trừ sâu bệnh và thu hoạch cà chua | Kỹ thuật trồng và chăm sóc cây cà chua | 4–6 | false |
| l17 | Đặc điểm cây ngô và yêu cầu sinh thái | Tài liệu đào tạo nghề kỹ thuật trồng ngô | 4–13 | false |
| l18 | Giống ngô, chọn đất và làm đất | Tài liệu đào tạo nghề kỹ thuật trồng ngô | 14–25 | false |
| l19 | Thời vụ, mật độ, gieo trồng và bón phân cho ngô | Tài liệu đào tạo nghề kỹ thuật trồng ngô | 23–29, 35 | false |
| l20 | Tưới nước, làm cỏ, rút cờ và thụ phấn bổ sung cho ngô | Tài liệu đào tạo nghề kỹ thuật trồng ngô | 29–37 | false |
| l21 | Điều kiện vườn, làm đất và luân canh khi tái canh cà phê | Kỹ thuật tái canh cây cà phê | 8–11 | false |
| l22 | Chuẩn bị cây giống và trồng cà phê tái canh | Kỹ thuật tái canh cây cà phê | 11–14 | false |
| l23 | Cây chắn gió, cây che bóng và chăm sóc vườn cà phê | Kỹ thuật tái canh cây cà phê | 13–16 | false |
| l24 | Tưới nước, bón phân và tạo hình cà phê | Kỹ thuật tái canh cây cà phê | 16–23 | false |
| l25 | Sâu hại cà phê và biện pháp phòng trừ | Kỹ thuật tái canh cây cà phê | 24–26 | false |
| l26 | Bệnh hại cà phê và quy trình xử lý | Kỹ thuật tái canh cây cà phê | 26–29 | false |
| l27 | Nông nghiệp hữu cơ: khái niệm, nguyên tắc và lịch sử | Giáo trình Nông nghiệp hữu cơ | 9–24 | false |
| l28 | Đất và độ phì trong nông nghiệp hữu cơ | Giáo trình Nông nghiệp hữu cơ | 25–37 | false |
| l29 | Phân bón và chế phẩm hữu cơ | Giáo trình Nông nghiệp hữu cơ | 38–53 | false |
| l30 | Luân canh, xen canh và chế biến nông sản hữu cơ | Giáo trình Nông nghiệp hữu cơ | 54–60 | false |
| l31 | Kỹ thuật canh tác chè hữu cơ | Giáo trình Nông nghiệp hữu cơ | 60–65 | false |
| l32 | Sản xuất rau hữu cơ | Giáo trình Nông nghiệp hữu cơ | 66–69 | true |
| l33 | Quản lý dịch hại tổng hợp (IPM) trong hữu cơ | Giáo trình Nông nghiệp hữu cơ | 69–82 | false |
| l34 | Tiêu chuẩn VietGAP cho chè và rau quả hữu cơ | Giáo trình Nông nghiệp hữu cơ | 83–94 | false |

## 4. Danh mục bài tập mới

| ID | Bài tập | Bài giảng | Cây | Số bước |
|---|---|---|---|---|
| e4 | Chọn vụ và làm đất cho ruộng lúa mới | l7 | c1 | 4 |
| e5 | Gieo sạ và cấy đúng mật độ | l8 | c1 | 4 |
| e6 | Điều tiết nước và làm cỏ ruộng lúa | l9 | c1 | 4 |
| e7 | Lập kế hoạch bón phân cho lúa cấy | l10 | c1 | 4 |
| e8 | Quyết định thời điểm thu hoạch và bảo quản thóc | l11 | c1 | 4 |
| e9 | Ruộng sạ non bị ngập sau mưa | l9 | c1 | 3 |
| e10 | Chọn vùng và thời vụ trồng cà chua | l12 | c3 | 4 |
| e11 | Xử lý hạt và trồng cà chua đúng mật độ | l13 | c3 | 4 |
| e12 | Tính phân và nước cho 1 ha cà chua | l14 | c3 | 4 |
| e13 | Tạo hình và rung hoa cho cà chua thân cao | l15 | c3 | 4 |
| e14 | Xử lý sâu bệnh và thu hoạch cà chua | l16 | c3 | 4 |
| e15 | Theo dõi các giai đoạn sinh trưởng của ngô | l17 | c2 | 4 |
| e16 | Chọn giống và chuẩn bị đất trồng ngô | l18 | c2 | 4 |
| e17 | Tính mật độ và chia phân cho ngô | l19 | c2 | 4 |
| e18 | Quản lý nước và rút cờ cho ngô | l20 | c2 | 4 |
| e19 | Quyết định tái canh vườn cà phê già cỗi | l21 | c8 | 4 |
| e20 | Trồng cây cà phê giống xuống hố | l22 | c8 | 4 |
| e21 | Thiết kế đai chắn gió và cây che bóng | l23 | c8 | 4 |
| e22 | Lên lịch tưới và tính phân cho cà phê kinh doanh | l24 | c8 | 4 |
| e23 | Nhận diện sâu hại cà phê | l25 | c8 | 4 |
| e24 | Xử lý bệnh gỉ sắt và vàng lá thối rễ | l26 | c8 | 4 |
| e25 | Tạo hình cà phê sau thu hoạch | l24 | c8 | 4 |
| e26 | Hiểu đúng về nông nghiệp hữu cơ | l27 | c1 | 4 |
| e27 | Đánh giá sức khỏe đất hữu cơ | l28 | c1 | 4 |
| e28 | Ủ compost và sử dụng vôi đúng cách | l29 | c1 | 4 |
| e29 | Thiết kế luân canh, xen canh hữu cơ | l30 | c1 | 4 |
| e30 | Bón phân và thu hái chè hữu cơ | l31 | c6 | 4 |
| e31 | Sản xuất rau hữu cơ an toàn | l32 | c4 | 4 |
| e32 | Áp dụng IPM trong vườn hữu cơ | l33 | c1 | 4 |
| e33 | Đối chiếu tiêu chuẩn VietGAP | l34 | c1 | 3 |

## 5. Cây trồng và sâu bệnh mới

### 5.1. Cây trồng c8 – Cà phê vối

- Tên khoa học: *Coffea canephora*.
- Vùng: Tây Nguyên; thời vụ trồng đầu mùa mưa, tháng 5–8.
- `status`: `approved`.
- `can_bo_sung`: **true** vì tài liệu nguồn không có thu hoạch, sơ chế, bảo quản.
- Quy trình chăm sóc 5 bước lấy từ các trang 8–23 của tài liệu cà phê.

### 5.2. Sâu bệnh p9–p17

Tất cả đều gắn `cropId: "c8"` và `status: "pending"` để chờ duyệt, đúng quy định “sâu bệnh mới đánh dấu chờ duyệt nếu schema có status”.

| ID | Tên | Trang |
|---|---|---|
| p9 | Rệp vảy xanh và rệp vảy nâu | 24 |
| p10 | Rệp sáp hại quả | 25 |
| p11 | Rệp sáp hại rễ | 25 |
| p12 | Mọt đục quả cà phê | 25 |
| p13 | Mọt đục cành | 26 |
| p14 | Ve sầu | 26 |
| p15 | Bệnh gỉ sắt cà phê | 26 |
| p16 | Bệnh thán thư cà phê | 27 |
| p17 | Bệnh vàng lá thối rễ cà phê | 29 |

## 6. Nội dung thiếu và cờ `can_bo_sung`

| Đối tượng | Nội dung thiếu | Xử lý |
|---|---|---|
| c8 Cà phê vối | Thu hoạch, sơ chế, bảo quản | Gắn `can_bo_sung: true`, ghi rõ trong `missing`; bài giảng không có mục thu hoạch |
| l17–l20 Ngô | Chương thu hoạch, sơ chế, bảo quản và sâu bệnh | Tài liệu kết thúc ở trang 37; không tạo nội dung suy đoán |
| l21–l26 Cà phê | Thu hoạch, sơ chế, bảo quản | Tài liệu chỉ đến phòng trừ bệnh hại trang 29 |
| l32 Rau hữu cơ | Kỹ thuật riêng từng loại rau | Chỉ dùng nguyên tắc chung theo Quyết định 106 |
| p9–p17 | Duyệt chuyên môn | Để `status: "pending"` |

Các trang trắng đã bỏ qua: lúa trang 13, cà chua trang 7, ngô trang 38. Ngoài ra mục lục cà phê ở trang 30–33 không dùng làm nội dung bài giảng.

## 7. Toàn bộ số liệu kỹ thuật và nguồn trang

### 7.1. Kỹ thuật canh tác lúa

| Nội dung | Số liệu | Trang |
|---|---|---|
| Vùng sản xuất chính | Đồng bằng sông Hồng + Đồng bằng sông Cửu Long: 2/3 diện tích, 70% sản lượng | 1 |
| Thời vụ | Bắc: Đông Xuân, Mùa; Nam/Trung thêm Hè Thu, có nơi Thu Đông | 1 |
| Làm đất Hè Thu | Cày sâu 15–20 cm, phơi ải 1 tháng | 1–2 |
| Cơ giới làm đất | Máy kéo >50 HP; 20–35 HP; máy xới tay 12–15 HP; trục bùn tự hành/phay lồng 6–12 HP | 2 |
| Sạ hàng | 100–120 kg/ha; hàng cách hàng 20 cm; hạt đầy 2/3 trống | 2 |
| Sạ lan | 120–150 kg/ha | 2 |
| Cấy | 30 kg giống/ha; 2 dảnh/bụi; 20 x 12–13 cm; 35–45 bụi/m² | 3 |
| Bón lót mạ sân | 3 tạ phân chuồng ủ mục + 15–20 kg super lân hoặc 25 kg NPK 6-11-2 cho sào 360 m² | 3 |
| Luống mạ | Rộng 1,2–1,4 m; bùn dày 2–2,5 cm | 3–4 |
| Lượng hạt gieo mạ | 1 kg thóc: 6–7 m² (lúa lai), 4–5 m² (lúa thuần) | 4 |
| Mạ sân | Mở nilon khi mạ 2,5–3 lá và nhiệt độ >18 °C; cấy khi 15–18 ngày | 4 |
| Mạ khay | Đất sàng 6–8 mm; dày 20 cm; 150–200 g giống/khay; tối thiểu 1 lít nước/khay; dưới 15 °C mạ kém | 4 |
| Tiêu chuẩn mạ | 3–3,2 lá thật; cao 10–20 cm; rễ dày 2,7–3 cm | 5 |
| Làm cỏ | 10–15 ngày; 30–35 ngày; lúa trỗ 30–50%; trước thu hoạch | 5–6 |
| Công thức phân lúa cấy | 100 N – 60 P₂O₅ – 90 K₂O; tương đương 200–220 kg urê + 350 kg lân nung chảy + 180 kg KCl/ha | 6–7 |
| Bón lót phân đơn | Phân hữu cơ + 350 kg super lân + 30 kg urê/ha | 7 |
| Thúc lần 1 | 60 kg urê + 30 kg KCl/ha (7–10 ngày) | 7 |
| Thúc lần 2 | 90 kg urê + 60 kg KCl/ha (18–20 ngày) | 7 |
| Thúc lần 3 | 90 kg KCl + 30–40 kg urê/ha (đón đòng) | 7 |
| Bón lót NPK | Phân hữu cơ + 180–200 kg super lân/ha | 7 |
| Thúc NPK lần 1 | 160 kg NPK 20-10-10 hoặc 200 kg NPK 16-16-8/ha | 7 |
| Thúc NPK lần 2 | 220 kg NPK 20-10-10 hoặc 220 kg NPK 16-16-8/ha | 7 |
| Thúc NPK lần 3 | 50 kg urê + 90 kg KCl/ha | 7 |
| Bảng so màu lá | 22–25 ngày và 42–45 ngày sau sạ; giống 95–100 ngày | 9 |
| Nước lúa cấy 0–7 ngày | Khô mặt 3 ngày; ngày 4 cho nước láng 1 ngày rồi rút | 10 |
| Nước lúa cấy 7–42 ngày | 3–5 cm; thay nước 2–3 lần, mỗi lần cạn 2–3 ngày | 10 |
| Nước lúa cấy 42–65 ngày | 3–5 cm | 10 |
| Nước lúa cấy 65–95 ngày | 5–10 cm; tháo cạn 7–10 ngày trước thu hoạch | 10 |
| Nước lúa sạ | Sofit 300EC 1–3 ngày sau sạ; ngày 10 mực 1–3 cm; 3–5 cm đến chồi tối đa; rút 1 tuần; 3–5 cm khi bón phân | 10 |
| Thu hoạch | Sau trỗ 28–32 ngày hoặc 85–90% hạt chín vàng | 12 |
| Sấy, bảo quản | Đông Xuân phơi 2–3 ngày; Hè Thu dùng STĐ-1000, sấy tĩnh vỉ ngang, SLQ-2000; ẩm 13–14% (<3 tháng), <13% (>3 tháng) | 12 |

### 7.2. Kỹ thuật trồng và chăm sóc cây cà chua

| Nội dung | Số liệu | Trang |
|---|---|---|
| Nhiệt độ | 15–35 °C; thích hợp 22–24 °C; ngày 20–24 °C, đêm 13–15 °C | 1 |
| Ánh sáng | 4.000–10.000 lux; 9–10 giờ/ngày | 1 |
| Ẩm độ không khí | Thích hợp 45–55%; trên 65% dễ bệnh | 1 |
| Đất | Thịt nhẹ, cát pha, tơi xốp; pH 6,0–6,5 | 1 |
| Thời vụ | Đông Xuân sớm tháng 7–8; chính vụ tháng 9–trung tuần 10; muộn cuối 10–11; Xuân trung tuần tháng Giêng | 1 |
| Xử lý hạt | Nước/thuốc tím loãng 40–50 °C, 3–6 giờ; ủ 28–30 °C, 3–4 ngày nảy mầm | 1 |
| Cây giống | 12–15 cm; 5–6 lá thật; cổ rễ 2,5–3,5 mm; 25–30 ngày | 1–2 |
| Đất trồng | Tầng canh tác 20–30 cm; phơi 7–10 ngày | 2 |
| Mật độ hàng đôi | 70 x 50 cm; 27.000–30.000 cây/ha | 2 |
| Mật độ hàng đơn | 50–60 cm; 18.000–20.000 cây/ha | 2 |
| Phân hữu cơ | 40 tấn/ha | 2 |
| Vôi, borat, canxi bo | Vôi 1–1,5 tấn; borat 5 kg; canxi bo 50 kg/ha | 2 |
| Hữu cơ vi sinh, Trichoderma | 1.000 kg; 30–35 kg/ha | 2 |
| Phân hóa học nguyên chất | 240 kg N – 90 kg P₂O₅ – 275 kg K₂O/ha | 2 |
| Quy đổi cách 1 | Urê 522 kg; super lân 562,5 kg; kali 458 kg/ha | 3 |
| Quy đổi cách 2 | NPK 15-5-20 1.375 kg; urê 73 kg; super lân 133 kg/ha | 3 |
| Tưới nước | Hồi xanh 1–2 lần/ngày; ẩm đất 60–70%; ra hoa 70–80% | 3 |
| Làm giàn | Sau trồng 35–40 ngày; giàn chữ A | 4 |
| Tỉa nhánh | 1 thân chính + 1 nhánh sát chùm hoa thứ nhất; cành cấp 1 để 2 nhánh | 4 |
| Tỉa quả, lá | 4–6 quả/chùm; tỉa 3–5 lá gốc khi cây 19–20 lá | 4 |
| Rung hoa | 8 giờ 30–10 giờ 30 hằng ngày | 4 |
| Thuốc sâu | Mopride 500WP, Nopara 35NDG, Oncol 25WP (bọ phấn, rầy mềm) | 5 |
| Thuốc bệnh | Ridomil 72WP, Curzate M.1.8 (sương mai, thối gốc) | 5 |
| Xử lý tuyến trùng | Trichoderma Bacillus + EM Root + EM HLC trước trồng 1 ngày | 5 |
| Ngừng thuốc | 5 ngày trước thu hoạch | 5 |
| Thu hoạch | 2–3 tháng sau gieo; vỏ căng bóng, chuyển đỏ/vàng/đen | 6 |

### 7.3. Tài liệu đào tạo nghề kỹ thuật trồng ngô

| Nội dung | Số liệu | Trang |
|---|---|---|
| Ẩm đất nảy mầm | 60–70% độ ẩm tương đối | 8 |
| Ẩm đất phân hóa hoa | 70–75% độ ẩm tối đa đồng ruộng | 10 |
| Ẩm đất nở hoa | 75–80% | 11 |
| Độ ẩm hạt bảo quản | 13–15% (ngô tẻ) | 11 |
| Giống | LVN10, LVN4, LVN99, VN2, LVN145, LVN885, LVN14, LVN37, VN6, LVN9, nếp lai số 1, NK54 | 14–21 |
| Cày đất | Máy 15–18 cm; công nông/trâu bò 10–12 cm | 22–23 |
| Luống đất trũng | Rộng 1–1,1 m; cao 30–40 cm; rãnh 0,3–0,4 m | 25 |
| Phân hữu cơ | 8–10 tấn/ha (hoặc hữu cơ vi sinh 2 tấn/ha) | 25 |
| Phân khoáng theo bảng | Urê 300–360 kg; lân Lâm Thao 300–400 kg; K₂SO₄ 140–160 kg/ha | 25 |
| Tỷ lệ bón lót | 70% lượng phân | 25 |
| Thời vụ Quảng Trị | Đông Xuân 15/12–20/1; Hè Thu 21/5–5/6; Thu Đông 15/8–10/9; vùng cao 15/4–5/5 | 26 |
| Mật độ | 47.000 cây/ha (2.350 cây/sào 500 m²); 70 x 30–35 cm | 26 |
| Lượng giống | 15–20 kg/ha; 25–30 kg/ha nếu nảy mầm 95% | 26 |
| Tổng dinh dưỡng | 8–10 tấn phân chuồng; 120–150 kg N; 60–90 kg P₂O₅; 30–60 kg K₂O/ha | 26 |
| Ngâm hạt | 10–12 giờ; ngô đường/ngô hạt nhũ bột 4–5 giờ | 27 |
| Gieo hạt | Sâu 3–7 cm; đất khô 20 x 30 cm | 27 |
| Trồng dặm | Trong 5–7 ngày; cây con ≤10 ngày | 28 |
| Làm cỏ | Lần 1 khi 3–5 lá; lần 2 khi 9–10 lá | 29 |
| Tổng nước | Khoảng 220 lít/cây/vụ | 30 |
| Nước 7–9 lá–trổ cờ | 35–40 m³/ha/ngày; ẩm 70–75%; 21% tổng nước | 31 |
| Nước nở hoa | Ẩm 75–80%; 24–28% tổng nước | 31 |
| Nước nở hoa–chín sữa | 20–24% tổng nước | 31 |
| Nước giai đoạn chín | Ẩm 60–70%; 17–18% tổng nước | 32 |
| Bón thúc | 6–7 lá: 1/3 N + 1/2 K; 9–10 lá: 1/3 N + 1/2 K | 35 |
| Rút cờ | Tăng năng suất 10–20%; rút 20–30% cây khi cờ 5–7 cm | 36 |
| Thụ phấn bổ sung | 8–10 giờ sáng; 2 lần cách 2–3 ngày | 37 |

### 7.4. Kỹ thuật tái canh cây cà phê

| Nội dung | Số liệu | Trang |
|---|---|---|
| Tiêu chí tái canh | Vườn >20 năm; năng suất nhiều năm <2,0 tấn nhân/ha; không thể phục hồi | 8 |
| Tỷ lệ cuốn chiếu | 30–50% diện tích/năm | 8 |
| Làm đất | Cày 2 lần sâu 30–40 cm; phơi 1,5–2 tháng; bừa 20–30 cm | 8–9 |
| Vôi | 1.000 kg/ha | 9 |
| Luân canh theo tuyến trùng | <250 con: tái canh ngay; 250–350: 1 năm; 350–450: 2 năm; >450: ≥3 năm (mẫu 100 g đất hoặc 5 g rễ) | 9 |
| Giống | TR4–TR9, TR11–TR13, TRS1 | 11 |
| Cây thực sinh | 6–8 tháng; 25–30 cm; 5–6 cặp lá; gốc 3–4 mm; bầu 13–14 x 23–24 cm | 11 |
| Cây ghép | 10–12 hoặc 18–20 tháng; chồi >10 cm; bầu ≥15 x 25 cm (cây lớn 20 x 30 cm); 3–5 cặp cành; huấn luyện sáng 10–15 ngày | 11–12 |
| Hố trồng | 80 x 80 x 80 cm; 3 x 3 m; 1.111 cây/ha; đào trước ≥1 tháng | 12 |
| Xử lý tuyến trùng | Trước trồng 15 ngày: Clinoptilolite, Ethoprophos, Carbosulfan, Benfuracarb hoặc Trichoderma, Bacillus, Paecilomyces, Streptomyces | 13 |
| Bón lót | 15–20 kg phân chuồng + 0,5 kg lân nung chảy + 1 kg vôi/hố; hoặc 10 kg phân chuồng + 3 kg hữu cơ vi sinh + 0,5 kg lân + 1 kg vôi | 13 |
| Thời vụ trồng | Tháng 5–8; kết thúc trước mùa khô 1,5–2 tháng | 13 |
| Chống mối, độ sâu trồng | 5–7 g thuốc/hố; đặt bầu thấp hơn mặt đất 10–15 cm | 13–14 |
| Đai chắn gió | Rộng 6–9 m; lệch 60° so với hướng gió chính; muồng đen 2 x 2 m hoặc 3 hàng keo/bạch đàn 1 x 1–2 m | 14 |
| Che bóng lâu dài | Muồng đen 20 x 20 m; keo dậu, muồng lá nhọn 10 x 10 m; cây ăn quả 12 x 12, 15 x 15, 18 x 18 m | 14–15 |
| Tán che bóng | Cao hơn tán cà phê 0,5–1 m; giảm 30–50% mật độ từ năm 4–5 | 15 |
| Trồng xen | Đậu đỗ, cây phân xanh 3 năm đầu; cách gốc 70 cm | 15 |
| Bồn | Năm đầu đường kính 80–100 cm, sâu 15–20 cm; mở rộng 2–2,5 m | 16 |
| Làm cỏ, tủ gốc | 3–4 lần/năm, rộng ngoài tán 0,5 m; tủ 10–15 cm cuối mùa mưa | 16–17 |
| Độ ẩm tưới | 27% ở tầng 0–30 cm (đất bazan); tưới lần đầu tháng 2 | 17 |
| Lượng nước | 400–500 lít/gốc; chu kỳ 25–30 ngày | 17–18 |
| Định lượng KTCB | 400–500 m³/ha/lần hoặc 200–300 lít/gốc/lần | 18 |
| Định lượng kinh doanh | 500–600 m³/ha/lần hoặc 400–500 lít/gốc/lần | 18 |
| Tưới nhỏ giọt | 2–6 lít/giờ; tiết kiệm 30–50%; phun mưa tiết kiệm 20–30% | 19 |
| Nền năng suất phân bón | 3–4 tấn nhân/ha (bazan); 2,5–3,5 tấn/ha (đất xám) | 19 |
| Tăng phân theo năng suất | Mỗi +1 tấn nhân: +150 kg urê, +100 kg lân nung chảy, +120 kg KCl | 19 |
| Phân chuồng, vi sinh | 15–20 tấn/ha; 4–5 tấn/ha | 21 |
| Rãnh bón | Rộng 20 cm, sâu 15–20 cm | 21 |
| Tạo hình | 1–2 thân chính; bấm ngọn 2–3 lần; hãm ngọn thực sinh 1,2–1,4 m, ghép 1,0–1,1 m; cao cây 1,6–1,7 m; cắt tỉa 2 lần/năm cách 5–6 tháng | 21–22 |
| Rệp vảy | Chlorpyrifos ethyl, Profenofos, Cypermethrin + Profenofos, Imidacloprid, Spirotetramat, Dinotefuran; chỉ phun cây bị hại | 24 |
| Rệp sáp hại rễ | Xử lý khi >100 con/gốc | 25 |
| Mọt đục quả | Bảo quản hạt <13% ẩm | 25 |
| Mọt đục cành | Cắt cách lỗ đục ≥8 cm; chưa có thuốc đặc trị | 26 |
| Ve sầu | >500 lỗ/bồn; Metarhizium anisopliae | 26 |
| Bệnh gỉ sắt | Giống kháng Cartimor, TR4, TR5, TR6, TR9, TR13; Difenoconazole, Propiconazole | 26 |
| Bệnh thán thư | Phun tháng 6–8, 2–3 lần cách 15 ngày | 27 |
| Bệnh tảo đỏ | Phun khi >30% tán bị hại | 27 |
| Bệnh nấm hồng | Validacin 3SC/Tung vali 3SL 2%; Anvil 5SC 0,2% | 28 |
| Bệnh thối nứt thân | Quét vôi 40–60 cm tháng 4–5 | 28 |
| Bệnh vàng lá thối rễ | Tưới 3–4 lít/gốc; 50 g thuốc hạt/hố; trồng dặm sau 45 ngày | 29 |

### 7.5. Giáo trình Nông nghiệp hữu cơ

| Nội dung | Số liệu | Trang |
|---|---|---|
| Nguyên tắc IFOAM | 12 nguyên tắc (1992); 4 trụ cột: sức khỏe, sinh thái, công bằng, cẩn trọng | 16–17 |
| Giảm năng suất chuyển đổi | 20–30% | 18 |
| Mốc lịch sử | Soil Association 1967; EU 2092/91 năm 1991; USDA tháng 10/2002 | 18–19 |
| Thống kê thế giới 2009 | 37,23 triệu ha; 1,8 triệu nông dân; 54,9 triệu USD | 19–22 |
| Việt Nam | >10.000 ha; >2.000 hộ; ADDA | 23 |
| Tiêu chí đất khỏe | 5 tiêu chí; hạt kết 2–3 mm | 27 |
| Sinh vật đất | 80% vi sinh vật, 20% động vật | 28 |
| Mùn | 1 tấn mùn = 50 kg N + 580 kg C; hệ số mùn phân chuồng 0,35 | 31 |
| Bảng 2.1 | Củ cải đường –3,40; khoai tây –2,75; ngô –2,05; lúa mì –1,05; đồng cỏ +1,80; luân canh họ đậu +1,50 tấn/ha | 33 |
| Phân bò tươi | 75% nước; 20% hữu cơ; 0,45% N; 0,11% P; 0,46% K; 0,06% Mg | 42 |
| Tỷ lệ C/N | 20:1 → 10:1 | 42 |
| Ví dụ 50 tấn phân tươi | 5.000 kg C + 250 kg N → 1.750 kg C + 150 kg N | 43 |
| Ủ phân chuồng | 3–4 kg rơm rạ/con/ngày; vệ sinh 10–15 ngày; lớp 40 cm; đống 2 m x 1,5 m | 44 |
| Compost | 1.000 kg xanh + 500–700 kg phân chuồng; ẩm 60%; mảnh 20–30 cm; đống ≥1 m³; lớp 15–20 cm; cao ≤1,5 m; 55–60 °C sau 5–6 ngày; đảo ngày 10 và tháng 1; hoai 2–3 tháng | 45–46 |
| Phân hữu cơ cho chè | 1.000–1.500 kg/sào dày hoặc 400–600 kg/sào; hố 20–25 cm; 2 lần/năm (50% tháng 10–11, 50% tháng 6–7) | 46 |
| Biogro | 1 tấn = 10 tấn phân chuồng; 1 kg = 1 kg urê; tăng năng suất 25–30% | 47 |
| Bokashi EM | 1.000 kg nguyên liệu + 300–400 kg phân chuồng + 30 kg cám + 5 lít mật rỉ hoặc 3 kg đường thốt nốt + 3 lít EM2; ẩm 60% | 47–48 |
| Ngưỡng P, K đất | P 3,5–4,5 mg/100 g; K 6,5–8,5 mg/100 g; không bón P/K/Mg/Ca 3–5 năm đầu | 49–50 |
| Vôi | CaCO₃, không dùng CaO; ≤1,5 tấn/ha cách năm | 50 |
| Luân canh | 12 tiêu chí; không luân canh chè, cây ăn quả lâu năm, lúa nước | 57–58 |
| Chế biến hữu cơ | 14 nguyên tắc | 59–60 |
| Chè hữu cơ | 23 quy định; đai cách ly ≥5 m; chuyển đổi 24 tháng | 61–62 |
| Phân cho chè | 35–40 tấn/ha = 1,5 tấn/sào 360 m²; 50% tháng 11–12, 50% tháng 6–7; vi sinh 2,5–3 tấn/ha; lân nung chảy 2,0–2,5 tấn/ha | 63 |
| Phân bón lá chè | 1 lít + 10–20 lít nước hoặc 0,5 lít/12 lít; 7–10 ngày/lần; ngừng 7–10 ngày trước hái | 63 |
| Tủ gốc, che bóng chè | Tủ 10–15 cm tháng 12–1 và tháng 8; 7–10 cây che bóng/sào | 64 |
| Thu hái chè | 30% búp đạt tiêu chuẩn | 64 |
| Rau hữu cơ | Quyết định 106/2007/QĐ-BNN; luân canh lá–củ–quả–họ đậu; phân ủ 2–3 tháng, 60–70 °C; không dùng phân tươi/nước tiểu; cách ly rau ăn lá 25 ngày, nhóm khác 35 ngày | 66–69 |
| IPM | NPV, Bt/Bti, Beauveria, Metarhizium, Nomuraea, Pseudomonas, Trichoderma, Kasumin, Validamycin, allicin; nước nóng <54 °C; kiểm dịch | 69–82 |
| VietGAP | Chè: Quyết định 43/2007/QĐ-BNN; rau an toàn: 106/2007/QĐ-BNN; rau quả: 379/QĐ-BNN-KHCN (11 phần) | 83–94 |

## 8. Thay đổi mã nguồn

| Tệp | Thay đổi |
|---|---|
| `js/data/seed.js` | Chỉ thêm bản ghi mới c8, l7–l34, p9–p17, e4–e33; không sửa/xóa bản ghi cũ |
| `js/data/seed.backup.js` | Bản sao lưu nguyên trạng trước khi gộp |
| `js/data/curriculum.generated.json` | Dữ liệu sinh tự động kèm nguồn, thống kê, cờ thiếu |
| `db.json` | Thêm cùng bộ bản ghi mới, giữ nguyên 6 tài khoản và dữ liệu cũ |
| `js/modules/lesson.js` | Thêm `renderBody()` để hiển thị nội dung văn bản thuần an toàn; lọc bài tập theo `lessonId` (bài cũ vẫn theo `cropId`) |

Không thêm tính năng gọi AI, không có khóa API, không đổi thứ tự nạp script, không refactor mã cũ.

## 9. Kiểm thử

Đã kiểm tra tự động:

- `node --check js/data/seed.js` và `js/modules/lesson.js` không lỗi cú pháp.
- Nạp `seed.js` bằng `vm` để xác nhận: 8 cây trồng, 34 bài giảng, 17 sâu bệnh, 33 bài tập.
- 28 bài giảng có 3–5 mục tiêu, ≥3 ý chính, ≥2 thuật ngữ, nguồn trang, tóm tắt 159–206 từ.
- 30 bài tập có 3–5 bước, đáp án nằm trong phạm vi lựa chọn, có giải thích, `lessonId` tồn tại.
- Không có thẻ HTML/script trong nội dung bài giảng mới.
- ID mới không trùng bất kỳ ID cũ nào.

Kiểm thử thủ công trên web:

1. Chạy máy chủ: `node server/server.js` (hoặc `npm start`), mở `http://localhost:4000`.
2. Đăng nhập sinh viên: `sv@agri.vn` / `Agri@123`.
3. Vào **Bài giảng** → chọn lần lượt các bài l7–l34; kiểm tra danh sách, nội dung, mục tiêu, thuật ngữ, nguồn trang.
4. Mở một bài mới, xem khối **Bài tập liên quan**; bấm vào phải mở đúng bài tập có `lessonId` tương ứng.
5. Đánh dấu “Đã học”, tải lại trang để kiểm tra thanh tiến độ.
6. Vào **Sâu bệnh** bằng tài khoản giảng viên/quản trị để thấy p9–p17 đang chờ duyệt.
7. Chạy thử chế độ tĩnh: mở `index.html` qua máy chủ tĩnh hoặc thêm `?static=1`; đăng nhập demo bằng `sv@agri.vn` / `Agri@123`.

Nếu dữ liệu cũ trong trình duyệt che mất bản ghi mới, xóa localStorage:

```js
localStorage.removeItem("agriacademy.db.v1");
location.reload();
```

Hoặc gọi API có sẵn:

```js
AgriAPI.reset();
```

Sau khi tải lại, `seed.js` sẽ nạp bản ghi mới theo ID. Lưu ý: `AgriAPI.reset()` xóa cả tiến độ học và nhật ký lưu cục bộ; tài khoản trên máy chủ không bị ảnh hưởng.

## 10. Giới hạn và đề xuất bổ sung

- Tài liệu ngô không có thu hoạch, sơ chế, bảo quản và sâu bệnh: cần bổ sung giáo trình khác nếu muốn dạy đủ chu trình.
- Tài liệu cà phê không có thu hoạch, sơ chế, bảo quản: cây c8 đã gắn cờ thiếu.
- Số liệu thống kê hữu cơ là thời điểm 2009; khi giảng dạy nên cập nhật số liệu mới.
- Một số bảng phân bón trong PDF là ảnh, không trích được số liệu; báo cáo chỉ ghi các số đọc được từ văn bản, không tự suy ra.
- Chưa có ảnh minh họa trích từ PDF; bài giảng dùng văn bản thuần theo yêu cầu.
