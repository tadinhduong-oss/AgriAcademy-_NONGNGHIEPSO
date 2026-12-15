/* Sinh tự động từ db.json – dùng khi mở trang bằng file:// */
window.AGRI_SEED = {
  "users": [
    {
      "id": "u1",
      "name": "Nguyễn Văn An",
      "email": "sv@agri.vn",
      "role": "student",
      "class": "Nông nghiệp K67A",
      "phone": "0912 345 678",
      "studentCode": "67AG001",
      "active": true,
      "completedLessons": [
        "l1",
        "l2"
      ],
      "createdAt": "2026-01-08T08:00:00+07:00"
    },
    {
      "id": "u2",
      "name": "Trần Thị Bình",
      "email": "sv2@agri.vn",
      "role": "student",
      "class": "Nông nghiệp K67A",
      "phone": "0987 654 321",
      "studentCode": "67AG002",
      "active": true,
      "completedLessons": [
        "l1"
      ],
      "createdAt": "2026-01-08T08:10:00+07:00"
    },
    {
      "id": "u3",
      "name": "Lê Minh Cường",
      "email": "sv3@agri.vn",
      "role": "student",
      "class": "Nông nghiệp K67A",
      "phone": "0903 111 222",
      "studentCode": "67AG003",
      "active": true,
      "completedLessons": [],
      "createdAt": "2026-01-08T08:20:00+07:00"
    },
    {
      "id": "u4",
      "name": "ThS. Phạm Thu Hà",
      "email": "gv@agri.vn",
      "role": "teacher",
      "class": "Nông nghiệp K67A",
      "phone": "0904 222 333",
      "studentCode": "",
      "active": true,
      "completedLessons": [],
      "createdAt": "2026-01-02T07:30:00+07:00"
    },
    {
      "id": "u5",
      "name": "Trần Quốc Bảo",
      "email": "admin@agri.vn",
      "role": "admin",
      "class": "Phòng đào tạo",
      "phone": "0905 333 444",
      "studentCode": "",
      "active": true,
      "completedLessons": [],
      "createdAt": "2026-01-01T07:00:00+07:00"
    },
    {
      "id": "u6",
      "name": "Hoàng Thị Dung",
      "email": "sv4@agri.vn",
      "role": "student",
      "class": "Nông nghiệp K67B",
      "phone": "",
      "studentCode": "67AG004",
      "active": false,
      "completedLessons": [],
      "createdAt": "2026-02-11T09:00:00+07:00"
    }
  ],
  "crops": [
    {
      "id": "c1",
      "name": "Lúa",
      "scientificName": "Oryza sativa",
      "region": "Đồng bằng sông Hồng",
      "season": "Xuân–Hè",
      "status": "approved",
      "note": "Cây lương thực chủ lực, ưa nước, cần đất phù sa giàu dinh dưỡng.",
      "careStep": [
        {
          "step": 1,
          "title": "Chọn giống",
          "detail": "Chọn giống kháng đạo ôn, ngâm ủ 24–36 giờ trước khi gieo."
        },
        {
          "step": 2,
          "title": "Làm đất",
          "detail": "Cày bừa kỹ, san phẳng mặt ruộng, giữ mực nước 3–5 cm."
        },
        {
          "step": 3,
          "title": "Gieo cấy",
          "detail": "Mạ 15–18 ngày tuổi, cấy 2–3 dảnh/khóm, khoảng cách 20×20 cm."
        },
        {
          "step": 4,
          "title": "Bón phân",
          "detail": "Bón lót trước cấy, bón thúc đẻ nhánh và làm đòng."
        },
        {
          "step": 5,
          "title": "Thu hoạch",
          "detail": "Thu khi 85–90% hạt chín, phơi khô đạt ẩm 14%."
        }
      ]
    },
    {
      "id": "c2",
      "name": "Ngô",
      "scientificName": "Zea mays",
      "region": "Trung du miền núi phía Bắc",
      "season": "Thu–Đông",
      "status": "approved",
      "note": "Cây ngũ cốc quan trọng, thích hợp đất thoát nước tốt.",
      "careStep": [
        {
          "step": 1,
          "title": "Chọn giống",
          "detail": "Giống lai ngắn ngày, hạt đều, tỷ lệ nảy mầm trên 95%."
        },
        {
          "step": 2,
          "title": "Gieo hạt",
          "detail": "Gieo 2–3 hạt/hốc, khoảng cách 70×25 cm, lấp đất 3–4 cm."
        },
        {
          "step": 3,
          "title": "Chăm sóc",
          "detail": "Tỉa định mức 1 cây/hốc, làm cỏ và vun gốc 2 lần."
        },
        {
          "step": 4,
          "title": "Thu hoạch",
          "detail": "Thu khi lá bi bao phủ chuyển vàng, hạt cứng."
        }
      ]
    },
    {
      "id": "c3",
      "name": "Cà chua",
      "scientificName": "Solanum lycopersicum",
      "region": "Đồng bằng sông Hồng",
      "season": "Đông",
      "status": "approved",
      "note": "Cây rau ăn quả, nhạy cảm với độ ẩm và bệnh sương mai.",
      "careStep": [
        {
          "step": 1,
          "title": "Ươm cây con",
          "detail": "Gieo trong bầu, giữ ẩm, cây con 25–30 ngày tuổi."
        },
        {
          "step": 2,
          "title": "Trồng",
          "detail": "Trồng luống cao 25–30 cm, khoảng cách 60×45 cm."
        },
        {
          "step": 3,
          "title": "Làm giàn",
          "detail": "Cắm giàn chữ A, buộc thân bằng dây mềm."
        },
        {
          "step": 4,
          "title": "Tỉa nhánh",
          "detail": "Tỉa nhánh phụ, giữ 1–2 thân chính để tập trung dinh dưỡng."
        },
        {
          "step": 5,
          "title": "Thu hoạch",
          "detail": "Thu quả chín đỏ, cách 2–3 ngày/lứa."
        }
      ]
    },
    {
      "id": "c4",
      "name": "Cải bắp",
      "scientificName": "Brassica oleracea",
      "region": "Lâm Đồng",
      "season": "Đông–Xuân",
      "status": "approved",
      "note": "Rau ăn lá ưa lạnh, sinh trưởng tốt ở 15–22°C.",
      "careStep": [
        {
          "step": 1,
          "title": "Gieo hạt",
          "detail": "Gieo vườn ươm, tỉa cây con khi có 2–3 lá thật."
        },
        {
          "step": 2,
          "title": "Trồng cây con",
          "detail": "Trồng khoảng cách 40×40 cm, tưới đẫm sau trồng."
        },
        {
          "step": 3,
          "title": "Bón phân",
          "detail": "Bón thúc urê pha loãng 2 lần, kết hợp tưới nước."
        },
        {
          "step": 4,
          "title": "Thu hoạch",
          "detail": "Thu khi bắp cuốn chắc, khối lượng 1–1,5 kg/cây."
        }
      ]
    },
    {
      "id": "c5",
      "name": "Cam",
      "scientificName": "Citrus sinensis",
      "region": "Hà Giang",
      "season": "Thu–Đông",
      "status": "approved",
      "note": "Cây ăn quả lâu năm, cần đất tầng dày và thoát nước.",
      "careStep": [
        {
          "step": 1,
          "title": "Chọn giống",
          "detail": "Cây ghép 1–2 năm tuổi, bầu đất khỏe, sạch bệnh."
        },
        {
          "step": 2,
          "title": "Trồng",
          "detail": "Đào hố 60×60×60 cm, bón lót hữu cơ, trồng đầu mùa mưa."
        },
        {
          "step": 3,
          "title": "Tưới nước",
          "detail": "Tưới 20–30 lít/cây/lần, 2–3 lần/tháng mùa khô."
        },
        {
          "step": 4,
          "title": "Tỉa cành",
          "detail": "Tỉa cành khô, cành vượt, tạo tán cân đối."
        },
        {
          "step": 5,
          "title": "Thu hoạch",
          "detail": "Thu khi quả chuyển vàng đều, vỏ mỏng."
        }
      ]
    },
    {
      "id": "c6",
      "name": "Chè",
      "scientificName": "Camellia sinensis",
      "region": "Trung du miền núi phía Bắc",
      "season": "Quanh năm",
      "status": "approved",
      "note": "Cây công nghiệp dài ngày, thích hợp đất đồi chua nhẹ.",
      "careStep": [
        {
          "step": 1,
          "title": "Trồng",
          "detail": "Trồng trên đồi có mương thoát nước, mật độ 1,8 vạn cây/ha."
        },
        {
          "step": 2,
          "title": "Làm cỏ",
          "detail": "Làm cỏ 3–4 lần/năm, vun gốc giữ ẩm."
        },
        {
          "step": 3,
          "title": "Bón phân",
          "detail": "Bón hữu cơ + NPK theo lứa hái, chia 3–4 đợt/năm."
        },
        {
          "step": 4,
          "title": "Hái búp",
          "detail": "Hái 1 tôm 2 lá, chu kỳ 35–45 ngày/lứa."
        }
      ]
    },
    {
      "id": "c7",
      "name": "Dưa hấu",
      "scientificName": "Citrullus lanatus",
      "region": "Đồng bằng sông Cửu Long",
      "season": "Đông–Xuân",
      "status": "approved",
      "note": "Cây thân bò ngắn ngày, cần nắng và đất cát pha.",
      "careStep": [
        {
          "step": 1,
          "title": "Gieo hạt",
          "detail": "Ngâm ủ hạt 8–12 giờ, gieo thẳng hoặc bầu."
        },
        {
          "step": 2,
          "title": "Chăm sóc",
          "detail": "Tỉa nhánh phụ, giữ 2–3 dây chính/dây."
        },
        {
          "step": 3,
          "title": "Thụ phấn",
          "detail": "Thụ phấn bổ sung 6–9 giờ sáng khi hoa nở."
        },
        {
          "step": 4,
          "title": "Thu hoạch",
          "detail": "Thu sau thụ phấn 28–32 ngày, cuống teo."
        }
      ]
    },
    {
      "id": "c8",
      "name": "Cà phê vối",
      "scientificName": "Coffea canephora",
      "region": "Tây Nguyên",
      "season": "Trồng đầu mùa mưa (tháng 5–8)",
      "status": "approved",
      "note": "Tái canh vườn cà phê già cỗi: cày sâu, xử lý tuyến trùng, dùng giống ghép kháng bệnh và cây che bóng.",
      "can_bo_sung": true,
      "missing": [
        "Thu hoạch, sơ chế và bảo quản cà phê không có trong tài liệu nguồn."
      ],
      "careStep": [
        {
          "step": 1,
          "title": "Chọn giống",
          "detail": "Dùng TR4–TR9, TR11–TR13 hoặc TRS1. Cây thực sinh 6–8 tháng, cao 25–30 cm, 5–6 cặp lá; cây ghép 10–12 hoặc 18–20 tháng, chồi ghép trên 10 cm."
        },
        {
          "step": 2,
          "title": "Làm đất và hố trồng",
          "detail": "Cày 2 lần sâu 30–40 cm, phơi 1,5–2 tháng, bừa 20–30 cm, bón 1.000 kg vôi/ha. Hố 80 x 80 x 80 cm, khoảng cách 3 x 3 m (1.111 cây/ha)."
        },
        {
          "step": 3,
          "title": "Trồng",
          "detail": "Xử lý tuyến trùng trước trồng 15 ngày; bón lót 15–20 kg phân chuồng + 0,5 kg lân nung chảy + 1 kg vôi/hố. Trồng tháng 5–8, đặt bầu thấp hơn mặt đất 10–15 cm, dùng 5–7 g thuốc chống mối/hố."
        },
        {
          "step": 4,
          "title": "Chăm sóc",
          "detail": "Trồng đai chắn gió 6–9 m và cây che bóng; tưới khi độ ẩm tầng 0–30 cm khoảng 27%, 400–500 lít/gốc, chu kỳ 25–30 ngày; bón phân theo năng suất và hãm ngọn giữ cây cao 1,6–1,7 m."
        },
        {
          "step": 5,
          "title": "Thu hoạch",
          "detail": "Tài liệu nguồn không trình bày thu hoạch, sơ chế và bảo quản cà phê. Cần bổ sung."
        }
      ]
    }
  ],
  "seasons": [
    {
      "id": "s1",
      "cropId": "c1",
      "region": "Đồng bằng sông Hồng",
      "start": "2026-01-20",
      "ownerId": "u1",
      "phases": [
        {
          "phase": "gieo",
          "from": "2026-01-20",
          "to": "2026-02-01"
        },
        {
          "phase": "cham-soc",
          "from": "2026-02-16",
          "to": "2026-04-30"
        },
        {
          "phase": "bon-phan",
          "from": "2026-03-01",
          "to": "2026-03-20"
        },
        {
          "phase": "thu-hoach",
          "from": "2026-05-20",
          "to": "2026-06-10"
        }
      ]
    },
    {
      "id": "s2",
      "cropId": "c2",
      "region": "Trung du miền núi phía Bắc",
      "start": "2026-06-05",
      "ownerId": "u1",
      "phases": [
        {
          "phase": "gieo",
          "from": "2026-06-05",
          "to": "2026-06-15"
        },
        {
          "phase": "cham-soc",
          "from": "2026-06-16",
          "to": "2026-08-20"
        },
        {
          "phase": "bon-phan",
          "from": "2026-07-01",
          "to": "2026-07-20"
        },
        {
          "phase": "thu-hoach",
          "from": "2026-09-10",
          "to": "2026-09-28"
        }
      ]
    },
    {
      "id": "s3",
      "cropId": "c3",
      "region": "Đồng bằng sông Hồng",
      "start": "2026-09-10",
      "ownerId": "u2",
      "phases": [
        {
          "phase": "gieo",
          "from": "2026-09-10",
          "to": "2026-09-25"
        },
        {
          "phase": "cham-soc",
          "from": "2026-10-05",
          "to": "2026-12-10"
        },
        {
          "phase": "bon-phan",
          "from": "2026-10-20",
          "to": "2026-11-10"
        },
        {
          "phase": "thu-hoach",
          "from": "2026-12-15",
          "to": "2026-12-28"
        }
      ]
    },
    {
      "id": "s4",
      "cropId": "c4",
      "region": "Lâm Đồng",
      "start": "2026-08-01",
      "ownerId": "u1",
      "phases": [
        {
          "phase": "gieo",
          "from": "2026-08-01",
          "to": "2026-08-12"
        },
        {
          "phase": "cham-soc",
          "from": "2026-08-20",
          "to": "2026-10-20"
        },
        {
          "phase": "bon-phan",
          "from": "2026-09-01",
          "to": "2026-09-18"
        },
        {
          "phase": "thu-hoach",
          "from": "2026-11-01",
          "to": "2026-11-20"
        }
      ]
    },
    {
      "id": "s5",
      "cropId": "c5",
      "region": "Hà Giang",
      "start": "2026-02-15",
      "ownerId": "u2",
      "phases": [
        {
          "phase": "gieo",
          "from": "2026-02-15",
          "to": "2026-03-05"
        },
        {
          "phase": "cham-soc",
          "from": "2026-03-10",
          "to": "2026-10-30"
        },
        {
          "phase": "bon-phan",
          "from": "2026-04-01",
          "to": "2026-05-01"
        },
        {
          "phase": "thu-hoach",
          "from": "2026-11-10",
          "to": "2026-12-05"
        }
      ]
    },
    {
      "id": "s6",
      "cropId": "c6",
      "region": "Trung du miền núi phía Bắc",
      "start": "2026-02-01",
      "ownerId": null,
      "phases": [
        {
          "phase": "cay",
          "from": "2026-02-01",
          "to": "2026-03-10"
        },
        {
          "phase": "cham-soc",
          "from": "2026-03-11",
          "to": "2026-10-30"
        },
        {
          "phase": "bon-phan",
          "from": "2026-04-01",
          "to": "2026-04-25"
        },
        {
          "phase": "thu-hoach",
          "from": "2026-03-20",
          "to": "2026-11-20"
        }
      ]
    },
    {
      "id": "s7",
      "cropId": "c7",
      "region": "Đồng bằng sông Cửu Long",
      "start": "2026-11-15",
      "ownerId": null,
      "phases": [
        {
          "phase": "gieo",
          "from": "2026-11-15",
          "to": "2026-11-25"
        },
        {
          "phase": "cham-soc",
          "from": "2026-11-26",
          "to": "2027-01-20"
        },
        {
          "phase": "bon-phan",
          "from": "2026-12-05",
          "to": "2026-12-25"
        },
        {
          "phase": "thu-hoach",
          "from": "2027-02-01",
          "to": "2027-02-20"
        }
      ]
    }
  ],
  "lessons": [
    {
      "id": "l1",
      "title": "Quy trình trồng và chăm sóc cây lúa",
      "topic": "Trồng trọt",
      "durationMin": 25,
      "status": "published",
      "order": 1,
      "summary": "Từ chọn giống, làm đất, gieo cấy đến bón phân và thu hoạch lúa vụ Xuân–Hè.",
      "content": "<p>Lúa là cây trồng chủ lực của đồng bằng sông Hồng. Một vụ lúa đạt năng suất cao cần chuẩn bị đất kỹ, giống sạch bệnh và lịch bón phân hợp lý.</p><h3>1. Chuẩn bị giống</h3><p>Chọn giống có nguồn gốc rõ ràng, tỷ lệ nảy mầm trên 90%. Ngâm hạt 24–36 giờ, ủ ấm đến khi nứt nanh rồi mới gieo.</p><h3>2. Làm đất và cấy</h3><p>Cày bừa kỹ, san phẳng mặt ruộng, giữ mực nước 3–5 cm. Mạ 15–18 ngày tuổi được cấy 2–3 dảnh/khóm với khoảng cách 20×20 cm.</p><h3>3. Bón phân</h3><ul><li>Bón lót: phân chuồng hoai + lân trước khi cấy.</li><li>Bón thúc đẻ nhánh: đạm + kali khi lúa bén rễ hồi xanh.</li><li>Bón đón đòng: kali + đạm nhẹ trước trỗ 15–20 ngày.</li></ul><h3>4. Quản lý nước và sâu bệnh</h3><p>Giữ nước nông, rút cạn phơi ruộng 5–7 ngày trước thu hoạch. Theo dõi rầy nâu, sâu cuốn lá và bệnh đạo ôn theo tuần.</p><h3>5. Thu hoạch</h3><p>Thu khi 85–90% hạt chín, phơi khô đạt độ ẩm 14% trước khi bảo quản.</p>",
      "createdBy": "u4",
      "updatedAt": "2026-02-02T09:00:00+07:00",
      "relation": "related",
      "sourceId": "lua"
    },
    {
      "id": "l2",
      "title": "Phòng trừ sâu cuốn lá và rầy nâu",
      "topic": "Sâu bệnh",
      "durationMin": 20,
      "status": "published",
      "order": 2,
      "summary": "Nhận diện triệu chứng, mức thiệt hại và biện pháp phòng trừ tổng hợp trên lúa.",
      "content": "<p>Sâu cuốn lá nhỏ và rầy nâu là hai đối tượng gây hại phổ biến trên lúa. Nhận diện sớm giúp giảm chi phí phun thuốc và hạn chế thiệt hại.</p><h3>Sâu cuốn lá nhỏ</h3><p>Triệu chứng: lá bị cắt, quăn lại thành ống, có ổ sâu non bên trong. Kiểm tra ổ sâu vào sáng sớm.</p><h3>Rầy nâu</h3><p>Triệu chứng: cây lùn, lá vàng, ruộng cháy thành từng đám. Rầy tập trung quanh gốc lúa.</p><h3>Biện pháp phòng trừ tổng hợp</h3><ul><li>Thăm đồng 2 lần/tuần, ghi nhật ký mật độ sâu rầy.</li><li>Giữ mực nước hợp lý, tránh bón đạm quá cao.</li><li>Chỉ phun thuốc khi mật độ vượt ngưỡng kinh tế.</li><li>Ưu tiên thuốc sinh học, luân phiên hoạt chất.</li></ul>",
      "createdBy": "u4",
      "updatedAt": "2026-02-10T09:00:00+07:00",
      "relation": "related",
      "sourceId": "lua"
    },
    {
      "id": "l3",
      "title": "Kỹ thuật trồng cà chua vụ Đông",
      "topic": "Trồng trọt",
      "durationMin": 22,
      "status": "published",
      "order": 1,
      "summary": "Ươm cây con, trồng luống cao, làm giàn và quản lý bệnh sương mai trên cà chua.",
      "content": "<p>Cà chua vụ Đông cho năng suất cao nếu cây con khỏe và luống thoát nước tốt.</p><h3>Ươm và trồng</h3><p>Gieo trong bầu, giữ ẩm, cây con 25–30 ngày tuổi. Trồng luống cao 25–30 cm, khoảng cách 60×45 cm, tưới đẫm sau trồng.</p><h3>Chăm sóc</h3><p>Làm giàn chữ A, buộc thân bằng dây mềm. Tỉa nhánh phụ, giữ 1–2 thân chính. Bón thúc 3 đợt: sau trồng 10 ngày, khi ra hoa và khi quả nhỏ.</p><h3>Bệnh sương mai</h3><p>Đốm vàng trên mặt lá, mốc trắng mặt dưới. Phòng bằng luân canh, tỉa lá gốc và phun thuốc gốc đồng khi mưa kéo dài.</p>",
      "createdBy": "u4",
      "updatedAt": "2026-02-18T09:00:00+07:00",
      "relation": "related",
      "sourceId": "ca-chua"
    },
    {
      "id": "l4",
      "title": "Chăn nuôi gà thả vườn an toàn sinh học",
      "topic": "Chăn nuôi",
      "durationMin": 18,
      "status": "published",
      "order": 1,
      "summary": "Chuồng trại, mật độ, thức ăn và lịch vắc-xin cho gà thả vườn.",
      "content": "<p>Gà thả vườn tận dụng nguồn thức ăn tự nhiên, thịt chắc và được thị trường ưa chuộng.</p><h3>Chuồng trại</h3><p>Nền cao, thoát nước, mật độ 6–8 con/m² trong chuồng. Vườn thả có lưới B40 bao quanh, có mái che nhỏ.</p><h3>Thức ăn</h3><p>Giai đoạn 1–4 tuần: thức ăn hỗn hợp giàu đạm. Sau đó bổ sung rau xanh, thóc, ngô.</p><h3>Vắc-xin</h3><p>Newcastle lúc 7 ngày, Gumboro lúc 14 ngày, tụ huyết trùng lúc 35 ngày. Ghi chép lịch tiêm vào nhật ký trại.</p>",
      "createdBy": "u4",
      "updatedAt": "2026-02-25T09:00:00+07:00",
      "relation": "outside"
    },
    {
      "id": "l5",
      "title": "Bón phân cân đối cho cây ngô",
      "topic": "Trồng trọt",
      "durationMin": 15,
      "status": "published",
      "order": 1,
      "summary": "Liều lượng NPK và thời điểm bón cho ngô vụ Thu–Đông.",
      "content": "<p>Ngô cần đạm cao ở giai đoạn 4–8 lá và trước trỗ cờ. Bón cân đối giúp hạt chắc, giảm đổ ngã.</p><h3>Công thức tham khảo (1 ha)</h3><ul><li>Phân chuồng: 8–10 tấn.</li><li>Đạm: 180 kg N, chia 3 lần bón.</li><li>Lân: 80 kg P₂O₅ bón lót toàn bộ.</li><li>Kali: 100 kg K₂O, bón 50% lót + 50% trước trỗ.</li></ul><p>Bón cách gốc 10–15 cm, lấp đất để tránh bay hơi đạm.</p>",
      "createdBy": "u4",
      "updatedAt": "2026-03-02T09:00:00+07:00",
      "relation": "related",
      "sourceId": "ngo"
    },
    {
      "id": "l6",
      "title": "Giới thiệu nông nghiệp hữu cơ",
      "topic": "Trồng trọt",
      "durationMin": 20,
      "status": "draft",
      "order": 1,
      "summary": "Nguyên tắc canh tác hữu cơ, chứng nhận và lộ trình chuyển đổi.",
      "content": "<p>Bản nháp đang biên soạn: nguyên tắc 4 KHÔNG, quy trình chuyển đổi 24–36 tháng và tiêu chuẩn chứng nhận hữu cơ.</p>",
      "createdBy": "u4",
      "updatedAt": "2026-03-05T09:00:00+07:00",
      "relation": "related",
      "sourceId": "huu-co"
    },
    {
      "id": "l7",
      "title": "Thời vụ và kỹ thuật làm đất trồng lúa",
      "topic": "Trồng trọt",
      "cropId": "c1",
      "level": "Cơ bản",
      "durationMin": 22,
      "status": "published",
      "order": 1,
      "summary": "Bài học trình bày bức tranh thời vụ lúa ở ba miền Việt Nam và hai quy trình làm đất cho vụ Đông Xuân và Hè Thu. Miền Bắc có hai vụ chính là Đông Xuân và Mùa; miền Nam và miền Trung trồng thêm vụ Hè Thu, một số vùng có vụ Thu Đông, tạo thành bốn vụ trong năm. Đồng bằng sông Hồng và Đồng bằng sông Cửu Long là hai vùng sản xuất chính, chiếm 2/3 tổng diện tích và 70% sản lượng lúa gạo cả nước. Vụ Đông Xuân làm đất bằng cách dọn cỏ, trục đánh bùn và san phẳng mặt ruộng bằng máy cày bánh lồng. Vụ Hè Thu cần cày sâu 15–20 cm, phơi ải khoảng một tháng rồi bừa, trục và san phẳng. Cơ giới được lựa chọn theo quy mô ruộng, từ máy kéo trên 50 HP đến máy xới tay 12–15 HP. Yêu cầu cuối cùng là ruộng bằng phẳng, thoát nước tốt và không đọng nước.",
      "objectives": [
        "Phân biệt được các vụ lúa ở miền Bắc, miền Nam và miền Trung.",
        "Nêu được hai vùng sản xuất lúa chính và tỉ trọng của chúng.",
        "Trình bày đúng trình tự làm đất vụ Đông Xuân và vụ Hè Thu.",
        "Lựa chọn được loại máy làm đất phù hợp với quy mô ruộng."
      ],
      "keyPoints": [
        "Miền Bắc: vụ Đông Xuân và vụ Mùa; miền Nam, miền Trung thêm vụ Hè Thu, có nơi thêm Thu Đông.",
        "Đồng bằng sông Hồng và Đồng bằng sông Cửu Long chiếm 2/3 diện tích, 70% sản lượng.",
        "Vụ Hè Thu cày sâu 15–20 cm và phơi ải khoảng 1 tháng.",
        "Máy kéo lớn trên 50 HP, trung bình 20–35 HP, nhỏ 12–15 HP; máy trục bùn tự hành hoặc phay lồng 6–12 HP.",
        "Ruộng phải bằng phẳng, thoát nước tốt, không đọng nước."
      ],
      "terms": [
        {
          "term": "Phơi ải",
          "definition": "Phơi khô mặt ruộng sau khi cày để cải tạo đất, diệt cỏ dại và cắt vòng đời sâu bệnh."
        },
        {
          "term": "Bánh lồng",
          "definition": "Bánh xe có then lồng dùng để trục bùn, làm nhuyễn và san phẳng ruộng lúa."
        },
        {
          "term": "Vụ Mùa",
          "definition": "Vụ lúa mùa mưa ở miền Bắc, thường nối tiếp vụ Đông Xuân."
        }
      ],
      "fieldExamples": [
        "Đồng bằng sông Hồng và Đồng bằng sông Cửu Long chiếm 2/3 tổng diện tích và 70% sản lượng lúa gạo cả nước (tr. 1).",
        "Máy kéo lớn trên 50 HP dùng cho ruộng lớn; máy 20–35 HP cho quy mô trung bình; máy xới tay 12–15 HP và máy trục bùn tự hành hoặc phay lồng 6–12 HP cho ruộng nhỏ (tr. 2)."
      ],
      "source": "Kỹ thuật canh tác lúa, tr. 1–2",
      "can_bo_sung": false,
      "content": "1. Thời vụ\nLúa được gieo trồng ở hầu hết các vùng trong cả nước. Miền Bắc có khí hậu cận nhiệt đới nên trồng hai vụ chính là vụ Đông Xuân và vụ Mùa. Các tỉnh miền Nam và miền Trung có khí hậu nhiệt đới gió mùa, nhiệt độ cao quanh năm, trồng thêm vụ Hè Thu; một số vùng sản xuất thêm vụ Thu Đông, thành bốn vụ trong năm.\n\nHai vùng sản xuất lúa chính là Đồng bằng sông Hồng và Đồng bằng sông Cửu Long, chiếm 2/3 tổng diện tích với 70% sản lượng lúa gạo của cả nước.\n\n2. Làm đất vụ Đông Xuân\n- Dọn sạch cỏ.\n- Trục đánh bùn và san bằng mặt ruộng bằng máy cày bánh lồng.\n\n3. Làm đất vụ Hè Thu\n- Cày đất bằng máy với độ sâu 15–20 cm.\n- Phơi ải trong thời gian 1 tháng.\n- Bừa, trục và san bằng mặt ruộng bằng máy kéo bánh lồng hoặc bánh sắt có công cụ trang phẳng mặt ruộng.\n- Sử dụng máy kéo liên hợp với máy phay hoặc bánh lồng và trục bùn. Tùy diện tích ruộng lớn hay nhỏ mà dùng máy kéo lớn trên 50 HP, trung bình 20–35 HP hoặc máy nhỏ như máy xới tay 12–15 HP, máy trục bùn tự hành hoặc phay lồng 6–12 HP.\n\n4. Yêu cầu sau làm đất\nRuộng phải bằng phẳng, có hệ thống thoát nước tốt và không đọng nước.",
      "createdBy": "u4",
      "updatedAt": "2026-12-10T09:00:00+07:00",
      "relation": "textbook",
      "sourceId": "lua"
    },
    {
      "id": "l8",
      "title": "Gieo sạ, cấy và kỹ thuật làm mạ",
      "topic": "Trồng trọt",
      "cropId": "c1",
      "level": "Cơ bản",
      "durationMin": 26,
      "status": "published",
      "order": 2,
      "summary": "Bài học so sánh hai con đường tạo cây lúa: gieo sạ trực tiếp ở phía Nam và cấy ở phía Bắc, đồng thời hướng dẫn làm mạ sân và mạ khay. Ở phía Nam, hơn 95% diện tích áp dụng sạ. Sạ hàng dùng 100–120 kg giống/ha với hàng cách hàng 20 cm; sạ lan dùng 120–150 kg/ha. Ở phía Bắc, cấy 2 dảnh/bụi với 30 kg giống/ha, khoảng cách 20 x 12–13 cm, mật độ 35–45 bụi/m2 và luôn phải có mạ dự phòng. Mạ sân cần chọn ruộng khuất gió, bón lót 3 tạ phân chuồng ủ mục cùng 15–20 kg super lân hoặc 25 kg NPK 6-11-2 cho mỗi sào 360 m2, lên luống rộng 1,2–1,4 m. Vụ Xuân phải che nilon chống rét; khi mạ 2,5–3 lá và nhiệt độ trên 18 độ C thì mở dần. Mạ khay dùng đất sàng 6–8 mm, gieo 150–200 g giống/khay, giữ đủ ẩm và nhiệt độ. Cây mạ đạt tiêu chuẩn cấy có 3–3,2 lá thật, cao 10–20 cm, bộ rễ dày 2,7–3 cm.",
      "objectives": [
        "Phân biệt được kỹ thuật sạ hàng, sạ lan và cấy.",
        "Tính được lượng giống và khoảng cách cho từng phương thức.",
        "Thực hiện được các bước làm mạ sân và mạ khay.",
        "Nhận biết tiêu chuẩn cây mạ tốt trước khi cấy."
      ],
      "keyPoints": [
        "Sạ hàng: 100–120 kg/ha, hàng cách hàng 20 cm; sạ lan: 120–150 kg/ha.",
        "Cấy 2 dảnh/bụi, 30 kg/ha, khoảng cách 20 x 12–13 cm, 35–45 bụi/m2.",
        "Mạ sân bón lót 3 tạ phân chuồng ủ mục + 15–20 kg super lân hoặc 25 kg NPK 6-11-2/sào 360 m2.",
        "Mạ khay: đất sàng lỗ 6–8 mm, 150–200 g giống/khay, tối thiểu 1 lít nước/khay.",
        "Mạ tốt: 3–3,2 lá thật, cao 10–20 cm, rễ dày 2,7–3 cm."
      ],
      "terms": [
        {
          "term": "Sạ hàng",
          "definition": "Gieo hạt thành hàng bằng công cụ kéo tay hoặc liên hợp máy kéo, giúp cây phân bố đều."
        },
        {
          "term": "Mạ khay",
          "definition": "Cây mạ ươm trong khay có đất sàng mịn, thuận lợi cho cơ giới hóa và cấy máy."
        },
        {
          "term": "Mạ dự phòng",
          "definition": "Lượng mạ gieo thêm để cấy giặm những chỗ hạt không nảy mầm hoặc cây bị chết."
        }
      ],
      "fieldExamples": [
        "Sạ hàng 100–120 kg/ha, hàng cách hàng 20 cm; sạ lan 120–150 kg/ha (tr. 2).",
        "Cấy 30 kg/ha, 2 dảnh/bụi, 20 x 12–13 cm, 35–45 bụi/m2 (tr. 3).",
        "Mỗi kg thóc giống gieo trên 6–7 m2 mặt luống với lúa lai, 4–5 m2 với lúa thuần (tr. 4).",
        "Mạ khay gieo 150–200 g giống/khay, cần tối thiểu 1 lít nước/khay; dưới 15 độ C mạ sinh trưởng kém (tr. 4)."
      ],
      "source": "Kỹ thuật canh tác lúa, tr. 2–5",
      "can_bo_sung": false,
      "content": "1. Gieo sạ ở phía Nam\nGần như hơn 95% diện tích lúa phía Nam áp dụng sạ.\n- Sạ hàng bằng công cụ gieo hàng kéo tay hoặc liên hợp với máy kéo: lượng giống 100–120 kg/ha, hàng cách hàng 20 cm. Khi cho hạt vào trống chỉ nên đầy 2/3 thể tích và tránh làm ướt bên trong trống để hạt ra đều.\n- Sạ lan bằng tay sau khi đánh rãnh và kéo bằng mặt ruộng: lượng giống 120–150 kg/ha.\n\n2. Cấy ở phía Bắc\nPhần lớn diện tích áp dụng cấy, đặc biệt trong vụ Xuân. Cấy 2 dảnh/bụi với 30 kg giống/ha, khoảng cách 20 x 12–13 cm, bình quân 35–45 bụi/m2. Trong mọi trường hợp phải có lượng mạ gieo sẵn để cấy giặm khi cần.\n\n3. Làm mạ sân\n- Chọn ruộng khuất gió, nhất là gió đông bắc. Cày bừa kỹ, bón lót 3 tạ phân chuồng ủ mục, 15–20 kg super lân hoặc 25 kg NPK 6-11-2 cho 1 sào 360 m2.\n- Lên luống rộng 1,2–1,4 m. Rải nilon đã chọc lỗ hoặc bao xác rắn, phủ lớp bùn dày 2–2,5 cm, bón phân lên mặt rồi xoa đều và gieo mạ.\n- Mỗi kg thóc giống gieo trên 6–7 m2 với lúa lai, 4–5 m2 với lúa thuần. Gieo đi gieo lại nhiều lần cho đều, gieo mạnh tay cho mộng lún sâu vào đất.\n- Vụ Xuân phải che nilon chống rét. Khi trời ấm, mở hai đầu luống ban ngày và đậy kín ban đêm. Khi mạ 2,5–3 lá và nhiệt độ trên 18 độ C thì mở toàn bộ để mạ quen môi trường.\n- Từ khi mạ 1,5–2 lá, đưa nước vào cho láng mặt luống. Khi mạ 15–18 ngày, ra nhiều rễ trắng và trời ấm thì lật mảng mạ đem cấy.\n\n4. Làm mạ khay\nDùng đất bùn hoặc đất mùn để khô, sàng lỗ 6–8 mm, cho vào khay, dày 20 cm, không đè nén mạnh. Tưới ẩm đều trước khi gieo. Gieo 150–200 g giống/khay, phủ lớp đất mỏng không phân bón và không tưới sau khi phủ. Xếp chồng khay để đủ nhiệt cho hạt nảy mầm; khi mầm cao 0,5 cm đưa ra vườn ươm. Đảm bảo nhiệt độ, vì dưới 15 độ C mạ sinh trưởng không tốt; cấp tối thiểu 1 lít nước/khay.\n\n5. Tiêu chuẩn mạ tốt\nCây mạ tốt để cấy có 3–3,2 lá thật, cao 10–20 cm, bộ rễ dày 2,7–3 cm. Cấy dặm bằng cào sắt có ưu điểm dễ làm, nhanh, rễ ít tổn thương, mạ phục hồi nhanh và lúa chín đồng loạt.",
      "createdBy": "u4",
      "updatedAt": "2026-12-10T09:00:00+07:00",
      "relation": "textbook",
      "sourceId": "lua"
    },
    {
      "id": "l9",
      "title": "Làm cỏ, khử lẫn và quản lý nước ruộng lúa",
      "topic": "Trồng trọt",
      "cropId": "c1",
      "level": "Cơ bản",
      "durationMin": 24,
      "status": "published",
      "order": 3,
      "summary": "Bài học gồm hai việc quan trọng nhất trong suốt vụ lúa: làm cỏ – khử lẫn và điều tiết nước. Ruộng lúa cần được theo dõi ở bốn thời điểm: 10–15 ngày sau sạ hoặc cấy, 30–35 ngày khi cỏ trỗ bông và lúa cỏ đã khác hình, khi lúa trỗ 30–50% và trước thu hoạch. Làm cỏ sớm giảm cạnh tranh dinh dưỡng; làm cỏ muộn ngăn cỏ rụng hạt và lẫn tạp vào lúa. Về nước, lúa cấy cần giữ khô mặt ruộng 3 ngày đầu, cho nước láng một ngày rồi rút; từ 7–42 ngày giữ mực nước 3–5 cm và thay nước 2–3 lần; giai đoạn 42–65 ngày giữ 3–5 cm; giai đoạn chín giữ 5–10 cm và tháo cạn 7–10 ngày trước thu hoạch. Lúa sạ được đưa nước từ từ từ ngày 4–5, đạt 1–3 cm vào ngày 10, duy trì 3–5 cm đến khi chồi tối đa, sau đó rút cạn một tuần rồi đưa nước trở lại để bón phân.",
      "objectives": [
        "Xác định được bốn thời điểm làm cỏ, khử lẫn.",
        "Giải thích được mục đích của từng lần làm cỏ.",
        "Trình bày được lịch quản lý nước cho lúa cấy.",
        "Trình bày được lịch quản lý nước cho lúa sạ."
      ],
      "keyPoints": [
        "Bốn mốc làm cỏ: 10–15 ngày, 30–35 ngày, lúa trỗ 30–50%, trước thu hoạch.",
        "Lúa cấy 0–7 ngày giữ khô 3 ngày, ngày thứ 4 cho nước láng 1 ngày rồi rút.",
        "Lúa cấy 7–42 ngày giữ nước 3–5 cm, thay nước 2–3 lần, mỗi lần giữ cạn 2–3 ngày.",
        "Lúa chín giữ nước 5–10 cm, tháo cạn 7–10 ngày trước thu hoạch.",
        "Lúa sạ phun Sofit 300EC trong 1–3 ngày sau sạ, tốt nhất ngay ngày đầu."
      ],
      "terms": [
        {
          "term": "Khử lẫn",
          "definition": "Loại bỏ lúa cỏ và cây khác giống để tránh lẫn tạp giống và rụng hạt trên ruộng."
        },
        {
          "term": "Chồi tối đa",
          "definition": "Thời điểm cây lúa đẻ nhánh nhiều nhất, sau đó số chồi không tăng thêm."
        },
        {
          "term": "Ngậm sữa",
          "definition": "Giai đoạn hạt lúa tích lũy chất dinh dưỡng dạng sữa sau khi trỗ."
        }
      ],
      "fieldExamples": [
        "Thời điểm 30–35 ngày sau sạ/cấy là lúc cỏ lồng vực, đuôi phụng trỗ bông và lúa cỏ thể hiện kiểu hình khác lúa nhà, rất dễ phát hiện (tr. 5).",
        "Lúa cấy giai đoạn 7–42 ngày thay nước 2–3 lần, sau mỗi lần giữ cạn 2–3 ngày (tr. 10).",
        "Lúa sạ phun Sofit 300EC trong vòng 1–3 ngày sau sạ, tốt nhất ngày đầu; đến 10 ngày sau sạ nâng mực nước lên 1–3 cm (tr. 10)."
      ],
      "source": "Kỹ thuật canh tác lúa, tr. 5–6 và tr. 10–11",
      "can_bo_sung": false,
      "content": "1. Bốn thời điểm làm cỏ, khử lẫn\n- 10–15 ngày sau sạ hoặc cấy: nhổ cỏ sót để giảm cạnh tranh dinh dưỡng ngay từ đầu vụ.\n- 30–35 ngày sau sạ hoặc cấy: cỏ trỗ bông (cỏ lồng vực, đuôi phụng) và lúa cỏ đã thể hiện kiểu hình khác lúa nhà nên dễ phát hiện, loại trừ.\n- Lúa trỗ 30–50%: tiếp tục loại trừ cỏ dại và lúa cỏ để tránh chúng rụng hạt trên ruộng.\n- Trước thu hoạch: loại trừ một lần nữa để tránh lẫn tạp vào lúa sau thu hoạch.\n\n2. Quản lý nước trên lúa cấy\n- Giai đoạn cây con 0–7 ngày sau sạ: rút cạn nước trước khi sạ, giữ khô mặt ruộng 3 ngày; ngày thứ 4 cho nước láng mặt 1 ngày rồi rút cạn để đủ ẩm bề mặt.\n- Sinh trưởng sinh dưỡng 7–42 ngày: sau sạ 7–10 ngày bắt đầu cho nước từ từ, giữ mực nước 3–5 cm. Thay nước 2–3 lần, sau mỗi lần giữ cạn 2–3 ngày.\n- Sinh trưởng sinh thực 42–65 ngày: giữ nước 3–5 cm.\n- Giai đoạn chín 65–95 ngày: giữ nước 5–10 cm; đến giai đoạn chín vàng, khoảng 7–10 ngày trước thu hoạch, tháo cạn nước.\n\n3. Quản lý nước trên lúa sạ\nSau khi sạ 1–3 ngày phun Sofit 300EC, tốt nhất là trong ngày đầu sau sạ. Đến 4–5 ngày sau sạ đưa dần nước vào ruộng, tăng dần mực nước lên 1–3 cm vào ngày thứ 10. Duy trì mực nước 3–5 cm đến khi cây lúa đạt chồi tối đa. Sau đó rút cạn khoảng 1 tuần rồi đưa nước vào 3–5 cm để bón phân. Duy trì mực nước đến khi lúa trỗ và ngậm sữa. Sau ngậm sữa có thể tháo nước theo kiểu khô cạn xen kẻ; sau chín sáp thì kiệt nước hoàn toàn.",
      "createdBy": "u4",
      "updatedAt": "2026-12-10T09:00:00+07:00",
      "relation": "textbook",
      "sourceId": "lua"
    },
    {
      "id": "l10",
      "title": "Bón phân cho lúa cấy và lúa sạ",
      "topic": "Đất và phân bón",
      "cropId": "c1",
      "level": "Trung cấp",
      "durationMin": 30,
      "status": "published",
      "order": 4,
      "summary": "Bài học hệ thống hóa thời điểm và liều lượng bón phân cho hai phương thức canh tác lúa. Với lúa cấy, bón lót trước khi cấy; bón thúc lần 1 sau 7–10 ngày; bón thúc lần 2 khi 50% chồi chính có đòng 1 mm; có thể phun phân qua lá khi lúa trỗ đều. Với lúa sạ, bón lót trước khi làm đất; thúc lần 1 sau 7–10 ngày gieo; thúc lần 2 khi lúa đẻ nhánh tích cực; thúc lần 3 khi có đòng 1 mm; thúc lần 4 khi lúa trỗ hoàn toàn nếu cần. Công thức khuyến cáo cho lúa cấy là 100 N – 60 P2O5 – 90 K2O, tương đương 200–220 kg urê + 350 kg lân nung chảy + 180 kg KCl/ha. Giáo trình đưa hai cách tính: dùng phân đơn (urê, super lân, KCl) hoặc dùng phân hỗn hợp NPK 20-10-10 hay 16-16-8. Vùng Đồng bằng sông Cửu Long có thể dùng bảng so màu lá để điều chỉnh đạm ở giai đoạn 22–25 và 42–45 ngày sau sạ với giống 95–100 ngày.",
      "objectives": [
        "Nêu được các thời điểm bón phân cho lúa cấy và lúa sạ.",
        "Tính được lượng phân đơn tương đương công thức 100-60-90.",
        "So sánh được hai cách bón bằng phân đơn và phân hỗn hợp.",
        "Biết dùng bảng so màu lá để điều chỉnh đạm ở Đồng bằng sông Cửu Long."
      ],
      "keyPoints": [
        "Lúa cấy: lót trước cấy, thúc 1 sau 7–10 ngày, thúc 2 khi 50% chồi chính có đòng 1 mm.",
        "Lúa sạ: lót trước làm đất, thúc 1 sau 7–10 ngày, thúc 2 khi đẻ nhánh tích cực, thúc 3 khi có đòng 1 mm.",
        "Công thức 100 N – 60 P2O5 – 90 K2O tương đương 200–220 kg urê + 350 kg lân nung chảy + 180 kg KCl/ha.",
        "Phân đơn: lót hữu cơ + 350 kg super lân + 30 kg urê; thúc 1: 60 kg urê + 30 kg KCl; thúc 2: 90 kg urê + 60 kg KCl; thúc 3: 90 kg KCl + 30–40 kg urê.",
        "Đồng bằng sông Cửu Long dùng bảng so màu lá ở 22–25 và 42–45 ngày sau sạ."
      ],
      "terms": [
        {
          "term": "Bón lót",
          "definition": "Bón phân trước khi cấy hoặc trước khi làm đất để cung cấp dinh dưỡng nền."
        },
        {
          "term": "Bón đón đòng",
          "definition": "Bón khi 50% chồi chính có đòng 1 mm, đáp ứng nhu cầu dinh dưỡng giai đoạn làm đòng."
        },
        {
          "term": "Bảng so màu lá",
          "definition": "Thang màu so sánh màu lá lúa để quyết định lượng đạm cần bón."
        }
      ],
      "fieldExamples": [
        "Công thức cho lúa cấy: 100 N – 60 P2O5 – 90 K2O, tương đương 200–220 kg urê + 350 kg lân nung chảy + 180 kg KCl/ha (tr. 7).",
        "Bón thúc lần 3 đón đòng dùng 90 kg KCl + 30–40 kg urê/ha (tr. 7).",
        "Đồng bằng sông Cửu Long dùng bảng so màu lá ở giai đoạn 22–25 ngày và 42–45 ngày sau sạ với giống 95–100 ngày (tr. 9)."
      ],
      "source": "Kỹ thuật canh tác lúa, tr. 6–9",
      "can_bo_sung": false,
      "content": "1. Thời điểm bón cho lúa cấy\n- Bón lót trước khi cấy.\n- Bón thúc lần 1 vào 7–10 ngày sau cấy.\n- Bón thúc lần 2 khi 50% chồi chính trên đồng có đòng 1 mm.\n- Bón bổ sung: có thể phun phân qua lá khi lúa trỗ đều nếu cần.\n\n2. Công thức và lượng phân cho lúa cấy\nCông thức 100 N – 60 P2O5 – 90 K2O, tương đương 200–220 kg urê + 350 kg lân nung chảy + 180 kg KCl cho 1 ha.\n\nCách dùng phân đơn cho 1 ha:\n- Trước sạ/cấy: bón lót phân hữu cơ + 350 kg super lân + 30 kg urê.\n- Thúc lần 1 (7–10 ngày): 60 kg urê + 30 kg KCl.\n- Thúc lần 2 (18–20 ngày): 90 kg urê + 60 kg KCl.\n- Thúc lần 3 (đón đòng): 90 kg KCl + 30–40 kg urê.\n\nCách dùng phân hỗn hợp cho 1 ha:\n- Trước sạ/cấy: bón lót phân hữu cơ + 180–200 kg super lân.\n- Thúc lần 1: 160 kg NPK 20-10-10 hoặc 200 kg NPK 16-16-8.\n- Thúc lần 2: 220 kg NPK 20-10-10 hoặc 220 kg NPK 16-16-8.\n- Thúc lần 3: 50 kg urê + 90 kg KCl.\nTùy chân đất có thể điều chỉnh lượng phân cho phù hợp.\n\n3. Thời điểm bón cho lúa sạ\n- Bón lót trước khi làm đất.\n- Bón thúc lần 1 vào 7–10 ngày sau gieo.\n- Bón thúc lần 2 khi lúa đẻ nhánh tích cực.\n- Bón thúc lần 3 khi 50% chồi chính có đòng 1 mm.\n- Bón thúc lần 4 khi lúa trỗ hoàn toàn, có thể phun qua lá nếu thật cần thiết.\n\n4. Điều chỉnh đạm theo màu lá\nỞ Đồng bằng sông Cửu Long, giai đoạn đẻ nhánh 22–25 ngày sau sạ và làm đòng 42–45 ngày sau sạ có thể dùng bảng so màu lá để điều chỉnh lượng đạm cho giống lúa có thời gian sinh trưởng 95–100 ngày.",
      "createdBy": "u4",
      "updatedAt": "2026-12-10T09:00:00+07:00",
      "relation": "textbook",
      "sourceId": "lua"
    },
    {
      "id": "l11",
      "title": "Phun thuốc bảo vệ thực vật, thu hoạch và bảo quản lúa",
      "topic": "Sâu bệnh",
      "cropId": "c1",
      "level": "Cơ bản",
      "durationMin": 20,
      "status": "published",
      "order": 5,
      "summary": "Bài học khép lại quy trình trồng lúa bằng ba khâu: phun thuốc bảo vệ thực vật đúng kỹ thuật, thu hoạch đúng thời điểm và sấy – bảo quản đúng độ ẩm. Giáo trình lưu ý chọn bình phun không rò rỉ, béc phun tia đều và mịn; béc phun chụp có dạng tia hình phễu đặc biệt thích hợp với rầy nâu và các đối tượng sống ở gốc lúa. Cần phun dài, chắc chắn, bố trí một hoặc nhiều béc hợp lý và tuân thủ nguyên tắc an toàn. Thu hoạch khi lúa sau trỗ 28–32 ngày hoặc khi 85–90% số hạt trên bông đã chín vàng; cắt sớm hay trễ đều làm tăng hao hụt và giảm chất lượng xay xát. Nên dùng máy gặt dải hàng hoặc gặt đập liên hợp, suốt ngay sau khi cắt, không phơi mớ trên ruộng. Vụ Đông Xuân phơi thóc 2–3 ngày trên sân có lót nilon; vụ Hè Thu dùng máy sấy trụ đứng STĐ-1000, sấy tĩnh vỉ ngang hoặc lều sấy SLQ-2000. Bảo quản dưới 3 tháng cần độ ẩm 13–14%; trên 3 tháng cần dưới 13%.",
      "objectives": [
        "Chọn được bình phun, béc phun phù hợp với đối tượng gây hại.",
        "Xác định đúng thời điểm thu hoạch lúa.",
        "Lựa chọn được phương pháp làm khô thóc theo vụ.",
        "Nêu được ngưỡng độ ẩm bảo quản theo thời gian."
      ],
      "keyPoints": [
        "Béc phun chụp có tia hình phễu đặc thích hợp cho rầy nâu ở gốc lúa.",
        "Thu hoạch sau trỗ 28–32 ngày hoặc khi 85–90% hạt chín vàng.",
        "Không phơi mớ trên ruộng; cắt đến đâu suốt ngay đến đó.",
        "Vụ Đông Xuân phơi 2–3 ngày; vụ Hè Thu dùng máy sấy STĐ-1000, sấy tĩnh vỉ ngang hoặc lều SLQ-2000.",
        "Bảo quản dưới 3 tháng: độ ẩm 13–14%; trên 3 tháng: dưới 13%."
      ],
      "terms": [
        {
          "term": "Gặt đập liên hợp",
          "definition": "Máy cắt và đập lúa trong một lần, giảm hao hụt và công lao động."
        },
        {
          "term": "Sấy tĩnh vỉ ngang",
          "definition": "Thiết bị làm khô thóc bằng luồng khí nóng qua lớp thóc trên vỉ ngang."
        },
        {
          "term": "Độ ẩm bảo quản",
          "definition": "Tỷ lệ nước trong thóc phải đạt ngưỡng an toàn để không bị mốc, nảy mầm."
        }
      ],
      "fieldExamples": [
        "Thu hoạch lúc sau trỗ 28–32 ngày hoặc khi 85–90% số hạt trên bông chín vàng (tr. 12).",
        "Bảo quản dưới 3 tháng với độ ẩm 13–14%; trên 3 tháng phải dưới 13% (tr. 12).",
        "Vụ Đông Xuân phơi 2–3 ngày; vụ Hè Thu dùng máy sấy trụ đứng STĐ-1000, sấy tĩnh vỉ ngang hoặc lều sấy liên hợp quạt thông gió SLQ-2000 (tr. 12)."
      ],
      "source": "Kỹ thuật canh tác lúa, tr. 11–12",
      "can_bo_sung": false,
      "content": "1. Phun thuốc bảo vệ thực vật\n- Dùng bình bơm tay hoặc bình bơm máy, không rò rỉ.\n- Béc phun cần tia đều, mịn. Béc phun chụp, phân bố tia nước hình phễu đặc, thích hợp cho rầy nâu và các đối tượng gây hại sống ở phần gốc lúa.\n- Cần phun dài, chắc chắn, có thể có một hay nhiều béc phân bố hợp lý trên cần phun.\n- Tuân thủ nguyên tắc an toàn và hiệu quả khi sử dụng thuốc bảo vệ thực vật.\n\n2. Thu hoạch\n- Thu hoạch sau trỗ 28–32 ngày hoặc khi thấy 85–90% số hạt trên bông đã chín vàng. Cắt sớm hay trễ đều làm tăng tỷ lệ hao hụt, giảm chất lượng khi xay xát.\n- Nên dùng máy gặt dải hàng hay gặt đập liên hợp để cắt lúa.\n- Sau khi cắt tiến hành suốt ngay, không nên phơi mớ trên ruộng.\n- Dùng máy đập lúa trục dọc để suốt lúa trong trường hợp dùng máy gặt xếp dãy.\n\n3. Sấy và bảo quản\n- Vụ Đông Xuân: phơi thóc trên sân gạch, xi măng hoặc sân đất, nên lót lưới nilon, phơi 2–3 ngày.\n- Vụ Hè Thu: dùng máy sấy trụ đứng STĐ-1000, máy sấy tĩnh vỉ ngang hoặc lều sấy liên hợp với quạt thông gió SLQ-2000.\n- Sau khi làm khô, rê sạch và đựng trong bao. Bảo quản nơi khô ráo, thoáng.\n- Bảo quản dưới 3 tháng: độ ẩm thóc 13–14%. Trên 3 tháng: độ ẩm dưới 13%.",
      "createdBy": "u4",
      "updatedAt": "2026-12-10T09:00:00+07:00",
      "relation": "textbook",
      "sourceId": "lua"
    },
    {
      "id": "l12",
      "title": "Điều kiện ngoại cảnh và thời vụ trồng cà chua",
      "topic": "Trồng trọt",
      "cropId": "c3",
      "level": "Cơ bản",
      "durationMin": 18,
      "status": "published",
      "order": 6,
      "summary": "Bài học mở đầu phần cà chua bằng yêu cầu sinh thái và lịch thời vụ. Cà chua thuộc họ cà, tên khoa học Lycopersicum esculentum, có nguồn gốc từ phía tây Nam Mỹ; đến năm 1778 mới được xem là trái cây ăn được và phổ biến vào cuối thế kỷ 19. Cây sinh trưởng trong khoảng 15–35 độ C, thích hợp nhất 22–24 độ C; nhiệt độ ban ngày 20–24 độ C và ban đêm 13–15 độ C cho nhiều hoa. Cường độ ánh sáng thích hợp 4.000–10.000 lux, thời gian chiếu sáng 9–10 giờ/ngày. Cà chua yêu cầu ẩm độ không khí thấp, thích hợp 45–55%; trên 65% cây dễ nhiễm bệnh. Đất phù hợp là đất thịt nhẹ, cát pha, tơi xốp, pH 6,0–6,5. Thời vụ gồm vụ Đông Xuân sớm gieo tháng 7–8, chính vụ gieo tháng 9 đến trung tuần tháng 10, muộn gieo cuối tháng 10 đến tháng 11 và vụ Xuân gieo trung tuần tháng Giêng.",
      "objectives": [
        "Nêu được giới hạn nhiệt độ, ánh sáng, ẩm độ thích hợp của cà chua.",
        "Xác định được loại đất và pH phù hợp.",
        "Phân biệt bốn khung thời vụ gieo cà chua.",
        "Giải thích vì sao ẩm độ cao làm cà chua dễ bệnh."
      ],
      "keyPoints": [
        "Nhiệt độ sinh trưởng 15–35 độ C; thích hợp 22–24 độ C; ngày 20–24 độ C, đêm 13–15 độ C.",
        "Ánh sáng 4.000–10.000 lux, 9–10 giờ/ngày.",
        "Ẩm độ không khí thích hợp 45–55%; trên 65% dễ nhiễm bệnh.",
        "Đất thịt nhẹ hoặc cát pha, tơi xốp, pH 6,0–6,5.",
        "Đông Xuân sớm gieo tháng 7–8; chính vụ tháng 9 đến trung tuần tháng 10; muộn cuối tháng 10 đến tháng 11; vụ Xuân trung tuần tháng Giêng."
      ],
      "terms": [
        {
          "term": "Lycopersicum esculentum",
          "definition": "Tên khoa học của cây cà chua, thuộc họ cà (Solanaceae)."
        },
        {
          "term": "Cát pha",
          "definition": "Đất có thành phần cát và pha, nhẹ, thoát nước tốt, phù hợp cà chua."
        },
        {
          "term": "Vụ Đông Xuân chính vụ",
          "definition": "Khung gieo từ tháng 9 đến trung tuần tháng 10, cho cây sinh trưởng trong điều kiện thuận lợi nhất."
        }
      ],
      "fieldExamples": [
        "Nhiệt độ ban ngày 20–24 độ C và ban đêm 13–15 độ C giúp cà chua cho nhiều hoa (tr. 1).",
        "Ẩm độ không khí trên 65% cây dễ bị nhiễm bệnh hại (tr. 1).",
        "Cà chua được xem là trái cây ăn được từ năm 1778 và phổ biến gieo trồng vào cuối thế kỷ 19 (tr. 1)."
      ],
      "source": "Kỹ thuật trồng và chăm sóc cây cà chua – TS. Trần Thị Huyền, tr. 1–2",
      "can_bo_sung": false,
      "content": "1. Nguồn gốc và phân loại\nCây cà chua thuộc họ cà (Solanaceae), tên khoa học Lycopersicum esculentum. Cà chua có nguồn gốc từ vùng phía tây Nam Mỹ. Năm 1519, Cortez tìm thấy cà chua mọc hoang và đưa về châu Âu trồng làm cảnh. Đến năm 1778, cà chua mới được xem là trái cây ăn được và phổ biến gieo trồng vào cuối thế kỷ 19.\n\n2. Điều kiện ngoại cảnh\n- Nhiệt độ: cây sinh trưởng trong phạm vi 15–35 độ C, thích hợp 22–24 độ C. Nhiệt độ ban ngày 20–24 độ C, ban đêm 13–15 độ C cây cho nhiều hoa.\n- Ánh sáng: cường độ thích hợp 4.000–10.000 lux, thời gian chiếu sáng 9–10 giờ/ngày.\n- Ẩm độ không khí: cây yêu cầu ẩm độ thấp, thích hợp 45–55%; trên 65% cây dễ bị nhiễm bệnh hại.\n- Đất: thích hợp đất thịt nhẹ, đất cát pha, tơi xốp, pH 6,0–6,5.\n\n3. Thời vụ trồng\n- Vụ Đông Xuân sớm: gieo hạt tháng 7–8.\n- Vụ Đông Xuân chính vụ: gieo hạt tháng 9 đến trung tuần tháng 10.\n- Vụ Đông Xuân muộn: gieo hạt cuối tháng 10 đến tháng 11.\n- Vụ Xuân (xuân hè): gieo trung tuần tháng Giêng.",
      "createdBy": "u4",
      "updatedAt": "2026-12-10T09:00:00+07:00",
      "relation": "textbook",
      "sourceId": "ca-chua"
    },
    {
      "id": "l13",
      "title": "Chuẩn bị cây giống và kỹ thuật trồng cà chua",
      "topic": "Trồng trọt",
      "cropId": "c3",
      "level": "Cơ bản",
      "durationMin": 24,
      "status": "published",
      "order": 7,
      "summary": "Bài học hướng dẫn từ xử lý hạt đến xuống ruộng. Hạt cà chua được ngâm nước hoặc dung dịch thuốc tím loãng ở 40–50 độ C trong 3–6 giờ, vớt ra rửa sạch, ủ trong khăn ẩm ở 28–30 độ C; sau 3–4 ngày hạt nảy mầm thì gieo vào khay ươm. Cây giống đạt tiêu chuẩn xuất vườn khi cao 12–15 cm, có 5–6 lá thật, đường kính cổ rễ 2,5–3,5 mm, gieo ươm 25–30 ngày, cây khỏe, không dị hình, rễ trắng phủ đều đáy bầu và không biểu hiện sâu bệnh. Đất trồng phải cao, dễ thoát nước, tầng canh tác dày 20–30 cm, thịt nhẹ hoặc cát pha, pH 6,0–6,5; cày bừa kỹ, nhặt sạch cỏ và phơi đất ít nhất 7–10 ngày. Trồng hàng đôi với hàng cách hàng 70 cm, cây cách cây 50 cm theo kiểu nanh sấu, mật độ 27.000–30.000 cây/ha; hàng đơn cách 50–60 cm, mật độ 18.000–20.000 cây/ha.",
      "objectives": [
        "Thực hiện đúng quy trình xử lý và ủ hạt cà chua.",
        "Nhận biết cây giống đủ tiêu chuẩn xuất vườn.",
        "Chuẩn bị đất trồng đạt yêu cầu.",
        "Tính được mật độ trồng hàng đôi và hàng đơn."
      ],
      "keyPoints": [
        "Ngâm hạt 40–50 độ C trong 3–6 giờ, rửa sạch, ủ 28–30 độ C, nảy mầm sau 3–4 ngày.",
        "Cây giống: 12–15 cm, 5–6 lá thật, cổ rễ 2,5–3,5 mm, 25–30 ngày tuổi.",
        "Đất cao, thoát nước, tầng canh tác 20–30 cm, pH 6,0–6,5, phơi 7–10 ngày.",
        "Hàng đôi 70 x 50 cm, 27.000–30.000 cây/ha; hàng đơn 50–60 cm, 18.000–20.000 cây/ha."
      ],
      "terms": [
        {
          "term": "Xử lý hạt",
          "definition": "Ngâm hạt trong nước ấm hoặc thuốc tím loãng để diệt mầm bệnh và kích thích nảy mầm."
        },
        {
          "term": "Cổ rễ",
          "definition": "Phần thân sát mặt đất; đường kính cổ rễ là chỉ tiêu đánh giá cây giống khỏe."
        },
        {
          "term": "Nanh sấu",
          "definition": "Cách bố trí cây so le giữa hai hàng để cây nhận đủ ánh sáng và không gian."
        }
      ],
      "fieldExamples": [
        "Hạt ngâm 40–50 độ C trong 3–6 giờ; ủ 28–30 độ C, sau 3–4 ngày nảy mầm (tr. 1).",
        "Cây giống 12–15 cm, 5–6 lá thật, cổ rễ 2,5–3,5 mm, 25–30 ngày tuổi (tr. 1–2).",
        "Trồng hàng đôi 70 x 50 cm đạt 27.000–30.000 cây/ha; hàng đơn 50–60 cm đạt 18.000–20.000 cây/ha (tr. 2)."
      ],
      "source": "Kỹ thuật trồng và chăm sóc cây cà chua – TS. Trần Thị Huyền, tr. 1–2",
      "can_bo_sung": false,
      "content": "1. Xử lý hạt giống\n- Ngâm hạt trong nước hoặc dung dịch thuốc tím loãng khoảng 40–50 độ C trong 3–6 giờ, vớt ra, rửa sạch.\n- Dùng khăn dày ngâm nước sôi rồi vắt kiệt. Rải hạt đều trên giấy ăn, đặt trên khăn ẩm, gấp khăn thành 3 phần và cho vào ủ ở 28–30 độ C.\n- Sau 3–4 ngày hạt nảy mầm thì gieo vào khay ươm, thường xuyên tưới nước vào sáng sớm.\n\n2. Tiêu chuẩn cây giống xuất vườn\nCây cao 12–15 cm, có 5–6 lá thật, đường kính cổ rễ 2,5–3,5 mm, thời gian gieo ươm 25–30 ngày. Cây khỏe mạnh, không dị hình, rễ trắng phủ đều đáy bầu, ngọn phát triển tốt, không biểu hiện nhiễm sâu bệnh.\n\n3. Chuẩn bị đất\n- Chọn khu vực đất cao, dễ thoát nước, tầng canh tác dày 20–30 cm.\n- Đất thịt nhẹ hoặc cát pha, pH 6,0–6,5.\n- Cày bừa kỹ, nhặt sạch cỏ dại, phơi đất trước trồng ít nhất 7–10 ngày.\n\n4. Mật độ, khoảng cách\n- Trồng hàng đôi: hàng cách hàng 70 cm, cây cách cây 50 cm, trồng kiểu nanh sấu. Mật độ 27.000–30.000 cây/ha.\n- Trồng hàng đơn: cây cách cây 50–60 cm. Mật độ 18.000–20.000 cây/ha.",
      "createdBy": "u4",
      "updatedAt": "2026-12-10T09:00:00+07:00",
      "relation": "textbook",
      "sourceId": "ca-chua"
    },
    {
      "id": "l14",
      "title": "Bón phân và tưới nước cho cà chua",
      "topic": "Đất và phân bón",
      "cropId": "c3",
      "level": "Trung cấp",
      "durationMin": 26,
      "status": "published",
      "order": 8,
      "summary": "Bài học cung cấp công thức phân bón nền và quy tắc tưới nước cho 1 ha cà chua. Lượng phân hữu cơ là 40 tấn, vôi 1–1,5 tấn, borat 5 kg, canxi bo 50 kg, hữu cơ vi sinh 1.000 kg và chế phẩm Trichoderma 30–35 kg. Phân hóa học nguyên chất cần 240 kg N, 90 kg P2O5 và 275 kg K2O. Giáo trình quy đổi thành hai cách: cách 1 dùng 522 kg urê, 562,5 kg super lân và 458 kg kali; cách 2 dùng 1.375 kg NPK 15-5-20, 73 kg urê và 133 kg super lân. Nước tưới phải lấy từ nguồn không ô nhiễm như nước giếng khoan, nước suối đầu nguồn; không dùng nước thải, nước ao tù. Từ trồng đến hồi xanh tưới 1–2 lần/ngày, sau đó giữ ẩm đất 60–70%; khi cây ra hoa duy trì ẩm độ đất 70–80%. Bài học nhấn mạnh bón đúng liều, tưới đúng ẩm độ và không dùng nước bẩn để hạn chế bệnh héo, thối gốc.",
      "objectives": [
        "Tính được lượng phân hữu cơ và phân hóa học nguyên chất cho 1 ha.",
        "Chuyển được công thức nguyên chất sang phân đơn hoặc NPK.",
        "Chọn được nguồn nước tưới an toàn.",
        "Nêu được ngưỡng ẩm đất theo giai đoạn sinh trưởng."
      ],
      "keyPoints": [
        "1 ha: 40 tấn hữu cơ, 1–1,5 tấn vôi, 5 kg borat, 50 kg canxi bo, 1.000 kg hữu cơ vi sinh, 30–35 kg Trichoderma.",
        "Phân hóa học: 240 kg N – 90 kg P2O5 – 275 kg K2O/ha.",
        "Cách 1: 522 kg urê + 562,5 kg super lân + 458 kg kali.",
        "Cách 2: 1.375 kg NPK 15-5-20 + 73 kg urê + 133 kg super lân.",
        "Tưới: hồi xanh 1–2 lần/ngày; ẩm đất 60–70%, khi ra hoa 70–80%."
      ],
      "terms": [
        {
          "term": "Phân hóa học nguyên chất",
          "definition": "Lượng N, P2O5, K2O tính riêng, chưa quy đổi sang khối lượng phân thương phẩm."
        },
        {
          "term": "Super lân",
          "definition": "Phân lân chứa P2O5, thường dùng bón lót cho cà chua."
        },
        {
          "term": "Trichoderma",
          "definition": "Chế phẩm nấm đối kháng giúp phân hủy hữu cơ và hạn chế nấm bệnh vùng rễ."
        }
      ],
      "fieldExamples": [
        "Công thức 1 ha: 240 kg N – 90 kg P2O5 – 275 kg K2O (tr. 2).",
        "Cách 1: urê 522 kg, super lân 562,5 kg, kali 458 kg/ha; cách 2: NPK 15-5-20 1.375 kg + urê 73 kg + super lân 133 kg/ha (tr. 3).",
        "Giữ ẩm đất 60–70%, khi ra hoa 70–80% (tr. 3)."
      ],
      "source": "Kỹ thuật trồng và chăm sóc cây cà chua – TS. Trần Thị Huyền, tr. 2–3",
      "can_bo_sung": false,
      "content": "1. Phân bón cho 1 ha\n- Phân hữu cơ: 40 tấn.\n- Vôi: 1–1,5 tấn.\n- Borat: 5 kg.\n- Canxi bo: 50 kg.\n- Hữu cơ vi sinh: 1.000 kg.\n- Chế phẩm Trichoderma: 30–35 kg.\n- Phân hóa học nguyên chất: 240 kg N – 90 kg P2O5 – 275 kg K2O.\n\n2. Quy đổi phân bón\nCách 1: urê 522 kg; super lân 562,5 kg; kali 458 kg cho 1 ha.\nCách 2: NPK 15-5-20 1.375 kg; urê 73 kg; super lân 133 kg cho 1 ha.\nCách bón và thời kỳ bón được trình bày trong bảng của giáo trình; cần chia theo giai đoạn sinh trưởng và nền đất.\n\n3. Tưới nước\n- Dùng nguồn nước không bị ô nhiễm: nước giếng khoan, nước suối đầu nguồn. Không dùng nước thải, nước ao tù, nước ứ đọng lâu ngày.\n- Từ trồng đến hồi xanh: tưới 1–2 lần/ngày.\n- Sau hồi xanh: tưới đẫm, giữ độ ẩm đất 60–70%.\n- Khi cây ra hoa: duy trì độ ẩm đất 70–80%.",
      "createdBy": "u4",
      "updatedAt": "2026-12-10T09:00:00+07:00",
      "relation": "textbook",
      "sourceId": "ca-chua"
    },
    {
      "id": "l15",
      "title": "Làm giàn, tỉa nhánh và rung hoa cho cà chua",
      "topic": "Trồng trọt",
      "cropId": "c3",
      "level": "Trung cấp",
      "durationMin": 22,
      "status": "published",
      "order": 9,
      "summary": "Bài học hướng dẫn ba kỹ thuật tạo hình quyết định năng suất cà chua: làm giàn, tỉa nhánh – tỉa quả – tỉa lá và rung hoa thụ phấn. Các giống cà chua vô hạn và bán hữu hạn sinh trưởng mạnh, nhiều cành nhánh nên cần làm giàn sau trồng 35–40 ngày, nguyên liệu thường là nứa tép, trúc, cây điền thanh, làm theo hình chữ A. Với cà chua thân cao, tỉa bỏ chồi trên thân chính, để 1 thân chính và 1 nhánh ngay sát chùm hoa thứ nhất; cành cấp 1 để 2 nhánh. Mỗi chùm chỉ để 4–6 quả; cắt tỉa 3–5 lá gốc khi cây đạt 19–20 lá và thường xuyên khử trùng dụng cụ cắt để tránh lây bệnh. Cà chua thân trung bình và thân thấp không cắt tỉa cành, chỉ tỉa lá già sát gốc. Khi cây bắt đầu ra hoa, rung hoa thụ phấn hằng ngày từ 8 giờ 30 đến 10 giờ 30 cho đến khi kết thúc thu hái.",
      "objectives": [
        "Xác định thời điểm và vật liệu làm giàn.",
        "Trình bày được nguyên tắc tỉa nhánh, tỉa quả, tỉa lá.",
        "Phân biệt cách tỉa cho cà chua thân cao và thân thấp.",
        "Thực hiện đúng khung giờ rung hoa thụ phấn."
      ],
      "keyPoints": [
        "Làm giàn sau trồng 35–40 ngày, kiểu chữ A, vật liệu nứa tép, trúc, điền thanh.",
        "Thân cao: giữ 1 thân chính + 1 nhánh sát chùm hoa thứ nhất; cành cấp 1 để 2 nhánh.",
        "Mỗi chùm để 4–6 quả; tỉa 3–5 lá gốc khi cây 19–20 lá.",
        "Khử trùng dụng cụ cắt tỉa.",
        "Rung hoa từ 8 giờ 30 đến 10 giờ 30 hằng ngày."
      ],
      "terms": [
        {
          "term": "Chữ A",
          "definition": "Kiểu giàn hai mái dốc hình chữ A, giúp cà chua leo và tán thông thoáng."
        },
        {
          "term": "Chồi vượt",
          "definition": "Chồi mọc từ nách lá, nếu để sẽ phân nhánh mạnh và làm giảm năng suất."
        },
        {
          "term": "Rung hoa",
          "definition": "Tác động nhẹ vào chùm hoa để hạt phấn rơi xuống đầu nhụy, tăng đậu quả."
        }
      ],
      "fieldExamples": [
        "Làm giàn sau trồng 35–40 ngày, thường làm giàn chữ A (tr. 4).",
        "Mỗi chùm hoa chỉ để 4–6 quả; cắt tỉa 3–5 lá gốc khi cây đạt 19–20 lá (tr. 4).",
        "Rung hoa từ 8 giờ 30 đến 10 giờ 30 hằng ngày cho đến khi kết thúc thu hái (tr. 4)."
      ],
      "source": "Kỹ thuật trồng và chăm sóc cây cà chua – TS. Trần Thị Huyền, tr. 3–4",
      "can_bo_sung": false,
      "content": "1. Làm giàn\nCác giống cà chua vô hạn và bán hữu hạn có cây cao, thân lá phát triển mạnh, nhiều cành nhánh nên cần làm giàn, tỉa cành, tạo hình. Thời gian làm giàn sau trồng 35–40 ngày. Nguyên liệu thường là nứa tép, trúc, cây điền thanh; làm giàn theo hình chữ A.\n\n2. Tỉa nhánh, tỉa hoa, quả, lá gốc\n- Cà chua thân cao: tỉa bỏ chồi trên thân chính, để 01 thân chính và 01 nhánh ngay sát chùm hoa thứ nhất; cành cấp 1 để 02 nhánh.\n- Mỗi chùm hoa chỉ để 4–6 quả.\n- Cắt tỉa 3–5 lá gốc khi cây đạt 19–20 lá.\n- Thường xuyên khử trùng dụng cụ cắt tỉa để tránh lây lan bệnh từ cây này sang cây khác.\n- Cà chua thân cao trung bình và thân thấp/thân lùn không cắt tỉa cành, chỉ tỉa bỏ lá già sát gốc.\n\n3. Rung hoa thụ phấn\nKhi cây bắt đầu ra hoa, tiến hành rung hoa thụ phấn liên tục hằng ngày từ 8 giờ 30 đến 10 giờ 30 cho đến khi kết thúc thu hái.",
      "createdBy": "u4",
      "updatedAt": "2026-12-10T09:00:00+07:00",
      "relation": "textbook",
      "sourceId": "ca-chua"
    },
    {
      "id": "l16",
      "title": "Phòng trừ sâu bệnh và thu hoạch cà chua",
      "topic": "Sâu bệnh",
      "cropId": "c3",
      "level": "Cơ bản",
      "durationMin": 24,
      "status": "published",
      "order": 10,
      "summary": "Bài học nhận diện nhóm sâu bệnh thường gặp trên cà chua và cách thu hoạch đúng kỹ thuật. Giáo trình khuyến khích dùng bẫy dính màu vàng hoặc xanh, thuốc bảo vệ thực vật sinh học, mật độ trồng hợp lý, cắt tỉa nhánh lá sát gốc để tạo thông thoáng và hạn chế phân giàu đạm khi bệnh đang phát sinh. Các bệnh thường gặp gồm sương mai, đốm vi khuẩn, héo xanh, héo rũ, đốm vòng, xoăn lá; sâu hại gồm sâu đục quả, sâu vẽ bùa, bọ phấn, bọ trĩ, rầy mềm và tuyến trùng. Với bọ phấn trắng và rầy mềm có thể dùng Mopride 500WP, Nopara 35NDG hoặc Oncol 25WP; với bệnh sương mai, thối gốc dùng Ridomil 72WP hoặc Curzate M.1.8. Trước trồng cây con 1 ngày, xử lý đất bằng Trichoderma Bacillus + EM Root + EM HLC. Tuyệt đối không phun thuốc bảo vệ thực vật trong 5 ngày trước thu hoạch. Cà chua thu hoạch sau gieo 2–3 tháng tùy giống, khi vỏ căng bóng và chuyển từ xanh sang đỏ, vàng hoặc đen; hái nhẹ nhàng vào buổi sáng, để riêng quả bệnh, dán tem truy xuất và đóng gói.",
      "objectives": [
        "Nhận diện được các bệnh và sâu hại chính trên cà chua.",
        "Chọn được biện pháp phòng trừ tổng hợp phù hợp.",
        "Nêu được nguyên tắc ngừng thuốc trước thu hoạch.",
        "Xác định đúng độ chín và thao tác thu hái."
      ],
      "keyPoints": [
        "Ưu tiên bẫy dính màu, thuốc sinh học, tỉa lá gốc, hạn chế đạm khi bệnh phát sinh.",
        "Bệnh: sương mai, đốm vi khuẩn, héo xanh, héo rũ, đốm vòng, xoăn lá.",
        "Sâu: đục quả, vẽ bùa, bọ phấn, bọ trĩ, rầy mềm, tuyến trùng.",
        "Ngừng phun thuốc trước thu hoạch 5 ngày.",
        "Thu khi vỏ căng bóng, chuyển đỏ, vàng hoặc đen; thu buổi sáng, tránh dập quả."
      ],
      "terms": [
        {
          "term": "Bọ phấn",
          "definition": "Côn trùng nhỏ hút nhựa, truyền bệnh virus và làm lá cà chua xoăn."
        },
        {
          "term": "Sương mai",
          "definition": "Bệnh do nấm, gây đốm lá và mốc, phát triển mạnh khi ẩm độ cao."
        },
        {
          "term": "Tem truy xuất",
          "definition": "Nhãn ghi nguồn gốc sản phẩm, phục vụ truy nguyên khi đóng gói."
        }
      ],
      "fieldExamples": [
        "Trước thu hoạch 5 ngày không được phun thuốc bảo vệ thực vật (tr. 5).",
        "Cà chua có thể thu hoạch 2–3 tháng sau gieo tùy giống, thời tiết và biện pháp chăm sóc (tr. 6).",
        "Bọ phấn trắng, rầy mềm dùng Mopride 500WP, Nopara 35NDG hoặc Oncol 25WP; sương mai, thối gốc dùng Ridomil 72WP, Curzate M.1.8 (tr. 5)."
      ],
      "source": "Kỹ thuật trồng và chăm sóc cây cà chua – TS. Trần Thị Huyền, tr. 4–6",
      "can_bo_sung": false,
      "content": "1. Biện pháp phòng trừ tổng hợp\n- Sử dụng bẫy dính màu vàng hoặc màu xanh, thuốc bảo vệ thực vật sinh học để phòng trừ sâu bệnh, côn trùng gây hại.\n- Giữ mật độ trồng thích hợp; cắt tỉa nhánh, lá sát gốc tạo thông thoáng.\n- Hạn chế loại phân giàu đạm trong giai đoạn bệnh đang phát sinh.\n\n2. Sâu, bệnh thường gặp\nBệnh: sương mai, đốm vi khuẩn, héo xanh, héo rũ, đốm vòng, xoăn lá.\nSâu hại: sâu đục quả, sâu vẽ bùa hại lá, bọ phấn, bọ trĩ, rầy mềm, tuyến trùng.\n\n3. Thuốc và cách xử lý theo giáo trình\n- Bọ phấn trắng, rầy mềm: Mopride 500WP, Nopara 35NDG hoặc Oncol 25WP.\n- Bệnh giả sương mai, sương mai, thối gốc: Ridomil 72WP, Curzate M.1.8.\n- Tuyến trùng: trước trồng cây con 1 ngày, dùng Trichoderma Bacillus + EM Root + EM HLC tưới vào đất hoặc giá thể tại vị trí trồng.\n- Dùng thuốc bảo vệ thực vật ở giai đoạn cây con và trước khi ra hoa. Trước thu hoạch 5 ngày không được phun thuốc bảo vệ thực vật.\n\n4. Thu hoạch\n- Thời gian: 2–3 tháng sau gieo tùy giống, thời tiết và biện pháp chăm sóc.\n- Thu khi vỏ quả căng, bóng láng, chuyển từ xanh sang đỏ, vàng hoặc đen.\n- Hái nhẹ nhàng, xếp vào sọt, tránh dập; để riêng quả bệnh hoặc bị tổn thương.\n- Nên thu vào buổi sáng, tránh đứt dây; đóng gói, dán tem truy xuất nguồn gốc trước khi vận chuyển.",
      "createdBy": "u4",
      "updatedAt": "2026-12-10T09:00:00+07:00",
      "relation": "textbook",
      "sourceId": "ca-chua"
    },
    {
      "id": "l17",
      "title": "Đặc điểm cây ngô và yêu cầu sinh thái",
      "topic": "Trồng trọt",
      "cropId": "c2",
      "level": "Cơ bản",
      "durationMin": 22,
      "status": "published",
      "order": 11,
      "summary": "Bài học giới thiệu cấu tạo và các giai đoạn sinh trưởng của cây ngô, làm cơ sở cho mọi quyết định kỹ thuật sau đó. Giáo trình mô tả hệ thống rễ, thân, lá, hoa và hạt; rễ ngô có thể ăn sâu và tỏa rộng tùy giống, độ phì và độ ẩm đất. Năm giai đoạn chính gồm nảy mầm đến 3 lá, cây con từ 3 lá đến phân hóa hoa, vươn cao và phân hóa cơ quan sinh sản, nở hoa gồm trỗ cờ – tung phấn – phun râu – thụ tinh, và thời kỳ chín. Độ ẩm đất thích hợp cho nảy mầm khoảng 60–70% độ ẩm tương đối; giai đoạn phân hóa hoa cần khoảng 70–75% độ ẩm tối đa đồng ruộng; thời kỳ nở hoa cần 75–80%. Cây ngô cần nhiều nước nhưng không chịu ngập úng. Về chín, hạt ngô tẻ đạt độ ẩm khoảng 13–15% thì có thể cất giữ an toàn. Hiểu đúng các giai đoạn giúp bố trí bón phân, tưới nước và thu hoạch hợp lý.",
      "objectives": [
        "Mô tả được các bộ phận chính của cây ngô.",
        "Kể tên và sắp xếp đúng năm giai đoạn sinh trưởng.",
        "Nêu được nhu cầu ẩm đất theo từng giai đoạn.",
        "Giải thích vì sao ngô cần nước nhưng không chịu úng."
      ],
      "keyPoints": [
        "Năm giai đoạn: nảy mầm–3 lá, cây con, vươn cao–phân hóa sinh sản, nở hoa, chín.",
        "Ẩm đất nảy mầm 60–70%; phân hóa hoa 70–75%; nở hoa 75–80% độ ẩm tối đa đồng ruộng.",
        "Ngô cần nhiều nước nhưng không chịu ngập úng.",
        "Hạt ngô tẻ đạt 13–15% ẩm thì bảo quản an toàn."
      ],
      "terms": [
        {
          "term": "Bông cờ",
          "definition": "Hoa đực của cây ngô, tung phấn để thụ tinh cho hoa cái."
        },
        {
          "term": "Phun râu",
          "definition": "Hiện tượng hoa cái vươn râu ra ngoài, sẵn sàng nhận phấn."
        },
        {
          "term": "Phân hóa hoa",
          "definition": "Giai đoạn chuyển từ sinh trưởng sinh dưỡng sang hình thành cơ quan sinh sản."
        }
      ],
      "fieldExamples": [
        "Độ ẩm đất thích hợp cho hạt nảy mầm khoảng 60–70% độ ẩm tương đối (tr. 8).",
        "Thời kỳ nở hoa cần độ ẩm 75–80% độ ẩm tối đa đồng ruộng (tr. 11).",
        "Hạt ngô tẻ khô đến khoảng 13–15% ẩm thì cất giữ an toàn (tr. 11)."
      ],
      "source": "Tài liệu đào tạo nghề kỹ thuật trồng ngô – Sở NN&PTNT Quảng Trị, tr. 4–13",
      "can_bo_sung": false,
      "content": "1. Cấu tạo cây ngô\n- Hệ thống rễ: độ sâu và sự mở rộng phụ thuộc giống, độ phì và độ ẩm đất; trong điều kiện thích hợp rễ có thể ăn sâu và tỏa rộng.\n- Thân, lá: thân làm giá đỡ, lá quang hợp và tích lũy dinh dưỡng.\n- Hoa: cây ngô có hoa đực (bông cờ) và hoa cái (bắp).\n- Hạt: sản phẩm thu hoạch chính.\n\n2. Các giai đoạn sinh trưởng\n- Nảy mầm: từ trồng đến 3 lá. Độ ẩm đất thích hợp 60–70% độ ẩm tương đối.\n- Cây con: từ 3 lá đến phân hóa hoa.\n- Vươn cao và phân hóa cơ quan sinh sản: từ phân hóa hoa đến trỗ cờ.\n- Nở hoa: gồm trỗ cờ, tung phấn, phun râu, thụ tinh. Độ ẩm thích hợp 75–80% độ ẩm tối đa đồng ruộng.\n- Chín: từ thụ tinh đến chín; hạt ngô tẻ đạt khoảng 13–15% ẩm có thể cất giữ an toàn.\n\n3. Yêu cầu ngoại cảnh\n- Nhiệt độ, nước, chế độ không khí trong đất và ánh sáng đều ảnh hưởng đến sinh trưởng.\n- Cây ngô cần nhiều nước, đặc biệt giai đoạn trổ cờ – phun râu – kết trái, nhưng không chịu được ngập úng.\n- Đất cần tơi xốp, thoát nước và giàu dinh dưỡng.",
      "createdBy": "u4",
      "updatedAt": "2026-12-10T09:00:00+07:00",
      "relation": "textbook",
      "sourceId": "ngo"
    },
    {
      "id": "l18",
      "title": "Giống ngô, chọn đất và làm đất",
      "topic": "Trồng trọt",
      "cropId": "c2",
      "level": "Cơ bản",
      "durationMin": 24,
      "status": "published",
      "order": 12,
      "summary": "Bài học giới thiệu bộ giống ngô lai và ngô nếp đang được sử dụng trong tài liệu, sau đó hướng dẫn chọn đất và làm đất. Giáo trình mô tả 12 giống, gồm LVN10, LVN4, LVN99, ngô nếp VN2, LVN145, LVN885, LVN14, LVN37, ngô nếp VN6, LVN9, nếp lai số 1 và NK54, với thời gian sinh trưởng và tiềm năng năng suất khác nhau theo vụ. Hạt giống mua về thường đã được xử lý thuốc phòng trừ sâu bệnh nên có thể gieo ngay. Ngô thích đất tơi xốp, nhiều dinh dưỡng, tầng đất mặt sâu, độ ẩm tốt; bộ rễ có thể ăn sâu trên 1–2 m nên đất cần được cày sâu, bừa kỹ, sạch cỏ. Cày bằng máy sâu 15–18 cm; cày bằng máy công nông, trâu bò sâu 10–12 cm. Trên đất trũng hoặc đất ruộng lúa cần lên luống rộng 1–1,1 m, cao 30–40 cm, rãnh rộng 0,3–0,4 m để thoát nước. Việc chọn giống phải gắn với thời vụ, độ phì đất và mục đích thu hoạch.",
      "objectives": [
        "Kể được các nhóm giống ngô và tiêu chí chọn giống.",
        "Nêu được yêu cầu đất trồng ngô.",
        "Trình bày đúng độ sâu cày đất cho từng loại máy.",
        "Thiết kế được luống ngô trên đất trũng."
      ],
      "keyPoints": [
        "12 giống trong tài liệu: LVN10, LVN4, LVN99, VN2, LVN145, LVN885, LVN14, LVN37, VN6, LVN9, nếp lai số 1, NK54.",
        "Hạt giống thường đã xử lý thuốc, có thể gieo ngay.",
        "Cày máy sâu 15–18 cm; cày công nông, trâu bò sâu 10–12 cm.",
        "Đất trũng lên luống rộng 1–1,1 m, cao 30–40 cm, rãnh 0,3–0,4 m."
      ],
      "terms": [
        {
          "term": "Giống lai đơn",
          "definition": "Giống được tạo từ hai dòng thuần, cho năng suất cao và ổn định."
        },
        {
          "term": "Ngô nếp",
          "definition": "Nhóm ngô có hạt dẻo, thường dùng ăn tươi hoặc chế biến."
        },
        {
          "term": "Lên luống",
          "definition": "Đắp đất thành dải cao để thoát nước và tránh ngập cho ngô."
        }
      ],
      "fieldExamples": [
        "Cày bằng máy sâu 15–18 cm; cày bằng máy công nông hoặc trâu bò sâu 10–12 cm (tr. 22–23).",
        "Đất trũng cần lên luống rộng 1–1,1 m, cao 30–40 cm, rãnh luống rộng 0,3–0,4 m (tr. 25).",
        "Các giống trong tài liệu gồm LVN10, LVN4, LVN99, VN2, LVN145, LVN885, LVN14, LVN37, VN6, LVN9, nếp lai số 1, NK54 (tr. 14–21)."
      ],
      "source": "Tài liệu đào tạo nghề kỹ thuật trồng ngô – Sở NN&PTNT Quảng Trị, tr. 14–25",
      "can_bo_sung": false,
      "content": "1. Giống ngô\nTài liệu giới thiệu các giống lai và nếp: LVN10, LVN4, LVN99, ngô nếp VN2, LVN145, LVN885, LVN14, LVN37, ngô nếp VN6, LVN9, nếp lai số 1 và NK54. Mỗi giống có thời gian sinh trưởng, chiều cao cây, khả năng chống chịu và tiềm năng năng suất khác nhau theo vụ. Cần chọn giống phù hợp điều kiện đất, thời vụ và mục đích thu hoạch.\n\n2. Hạt giống\nHạt giống mua về thường đã được xử lý thuốc phòng trừ sâu bệnh, có thể đem gieo ngay. Trước khi ngâm cần phơi lại dưới nắng nhẹ để hạt hút nước nhanh và kích thích phôi mầm.\n\n3. Chọn đất\nNgô thích hợp với đất tơi xốp, nhiều chất dinh dưỡng, lớp đất mặt sâu và có độ ẩm tốt. Bộ rễ có thể ăn sâu trên 1–2 m, vì vậy đất trồng ngô cần được cày sâu, bừa kỹ, sạch cỏ.\n\n4. Làm đất\n- Cày bằng máy sâu 15–18 cm.\n- Cày bằng máy công nông, trâu bò sâu 10–12 cm.\n- Trên đất trũng hoặc đất ruộng lúa cần lên luống rộng 1–1,1 m, cao 30–40 cm, rãnh luống rộng 0,3–0,4 m.\n- Vén gọn tạo rãnh thoát nước giữa các luống; mùa mưa gieo trên mặt luống, mùa khô có thể gieo dưới rạch.",
      "createdBy": "u4",
      "updatedAt": "2026-12-10T09:00:00+07:00",
      "relation": "textbook",
      "sourceId": "ngo"
    },
    {
      "id": "l19",
      "title": "Thời vụ, mật độ, gieo trồng và bón phân cho ngô",
      "topic": "Đất và phân bón",
      "cropId": "c2",
      "level": "Trung cấp",
      "durationMin": 30,
      "status": "published",
      "order": 13,
      "summary": "Bài học gộp bốn khâu liên hoàn: chọn thời vụ, mật độ, xử lý hạt và bón phân. Ở Quảng Trị, vụ Đông Xuân gieo 15/12–20/1; Hè Thu gieo sau tiết Tiểu Mãn 21/5–5/6 trên chân đất đủ ẩm và chủ động tưới tiêu; vùng cao Hướng Hóa có thể gieo sớm 15/4–5/5; Thu Đông gieo 15/8–10/9 trên chân đất cao. Mật độ phổ biến 47.000 cây/ha, khoảng cách 70 x 30–35 cm, lượng giống 15–20 kg/ha; nếu tỷ lệ nảy mầm 95% cần 25–30 kg/ha. Hạt đủ ẩm ngâm 10–12 giờ (ngô đường, ngô hạt nhũ bột 4–5 giờ), ủ nứt nanh rồi gieo; đất khô gieo thẳng theo hàng, hốc 20 x 30 cm, lấp sâu 3–7 cm. Tổng phân cho 1 ha gồm 8–10 tấn phân chuồng, 120–150 kg N, 60–90 kg P2O5 và 30–60 kg K2O; phân chuồng và lân bón lót toàn bộ, 1/3 đạm bón lót. Bón thúc lần 1 khi ngô 6–7 lá với 1/3 đạm và 1/2 kali; lần 2 khi 9–10 lá với 1/3 đạm và 1/2 kali.",
      "objectives": [
        "Xác định được bốn khung thời vụ ngô ở Quảng Trị.",
        "Tính được lượng giống theo mật độ và tỷ lệ nảy mầm.",
        "Thực hiện đúng ngâm ủ và độ sâu gieo.",
        "Chia được lượng phân lót và hai lần bón thúc."
      ],
      "keyPoints": [
        "Đông Xuân 15/12–20/1; Hè Thu 21/5–5/6; vùng cao 15/4–5/5; Thu Đông 15/8–10/9.",
        "Mật độ 47.000 cây/ha; 70 x 30–35 cm; 15–20 kg giống/ha.",
        "Ngâm 10–12 giờ; ngô đường 4–5 giờ; lấp hạt 3–7 cm.",
        "1 ha: 8–10 tấn phân chuồng + 120–150 kg N + 60–90 kg P2O5 + 30–60 kg K2O.",
        "Bón lót toàn bộ phân chuồng, lân và 1/3 đạm; thúc 1 khi 6–7 lá; thúc 2 khi 9–10 lá."
      ],
      "terms": [
        {
          "term": "Tiểu Mãn",
          "definition": "Tiết khí khoảng cuối tháng 5, mốc gieo vụ Hè Thu ở Quảng Trị."
        },
        {
          "term": "Ngâm ủ",
          "definition": "Cho hạt hút no nước rồi giữ ấm để hạt nứt nanh trước khi gieo."
        },
        {
          "term": "Bón thúc",
          "definition": "Bón bổ sung phân dễ tiêu trong giai đoạn cây sinh trưởng mạnh."
        }
      ],
      "fieldExamples": [
        "Quảng Trị: Đông Xuân gieo 15/12–20/1; Hè Thu 21/5–5/6; Thu Đông 15/8–10/9; vùng cao 15/4–5/5 (tr. 26).",
        "Mật độ 47.000 cây/ha, khoảng cách 70 x 30–35 cm, 15–20 kg giống/ha (tr. 26).",
        "Tổng phân 1 ha: 8–10 tấn phân chuồng, 120–150 kg N, 60–90 kg P2O5, 30–60 kg K2O; bón lót toàn bộ phân chuồng, lân và 1/3 đạm (tr. 26).",
        "Bón thúc lần 1 khi 6–7 lá: 1/3 đạm + 1/2 kali; lần 2 khi 9–10 lá: 1/3 đạm + 1/2 kali (tr. 35)."
      ],
      "source": "Tài liệu đào tạo nghề kỹ thuật trồng ngô – Sở NN&PTNT Quảng Trị, tr. 23–29 và tr. 35",
      "can_bo_sung": false,
      "content": "1. Thời vụ ở Quảng Trị\n- Vụ Đông Xuân: gieo từ 15/12 đến 20/1.\n- Vụ Hè Thu: gieo sau tiết Tiểu Mãn, từ 21/5 đến 5/6, trên chân đất đủ ẩm và chủ động tưới tiêu.\n- Vùng cao huyện Hướng Hóa: gieo sớm từ 15/4 đến 5/5 khi mùa mưa đến.\n- Vụ Thu Đông: gieo từ 15/8 đến 10/9 trên chân đất cao, ít bị ảnh hưởng mưa lụt.\n\n2. Mật độ, khoảng cách\n- Mật độ phổ biến 47.000 cây/ha (2.350 cây/sào 500 m2).\n- Khoảng cách 70 cm x 30–35 cm tùy độ phì đất và giống.\n- Lượng giống 15–20 kg/ha; nếu tỷ lệ nảy mầm 95% cần 25–30 kg/ha.\n- Mỗi hốc gieo 1 hạt; nên gieo dự phòng 2–3 hàng để dặm.\n\n3. Xử lý và gieo hạt\n- Phơi hạt dưới nắng nhẹ trước khi ngâm.\n- Đất đủ ẩm: ngâm 10–12 giờ; ngô đường và ngô hạt nhũ bột ngâm 4–5 giờ. Thay nước khi trời ấm, ủ đến khi nứt nanh rồi gieo.\n- Đất khô: không ngâm, gieo theo hàng hoặc hốc 20 x 30 cm; lấp hạt sâu 3–7 cm tùy độ ẩm và thời tiết.\n- Gieo tuần tự 2 hạt – 1 hạt với giống có tỷ lệ nảy mầm thấp.\n\n4. Bón phân\nTổng lượng cho 1 ha: 8–10 tấn phân chuồng, 120–150 kg N, 60–90 kg P2O5, 30–60 kg K2O.\n- Bón lót: toàn bộ phân chuồng, toàn bộ phân lân và 1/3 lượng đạm. Phân hữu cơ phải hoai mục, không để hạt giống tiếp xúc trực tiếp với phân.\n- Bón thúc lần 1 khi ngô 6–7 lá: 1/3 lượng đạm + 1/2 lượng kali, kết hợp làm cỏ.\n- Bón thúc lần 2 khi ngô xoáy nõn 9–10 lá: 1/3 lượng đạm + 1/2 lượng kali, kết hợp vun gốc.",
      "createdBy": "u4",
      "updatedAt": "2026-12-10T09:00:00+07:00",
      "relation": "textbook",
      "sourceId": "ngo"
    },
    {
      "id": "l20",
      "title": "Tưới nước, làm cỏ, rút cờ và thụ phấn bổ sung cho ngô",
      "topic": "Trồng trọt",
      "cropId": "c2",
      "level": "Trung cấp",
      "durationMin": 26,
      "status": "published",
      "order": 14,
      "summary": "Bài học hướng dẫn quản lý nước và các biện pháp chăm sóc đặc thù của ngô. Cây ngô cần khoảng 220 lít nước cho cả vụ. Giai đoạn 7–9 lá đến trổ cờ cần 35–40 m3/ha/ngày, độ ẩm đất 70–75%, chiếm khoảng 21% tổng lượng nước; thời kỳ nở hoa cần độ ẩm 75–80%, chiếm 24–28%; từ nở hoa đến chín sữa cần 20–24%; giai đoạn chín cần độ ẩm 60–70% và khoảng 17–18%. Trên 70% diện tích ngô ở Việt Nam nhờ nước trời, vì vậy cần giữ ẩm và thoát nước kịp thời. Làm cỏ lần 1 khi ngô 3–5 lá bằng cuốc xới nhẹ; lần 2 khi 9–10 lá, xới sâu 4–5 cm và vun gốc. Rút cờ có thể tăng năng suất 10–20%; khi cờ mới nhú 5–7 cm có thể rút bỏ 20–30% số cây. Thụ phấn bổ sung vào giai đoạn tung phấn rộ, thực hiện 8–10 giờ sáng, hai lần cách nhau 2–3 ngày, giúp giảm khuyết hạt và tăng năng suất.",
      "objectives": [
        "Tính được nhu cầu nước theo giai đoạn sinh trưởng.",
        "Trình bày được hai lần làm cỏ và độ sâu xới.",
        "Giải thích được tác dụng của rút cờ và tỷ lệ cây rút.",
        "Thực hiện đúng kỹ thuật thụ phấn bổ sung."
      ],
      "keyPoints": [
        "Tổng nước khoảng 220 lít/cây/vụ.",
        "7–9 lá đến trổ cờ: 35–40 m3/ha/ngày, ẩm 70–75%, 21% tổng nước.",
        "Nở hoa: ẩm 75–80%, 24–28% tổng nước; chín: ẩm 60–70%, 17–18%.",
        "Làm cỏ lần 1 khi 3–5 lá; lần 2 khi 9–10 lá, xới 4–5 cm.",
        "Rút cờ tăng năng suất 10–20%, rút 20–30% cây khi cờ 5–7 cm; thụ phấn bổ sung 8–10 giờ, 2 lần cách 2–3 ngày."
      ],
      "terms": [
        {
          "term": "Rút cờ",
          "definition": "Loại bỏ bông cờ của một phần cây để tập trung dinh dưỡng cho bắp và giảm che bóng."
        },
        {
          "term": "Thụ phấn bổ sung",
          "definition": "Hỗ trợ phấn rơi đều lên râu ngô trong giai đoạn tung phấn rộ."
        },
        {
          "term": "Chín sữa",
          "definition": "Giai đoạn hạt ngô chứa chất dịch sữa, quyết định khối lượng hạt."
        }
      ],
      "fieldExamples": [
        "Tổng lượng nước cây ngô cần khoảng 220 lít/cây/vụ (tr. 30).",
        "Giai đoạn 7–9 lá đến trổ cờ cần 35–40 m3/ha/ngày, độ ẩm 70–75%, chiếm 21% tổng nước (tr. 31).",
        "Rút cờ có thể tăng năng suất 10–20%; khi cờ 5–7 cm có thể rút 20–30% số cây (tr. 36).",
        "Thụ phấn bổ sung vào giai đoạn tung phấn rộ, 8–10 giờ sáng, hai lần cách 2–3 ngày (tr. 37)."
      ],
      "source": "Tài liệu đào tạo nghề kỹ thuật trồng ngô – Sở NN&PTNT Quảng Trị, tr. 29–37",
      "can_bo_sung": false,
      "content": "1. Nhu cầu nước\n- Cả vụ cây ngô cần khoảng 220 lít nước.\n- Giai đoạn 7–9 lá đến trổ cờ: 35–40 m3/ha/ngày, độ ẩm đất 70–75%, chiếm khoảng 21% tổng lượng nước.\n- Thời kỳ nở hoa: độ ẩm 75–80%, chiếm 24–28% tổng lượng nước.\n- Nở hoa đến chín sữa: chiếm 20–24% tổng lượng nước.\n- Giai đoạn chín: độ ẩm 60–70%, chiếm 17–18% tổng lượng nước.\n- Trên 70% diện tích ngô nhờ nước trời; cần chủ động giữ ẩm và thoát nước.\n\n2. Làm cỏ, xới xáo\n- Lần 1 khi ngô 3–5 lá: cuốc xới nhẹ trên mặt luống.\n- Lần 2 khi ngô 9–10 lá: xới sâu 4–5 cm, kết hợp bón phân và vun gốc.\n\n3. Rút cờ\nRút cờ có thể tăng năng suất 10–20%. Khi cờ mới nhú 5–7 cm có thể rút bỏ 20–30% số cây; chọn cây sinh trưởng kém, sâu bệnh. Trên ruộng giống cần làm đúng quy định để không ảnh hưởng nguồn phấn.\n\n4. Thụ phấn bổ sung\nThời gian tiến hành vào giai đoạn tung phấn rộ, thụ phấn vào 8–10 giờ sáng. Thực hiện hai lần, cách nhau 2–3 ngày. Dụng cụ có thể là ống tre, ống nhựa hoặc funnel có miệng 20–25 cm, đáy 3–4 cm. Thụ phấn bổ sung giúp giảm khuyết hạt, đuôi chuột và tăng năng suất.",
      "createdBy": "u4",
      "updatedAt": "2026-12-10T09:00:00+07:00",
      "relation": "textbook",
      "sourceId": "ngo"
    },
    {
      "id": "l21",
      "title": "Điều kiện vườn, làm đất và luân canh khi tái canh cà phê",
      "topic": "Trồng trọt",
      "cropId": "c8",
      "level": "Trung cấp",
      "durationMin": 26,
      "status": "published",
      "order": 15,
      "summary": "Bài học mở đầu chuyên đề tái canh cà phê bằng việc xác định khi nào phải tái canh và chuẩn bị đất đúng cách. Giáo trình nêu vườn cà phê trên 20 năm tuổi, sinh trưởng kém, năng suất nhiều năm dưới 2,0 tấn nhân/ha, không thể áp dụng biện pháp phục hồi thì phải tái canh; thực hiện cuốn chiếu mỗi năm 30–50% diện tích. Trước khi trồng, đất được cày hai lần sâu 30–40 cm theo chiều ngang và chiều dọc lô, phơi 1,5–2 tháng, bừa sâu 20–30 cm và bón 1.000 kg vôi bột/ha. Mật độ tuyến trùng quyết định thời gian luân canh: dưới 250 con/100 g đất hoặc 5 g rễ có thể tái canh ngay; 250–350 con cần luân canh 1 năm; trên 350–450 con cần 2 năm; trên 450 con cần ít nhất 3 năm. Bộ giống được nhắc đến gồm TR4–TR9, TR11–TR13 và cà phê vối lai TRS1. Bài học nhấn mạnh tái canh không chỉ là trồng lại mà là phục hồi đất, giảm tuyến trùng và chọn giống kháng bệnh.",
      "objectives": [
        "Nêu được tiêu chí buộc phải tái canh vườn cà phê.",
        "Trình bày được trình tự làm đất tái canh.",
        "Phân loại được thời gian luân canh theo mật độ tuyến trùng.",
        "Kể được các giống cà phê vối trong tài liệu."
      ],
      "keyPoints": [
        "Tái canh khi vườn trên 20 năm, năng suất dưới 2,0 tấn nhân/ha và không thể phục hồi; cuốn chiếu 30–50%/năm.",
        "Cày 2 lần sâu 30–40 cm, phơi 1,5–2 tháng, bừa 20–30 cm, bón 1.000 kg vôi/ha.",
        "Tuyến trùng dưới 250 con: tái canh ngay; 250–350: luân canh 1 năm; 350–450: 2 năm; trên 450: ít nhất 3 năm.",
        "Giống TR4–TR9, TR11–TR13, TRS1."
      ],
      "terms": [
        {
          "term": "Tái canh",
          "definition": "Trồng mới lại vườn cà phê đã già cỗi hoặc nhiễm bệnh nặng trên cùng diện tích."
        },
        {
          "term": "Luân canh",
          "definition": "Trồng cây khác trong thời gian nhất định để giảm tuyến trùng, bệnh đất trước khi trồng lại cà phê."
        },
        {
          "term": "Tuyến trùng",
          "definition": "Sinh vật nhỏ sống trong đất, ký sinh rễ và gây bệnh vàng lá, thối rễ cà phê."
        }
      ],
      "fieldExamples": [
        "Vườn trên 20 năm, năng suất nhiều năm dưới 2,0 tấn nhân/ha, không thể phục hồi thì tái canh; mỗi năm 30–50% diện tích (tr. 8).",
        "Cày 2 lần sâu 30–40 cm, phơi 1,5–2 tháng, bừa 20–30 cm, bón 1.000 kg vôi bột/ha (tr. 8–9).",
        "Luân canh 1 năm khi tuyến trùng 250–350 con; 2 năm khi trên 350–450 con; ít nhất 3 năm khi trên 450 con/100 g đất hoặc 5 g rễ (tr. 9)."
      ],
      "source": "Kỹ thuật tái canh cây cà phê, tr. 8–11",
      "can_bo_sung": false,
      "content": "1. Điều kiện vườn tái canh\nVườn cà phê trên 20 năm tuổi, sinh trưởng kém và năng suất bình quân nhiều năm dưới 2,0 tấn nhân/ha, không thể áp dụng biện pháp phục hồi thì phải tái canh. Thực hiện cuốn chiếu, mỗi năm 30–50% diện tích.\n\n2. Kỹ thuật làm đất\n- Cày 2 lần ở độ sâu 30–40 cm theo chiều ngang và chiều dọc của lô.\n- Phơi đất 1,5–2 tháng.\n- Bừa sâu 20–30 cm.\n- Bón 1.000 kg vôi bột/ha.\n\n3. Luân canh theo mật độ tuyến trùng\n- Dưới 250 con/100 g đất hoặc trong 5 g rễ: có thể tái canh ngay.\n- 250–350 con: luân canh 1 năm.\n- Trên 350–450 con: luân canh 2 năm.\n- Trên 450 con: luân canh ít nhất 3 năm.\n\n4. Giống\nCác giống cà phê vối được nêu gồm TR4, TR5, TR6, TR7, TR8, TR9, TR11, TR12, TR13 và giống lai TRS1.",
      "createdBy": "u4",
      "updatedAt": "2026-12-10T09:00:00+07:00",
      "relation": "textbook",
      "sourceId": "ca-phe"
    },
    {
      "id": "l22",
      "title": "Chuẩn bị cây giống và trồng cà phê tái canh",
      "topic": "Trồng trọt",
      "cropId": "c8",
      "level": "Trung cấp",
      "durationMin": 28,
      "status": "published",
      "order": 16,
      "summary": "Bài học đi vào khâu quyết định tỷ lệ sống của vườn tái canh: cây giống, hố trồng, xử lý tuyến trùng và thời vụ. Cây thực sinh phải 6–8 tháng tuổi, cao 25–30 cm, có 5–6 cặp lá thật, đường kính gốc 3–4 mm; bầu 13–14 x 23–24 cm. Cây ghép dùng gốc ghép 10–12 hoặc 18–20 tháng tuổi, chồi ghép cao trên 10 cm; bầu tối thiểu 15 x 25 cm, cây 18–20 tháng dùng bầu 20 x 30 cm, có 3–5 cặp cành, huấn luyện ánh sáng 10–15 ngày. Hố trồng 80 x 80 x 80 cm, khoảng cách 3 x 3 m, mật độ 1.111 cây/ha; bón lót 15–20 kg phân chuồng + 0,5 kg lân nung chảy + 1 kg vôi/hố, hoặc 10 kg phân chuồng + 3 kg hữu cơ vi sinh + 0,5 kg lân + 1 kg vôi. Xử lý tuyến trùng trước trồng 15 ngày bằng Clinoptilolite, Ethoprophos, Carbosulfan, Benfuracarb hoặc chế phẩm Trichoderma, Bacillus, Paecilomyces, Streptomyces. Trồng từ tháng 5 đến tháng 8, kết thúc trước mùa khô 1,5–2 tháng; đặt bầu thấp hơn mặt đất 10–15 cm và dùng 5–7 g thuốc chống mối mỗi hố.",
      "objectives": [
        "Nhận biết tiêu chuẩn cây giống thực sinh và cây ghép.",
        "Tính được mật độ và kích thước hố trồng.",
        "Thực hiện đúng công thức bón lót và xử lý tuyến trùng.",
        "Xác định đúng thời vụ và độ sâu trồng."
      ],
      "keyPoints": [
        "Cây thực sinh 6–8 tháng, 25–30 cm, 5–6 cặp lá, gốc 3–4 mm; bầu 13–14 x 23–24 cm.",
        "Cây ghép 10–12 hoặc 18–20 tháng; bầu 15 x 25 hoặc 20 x 30 cm; 3–5 cặp cành; huấn luyện sáng 10–15 ngày.",
        "Hố 80 x 80 x 80 cm; 3 x 3 m; 1.111 cây/ha.",
        "Bón lót 15–20 kg phân chuồng + 0,5 kg lân nung chảy + 1 kg vôi/hố.",
        "Trồng tháng 5–8; đặt bầu thấp hơn mặt đất 10–15 cm; 5–7 g thuốc chống mối/hố."
      ],
      "terms": [
        {
          "term": "Cây thực sinh",
          "definition": "Cây trồng từ hạt, bộ rễ khỏe nhưng chậm cho quả hơn cây ghép."
        },
        {
          "term": "Cây ghép",
          "definition": "Cây ghép chồi giống tốt lên gốc ghép kháng bệnh, cho quả sớm và năng suất cao."
        },
        {
          "term": "Vôi bột",
          "definition": "CaCO3 nghiền, dùng cải tạo pH và bổ sung canxi cho đất."
        }
      ],
      "fieldExamples": [
        "Cây thực sinh 6–8 tháng, cao 25–30 cm, 5–6 cặp lá, gốc 3–4 mm; bầu 13–14 x 23–24 cm (tr. 11).",
        "Hố 80 x 80 x 80 cm, khoảng cách 3 x 3 m, mật độ 1.111 cây/ha (tr. 12).",
        "Bón lót 15–20 kg phân chuồng + 0,5 kg lân nung chảy + 1 kg vôi/hố; xử lý tuyến trùng trước trồng 15 ngày (tr. 12–13).",
        "Trồng tháng 5–8; đặt bầu thấp hơn mặt đất 10–15 cm; dùng 5–7 g thuốc chống mối/hố (tr. 13–14)."
      ],
      "source": "Kỹ thuật tái canh cây cà phê, tr. 11–14",
      "can_bo_sung": false,
      "content": "1. Cây giống thực sinh\n- Tuổi cây 6–8 tháng.\n- Chiều cao 25–30 cm.\n- Số cặp lá thật 5–6 cặp.\n- Đường kính gốc 3–4 mm.\n- Kích thước bầu 13–14 x 23–24 cm.\n\n2. Cây giống ghép\n- Sử dụng cây ghép 10–12 hoặc 18–20 tháng tuổi của các dòng TR4–TR9, TR11–TR13.\n- Chồi ghép cao trên 10 cm.\n- Bầu tối thiểu 15 x 25 cm; cây 18–20 tháng dùng bầu 20 x 30 cm.\n- Có 3–5 cặp cành, sinh trưởng bình thường, không bó rễ.\n- Huấn luyện ngoài ánh sáng hoàn toàn 10–15 ngày trước khi trồng.\n\n3. Hố trồng và bón lót\n- Kích thước hố 80 x 80 x 80 cm.\n- Khoảng cách 3 x 3 m, mật độ 1.111 cây/ha.\n- Bón lót 15–20 kg phân chuồng + 0,5 kg phân lân nung chảy + 1 kg vôi/hố. Nếu thiếu phân chuồng: 10 kg phân chuồng + 3 kg hữu cơ vi sinh + 0,5 kg lân + 1 kg vôi/hố.\n- Bón lót trước trồng ít nhất 1 tháng.\n\n4. Xử lý tuyến trùng\nThực hiện trước trồng 15 ngày bằng một trong các loại: Clinoptilolite, Ethoprophos, Carbosulfan, Benfuracarb; hoặc chế phẩm sinh học Trichoderma, Bacillus, Paecilomyces, Streptomyces.\n\n5. Thời vụ và kỹ thuật trồng\n- Bắt đầu đầu mùa mưa, kết thúc trước mùa khô 1,5–2 tháng; Tây Nguyên và Đông Nam Bộ trồng tháng 5–8.\n- Đào lỗ giữa hố lớn hơn bầu, sâu bằng chiều cao bầu; rải 5–7 g thuốc chống mối đáy và miệng lỗ.\n- Cắt lát đáy bầu 1–2 cm để loại bỏ rễ cọc cong, rạch xé bầu, đặt bầu thấp hơn mặt đất 10–15 cm, lấp và nén chặt.\n- Xăm xới sau mưa lớn và trồng dặm cây chết kịp thời.",
      "createdBy": "u4",
      "updatedAt": "2026-12-10T09:00:00+07:00",
      "relation": "textbook",
      "sourceId": "ca-phe"
    },
    {
      "id": "l23",
      "title": "Cây chắn gió, cây che bóng và chăm sóc vườn cà phê",
      "topic": "Trồng trọt",
      "cropId": "c8",
      "level": "Trung cấp",
      "durationMin": 26,
      "status": "published",
      "order": 17,
      "summary": "Bài học trình bày hệ thống cây chắn gió – che bóng và các việc chăm sóc sau trồng. Đai rừng chắn gió vuông góc hoặc lệch 60 độ so với hướng gió chính, rộng 6–9 m; có thể trồng hai hàng muồng đen cách nhau 2 x 2 m hoặc ba hàng bạch đàn, tràm hoa vàng, keo tai tượng 1 x 1–2 m theo kiểu nanh sấu. Cây che bóng lâu dài gồm muồng đen 20 x 20 m, keo dậu và muồng lá nhọn 10 x 10 m, cây ăn quả 12 x 12, 15 x 15 hoặc 18 x 18 m. Tán cây che bóng khi ổn định phải cao hơn tán cà phê ít nhất 0,5–1 m; từ năm thứ 4–5 giảm dần 30–50% mật độ che bóng. Ba năm đầu có thể trồng xen đậu đỗ, cây phân xanh, cách gốc cà phê khoảng 70 cm. Sau trồng cần trồng dặm, tạo bồn đường kính 80–100 cm sâu 15–20 cm (năm đầu), mở rộng dần đến 2–2,5 m; làm cỏ 3–4 lần/năm trên hàng, mỗi bên tán 0,5 m; tủ gốc cuối mùa mưa với vật liệu cách gốc 10–15 cm.",
      "objectives": [
        "Thiết kế được đai chắn gió và mật độ cây che bóng.",
        "Nêu được thời điểm giảm mật độ che bóng.",
        "Trình bày được kỹ thuật tạo bồn và làm cỏ.",
        "Thực hiện đúng kỹ thuật tủ gốc cuối mùa mưa."
      ],
      "keyPoints": [
        "Đai chắn gió rộng 6–9 m; muồng đen 2 x 2 m hoặc ba hàng keo/bạch đàn 1 x 1–2 m.",
        "Che bóng lâu dài: muồng đen 20 x 20 m; keo dậu, muồng lá nhọn 10 x 10 m; cây ăn quả 12–18 m.",
        "Tán che bóng cao hơn tán cà phê 0,5–1 m; giảm 30–50% từ năm 4–5.",
        "Bồn năm đầu 80–100 cm, sâu 15–20 cm; mở rộng đến 2–2,5 m.",
        "Tủ gốc cuối mùa mưa, vật liệu cách gốc 10–15 cm."
      ],
      "terms": [
        {
          "term": "Đai rừng chắn gió",
          "definition": "Dải cây trồng chắn gió, giảm tốc độ gió và hạn chế bốc hơi nước."
        },
        {
          "term": "Cây che bóng",
          "definition": "Cây tán cao trồng xen để giảm ánh sáng trực tiếp và điều hòa tiểu khí hậu vườn."
        },
        {
          "term": "Tạo bồn",
          "definition": "Đào vành đất quanh gốc để giữ nước, giữ phân và thuận lợi tưới."
        }
      ],
      "fieldExamples": [
        "Đai chắn gió rộng 6–9 m; muồng đen 2 x 2 m hoặc ba hàng keo tai tượng, tràm hoa vàng 1 x 1–2 m (tr. 14).",
        "Che bóng lâu dài: muồng đen 20 x 20 m; keo dậu, muồng lá nhọn 10 x 10 m; cây ăn quả 12 x 12, 15 x 15, 18 x 18 m (tr. 14–15).",
        "Từ năm thứ 4–5 giảm 30–50% mật độ cây che bóng (tr. 15)."
      ],
      "source": "Kỹ thuật tái canh cây cà phê, tr. 13–16",
      "can_bo_sung": false,
      "content": "1. Cây chắn gió\n- Đai rừng chắn gió thẳng góc hoặc lệch 60 độ so với hướng gió chính, rộng 6–9 m.\n- Có thể trồng hai hàng muồng đen, hàng cách hàng 2 m, cây cách cây 2 m; hoặc ba hàng bạch đàn, tràm hoa vàng, keo tai tượng, hàng cách hàng 1 m, cây cách cây 1–2 m, trồng nanh sấu.\n- Nên trồng đai rừng trước trồng cà phê 1–2 tháng.\n\n2. Cây che bóng\n- Tạm thời: cốt khí, muồng hoa vàng, đậu công; gieo 2–3 hàng cà phê một hàng cây che bóng.\n- Lâu dài: muồng đen 20 x 20 m; keo dậu, muồng lá nhọn 10 x 10 m; sầu riêng, chôm chôm, bơ 12 x 12, 15 x 15 hoặc 18 x 18 m.\n- Tán cây che bóng khi ổn định phải cách mặt trên tán cà phê ít nhất 0,5–1 m.\n- Từ năm thứ 4–5 giảm dần mật độ che bóng 30–50%.\n\n3. Trồng xen\nBa năm đầu trồng xen đậu đỗ ăn hạt và cây phân xanh họ đậu; cây xen cách gốc cà phê khoảng 70 cm. Trên đất dốc trên 8 độ trồng cỏ stylo, đậu lông để chống xói mòn.\n\n4. Chăm sóc sau trồng\n- Trồng dặm cây chết, cây yếu trước khi kết thúc mùa mưa ít nhất 1 tháng.\n- Tạo bồn sau trồng 1–2 tháng, trước khi mùa mưa kết thúc 1–2 tháng: năm đầu đường kính 80–100 cm, sâu 15–20 cm; các năm sau mở rộng đến 2–2,5 m.\n- Làm cỏ 3–4 lần/năm trên hàng, rộng ra ngoài tán mỗi bên 0,5 m; đất dốc làm cỏ theo băng.\n- Tủ gốc cuối mùa mưa bằng rơm rạ, cây phân xanh, đậu đỗ; vật liệu cách gốc 10–15 cm, rãnh ép xanh ở mép tán.",
      "createdBy": "u4",
      "updatedAt": "2026-12-10T09:00:00+07:00",
      "relation": "textbook",
      "sourceId": "ca-phe"
    },
    {
      "id": "l24",
      "title": "Tưới nước, bón phân và tạo hình cà phê",
      "topic": "Đất và phân bón",
      "cropId": "c8",
      "level": "Trung cấp",
      "durationMin": 30,
      "status": "published",
      "order": 18,
      "summary": "Bài học đi sâu vào ba trụ cột của vườn cà phê kinh doanh: nước, phân và tạo hình. Độ ẩm cần tưới ở tầng 0–30 cm với đất bazan khoảng 27% khối lượng đất khô; cà phê cần khoảng 2 tháng khô hạn để phân hóa mầm hoa, thường tưới lần đầu vào tháng 2. Lượng nước 400–500 lít/gốc với chu kỳ 25–30 ngày cho cà phê kinh doanh; bảng định lượng cho thời kỳ kiến thiết cơ bản là 400–500 m3/ha/lần hoặc 200–300 lít/gốc/lần, thời kỳ kinh doanh 500–600 m3/ha/lần hoặc 400–500 lít/gốc/lần. Tưới nhỏ giọt 2–6 lít/giờ tiết kiệm 30–50% nước. Lượng phân tính cho năng suất 3–4 tấn nhân/ha trên đất bazan và 2,5–3,5 tấn/ha trên đất xám; mỗi tấn nhân tăng thêm cần bón thêm 150 kg urê + 100 kg lân nung chảy + 120 kg kali clorua. Phân chuồng 15–20 tấn/ha hoặc hữu cơ vi sinh 4.000–5.000 kg/ha. Tạo hình bằng hãm ngọn: cây thực sinh 1,2–1,4 m, cây ghép 1,0–1,1 m; duy trì chiều cao cây 1,6–1,7 m; cắt tỉa 2 lần/năm cách nhau 5–6 tháng.",
      "objectives": [
        "Xác định được thời điểm tưới lần đầu và độ ẩm cần tưới.",
        "Tính được lượng nước theo thời kỳ kiến thiết và kinh doanh.",
        "Tính được lượng phân tăng thêm khi năng suất tăng.",
        "Trình bày được kỹ thuật hãm ngọn và cắt tỉa."
      ],
      "keyPoints": [
        "Độ ẩm tầng 0–30 cm trên đất bazan khoảng 27%; tưới lần đầu thường tháng 2.",
        "400–500 lít/gốc, chu kỳ 25–30 ngày; KTCB 400–500 m3/ha/lần hoặc 200–300 lít/gốc; kinh doanh 500–600 m3/ha hoặc 400–500 lít/gốc.",
        "Tưới nhỏ giọt 2–6 lít/giờ, tiết kiệm 30–50% nước.",
        "Mỗi tấn nhân tăng thêm: 150 kg urê + 100 kg lân nung chảy + 120 kg kali clorua.",
        "Hãm ngọn thực sinh 1,2–1,4 m; ghép 1,0–1,1 m; cao cây 1,6–1,7 m; cắt tỉa 2 lần/năm cách 5–6 tháng."
      ],
      "terms": [
        {
          "term": "Hãm ngọn",
          "definition": "Cắt ngọn thân chính để tập trung dinh dưỡng cho cành cơ bản và tạo tán."
        },
        {
          "term": "Tưới nhỏ giọt",
          "definition": "Đưa nước và phân qua ống nhỏ giọt đến vùng rễ với lưu lượng 2–6 lít/giờ."
        },
        {
          "term": "Cành vô hiệu",
          "definition": "Cành khô, sâu bệnh, già cỗi hoặc mọc sát đất, cần cắt bỏ khi tỉa cành."
        }
      ],
      "fieldExamples": [
        "Độ ẩm cần tưới tầng 0–30 cm trên đất bazan khoảng 27% so với trọng lượng đất khô; tưới lần đầu thường vào tháng 2 (tr. 17).",
        "400–500 lít/gốc, chu kỳ 25–30 ngày; KTCB 400–500 m3/ha/lần hoặc 200–300 lít/gốc; kinh doanh 500–600 m3/ha hoặc 400–500 lít/gốc (tr. 18).",
        "Tưới nhỏ giọt 2–6 lít/giờ, tiết kiệm 30–50% nước (tr. 19).",
        "Mỗi tấn nhân tăng thêm bón 150 kg urê + 100 kg lân nung chảy + 120 kg kali clorua (tr. 19)."
      ],
      "source": "Kỹ thuật tái canh cây cà phê, tr. 16–23",
      "can_bo_sung": false,
      "content": "1. Tưới nước\n- Xác định thời điểm tưới lần đầu dựa vào độ ẩm đất hoặc mức phân hóa mầm hoa. Cà phê cần khoảng 2 tháng khô hạn để phân hóa mầm hoa; ở Tây Nguyên thường tưới lần đầu vào tháng 2.\n- Độ ẩm cần tưới ở tầng 0–30 cm với đất bazan khoảng 27% so với trọng lượng đất khô.\n- Lượng nước 400–500 lít/gốc, chu kỳ 25–30 ngày.\n- Bảng định lượng: thời kỳ kiến thiết cơ bản 400–500 m3/ha/lần hoặc 200–300 lít/gốc/lần; thời kỳ kinh doanh 500–600 m3/ha/lần hoặc 400–500 lít/gốc/lần; chu kỳ 25–30 ngày.\n- Tưới nhỏ giọt 2–6 lít/giờ, tiết kiệm 30–50% nước.\n\n2. Bón phân\n- Lượng phân tính cho năng suất 3–4 tấn nhân/ha trên đất bazan và 2,5–3,5 tấn nhân/ha trên đất xám.\n- Mỗi tấn nhân tăng thêm bón thêm 150 kg urê + 100 kg lân nung chảy + 120 kg kali clorua.\n- Phân chuồng 15–20 tấn/ha; hữu cơ sinh học hoặc hữu cơ vi sinh 4.000–5.000 kg/ha.\n- Bón theo rãnh đầu hoặc giữa mùa mưa, rãnh rộng 20 cm, sâu 15–20 cm, lấp đất; lần sau đổi hướng rãnh.\n\n3. Tạo hình, tỉa cành\n- Tạo bộ khung 1–2 thân chính, bấm ngọn 2–3 lần để cành cơ bản khỏe.\n- Hãm ngọn lần đầu: cây thực sinh 1,2–1,4 m; cây ghép 1,0–1,1 m. Cắt cách đốt trên cùng 4–5 cm.\n- Lần hai: khi 50–70% cành cấp 1 có cành cấp 2, nuôi chồi vượt cao 0,3–0,4 m, duy trì cây cao 1,6–1,7 m; đánh bỏ chồi vượt thường xuyên.\n- Cắt tỉa 2 lần/năm cách nhau 5–6 tháng: sau thu hoạch cắt cành vô hiệu; giữa mùa mưa tháng 6–7 tỉa cành thứ cấp không thuận lợi.",
      "createdBy": "u4",
      "updatedAt": "2026-12-10T09:00:00+07:00",
      "relation": "textbook",
      "sourceId": "ca-phe"
    },
    {
      "id": "l25",
      "title": "Sâu hại cà phê và biện pháp phòng trừ",
      "topic": "Sâu bệnh",
      "cropId": "c8",
      "level": "Trung cấp",
      "durationMin": 28,
      "status": "published",
      "order": 19,
      "summary": "Bài học nhận diện năm nhóm sâu hại chính trên cà phê cùng ngưỡng và cách xử lý. Rệp vảy xanh và rệp vảy nâu làm cây phát triển kém, xuất hiện nhiều kiến và nấm muội đen; chồi non và quả non bị phủ kín nấm muội, giảm quang hợp. Có thể dùng Chlorpyrifos ethyl (Mapy 48EC), Profenofos (Selecron 500EC), Cypermethrin + Profenofos (Polytrin P 440EC), Imidacloprid (Admire 200OD), Spirotetramat (Movento 150OD) hoặc Dinotefuran (Cheer 20WP), chỉ phun cây bị hại. Rệp sáp hại quả phủ nấm muội đen lên chùm quả, làm lá úa và quả rụng; khi mới xuất hiện nên cắt đốt cành, khi nặng phun kỹ vào chùm quả. Rệp sáp hại rễ cần kiểm tra cổ rễ mùa mưa, xử lý khi trên 100 con/gốc. Mọt đục quả làm mất nhân, cần vệ sinh vườn, thu hái quả chín sớm và bảo quản hạt dưới 13% ẩm. Mọt đục cành gây héo và chết khô, phải cắt cành cách lỗ đục ít nhất 8 cm và đốt; hiện chưa có thuốc đặc trị. Ve sầu làm cây vàng úa, còi cọc với trên 500 lỗ/bồn; bảo vệ kiến và tưới Metarhizium anisopliae quanh gốc vào đầu và giữa mùa mưa.",
      "objectives": [
        "Nhận diện được triệu chứng của năm nhóm sâu hại cà phê.",
        "Nêu được ngưỡng xử lý rệp sáp hại rễ và ve sầu.",
        "Chọn được biện pháp canh tác và sinh học phù hợp.",
        "Biết giới hạn của thuốc hóa học với mọt đục cành."
      ],
      "keyPoints": [
        "Rệp vảy: kiến và nấm muội đen; chỉ phun cây bị hại.",
        "Rệp sáp hại rễ: xử lý khi trên 100 con/gốc; cây nặng đào bỏ, đốt.",
        "Mọt đục quả: bảo quản hạt dưới 13% ẩm; mọt đục cành cắt cách lỗ 8 cm, chưa có thuốc đặc trị.",
        "Ve sầu: trên 500 lỗ/bồn; bảo vệ kiến, dùng Metarhizium anisopliae.",
        "Rệp sáp hại quả: cắt đốt cành khi mới xuất hiện, phun kỹ chùm quả khi nặng."
      ],
      "terms": [
        {
          "term": "Nấm muội đen",
          "definition": "Lớp nấm màu đen phát triển trên mật ngọt do rệp tiết ra, làm giảm quang hợp."
        },
        {
          "term": "Mọt đục quả",
          "definition": "Côn trùng đục vào quả cà phê, ăn hạt và làm mất nhân."
        },
        {
          "term": "Metarhizium anisopliae",
          "definition": "Nấm ký sinh côn trùng được dùng tưới quanh gốc để phòng ve sầu."
        }
      ],
      "fieldExamples": [
        "Rệp sáp hại rễ: xử lý khi mật độ trên 100 con/gốc; cây bị nặng đào bỏ, thu gom và đốt (tr. 25).",
        "Mọt đục cành: cắt cành cách lỗ đục ít nhất 8 cm về phía gốc và đốt; hiện chưa có thuốc đặc trị (tr. 26).",
        "Ve sầu: trên 500 lỗ đục/bồn; dùng Metarhizium anisopliae tưới quanh gốc đầu và giữa mùa mưa (tr. 26).",
        "Mọt đục quả: bảo quản hạt cà phê ở ẩm độ dưới 13% (tr. 25)."
      ],
      "source": "Kỹ thuật tái canh cây cà phê, tr. 24–26",
      "can_bo_sung": false,
      "content": "1. Rệp vảy xanh và rệp vảy nâu\nTriệu chứng: cây phát triển kém, có nhiều kiến và nấm muội đen; chồi non, quả non bị rệp phủ kín nấm muội đen, giảm quang hợp.\nPhòng trừ: chỉ phun thuốc khi cần và chỉ phun cây bị hại. Hoạt chất có thể dùng: Chlorpyrifos ethyl (Mapy 48EC), Profenofos (Selecron 500EC), Cypermethrin + Profenofos (Polytrin P 440EC), Imidacloprid (Admire 200OD), Spirotetramat (Movento 150OD), Dinotefuran (Cheer 20WP).\n\n2. Rệp sáp hại quả\nTriệu chứng: nấm muội đen bao phủ chùm quả, cành mang quả, lá; lá úa vàng, quả khô và rụng nhiều; cây còi cọc.\nPhòng trừ: khi mới xuất hiện, cắt đốt cành bị rệp. Khi nặng, cắt tỉa thông thoáng, làm sạch cỏ và phun kỹ vào chùm quả bằng Profenofos, Cypermethrin + Profenofos, Imidacloprid, Spirotetramat hoặc Dinotefuran để thuốc tiếp xúc trứng và rệp non.\n\n3. Rệp sáp hại rễ\nKiểm tra định kỳ phần cổ rễ dưới mặt đất trong mùa mưa, nhất là vùng có tiền sử rệp sáp hại gốc. Khi mật độ trên 100 con/gốc, dùng thuốc tương tự rệp sáp hại quả. Cây bị nặng dưới gốc nên đào bỏ, thu gom và đốt.\n\n4. Mọt đục quả\nQuả bị hại thường mất một nhân, có trường hợp mất cả hai nhân.\nPhòng trừ: vệ sinh đồng ruộng; thu hái quả chín trên cây bất cứ lúc nào; bảo quản hạt ở ẩm độ dưới 13%. Vùng bị nặng nhiều năm có thể phun thuốc hóa học toàn vườn.\n\n5. Mọt đục cành\nBa giai đoạn: vảy bao hình tam giác ở đốt cành đen lại và lá gần lỗ đục rụng; cành héo, còn vài cặp lá đầu cành; cành chết khô.\nPhòng trừ: cắt bỏ sớm cành mới bị đục, cách lỗ đục ít nhất 8 cm về phía gốc và đốt. Hiện chưa có thuốc đặc trị.\n\n6. Ve sầu\nCây vàng úa, còi cọc, có rất nhiều lỗ nhỏ dưới bồn, trên 500 lỗ/bồn; dễ nhầm với thiếu dinh dưỡng và bệnh vàng lá thối rễ.\nPhòng trừ: bảo vệ kiến đen, kiến vàng; tưới chế phẩm Metarhizium anisopliae quanh gốc vào đầu và giữa mùa mưa; hạn chế thuốc hóa học vì hiệu quả thấp và không an toàn cho môi trường.",
      "createdBy": "u4",
      "updatedAt": "2026-12-10T09:00:00+07:00",
      "relation": "textbook",
      "sourceId": "ca-phe"
    },
    {
      "id": "l26",
      "title": "Bệnh hại cà phê và quy trình xử lý",
      "topic": "Sâu bệnh",
      "cropId": "c8",
      "level": "Trung cấp",
      "durationMin": 32,
      "status": "published",
      "order": 20,
      "summary": "Bài học bao quát bảy bệnh hại chính trên cà phê, từ triệu chứng đến biện pháp. Bệnh gỉ sắt tạo chấm vàng nhạt dưới lá, sau thành bột vàng cam làm cháy lá; biện pháp hiệu quả nhất là dùng giống kháng Cartimor, TR4, TR5, TR6, TR9, TR13, loại bỏ cây bệnh trong vườn ươm và có thể phun Difenoconazole, Propiconazole. Bệnh thán thư gây đốm cháy đen trên lá, thối cuống quả, khô cành; phòng bằng vườn thông thoáng, bón cân đối và phun Propineb, Tebuconazole, Trifloxystrobin, Azoxystrobin, Difenoconazole, Carbendazim hoặc Copper Hydroxide từ tháng 6–8, 2–3 lần cách 15 ngày. Bệnh tảo đỏ xuất hiện khi trên 30% tán bị hại thì phải phun thuốc. Nấm hồng dùng Validacin 3SC hoặc Tung vali 3SL pha 2%, Anvil 5SC pha 0,2%, phun trước khi có bột hồng. Thối nứt thân quét vôi thân 40–60 cm vào tháng 4–5 và dùng Copper Hydroxide. Lở cổ rễ dùng lưới che 50% sáng, Trichoderma, Validamycin A. Vàng lá thối rễ do tuyến trùng được xử lý bằng Trichoderma, Paecilomyces lilacinus, tưới 3–4 lít/gốc, rải 50 g thuốc hạt/hố và trồng dặm sau 45 ngày.",
      "objectives": [
        "Nhận diện được triệu chứng bảy bệnh hại cà phê.",
        "Chọn được giống kháng bệnh gỉ sắt.",
        "Trình bày được lịch phun thán thư tháng 6–8.",
        "Nêu được quy trình xử lý bệnh vàng lá thối rễ."
      ],
      "keyPoints": [
        "Gỉ sắt: giống kháng Cartimor, TR4/5/6/9/13; Difenoconazole, Propiconazole.",
        "Thán thư: phun tháng 6–8, 2–3 lần cách 15 ngày.",
        "Tảo đỏ: phun khi trên 30% tán bị hại.",
        "Nấm hồng: Validacin 3SC/Tung vali 3SL 2%, Anvil 5SC 0,2%.",
        "Thối nứt thân: quét vôi 40–60 cm tháng 4–5; vàng lá thối rễ: 3–4 lít/gốc, 50 g hạt/hố, trồng dặm sau 45 ngày."
      ],
      "terms": [
        {
          "term": "Bệnh gỉ sắt",
          "definition": "Bệnh nấm gây chấm vàng cam dưới lá, làm lá cháy và rụng."
        },
        {
          "term": "Bệnh thán thư",
          "definition": "Bệnh nấm gây đốm cháy lá, thối cuống quả và khô cành."
        },
        {
          "term": "Paecilomyces lilacinus",
          "definition": "Nấm đối kháng ký sinh trứng và tuyến trùng, dùng phòng bệnh rễ."
        }
      ],
      "fieldExamples": [
        "Bệnh gỉ sắt: dùng giống kháng Cartimor, TR4, TR5, TR6, TR9, TR13; phun Difenoconazole, Propiconazole (tr. 26).",
        "Thán thư: phun từ tháng 6–8, 2–3 lần cách nhau 15 ngày (tr. 27).",
        "Tảo đỏ: phun thuốc khi bệnh gây hại trên 30% tán (tr. 27).",
        "Nấm hồng: Validacin 3SC, Tung vali 3SL pha 2% hoặc Anvil 5SC pha 0,2% (tr. 28).",
        "Vàng lá thối rễ: tưới 3–4 lít/gốc, rải 50 g thuốc hạt/hố, trồng dặm sau 45 ngày (tr. 29)."
      ],
      "source": "Kỹ thuật tái canh cây cà phê, tr. 26–29",
      "can_bo_sung": false,
      "content": "1. Bệnh gỉ sắt\nTriệu chứng: mặt dưới lá có chấm vàng nhạt, sau thành bột vàng cam sáng, làm cháy tế bào lá; vết cháy liên kết làm cháy toàn lá, lá khô và rụng.\nPhòng trừ: dùng giống kháng cao như Cartimor, TR4, TR5, TR6, TR9, TR13; loại bỏ cây con bị bệnh trong vườn ươm; có thể phun Difenoconazole, Propiconazole.\n\n2. Bệnh thán thư\nTriệu chứng: đốm cháy đen trên lá liên kết làm lá khô; vết bệnh trên quả, thường ở cuống quả; cuống thối đen làm rụng quả; nặng gây khô cành, khô quả.\nPhòng trừ: làm cỏ, cắt cành tạo tán, tỉa cây chắn gió – che bóng cho vườn thông thoáng; bón phân cân đối. Khi nặng phun Propineb, Tebuconazole, Trifloxystrobin, Azoxystrobin, Difenoconazole, Carbendazim hoặc Copper Hydroxide; phun tháng 6–8, 2–3 lần cách 15 ngày.\n\n3. Bệnh tảo đỏ\nTriệu chứng: nhiều chấm loang lổ trên mặt trên của cành, hệ sợi xếp sát, màu xanh rêu hoặc đỏ gạch.\nPhòng trừ: làm cỏ, cắt cành tạo tán, tỉa cây che bóng; cắt bỏ cành bị nặng. Khi bệnh hại trên 30% tán phải phun thuốc hóa học.\n\n4. Bệnh nấm hồng\nTriệu chứng: chấm trắng như bụi phấn trên cành mang quả, sau thành lớp phấn hồng; chạy dọc mặt dưới cành, cuống quả, làm cành chết và quả rụng.\nPhòng trừ: kiểm tra vườn, cắt bỏ và thiêu hủy cành bệnh. Phun Validacin 3SC hoặc Tung vali 3SL pha 2%, hoặc Anvil 5SC pha 0,2%, trước khi vết bệnh có bột hồng.\n\n5. Bệnh thối nứt thân\nTriệu chứng: cây phát triển kém, lá héo rũ rồi chết khô; vết thối nhũn trên thân, dễ bóc vỏ, mạch gỗ khô.\nPhòng trừ: vườn thông thoáng; quét vôi thân cách mặt đất 40–60 cm vào tháng 4–5; phun Trichoderma đầu mùa mưa; cạo sạch vỏ bệnh, thu gom tiêu hủy và quét Copper Hydroxide.\n\n6. Bệnh lở cổ rễ\nTriệu chứng: cổ rễ thối đen, thắt lại, cây héo rũ và chết; gặp nhiều ở vườn ươm và cà phê kiến thiết cơ bản.\nPhòng trừ: không tưới quá ẩm; che lưới 50% ánh sáng; bóp bầu, luân chuyển bầu; nhổ bỏ cây bệnh sớm; phun Trichoderma định kỳ; dùng Validamycin A khi cần.\n\n7. Bệnh vàng lá thối rễ\nTriệu chứng: cây sinh trưởng kém, lá vàng úa, khô đầu lá; rễ có vệt thối đen hoặc nốt sưng; mất rễ cọc, dễ đổ; xuất hiện thành từng vùng.\nPhòng trừ: dùng Trichoderma, Paecilomyces lilacinus; không dùng đất nhiễm tuyến trùng vào bầu; thay vị trí vườn ươm; xử lý bầu bằng Ethoprophos, Abamectin, sau 2 ngày tưới Copper oxychloride, lặp lại sau 10–15 ngày; tưới 3–4 lít/gốc, rải 50 g thuốc hạt/hố; nhổ bỏ cây bệnh nặng, đào phơi hố và xử lý trước trồng dặm 45 ngày.",
      "createdBy": "u4",
      "updatedAt": "2026-12-10T09:00:00+07:00",
      "relation": "textbook",
      "sourceId": "ca-phe"
    },
    {
      "id": "l27",
      "title": "Nông nghiệp hữu cơ: khái niệm, nguyên tắc và lịch sử",
      "topic": "Nông nghiệp hữu cơ",
      "cropId": "",
      "level": "Cơ bản",
      "durationMin": 24,
      "status": "published",
      "order": 21,
      "summary": "Bài học mở đầu chuyên đề bằng định nghĩa và hệ thống nguyên tắc của nông nghiệp hữu cơ. Nông nghiệp hữu cơ là hệ thống quản lý sản xuất dựa trên các quá trình tự nhiên, đa dạng sinh học và chu trình sinh thái, hạn chế tối đa đầu vào hóa học và không dùng sinh vật biến đổi gen. Giáo trình trình bày các hệ thống nông nghiệp thay thế như hữu cơ, sinh thái, tự nhiên, canh tác không làm đất và nông nghiệp bền vững. IFOAM năm 1992 đưa ra 12 nguyên tắc, trong đó bốn trụ cột là sức khỏe, sinh thái, công bằng và cẩn trọng. Giai đoạn chuyển đổi từ canh tác thông thường sang hữu cơ thường giảm năng suất 20–30% trong những năm đầu do đất và hệ sinh vật chưa cân bằng. Lịch sử gắn với Steiner, Rodale, Howard, Balfour từ thập niên 1920–1940; tiêu chuẩn Soil Association năm 1967; EU 2092/91 năm 1991 và USDA hữu cơ tháng 10/2002. Năm 2009 thế giới có 37,23 triệu ha hữu cơ, 1,8 triệu nông dân và thị trường 54,9 triệu USD. Việt Nam có trên 10.000 ha, hơn 2.000 hộ, với sự hỗ trợ của ADDA.",
      "objectives": [
        "Phát biểu được định nghĩa nông nghiệp hữu cơ.",
        "Nêu được bốn trụ cột trong 12 nguyên tắc IFOAM.",
        "Giải thích vì sao năng suất giảm trong giai đoạn chuyển đổi.",
        "Kể được các mốc lịch sử và số liệu toàn cầu năm 2009."
      ],
      "keyPoints": [
        "Nông nghiệp hữu cơ dựa trên quá trình tự nhiên, đa dạng sinh học, không dùng hóa chất tổng hợp và GMO.",
        "12 nguyên tắc IFOAM 1992, bốn trụ cột: sức khỏe, sinh thái, công bằng, cẩn trọng.",
        "Chuyển đổi giảm năng suất 20–30%.",
        "Soil Association 1967; EU 2092/91 năm 1991; USDA tháng 10/2002.",
        "Năm 2009: 37,23 triệu ha, 1,8 triệu nông dân, 54,9 triệu USD.",
        "Việt Nam trên 10.000 ha, hơn 2.000 hộ."
      ],
      "terms": [
        {
          "term": "IFOAM",
          "definition": "Liên đoàn Quốc tế các Phong trào Nông nghiệp Hữu cơ, ban hành nguyên tắc và tiêu chuẩn hữu cơ."
        },
        {
          "term": "Giai đoạn chuyển đổi",
          "definition": "Thời gian chuyển từ canh tác thông thường sang hữu cơ, đất và hệ sinh vật dần cân bằng."
        },
        {
          "term": "Nông nghiệp bền vững",
          "definition": "Hệ thống sản xuất cân bằng kinh tế, môi trường và xã hội, hữu cơ là một hướng trong đó."
        }
      ],
      "fieldExamples": [
        "IFOAM năm 1992 đưa ra 12 nguyên tắc, với bốn trụ cột: sức khỏe, sinh thái, công bằng, cẩn trọng (tr. 16–17).",
        "Chuyển đổi sang hữu cơ có thể giảm năng suất 20–30% (tr. 18).",
        "Năm 2009 thế giới có 37,23 triệu ha hữu cơ và 1,8 triệu nông dân (tr. 19–21).",
        "Việt Nam có trên 10.000 ha, hơn 2.000 hộ sản xuất hữu cơ (tr. 23)."
      ],
      "source": "Giáo trình Nông nghiệp hữu cơ, tr. 9–24",
      "can_bo_sung": false,
      "content": "1. Khái niệm\nNông nghiệp hữu cơ là hệ thống quản lý sản xuất dựa trên các quá trình tự nhiên, đa dạng sinh học và chu trình sinh thái của địa phương; hạn chế tối đa việc sử dụng đầu vào hóa học tổng hợp và không sử dụng sinh vật biến đổi gen.\n\n2. Các hệ thống nông nghiệp thay thế\nGiáo trình giới thiệu nông nghiệp hữu cơ, nông nghiệp sinh thái, nông nghiệp tự nhiên, canh tác không làm đất và nông nghiệp bền vững. Các hệ thống đều nhấn mạnh sức khỏe đất, đa dạng sinh học và giảm phụ thuộc đầu vào ngoài.\n\n3. 12 nguyên tắc IFOAM\nIFOAM năm 1992 đưa ra 12 nguyên tắc, xoay quanh bốn trụ cột: sức khỏe, sinh thái, công bằng và cẩn trọng. Sản xuất hữu cơ phải duy trì sức khỏe đất, cây trồng, vật nuôi và con người; vận hành theo nguyên lý sinh thái; bảo đảm công bằng cho người sản xuất và tiêu dùng; áp dụng cách tiếp cận cẩn trọng với công nghệ mới.\n\n4. Giai đoạn chuyển đổi\nKhi chuyển từ canh tác thông thường sang hữu cơ, năng suất thường giảm 20–30% trong những năm đầu do đất chưa phục hồi và hệ sinh vật chưa cân bằng. Cần xây dựng độ phì đất bằng hữu cơ, luân canh và che phủ trước khi đạt năng suất ổn định.\n\n5. Lịch sử và hiện trạng\n- Thập niên 1920–1940: Steiner, Rodale, Howard, Balfour đặt nền tảng.\n- 1967: Soil Association ban hành tiêu chuẩn hữu cơ.\n- 1970: những sản phẩm hữu cơ đầu tiên xuất hiện trên thị trường.\n- 1991: EU ban hành Quy định 2092/91.\n- Tháng 10/2002: USDA công bố tiêu chuẩn hữu cơ Hoa Kỳ.\n- Năm 2009: 37,23 triệu ha hữu cơ, 1,8 triệu nông dân, giá trị thị trường 54,9 triệu USD.\n- Việt Nam: trên 10.000 ha, hơn 2.000 hộ, có hỗ trợ của ADDA.",
      "createdBy": "u4",
      "updatedAt": "2026-12-10T09:00:00+07:00",
      "relation": "textbook",
      "sourceId": "huu-co"
    },
    {
      "id": "l28",
      "title": "Đất và độ phì trong nông nghiệp hữu cơ",
      "topic": "Nông nghiệp hữu cơ",
      "cropId": "",
      "level": "Trung cấp",
      "durationMin": 26,
      "status": "published",
      "order": 22,
      "summary": "Bài học đặt đất làm trung tâm của nông nghiệp hữu cơ. Giáo trình nêu năm tiêu chí đánh giá đất khỏe: có độ sâu tầng canh tác, giàu hữu cơ, kết cấu tốt, đa dạng sinh vật và không bị ô nhiễm. Kết cấu đất tốt hình thành các hạt kết 2–3 mm, giúp giữ nước và không khí. Trong đất khỏe, khoảng 80% khối lượng sinh vật là vi sinh vật và 20% là động vật đất; hệ sinh vật phân giải hữu cơ, tạo mùn và cung cấp dinh dưỡng cho cây. Một tấn mùn chứa khoảng 50 kg N và 580 kg C; hệ số mùn của phân chuồng khoảng 0,35. Bảng 2.1 cho thấy hiệu quả luân canh đến cân bằng hữu cơ đất: củ cải đường –3,40; khoai tây –2,75; ngô –2,05; lúa mì –1,05; đồng cỏ +1,80 và luân canh có cây họ đậu +1,50 tấn/ha. Làm đất hữu cơ không nên lật sâu đảo tầng, chỉ nên làm một lần và giữ tàn dư, che phủ để bảo vệ sinh vật đất. Bài học giúp học viên hiểu vì sao hữu cơ ưu tiên nuôi đất trước khi nuôi cây.",
      "objectives": [
        "Nêu được năm tiêu chí của đất khỏe.",
        "Giải thích vai trò hạt kết và hệ sinh vật đất.",
        "Tính được lượng N, C trong mùn và hệ số mùn phân chuồng.",
        "Đọc được bảng cân bằng hữu cơ theo cây trồng.",
        "Trình bày nguyên tắc làm đất không đảo tầng."
      ],
      "keyPoints": [
        "Năm tiêu chí: tầng canh tác sâu, giàu hữu cơ, kết cấu tốt, đa dạng sinh vật, không ô nhiễm.",
        "Hạt kết 2–3 mm; 80% sinh vật đất là vi sinh vật, 20% là động vật.",
        "1 tấn mùn = 50 kg N + 580 kg C; hệ số mùn phân chuồng 0,35.",
        "Bảng 2.1: củ cải đường –3,40; khoai tây –2,75; ngô –2,05; lúa mì –1,05; đồng cỏ +1,80; luân canh họ đậu +1,50 tấn/ha.",
        "Không lật sâu đảo tầng; làm đất một lần, giữ tàn dư và che phủ."
      ],
      "terms": [
        {
          "term": "Mùn",
          "definition": "Chất hữu cơ đã phân giải ổn định, quyết định độ phì và khả năng giữ dinh dưỡng của đất."
        },
        {
          "term": "Hạt kết",
          "definition": "Cấu trúc đất dạng hạt 2–3 mm, tạo khoảng trống cho nước và không khí."
        },
        {
          "term": "Hệ số mùn",
          "definition": "Tỷ lệ chất hữu cơ của vật liệu được chuyển thành mùn ổn định trong đất."
        }
      ],
      "fieldExamples": [
        "Kết cấu đất tốt có các hạt kết 2–3 mm (tr. 27).",
        "Khoảng 80% sinh vật đất là vi sinh vật, 20% là động vật (tr. 28).",
        "Một tấn mùn chứa khoảng 50 kg N và 580 kg C; hệ số mùn của phân chuồng khoảng 0,35 (tr. 31).",
        "Bảng 2.1: củ cải đường –3,40; khoai tây –2,75; ngô –2,05; lúa mì –1,05; đồng cỏ +1,80; luân canh họ đậu +1,50 tấn/ha (tr. 33)."
      ],
      "source": "Giáo trình Nông nghiệp hữu cơ, tr. 25–37",
      "can_bo_sung": false,
      "content": "1. Đất – trung tâm của nông nghiệp hữu cơ\nNông nghiệp hữu cơ lấy đất làm trung tâm, xây dựng độ phì bằng hữu cơ, luân canh, che phủ và sinh vật đất thay vì phân khoáng dễ tan.\n\n2. Năm tiêu chí đất khỏe\n- Tầng canh tác sâu, thuận lợi cho rễ.\n- Giàu chất hữu cơ và mùn.\n- Kết cấu tốt, có hạt kết 2–3 mm.\n- Đa dạng sinh vật đất.\n- Không bị ô nhiễm kim loại nặng, thuốc bảo vệ thực vật.\n\n3. Hệ sinh vật đất\nKhoảng 80% sinh vật đất là vi sinh vật, 20% là động vật đất. Vi sinh vật phân giải hữu cơ, cố định đạm, hòa tan lân; động vật đất nghiền nhỏ tàn dư và tạo lỗ rỗng.\n\n4. Mùn và cân bằng hữu cơ\nMột tấn mùn chứa khoảng 50 kg N và 580 kg C; hệ số mùn của phân chuồng khoảng 0,35. Bảng 2.1 trong giáo trình cho thấy hiệu quả của hệ thống cây trồng đến cân bằng hữu cơ đất: củ cải đường –3,40; khoai tây –2,75; ngô –2,05; lúa mì –1,05; đồng cỏ +1,80; luân canh có cây họ đậu +1,50 tấn/ha.\n\n5. Làm đất\nKhông nên cày lật sâu đảo tầng vì phá hủy sinh vật đất và cấu trúc. Chỉ làm đất một lần, giữ tàn dư cây trồng, che phủ mặt đất và hạn chế đi lại khi đất ướt.",
      "createdBy": "u4",
      "updatedAt": "2026-12-10T09:00:00+07:00",
      "relation": "textbook",
      "sourceId": "huu-co"
    },
    {
      "id": "l29",
      "title": "Phân bón và chế phẩm hữu cơ",
      "topic": "Nông nghiệp hữu cơ",
      "cropId": "",
      "level": "Trung cấp",
      "durationMin": 32,
      "status": "published",
      "order": 23,
      "summary": "Bài học trình bày bốn nguyên tắc và sáu thành phần của quản lý dinh dưỡng hữu cơ, sau đó đi vào kỹ thuật ủ phân. Phân chuồng được đánh giá theo tỷ lệ nước, chất hữu cơ và N, P, K, Mg; ví dụ phân bò tươi chứa khoảng 75% nước, 20% hữu cơ, 0,45% N, 0,11% P, 0,46% K và 0,06% Mg. Tỷ lệ C/N giảm từ 20:1 xuống 10:1 khi ủ chín. Ví dụ 50 tấn phân tươi có 5.000 kg C và 250 kg N; sau ủ còn 1.750 kg C và 150 kg N. Ủ phân chuồng cần 3–4 kg rơm rạ/con/ngày, làm sạch 10–15 ngày, lớp 40 cm, đống rộng 2 m cao 1,5 m. Ủ compost trộn 1.000 kg nguyên liệu xanh với 500–700 kg phân chuồng, độ ẩm 60%, mảnh 20–30 cm, đống ít nhất 1 m3, lớp 15–20 cm, cao tối đa 1,5 m; nhiệt độ đạt 55–60 độ C sau 5–6 ngày, đảo ngày 10 và tháng thứ nhất, hoai sau 2–3 tháng. Ngoài ra giáo trình giới thiệu phân bón lá hữu cơ, chế phẩm Biogro, Bokashi EM và các nguồn khoáng như lân nung chảy, bột đá bazan, vôi CaCO3.",
      "objectives": [
        "Nêu được bốn nguyên tắc và sáu thành phần dinh dưỡng hữu cơ.",
        "Đọc được bảng thành phần phân chuồng.",
        "Giải thích được tỷ lệ C/N và hệ số mùn.",
        "Thực hiện đúng quy trình ủ compost.",
        "Kể được các chế phẩm và nguồn khoáng được phép."
      ],
      "keyPoints": [
        "Phân bò tươi: 75% nước, 20% hữu cơ, 0,45% N, 0,11% P, 0,46% K, 0,06% Mg.",
        "C/N giảm 20:1 xuống 10:1 khi ủ; 50 tấn phân tươi còn 1.750 kg C và 150 kg N.",
        "Compost: 1.000 kg xanh + 500–700 kg phân chuồng, ẩm 60%, đống ≥1 m3, 55–60 độ C sau 5–6 ngày, hoai 2–3 tháng.",
        "Bokashi: 1.000 kg nguyên liệu + 300–400 kg phân chuồng + 30 kg cám + 5 lít mật rỉ hoặc 3 kg đường thốt nốt + 3 lít EM2.",
        "Vôi dùng CaCO3, không dùng CaO; tối đa 1,5 tấn/ha cách năm."
      ],
      "terms": [
        {
          "term": "Tỷ lệ C/N",
          "definition": "Tương quan cacbon và đạm trong nguyên liệu ủ; 20:1 chuyển dần về 10:1 khi hoai."
        },
        {
          "term": "Compost",
          "definition": "Phân hữu cơ ủ nóng với vi sinh vật, đạt nhiệt độ 55–60 độ C để diệt mầm bệnh."
        },
        {
          "term": "Bokashi",
          "definition": "Phương pháp ủ yếm khí bằng chế phẩm EM, phân hủy nhanh nguyên liệu hữu cơ."
        }
      ],
      "fieldExamples": [
        "Phân bò tươi: 75% nước, 20% chất hữu cơ, 0,45% N, 0,11% P, 0,46% K, 0,06% Mg (tr. 42).",
        "Quá trình ủ đưa C/N từ 20:1 xuống 10:1 (tr. 42).",
        "Ví dụ 50 tấn phân tươi: 5.000 kg C và 250 kg N, sau ủ còn 1.750 kg C và 150 kg N (tr. 43).",
        "Compost đạt 55–60 độ C sau 5–6 ngày, đảo ngày 10 và tháng 1, hoai sau 2–3 tháng (tr. 45–46).",
        "Vôi dùng CaCO3, không dùng CaO, tối đa 1,5 tấn/ha cách năm (tr. 50)."
      ],
      "source": "Giáo trình Nông nghiệp hữu cơ, tr. 38–53",
      "can_bo_sung": false,
      "content": "1. Bốn nguyên tắc dinh dưỡng hữu cơ\n- Nuôi đất trước khi nuôi cây.\n- Trả lại tàn dư cho đất.\n- Đa dạng nguồn hữu cơ.\n- Hạn chế thất thoát dinh dưỡng.\n\n2. Sáu thành phần quản lý dinh dưỡng\nPhân chuồng, compost, phân xanh – cây họ đậu, tàn dư cây trồng, khoáng tự nhiên và chế phẩm sinh học.\n\n3. Phân chuồng\nBảng 3.1: phân bò tươi 75% nước, 20% hữu cơ, 0,45% N, 0,11% P, 0,46% K, 0,06% Mg; các loại khác dao động 68–77% nước, 25–30% hữu cơ, 0,45–0,85% N.\nTỷ lệ C/N giảm từ 20:1 xuống 10:1 khi ủ chín. Ví dụ 50 tấn phân tươi chứa 5.000 kg C và 250 kg N; sau ủ còn 1.750 kg C và 150 kg N.\n\n4. Ủ phân chuồng\n- Rơm rạ 3–4 kg/con/ngày; làm sạch chuồng 10–15 ngày/lần.\n- Xếp lớp dày 40 cm, đống rộng 2 m, cao 1,5 m; nén nhẹ, tưới ẩm.\n- Đảo đống định kỳ và ủ tiếp đến khi hoai.\n\n5. Ủ compost\n- Trộn 1.000 kg nguyên liệu xanh với 500–700 kg phân chuồng.\n- Độ ẩm 60%; cắt mảnh 20–30 cm.\n- Đống ít nhất 1 m3, xếp lớp 15–20 cm, cao tối đa 1,5 m.\n- Nhiệt độ đạt 55–60 độ C sau 5–6 ngày; đảo ngày 10 và tháng thứ nhất.\n- Hoai sau 2–3 tháng, mùi hơi chua, không nồng.\n\n6. Chế phẩm và khoáng\n- Phân bón lá hữu cơ: 1 lít chế phẩm + 10–20 lít nước.\n- Biogro: 1 tấn tương đương 10 tấn phân chuồng, 1 kg tương đương 1 kg urê; tăng năng suất 25–30%.\n- Bokashi EM: 1.000 kg nguyên liệu thô + 300–400 kg phân chuồng + 30 kg cám gạo + 5 lít mật rỉ hoặc 3 kg đường thốt nốt + 3 lít EM2, độ ẩm 60%.\n- Lân: lân nung chảy, apatit, photphorit; kali: bột đá, tro; vôi: CaCO3, tối đa 1,5 tấn/ha cách năm.",
      "createdBy": "u4",
      "updatedAt": "2026-12-10T09:00:00+07:00",
      "relation": "textbook",
      "sourceId": "huu-co"
    },
    {
      "id": "l30",
      "title": "Luân canh, xen canh và chế biến nông sản hữu cơ",
      "topic": "Nông nghiệp hữu cơ",
      "cropId": "",
      "level": "Trung cấp",
      "durationMin": 26,
      "status": "published",
      "order": 24,
      "summary": "Bài học nối dinh dưỡng đất với thiết kế hệ thống cây trồng và sơ chế sau thu hoạch. Giáo trình nêu 12 tiêu chí luân canh, trong đó cây trồng sau không cùng họ, không cùng nhóm bệnh, không cùng độ sâu rễ và không cùng nhu cầu dinh dưỡng với cây trước. Một số cây không nên luân canh là chè, cây ăn quả lâu năm và lúa nước. Xen canh được minh họa bằng ngô xen đậu, ổi và cam xen để giảm rầy chổng cánh, cà chua xen cải bắp để giảm sâu tơ, tỏi và hành xen cà chua. Mô hình VAC kết hợp vườn – ao – chuồng và biogas giúp tận dụng chất thải. Giáo trình cũng đưa 14 nguyên tắc chế biến hữu cơ, nhấn mạnh thu hoạch đúng độ chín, không lẫn sản phẩm thông thường, vệ sinh thiết bị và ghi chép truy xuất. Với chè, tài liệu dành 23 quy định riêng, đai cách ly tối thiểu 5 m và thời gian chuyển đổi 24 tháng. Bài học giúp học viên thiết kế hệ thống cây trồng đa dạng, giảm sâu bệnh và giữ giá trị nông sản sau thu hoạch.",
      "objectives": [
        "Nêu được tiêu chí chọn cây trong luân canh hữu cơ.",
        "Kể được các cây không nên luân canh.",
        "Lấy được ví dụ xen canh giảm sâu bệnh.",
        "Trình bày nguyên tắc chế biến và truy xuất hữu cơ."
      ],
      "keyPoints": [
        "12 tiêu chí luân canh; cây sau khác họ, khác bệnh, khác độ sâu rễ, khác nhu cầu dinh dưỡng.",
        "Không luân canh chè, cây ăn quả lâu năm, lúa nước.",
        "Xen canh: ngô + đậu; ổi/cam giảm rầy chổng cánh; cà chua + cải bắp giảm sâu tơ; tỏi/hành + cà chua.",
        "VAC + biogas tận dụng chất thải.",
        "14 nguyên tắc chế biến; chè có 23 quy định, đai cách ly 5 m, chuyển đổi 24 tháng."
      ],
      "terms": [
        {
          "term": "Luân canh",
          "definition": "Trồng các cây khác nhau theo thứ tự trên cùng diện tích để cắt vòng đời sâu bệnh và cân bằng dinh dưỡng."
        },
        {
          "term": "Xen canh",
          "definition": "Trồng hai hay nhiều loại cây cùng lúc trên một diện tích để tận dụng không gian và giảm sâu hại."
        },
        {
          "term": "Truy xuất nguồn gốc",
          "definition": "Ghi chép để theo dõi lô sản phẩm từ đồng ruộng đến người tiêu dùng."
        }
      ],
      "fieldExamples": [
        "Giáo trình nêu 12 tiêu chí luân canh (tr. 57).",
        "Không luân canh với chè, cây ăn quả lâu năm và lúa nước (tr. 58).",
        "Chè hữu cơ có 23 quy định, đai cách ly tối thiểu 5 m, thời gian chuyển đổi 24 tháng (tr. 61–62).",
        "Chế biến hữu cơ gồm 14 nguyên tắc (tr. 59–60)."
      ],
      "source": "Giáo trình Nông nghiệp hữu cơ, tr. 54–60",
      "can_bo_sung": false,
      "content": "1. Luân canh\nGiáo trình nêu 12 tiêu chí, trong đó cây trồng sau không cùng họ thực vật, không cùng nhóm bệnh, không cùng độ sâu bộ rễ và không cùng nhu cầu dinh dưỡng với cây trước. Luân canh cắt vòng đời sâu bệnh, cải thiện đất và cân bằng dinh dưỡng.\n\n2. Cây không nên luân canh\nChè, cây ăn quả lâu năm và lúa nước không phù hợp để luân canh trong hệ thống hữu cơ do chu kỳ dài và yêu cầu sinh thái đặc thù.\n\n3. Xen canh\n- Ngô xen đậu.\n- Ổi, cam xen để giảm rầy chổng cánh.\n- Cà chua xen cải bắp giảm sâu tơ.\n- Tỏi, hành xen cà chua.\nXen canh tăng đa dạng sinh học, giảm sâu bệnh và tận dụng đất.\n\n4. VAC và biogas\nMô hình vườn – ao – chuồng kết hợp biogas tận dụng chất thải chăn nuôi, tạo khí đốt và phân bón, giảm ô nhiễm.\n\n5. Chế biến hữu cơ\n14 nguyên tắc nhấn mạnh: thu hoạch đúng độ chín, không lẫn sản phẩm thông thường, vệ sinh thiết bị, không dùng phụ gia không được phép, ghi chép lô và truy xuất nguồn gốc.\n\n6. Quy định riêng cho chè\n23 quy định hữu cơ cho chè; đai cách ly tối thiểu 5 m; thời gian chuyển đổi 24 tháng.",
      "createdBy": "u4",
      "updatedAt": "2026-12-10T09:00:00+07:00",
      "relation": "textbook",
      "sourceId": "huu-co"
    },
    {
      "id": "l31",
      "title": "Kỹ thuật canh tác chè hữu cơ",
      "topic": "Nông nghiệp hữu cơ",
      "cropId": "c6",
      "level": "Trung cấp",
      "durationMin": 28,
      "status": "published",
      "order": 25,
      "summary": "Bài học áp dụng nguyên tắc hữu cơ vào cây chè. Giáo trình quy định vùng chè hữu cơ phải có đai cách ly tối thiểu 5 m, thời gian chuyển đổi 24 tháng và tuân thủ 23 quy định riêng. Dinh dưỡng dựa trên phân hữu cơ ủ hoai: 35–40 tấn/ha, tương đương 1,5 tấn/sào 360 m2, chia 50% vào tháng 11–12 và 50% vào tháng 6–7. Bổ sung hữu cơ vi sinh 2,5–3 tấn/ha và lân nung chảy 2,0–2,5 tấn/ha. Phân bón lá hữu cơ pha 1 lít với 10–20 lít nước hoặc tỷ lệ 1/25 (0,5 lít/12 lít), phun mỗi 7–10 ngày và ngừng 7–10 ngày trước hái. Tủ gốc bằng vật liệu hữu cơ dày 10–15 cm vào tháng 12–1 và tháng 8; giữ 7–10 cây che bóng/sào. Quản lý sâu bệnh theo IPM: hái đúng lứa khi 30% búp đạt tiêu chuẩn, dùng túi sạch, để riêng chè hữu cơ khi chế biến. Bài học nhấn mạnh kỷ luật vùng cách ly, cân đối hữu cơ và tách dòng sản phẩm để đạt chứng nhận.",
      "objectives": [
        "Nêu được yêu cầu vùng và thời gian chuyển đổi chè hữu cơ.",
        "Tính được lượng phân hữu cơ theo ha và sào.",
        "Trình bày lịch bón và tủ gốc.",
        "Thực hiện đúng pha phân bón lá và ngừng trước hái.",
        "Nêu nguyên tắc thu hái và chế biến tách dòng."
      ],
      "keyPoints": [
        "Đai cách ly tối thiểu 5 m; chuyển đổi 24 tháng; 23 quy định.",
        "Phân hữu cơ 35–40 tấn/ha = 1,5 tấn/sào 360 m2; 50% tháng 11–12, 50% tháng 6–7.",
        "Hữu cơ vi sinh 2,5–3 tấn/ha; lân nung chảy 2,0–2,5 tấn/ha.",
        "Phân bón lá 1 lít + 10–20 lít nước hoặc 0,5 lít/12 lít; 7–10 ngày/lần; ngừng 7–10 ngày trước hái.",
        "Tủ gốc 10–15 cm tháng 12–1 và tháng 8; 7–10 cây che bóng/sào."
      ],
      "terms": [
        {
          "term": "Đai cách ly",
          "definition": "Dải đệm quanh vùng hữu cơ để tránh thuốc và phân hóa học từ vùng bên cạnh."
        },
        {
          "term": "Chuyển đổi hữu cơ",
          "definition": "Thời gian canh tác theo tiêu chuẩn hữu cơ trước khi sản phẩm được chứng nhận."
        },
        {
          "term": "Búp chè",
          "definition": "Phần non của cành chè dùng để chế biến; thu hái khi đạt tỷ lệ búp tiêu chuẩn."
        }
      ],
      "fieldExamples": [
        "Đai cách ly tối thiểu 5 m, thời gian chuyển đổi 24 tháng (tr. 62).",
        "Phân hữu cơ 35–40 tấn/ha, tương đương 1,5 tấn/sào 360 m2; 50% tháng 11–12, 50% tháng 6–7 (tr. 63).",
        "Phân bón lá pha 1 lít + 10–20 lít nước hoặc 0,5 lít/12 lít; phun 7–10 ngày/lần, ngừng 7–10 ngày trước hái (tr. 63).",
        "Thu hái khi 30% búp đạt tiêu chuẩn; để riêng và chế biến tách dòng chè hữu cơ (tr. 64–65)."
      ],
      "source": "Giáo trình Nông nghiệp hữu cơ, tr. 60–65",
      "can_bo_sung": false,
      "content": "1. Yêu cầu vùng trồng\n- Đai cách ly tối thiểu 5 m với vùng canh tác thông thường.\n- Thời gian chuyển đổi 24 tháng.\n- Tuân thủ 23 quy định hữu cơ dành cho chè.\n\n2. Dinh dưỡng\n- Phân hữu cơ ủ hoai 35–40 tấn/ha, tương đương 1,5 tấn/sào 360 m2; chia 50% tháng 11–12 và 50% tháng 6–7.\n- Hữu cơ vi sinh 2,5–3 tấn/ha.\n- Lân nung chảy 2,0–2,5 tấn/ha.\n- Phân bón lá hữu cơ: 1 lít + 10–20 lít nước hoặc 0,5 lít/12 lít; phun 7–10 ngày/lần; ngừng 7–10 ngày trước hái.\n\n3. Tủ gốc và che bóng\n- Tủ gốc 10–15 cm bằng vật liệu hữu cơ vào tháng 12–1 và tháng 8.\n- Giữ 7–10 cây che bóng/sào.\n\n4. Quản lý sâu bệnh\nÁp dụng IPM: vệ sinh vườn, cắt tỉa, bẫy dính, thuốc sinh học; ưu tiên biện pháp canh tác và sinh học.\n\n5. Thu hái và chế biến\n- Hái đúng lứa khi 30% búp đạt tiêu chuẩn.\n- Dùng túi sạch, không lẫn lá già, cành.\n- Để riêng chè hữu cơ, chế biến tách dòng và vệ sinh thiết bị.\n- Ghi chép lô, ngày hái để truy xuất.",
      "createdBy": "u4",
      "updatedAt": "2026-12-10T09:00:00+07:00",
      "relation": "textbook",
      "sourceId": "huu-co"
    },
    {
      "id": "l32",
      "title": "Sản xuất rau hữu cơ",
      "topic": "Nông nghiệp hữu cơ",
      "cropId": "c4",
      "level": "Trung cấp",
      "durationMin": 26,
      "status": "published",
      "order": 26,
      "summary": "Bài học vận dụng hữu cơ cho rau, nhóm cây có chu kỳ ngắn và yêu cầu an toàn cao. Giáo trình dẫn Quyết định 106 về điều kiện sản xuất rau an toàn: chọn vị trí đất, nguồn nước, đất không bị ô nhiễm, có đai cách ly và không bị ngập úng. Rau hữu cơ cần luân canh theo nhóm lá – củ – quả – cây họ đậu để giảm sâu bệnh. Phân hữu cơ phải ủ hoai 2–3 tháng, đạt 60–70 độ C; không dùng phân tươi, nước tiểu chưa xử lý. Nước tưới phải sạch, không dùng nước ao tù. Phòng trừ sâu bệnh ưu tiên biện pháp canh tác, bẫy, dịch chiết tỏi – gừng, cây bẫy và cây dẫn dụ; ví dụ trồng cúc vạn thọ xen cải bắp. Thời gian cách ly thu hoạch của rau ăn lá là 25 ngày, trong khi nhóm rau khác là 35 ngày. Bài học nhấn mạnh ba trụ: đất sạch, nước sạch và vật tư hữu cơ đúng chuẩn; nhờ đó vừa bảo đảm an toàn vừa duy trì năng suất.",
      "objectives": [
        "Nêu được điều kiện vị trí, đất, nước theo Quyết định 106.",
        "Thiết kế được luân canh rau theo nhóm cây.",
        "Phân biệt yêu cầu ủ phân hữu cơ cho rau.",
        "Nêu được thời gian cách ly thu hoạch rau ăn lá.",
        "Lấy ví dụ cây bẫy, cây dẫn dụ."
      ],
      "keyPoints": [
        "Quyết định 106: vị trí đất, nguồn nước, đất không ô nhiễm, đai cách ly, không ngập úng.",
        "Luân canh nhóm lá – củ – quả – họ đậu.",
        "Phân hữu cơ ủ 2–3 tháng, 60–70 độ C; không dùng phân tươi, nước tiểu chưa xử lý.",
        "Nước tưới sạch, không dùng nước ao tù.",
        "Rau ăn lá cách ly 25 ngày; nhóm khác 35 ngày; cúc vạn thọ xen cải bắp."
      ],
      "terms": [
        {
          "term": "Cây bẫy",
          "definition": "Cây trồng dẫn dụ sâu hại đến để tập trung tiêu diệt, bảo vệ cây chính."
        },
        {
          "term": "Dịch chiết tỏi – gừng",
          "definition": "Chế phẩm từ tỏi, gừng dùng xua đuổi và hạn chế sâu bệnh."
        },
        {
          "term": "Thời gian cách ly",
          "definition": "Khoảng thời gian từ lần xử lý cuối đến thu hoạch để bảo đảm an toàn."
        }
      ],
      "fieldExamples": [
        "Quyết định 106/2007/QĐ-BNN quy định điều kiện sản xuất rau an toàn (tr. 66 và tr. 86–87).",
        "Phân hữu cơ ủ 2–3 tháng, nhiệt độ 60–70 độ C; không dùng phân tươi, nước tiểu chưa xử lý (tr. 67).",
        "Rau ăn lá có thời gian cách ly 25 ngày, nhóm rau khác 35 ngày (tr. 69)."
      ],
      "source": "Giáo trình Nông nghiệp hữu cơ, tr. 66–69",
      "can_bo_sung": false,
      "content": "1. Điều kiện sản xuất\nTheo Quyết định 106/2007/QĐ-BNN: chọn vị trí đất, nguồn nước tưới, đất không bị ô nhiễm, có đai cách ly và không bị ngập úng.\n\n2. Luân canh\nLuân canh theo nhóm: rau ăn lá – rau ăn củ – rau ăn quả – cây họ đậu. Không trồng liên tiếp cùng họ trên một diện tích.\n\n3. Phân bón\n- Phân hữu cơ ủ hoai 2–3 tháng, đạt 60–70 độ C.\n- Không dùng phân tươi, nước tiểu chưa xử lý.\n- Bổ sung hữu cơ vi sinh, tro, khoáng tự nhiên theo nhu cầu cây.\n\n4. Nước tưới\nDùng nước sạch, không dùng nước ao tù, nước thải. Tưới đủ ẩm, tránh ngập úng.\n\n5. Phòng trừ sâu bệnh\nƯu tiên canh tác, bẫy dính, dịch chiết tỏi – gừng, cây bẫy và cây dẫn dụ; ví dụ trồng cúc vạn thọ xen cải bắp. Dùng thuốc sinh học khi cần.\n\n6. Thu hoạch\nRau ăn lá cách ly 25 ngày; nhóm rau khác 35 ngày. Thu đúng độ chín, loại bỏ lá hỏng, rửa sạch và đóng gói.",
      "createdBy": "u4",
      "updatedAt": "2026-12-10T09:00:00+07:00",
      "relation": "textbook",
      "sourceId": "huu-co"
    },
    {
      "id": "l33",
      "title": "Quản lý dịch hại tổng hợp (IPM) trong hữu cơ",
      "topic": "Sâu bệnh",
      "cropId": "",
      "level": "Trung cấp",
      "durationMin": 30,
      "status": "published",
      "order": 27,
      "summary": "Bài học trình bày IPM như xương sống bảo vệ thực vật của nông nghiệp hữu cơ. Nguyên tắc đầu tiên là phòng bệnh: chọn giống khỏe, đất tốt, dinh dưỡng cân đối, luân canh, vệ sinh đồng ruộng. Giáo trình giới thiệu các tác nhân sinh học: virus NPV, vi khuẩn Bt và Bti, nấm Beauveria, Metarhizium, Nomuraea, vi khuẩn Pseudomonas đối kháng Fusarium, vi khuẩn đối kháng Ralstonia, nấm Trichoderma, kháng sinh Kasumin và Validamycin, hoạt chất allicin từ tỏi. Nhóm ký sinh gồm ong Apanteles, Cotesia, Bracon, họ Drinidae; nhóm bắt mồi gồm chuồn chuồn, bọ ngựa, bọ rùa, bọ xít ăn thịt. Biện pháp vật lý gồm hạt giống tốt, nhổ bỏ cây bệnh, tỉa cành, nước nóng dưới 54 độ C, che phủ đất, khử trùng bằng nhiệt mặt trời và tia UV. Kiểm dịch thực vật ngăn dịch từ ngoài vào. Bài học nhấn mạnh không thể chỉ thay thuốc hóa học bằng thuốc sinh học; phải thay đổi cả hệ thống canh tác để cây khỏe và thiên địch phát triển.",
      "objectives": [
        "Phát biểu được nguyên tắc phòng bệnh của IPM.",
        "Kể được các nhóm tác nhân sinh học.",
        "Phân biệt ký sinh và bắt mồi.",
        "Nêu được biện pháp vật lý và kiểm dịch.",
        "Giải thích vì sao IPM phải thay đổi hệ thống canh tác."
      ],
      "keyPoints": [
        "IPM lấy phòng bệnh và cây khỏe làm gốc.",
        "Sinh học: NPV, Bt/Bti, Beauveria, Metarhizium, Nomuraea, Pseudomonas, Trichoderma, Kasumin, Validamycin, allicin.",
        "Ký sinh: Apanteles, Cotesia, Bracon, Drinidae; bắt mồi: chuồn chuồn, bọ ngựa, bọ rùa, bọ xít.",
        "Vật lý: hạt tốt, nhổ cây bệnh, tỉa cành, nước nóng dưới 54 độ C, che phủ, khử trùng nhiệt mặt trời, UV.",
        "Kiểm dịch ngăn dịch từ ngoài."
      ],
      "terms": [
        {
          "term": "IPM",
          "definition": "Quản lý dịch hại tổng hợp, kết hợp canh tác, sinh học, vật lý và hóa học một cách hợp lý."
        },
        {
          "term": "Thiên địch",
          "definition": "Sinh vật có ích ký sinh hoặc ăn thịt sâu hại, giúp giữ cân bằng sinh thái."
        },
        {
          "term": "Khử trùng nhiệt mặt trời",
          "definition": "Che phủ đất ẩm bằng nilon để nhiệt độ tăng diệt mầm bệnh và cỏ dại."
        }
      ],
      "fieldExamples": [
        "Giáo trình nêu vai trò của NPV, Bt/Bti, Beauveria, Metarhizium, Nomuraea, Pseudomonas, Trichoderma, Kasumin, Validamycin, allicin (tr. 69–82).",
        "Nước nóng xử lý hạt dưới 54 độ C (tr. 80).",
        "Kiểm dịch thực vật được trình bày ở phần cuối chương IPM (tr. 81–82)."
      ],
      "source": "Giáo trình Nông nghiệp hữu cơ, tr. 69–82",
      "can_bo_sung": false,
      "content": "1. Nguyên tắc IPM\nPhòng bệnh là chính: giống khỏe, đất tốt, dinh dưỡng cân đối, luân canh, vệ sinh đồng ruộng, tạo thông thoáng. Chỉ dùng biện pháp trực tiếp khi dịch vượt ngưỡng.\n\n2. Tác nhân sinh học\n- Virus NPV.\n- Vi khuẩn Bt, Bti.\n- Nấm Beauveria, Metarhizium, Nomuraea.\n- Vi khuẩn Pseudomonas đối kháng Fusarium; vi khuẩn đối kháng Ralstonia.\n- Nấm Trichoderma.\n- Kháng sinh Kasumin, Validamycin; hoạt chất allicin từ tỏi.\n\n3. Ký sinh và bắt mồi\n- Ký sinh: ong Apanteles, Cotesia, Bracon, họ Drinidae.\n- Bắt mồi: chuồn chuồn, bọ ngựa, bọ rùa, bọ xít ăn thịt.\n\n4. Biện pháp vật lý\nHạt giống tốt, nhổ bỏ cây bệnh, tỉa cành, xử lý nước nóng dưới 54 độ C, che phủ đất, khử trùng bằng nhiệt mặt trời, tia UV.\n\n5. Kiểm dịch thực vật\nKiểm soát cây, hạt, đất và bao bì nhập khẩu để ngăn dịch hại xâm nhập; cách ly và tiêu hủy lô nhiễm.\n\n6. Lưu ý\nIPM hữu cơ không chỉ thay thuốc hóa học bằng thuốc sinh học mà phải thay đổi hệ thống canh tác để cây khỏe, thiên địch phát triển và dịch hại không bùng phát.",
      "createdBy": "u4",
      "updatedAt": "2026-12-10T09:00:00+07:00",
      "relation": "textbook",
      "sourceId": "huu-co"
    },
    {
      "id": "l34",
      "title": "Tiêu chuẩn VietGAP cho chè và rau quả hữu cơ",
      "topic": "Nông nghiệp hữu cơ",
      "cropId": "",
      "level": "Trung cấp",
      "durationMin": 28,
      "status": "published",
      "order": 28,
      "summary": "Bài học giới thiệu hệ thống tiêu chuẩn VietGAP được trình bày trong phần phụ lục của giáo trình. Với chè, Quyết định 43/2007/QĐ-BNN quy định các yêu cầu về vùng sản xuất, giống, đất, nước, phân bón, thuốc bảo vệ thực vật, thu hoạch, sơ chế, bảo quản, ghi chép và truy xuất. Với rau an toàn, Quyết định 106/2007/QĐ-BNN quy định điều kiện sản xuất, cách ly, nước tưới và thời gian ngừng thuốc. Với rau quả, Quyết định 379/QĐ-BNN-KHCN gồm 11 phần: đánh giá và lựa chọn vùng, thiết kế vườn, giống, đất giá thể, phân bón, nước tưới, thuốc bảo vệ thực vật, thu hoạch và xử lý sau thu hoạch, bảo quản, ghi chép truy xuất và kiểm tra nội bộ. Điểm chung là quản lý theo rủi ro, ghi chép đầy đủ, có mã lô và kiểm tra nội bộ định kỳ. Bài học giúp học viên chuyển từ sản xuất tự phát sang sản xuất có chứng nhận, đáp ứng yêu cầu thị trường và xuất khẩu.",
      "objectives": [
        "Nêu được ba quyết định VietGAP được dẫn trong giáo trình.",
        "Liệt kê được 11 phần của Quyết định 379.",
        "Giải thích vai trò ghi chép và truy xuất.",
        "Phân biệt yêu cầu chè, rau an toàn và rau quả."
      ],
      "keyPoints": [
        "Chè: Quyết định 43/2007/QĐ-BNN.",
        "Rau an toàn: Quyết định 106/2007/QĐ-BNN.",
        "Rau quả: Quyết định 379/QĐ-BNN-KHCN với 11 phần.",
        "Điểm chung: quản lý rủi ro, ghi chép, mã lô, kiểm tra nội bộ.",
        "Mục tiêu: sản xuất có chứng nhận, đáp ứng thị trường."
      ],
      "terms": [
        {
          "term": "VietGAP",
          "definition": "Thực hành nông nghiệp tốt của Việt Nam, bảo đảm an toàn thực phẩm và trách nhiệm môi trường."
        },
        {
          "term": "Mã lô",
          "definition": "Mã nhận diện lô sản phẩm để truy xuất nguồn gốc và xử lý khi có sự cố."
        },
        {
          "term": "Kiểm tra nội bộ",
          "definition": "Tự đánh giá định kỳ theo tiêu chuẩn trước khi đánh giá chứng nhận."
        }
      ],
      "fieldExamples": [
        "Chè theo Quyết định 43/2007/QĐ-BNN (tr. 83–85).",
        "Rau an toàn theo Quyết định 106/2007/QĐ-BNN (tr. 86–87).",
        "Rau quả theo Quyết định 379/QĐ-BNN-KHCN gồm 11 phần (tr. 88–94)."
      ],
      "source": "Giáo trình Nông nghiệp hữu cơ, tr. 83–94",
      "can_bo_sung": false,
      "content": "1. VietGAP cho chè\nQuyết định 43/2007/QĐ-BNN quy định: vùng sản xuất, giống, đất, nước, phân bón, thuốc bảo vệ thực vật, thu hoạch, sơ chế, bảo quản, ghi chép và truy xuất nguồn gốc.\n\n2. VietGAP cho rau an toàn\nQuyết định 106/2007/QĐ-BNN quy định điều kiện sản xuất, đai cách ly, nguồn nước, phân bón, thuốc bảo vệ thực vật và thời gian ngừng thuốc trước thu hoạch.\n\n3. VietGAP cho rau quả\nQuyết định 379/QĐ-BNN-KHCN gồm 11 phần:\n1) Đánh giá và lựa chọn vùng sản xuất.\n2) Thiết kế vườn.\n3) Giống.\n4) Đất và giá thể.\n5) Phân bón.\n6) Nước tưới.\n7) Thuốc bảo vệ thực vật.\n8) Thu hoạch và xử lý sau thu hoạch.\n9) Bảo quản.\n10) Ghi chép và truy xuất nguồn gốc.\n11) Kiểm tra nội bộ.\n\n4. Yêu cầu chung\nQuản lý theo rủi ro, ghi chép đầy đủ, có mã lô, kiểm tra nội bộ định kỳ và khắc phục sai lệch trước khi đánh giá chứng nhận.",
      "createdBy": "u4",
      "updatedAt": "2026-12-10T09:00:00+07:00",
      "relation": "textbook",
      "sourceId": "huu-co"
    }
  ],
  "cropJournals": [
    {
      "id": "j1",
      "userId": "u1",
      "cropId": "c1",
      "seasonId": "s1",
      "date": "2026-02-16",
      "activity": "Bón thúc đẻ nhánh",
      "note": "Bón 25 kg urê cho 500 m², ruộng giữ nước 3 cm, lúa hồi xanh tốt.",
      "weather": "Nhiều mây, 22°C",
      "createdAt": "2026-02-16T17:00:00+07:00"
    },
    {
      "id": "j2",
      "userId": "u1",
      "cropId": "c1",
      "seasonId": "s1",
      "date": "2026-03-02",
      "activity": "Phun phòng đạo ôn",
      "note": "Phát hiện vài vết đạo ôn trên lá, phun thuốc gốc tricyclazole, cách ly 7 ngày.",
      "weather": "Mưa nhỏ, độ ẩm cao",
      "createdAt": "2026-03-02T16:30:00+07:00"
    },
    {
      "id": "j3",
      "userId": "u1",
      "cropId": "c1",
      "seasonId": "s1",
      "date": "2026-03-20",
      "activity": "Bón đón đòng",
      "note": "Bón 10 kg kali + 5 kg urê, rút nước phơi ruộng 3 ngày.",
      "weather": "Nắng, 26°C",
      "createdAt": "2026-03-20T18:10:00+07:00"
    },
    {
      "id": "j4",
      "userId": "u2",
      "cropId": "c1",
      "seasonId": "s1",
      "date": "2026-02-14",
      "activity": "Cấy lúa",
      "note": "Cấy giống J02, mật độ 20×20 cm, ruộng bằng phẳng.",
      "weather": "Âm u, 20°C",
      "createdAt": "2026-02-14T17:20:00+07:00"
    },
    {
      "id": "j5",
      "userId": "u1",
      "cropId": "c3",
      "seasonId": "s3",
      "date": "2026-10-20",
      "activity": "Tỉa nhánh và buộc giàn",
      "note": "Tỉa nhánh phụ đợt 1, buộc thân chính vào giàn chữ A, tỉa lá gốc cho thoáng.",
      "weather": "Nắng nhẹ, 24°C",
      "createdAt": "2026-10-20T16:00:00+07:00"
    },
    {
      "id": "j6",
      "userId": "u2",
      "cropId": "c5",
      "seasonId": "s5",
      "date": "2026-04-05",
      "activity": "Bón phân đợt 1",
      "note": "Bón 0,3 kg NPK/cây, kết hợp tưới 25 lít nước.",
      "weather": "Nắng ráo",
      "createdAt": "2026-04-05T15:40:00+07:00"
    }
  ],
  "pests": [
    {
      "id": "p1",
      "name": "Sâu cuốn lá nhỏ",
      "cropId": "c1",
      "symptoms": [
        "lá quăn",
        "lá bị cắt",
        "ổ sâu trên lá"
      ],
      "harmLevel": "cao",
      "remedy": "Phun thuốc sinh học Bt khi sâu non mới nở; ngắt ổ sâu thủ công; hạn chế đạm.",
      "status": "approved"
    },
    {
      "id": "p2",
      "name": "Rầy nâu",
      "cropId": "c1",
      "symptoms": [
        "cây lùn",
        "lá vàng",
        "cháy rầy"
      ],
      "harmLevel": "cao",
      "remedy": "Giữ mực nước hợp lý, phun thuốc đặc trị rầy, luân phiên hoạt chất để tránh kháng thuốc.",
      "status": "approved"
    },
    {
      "id": "p3",
      "name": "Bệnh đạo ôn",
      "cropId": "c1",
      "symptoms": [
        "đốm lá hình mắt én",
        "cổ lá thối",
        "đốm nâu trên lá"
      ],
      "harmLevel": "cao",
      "remedy": "Phun tricyclazole khi mới xuất hiện; bón cân đối đạm–kali; dùng giống kháng bệnh.",
      "status": "approved"
    },
    {
      "id": "p4",
      "name": "Sâu keo mùa thu",
      "cropId": "c2",
      "symptoms": [
        "lá bị ăn khuyết",
        "phân sâu trên ngọn",
        "lá non bị cạp"
      ],
      "harmLevel": "trung bình",
      "remedy": "Bắt sâu thủ công, dùng bẫy pheromone, phun thuốc khi mật độ trên 4 con/m².",
      "status": "approved"
    },
    {
      "id": "p5",
      "name": "Bệnh sương mai",
      "cropId": "c3",
      "symptoms": [
        "đốm vàng trên lá",
        "mốc trắng mặt dưới lá",
        "lá khô cháy"
      ],
      "harmLevel": "cao",
      "remedy": "Tỉa lá gốc thoáng, luân canh, phun thuốc gốc đồng hoặc metalaxyl khi trời ẩm kéo dài.",
      "status": "approved"
    },
    {
      "id": "p6",
      "name": "Nhện đỏ",
      "cropId": "c3",
      "symptoms": [
        "lá vàng lấm tấm",
        "tơ mịn mặt dưới lá",
        "lá rụng sớm"
      ],
      "harmLevel": "trung bình",
      "remedy": "Tưới phun sương tăng ẩm, phun thuốc chuyên nhện, tránh lạm dụng thuốc trừ sâu phổ rộng.",
      "status": "approved"
    },
    {
      "id": "p7",
      "name": "Bọ nhảy",
      "cropId": "c4",
      "symptoms": [
        "lá thủng lỗ nhỏ",
        "lá non bị cạp"
      ],
      "harmLevel": "thấp",
      "remedy": "Dùng bẫy dính vàng, phủ lưới màn, phun thuốc sinh học khi mật độ cao.",
      "status": "pending"
    },
    {
      "id": "p8",
      "name": "Bệnh chùn ngọn cam",
      "cropId": "c5",
      "symptoms": [
        "ngọn chùn",
        "lá nhỏ",
        "quả méo"
      ],
      "harmLevel": "cao",
      "remedy": "Loại cây bệnh, diệt rầy chổng cánh phòng lây lan, dùng cây giống sạch bệnh.",
      "status": "pending"
    },
    {
      "id": "p9",
      "name": "Rệp vảy xanh và rệp vảy nâu",
      "cropId": "c8",
      "symptoms": [
        "cây phát triển kém",
        "nhiều kiến",
        "nấm muội đen trên chồi và quả non"
      ],
      "harmLevel": "trung bình",
      "remedy": "Chỉ phun cây bị hại bằng Chlorpyrifos ethyl (Mapy 48EC), Profenofos (Selecron 500EC), Cypermethrin + Profenofos (Polytrin P 440EC), Imidacloprid (Admire 200OD), Spirotetramat (Movento 150OD) hoặc Dinotefuran (Cheer 20WP).",
      "source": "Kỹ thuật tái canh cây cà phê, tr. 24",
      "status": "pending"
    },
    {
      "id": "p10",
      "name": "Rệp sáp hại quả",
      "cropId": "c8",
      "symptoms": [
        "nấm muội đen bao phủ chùm quả",
        "lá úa vàng",
        "quả khô và rụng"
      ],
      "harmLevel": "cao",
      "remedy": "Cắt đốt cành bị rệp khi mới xuất hiện; khi nặng cắt tỉa thông thoáng và phun kỹ chùm quả bằng Profenofos, Cypermethrin + Profenofos, Imidacloprid, Spirotetramat hoặc Dinotefuran.",
      "source": "Kỹ thuật tái canh cây cà phê, tr. 25",
      "status": "pending"
    },
    {
      "id": "p11",
      "name": "Rệp sáp hại rễ",
      "cropId": "c8",
      "symptoms": [
        "cây còi cọc",
        "rệp trắng quanh cổ rễ",
        "cây suy kiệt và chết"
      ],
      "harmLevel": "cao",
      "remedy": "Kiểm tra cổ rễ mùa mưa; xử lý khi trên 100 con/gốc; cây bị nặng đào bỏ, thu gom và đốt.",
      "source": "Kỹ thuật tái canh cây cà phê, tr. 25",
      "status": "pending"
    },
    {
      "id": "p12",
      "name": "Mọt đục quả cà phê",
      "cropId": "c8",
      "symptoms": [
        "quả bị đục",
        "mất một hoặc cả hai nhân",
        "nhân bị ăn rỗng"
      ],
      "harmLevel": "cao",
      "remedy": "Vệ sinh đồng ruộng, thu hái quả chín trên cây, bảo quản hạt ở ẩm độ dưới 13%; vùng bị nặng có thể phun thuốc hóa học toàn vườn.",
      "source": "Kỹ thuật tái canh cây cà phê, tr. 25",
      "status": "pending"
    },
    {
      "id": "p13",
      "name": "Mọt đục cành",
      "cropId": "c8",
      "symptoms": [
        "vảy bao tam giác ở đốt cành",
        "cành héo",
        "cành chết khô"
      ],
      "harmLevel": "cao",
      "remedy": "Cắt bỏ sớm cành mới bị đục, cách lỗ đục ít nhất 8 cm về phía gốc và đốt; hiện chưa có thuốc đặc trị.",
      "source": "Kỹ thuật tái canh cây cà phê, tr. 26",
      "status": "pending"
    },
    {
      "id": "p14",
      "name": "Ve sầu",
      "cropId": "c8",
      "symptoms": [
        "cây vàng úa",
        "cây còi cọc",
        "trên 500 lỗ đục/bồn"
      ],
      "harmLevel": "trung bình",
      "remedy": "Bảo vệ kiến đen, kiến vàng; tưới Metarhizium anisopliae quanh gốc đầu và giữa mùa mưa; hạn chế thuốc hóa học.",
      "source": "Kỹ thuật tái canh cây cà phê, tr. 26",
      "status": "pending"
    },
    {
      "id": "p15",
      "name": "Bệnh gỉ sắt cà phê",
      "cropId": "c8",
      "symptoms": [
        "chấm vàng nhạt mặt dưới lá",
        "bột vàng cam",
        "lá cháy và rụng"
      ],
      "harmLevel": "cao",
      "remedy": "Dùng giống kháng Cartimor, TR4, TR5, TR6, TR9, TR13; loại bỏ cây bệnh trong vườn ươm; phun Difenoconazole hoặc Propiconazole.",
      "source": "Kỹ thuật tái canh cây cà phê, tr. 26",
      "status": "pending"
    },
    {
      "id": "p16",
      "name": "Bệnh thán thư cà phê",
      "cropId": "c8",
      "symptoms": [
        "đốm cháy đen trên lá",
        "thối cuống quả",
        "khô cành"
      ],
      "harmLevel": "cao",
      "remedy": "Vườn thông thoáng, bón cân đối; phun Propineb, Tebuconazole, Trifloxystrobin, Azoxystrobin, Difenoconazole, Carbendazim hoặc Copper Hydroxide tháng 6–8, 2–3 lần cách 15 ngày.",
      "source": "Kỹ thuật tái canh cây cà phê, tr. 27",
      "status": "pending"
    },
    {
      "id": "p17",
      "name": "Bệnh vàng lá thối rễ cà phê",
      "cropId": "c8",
      "symptoms": [
        "lá vàng úa",
        "rễ thối đen",
        "mất rễ cọc",
        "cây chết từng vùng"
      ],
      "harmLevel": "cao",
      "remedy": "Dùng Trichoderma, Paecilomyces lilacinus; không dùng đất nhiễm tuyến trùng vào bầu; tưới 3–4 lít/gốc, rải 50 g thuốc hạt/hố, trồng dặm sau 45 ngày.",
      "source": "Kỹ thuật tái canh cây cà phê, tr. 29",
      "status": "pending"
    }
  ],
  "exercises": [
    {
      "id": "e1",
      "title": "Chẩn đoán ruộng lúa bị vàng lá, cháy từng đám",
      "cropId": "c1",
      "level": "Cơ bản",
      "status": "published",
      "steps": [
        {
          "q": "Triệu chứng chính trên ruộng là gì?",
          "options": [
            "Lá bị cắt thành ổ",
            "Cây lùn, lá vàng, cháy thành đám",
            "Đốm lá hình mắt én",
            "Thân bị đục rỗng"
          ],
          "answer": 1,
          "explain": "Cây lùn, lá vàng và cháy rầy thành đám là bộ triệu chứng điển hình của rầy nâu."
        },
        {
          "q": "Tác nhân gây hại phù hợp nhất?",
          "options": [
            "Sâu cuốn lá nhỏ",
            "Bệnh đạo ôn",
            "Rầy nâu",
            "Sâu keo mùa thu"
          ],
          "answer": 2,
          "explain": "Rầy nâu chích hút nhựa cây, gây lùn, vàng lá và cháy rầy; rầy tập trung quanh gốc lúa."
        },
        {
          "q": "Biện pháp ưu tiên xử lý?",
          "options": [
            "Phun thuốc đặc trị rầy, luân phiên hoạt chất",
            "Bón thêm đạm để cây hồi phục",
            "Ngắt ổ sâu thủ công",
            "Rút cạn nước toàn bộ ruộng"
          ],
          "answer": 0,
          "explain": "Kiểm soát rầy bằng thuốc đặc trị và luân phiên hoạt chất; bón thêm đạm sẽ làm rầy phát triển mạnh hơn."
        }
      ]
    },
    {
      "id": "e2",
      "title": "Lá lúa quăn thành ống và bị cắt",
      "cropId": "c1",
      "level": "Cơ bản",
      "status": "published",
      "steps": [
        {
          "q": "Dấu hiệu nào giúp phân biệt với bệnh đạo ôn?",
          "options": [
            "Có ổ sâu non trong lá cuốn",
            "Xuất hiện đốm hình mắt én",
            "Cổ lá bị thối đen",
            "Hạt lúa bị lép"
          ],
          "answer": 0,
          "explain": "Sâu cuốn lá tạo ổ sâu trong lá cuốn; đạo ôn tạo đốm hình mắt én."
        },
        {
          "q": "Thời điểm kiểm tra ruộng hiệu quả nhất?",
          "options": [
            "Giữa trưa nắng",
            "Sáng sớm",
            "Chiều muộn sau mưa",
            "Ban đêm"
          ],
          "answer": 1,
          "explain": "Sáng sớm sâu non tập trung ở ổ, dễ phát hiện và xử lý."
        },
        {
          "q": "Biện pháp phù hợp với sâu non mới nở?",
          "options": [
            "Phun thuốc sinh học Bt",
            "Bón thêm phân đạm",
            "Phun thuốc trừ cỏ",
            "Tăng mực nước tối đa"
          ],
          "answer": 0,
          "explain": "Bt hiệu quả với sâu non mới nở và an toàn cho thiên địch."
        }
      ]
    },
    {
      "id": "e3",
      "title": "Cà chua có đốm vàng, mốc trắng dưới lá",
      "cropId": "c3",
      "level": "Trung bình",
      "status": "published",
      "steps": [
        {
          "q": "Đây là bệnh gì?",
          "options": [
            "Bệnh sương mai",
            "Bệnh đạo ôn",
            "Nhện đỏ",
            "Bọ nhảy"
          ],
          "answer": 0,
          "explain": "Đốm vàng mặt trên, mốc trắng mặt dưới lá là đặc trưng bệnh sương mai."
        },
        {
          "q": "Điều kiện nào làm bệnh phát triển mạnh?",
          "options": [
            "Trời khô nắng",
            "Độ ẩm cao, mưa kéo dài",
            "Nhiệt độ dưới 10°C",
            "Đất cát pha"
          ],
          "answer": 1,
          "explain": "Sương mai phát triển mạnh khi ẩm độ cao và mưa kéo dài."
        },
        {
          "q": "Phòng trừ tổng hợp nên ưu tiên?",
          "options": [
            "Tỉa lá gốc, luân canh, phun gốc đồng khi cần",
            "Bón thật nhiều đạm",
            "Tưới nước lên toàn bộ lá",
            "Phun thuốc trừ cỏ"
          ],
          "answer": 0,
          "explain": "Thoáng gốc, luân canh và thuốc gốc đồng giúp giảm nguồn bệnh."
        }
      ]
    },
    {
      "id": "e4",
      "lessonId": "l7",
      "title": "Chọn vụ và làm đất cho ruộng lúa mới",
      "cropId": "c1",
      "level": "Cơ bản",
      "status": "published",
      "steps": [
        {
          "q": "Một hộ ở miền Bắc muốn trồng hai vụ lúa chính trong năm. Đó là những vụ nào?",
          "options": [
            "Đông Xuân và Mùa",
            "Hè Thu và Thu Đông",
            "Xuân Hè và Mùa",
            "Đông Xuân và Hè Thu"
          ],
          "answer": 0,
          "explain": "Miền Bắc có hai vụ chính là Đông Xuân và Mùa; miền Nam, miền Trung mới có thêm Hè Thu, Thu Đông (tr. 1)."
        },
        {
          "q": "Ruộng làm vụ Hè Thu cần cày sâu bao nhiêu và phơi ải bao lâu?",
          "options": [
            "10–12 cm, 15 ngày",
            "15–20 cm, 1 tháng",
            "20–25 cm, 2 tháng",
            "30–40 cm, 1 tháng"
          ],
          "answer": 1,
          "explain": "Vụ Hè Thu cày sâu 15–20 cm và phơi ải khoảng 1 tháng rồi bừa, trục, san phẳng (tr. 1–2)."
        },
        {
          "q": "Nhà có ruộng nhỏ, chỉ dùng máy xới tay. Công suất phù hợp là bao nhiêu?",
          "options": [
            "6–12 HP",
            "12–15 HP",
            "20–35 HP",
            "Trên 50 HP"
          ],
          "answer": 1,
          "explain": "Máy xới tay 12–15 HP dùng cho ruộng nhỏ; máy trục bùn tự hành hoặc phay lồng 6–12 HP cũng phù hợp ruộng nhỏ (tr. 2)."
        },
        {
          "q": "Sau làm đất, yêu cầu nào KHÔNG đúng với ruộng lúa?",
          "options": [
            "Bằng phẳng",
            "Thoát nước tốt",
            "Không đọng nước",
            "Giữ nước ngập sâu 20 cm"
          ],
          "answer": 3,
          "explain": "Ruộng sau làm đất phải bằng phẳng, thoát nước tốt và không đọng nước (tr. 2)."
        }
      ]
    },
    {
      "id": "e5",
      "lessonId": "l8",
      "title": "Gieo sạ và cấy đúng mật độ",
      "cropId": "c1",
      "level": "Cơ bản",
      "status": "published",
      "steps": [
        {
          "q": "Gia đình chọn sạ hàng để giảm lượng giống. Lượng giống đúng là bao nhiêu?",
          "options": [
            "60–80 kg/ha",
            "100–120 kg/ha",
            "120–150 kg/ha",
            "150–180 kg/ha"
          ],
          "answer": 1,
          "explain": "Sạ hàng dùng 100–120 kg giống/ha, hàng cách hàng 20 cm; sạ lan dùng 120–150 kg/ha (tr. 2)."
        },
        {
          "q": "Cấy lúa với khoảng cách 20 x 12–13 cm đạt mật độ bao nhiêu bụi/m2?",
          "options": [
            "20–25 bụi",
            "25–30 bụi",
            "35–45 bụi",
            "50–60 bụi"
          ],
          "answer": 2,
          "explain": "Cấy 2 dảnh/bụi, 30 kg giống/ha, khoảng cách 20 x 12–13 cm, bình quân 35–45 bụi/m2 (tr. 3)."
        },
        {
          "q": "Khi làm mạ khay, mỗi khay nên gieo bao nhiêu gam giống?",
          "options": [
            "50–80 g",
            "80–120 g",
            "150–200 g",
            "250–300 g"
          ],
          "answer": 2,
          "explain": "Mạ khay gieo 150–200 g giống/khay, tưới tối thiểu 1 lít nước/khay (tr. 4)."
        },
        {
          "q": "Cây mạ đạt tiêu chuẩn cấy có đặc điểm nào?",
          "options": [
            "2 lá thật, cao 5–8 cm",
            "3–3,2 lá thật, cao 10–20 cm",
            "5 lá thật, cao 25 cm",
            "6 lá thật, cao 30 cm"
          ],
          "answer": 1,
          "explain": "Mạ tốt để cấy có 3–3,2 lá thật, cao 10–20 cm, bộ rễ dày 2,7–3 cm (tr. 5)."
        }
      ]
    },
    {
      "id": "e6",
      "lessonId": "l9",
      "title": "Điều tiết nước và làm cỏ ruộng lúa",
      "cropId": "c1",
      "level": "Trung bình",
      "status": "published",
      "steps": [
        {
          "q": "Vì sao phải làm cỏ lần 2 vào 30–35 ngày sau sạ hoặc cấy?",
          "options": [
            "Lúa đã chín",
            "Cỏ trỗ bông và lúa cỏ khác hình",
            "Để bón phân lần 1",
            "Để tháo cạn nước"
          ],
          "answer": 1,
          "explain": "Ở 30–35 ngày, cỏ lồng vực, đuôi phụng trỗ bông và lúa cỏ thể hiện kiểu hình khác lúa nhà nên dễ phát hiện, loại trừ (tr. 5)."
        },
        {
          "q": "Lúa cấy giai đoạn 7–42 ngày sau cấy cần giữ mực nước bao nhiêu?",
          "options": [
            "Khô hoàn toàn",
            "1–2 cm",
            "3–5 cm",
            "10–15 cm"
          ],
          "answer": 2,
          "explain": "Giai đoạn 7–42 ngày giữ nước 3–5 cm, thay nước 2–3 lần, mỗi lần giữ cạn 2–3 ngày (tr. 10)."
        },
        {
          "q": "Trước thu hoạch bao lâu thì tháo cạn nước?",
          "options": [
            "1–2 ngày",
            "3–5 ngày",
            "7–10 ngày",
            "15–20 ngày"
          ],
          "answer": 2,
          "explain": "Giai đoạn chín vàng cần tháo cạn nước khoảng 7–10 ngày trước thu hoạch (tr. 10)."
        },
        {
          "q": "Ruộng sạ đến ngày thứ 10 nên có mực nước bao nhiêu?",
          "options": [
            "1–3 cm",
            "3–5 cm",
            "5–10 cm",
            "Không cần nước"
          ],
          "answer": 0,
          "explain": "Sau sạ đưa nước từ từ, đến ngày thứ 10 nâng mực nước lên 1–3 cm (tr. 10)."
        }
      ]
    },
    {
      "id": "e7",
      "lessonId": "l10",
      "title": "Lập kế hoạch bón phân cho lúa cấy",
      "cropId": "c1",
      "level": "Trung bình",
      "status": "published",
      "steps": [
        {
          "q": "Công thức phân khuyến cáo cho lúa cấy là bao nhiêu?",
          "options": [
            "80 N – 40 P2O5 – 60 K2O",
            "100 N – 60 P2O5 – 90 K2O",
            "120 N – 80 P2O5 – 100 K2O",
            "150 N – 90 P2O5 – 120 K2O"
          ],
          "answer": 1,
          "explain": "Công thức cho lúa cấy là 100 N – 60 P2O5 – 90 K2O, tương đương 200–220 kg urê + 350 kg lân nung chảy + 180 kg KCl/ha (tr. 7)."
        },
        {
          "q": "Bón thúc lần 2 cho lúa cấy vào thời điểm nào?",
          "options": [
            "Sau cấy 3 ngày",
            "Khi 50% chồi chính có đòng 1 mm",
            "Khi lúa chín sữa",
            "Trước thu hoạch 10 ngày"
          ],
          "answer": 1,
          "explain": "Bón thúc lần 2 khi 50% chồi chính trên đồng có đòng 1 mm (tr. 6–7)."
        },
        {
          "q": "Dùng phân đơn, bón thúc lần 2 cho 1 ha gồm những gì?",
          "options": [
            "30 kg urê + 90 kg KCl",
            "90 kg urê + 60 kg KCl",
            "60 kg urê + 30 kg KCl",
            "160 kg NPK 20-10-10"
          ],
          "answer": 1,
          "explain": "Cách dùng phân đơn: thúc lần 2 (18–20 ngày) bón 90 kg urê + 60 kg KCl/ha (tr. 7)."
        },
        {
          "q": "Ở Đồng bằng sông Cửu Long, bảng so màu lá được dùng ở hai giai đoạn nào?",
          "options": [
            "10–15 và 30–35 ngày",
            "22–25 và 42–45 ngày",
            "35–40 và 60–65 ngày",
            "50–55 và 70–75 ngày"
          ],
          "answer": 1,
          "explain": "Bảng so màu lá dùng ở giai đoạn 22–25 ngày và 42–45 ngày sau sạ với giống 95–100 ngày (tr. 9)."
        }
      ]
    },
    {
      "id": "e8",
      "lessonId": "l11",
      "title": "Quyết định thời điểm thu hoạch và bảo quản thóc",
      "cropId": "c1",
      "level": "Cơ bản",
      "status": "published",
      "steps": [
        {
          "q": "Ruộng lúa đã chín. Dấu hiệu nào cho biết nên thu hoạch?",
          "options": [
            "10% hạt chín",
            "50% hạt chín",
            "85–90% hạt chín vàng",
            "100% hạt rụng"
          ],
          "answer": 2,
          "explain": "Thu hoạch khi 85–90% số hạt trên bông chín vàng, hoặc sau trỗ 28–32 ngày (tr. 12)."
        },
        {
          "q": "Thóc sẽ bảo quản 2 tháng. Cần làm khô đến độ ẩm nào?",
          "options": [
            "15–16%",
            "14–15%",
            "13–14%",
            "Dưới 10%"
          ],
          "answer": 2,
          "explain": "Bảo quản dưới 3 tháng cần độ ẩm 13–14%; trên 3 tháng cần dưới 13% (tr. 12)."
        },
        {
          "q": "Loại béc phun nào phù hợp để trừ rầy nâu ở gốc lúa?",
          "options": [
            "Béc phun sương mịn",
            "Béc phun chụp tia hình phễu",
            "Béc phun xa",
            "Béc tưới nhỏ giọt"
          ],
          "answer": 1,
          "explain": "Béc phun chụp có tia nước hình phễu đặc, thích hợp cho rầy nâu và đối tượng sống ở gốc lúa (tr. 11)."
        },
        {
          "q": "Vụ Hè Thu không thể phơi nắng, nên dùng thiết bị nào?",
          "options": [
            "Máy sấy trụ đứng STĐ-1000",
            "Máy cày bánh lồng",
            "Máy gặt đập liên hợp",
            "Máy trục bùn"
          ],
          "answer": 0,
          "explain": "Vụ Hè Thu dùng máy sấy trụ đứng STĐ-1000, sấy tĩnh vỉ ngang hoặc lều sấy SLQ-2000 (tr. 12)."
        }
      ]
    },
    {
      "id": "e9",
      "lessonId": "l9",
      "title": "Ruộng sạ non bị ngập sau mưa",
      "cropId": "c1",
      "level": "Trung bình",
      "status": "published",
      "steps": [
        {
          "q": "Sau sạ 2 ngày, nước mưa làm ruộng đọng. Việc cần làm trước tiên là gì?",
          "options": [
            "Giữ nước ngập 5 cm",
            "Tháo bớt nước, giữ mặt ruộng ẩm",
            "Bón thêm đạm",
            "Phun thuốc trừ cỏ"
          ],
          "answer": 1,
          "explain": "Giai đoạn 0–7 ngày cần giữ khô mặt ruộng 3 ngày, chỉ cho nước láng 1 ngày rồi rút; không để ngập sâu (tr. 10)."
        },
        {
          "q": "Thuốc trừ cỏ Sofit 300EC nên phun vào lúc nào?",
          "options": [
            "Trước sạ 10 ngày",
            "1–3 ngày sau sạ",
            "20 ngày sau sạ",
            "Khi lúa trỗ"
          ],
          "answer": 1,
          "explain": "Phun Sofit 300EC trong 1–3 ngày sau sạ, tốt nhất ngay ngày đầu (tr. 10)."
        },
        {
          "q": "Khi lúa sạ được 15 ngày, mực nước phù hợp là bao nhiêu?",
          "options": [
            "1–3 cm",
            "3–5 cm",
            "5–10 cm",
            "Tháo cạn hoàn toàn"
          ],
          "answer": 1,
          "explain": "Từ ngày 10 đến khi chồi tối đa duy trì mực nước 3–5 cm (tr. 10)."
        }
      ]
    },
    {
      "id": "e10",
      "lessonId": "l12",
      "title": "Chọn vùng và thời vụ trồng cà chua",
      "cropId": "c3",
      "level": "Cơ bản",
      "status": "published",
      "steps": [
        {
          "q": "Cà chua trồng trong nhà kính có ẩm độ 70%. Nguy cơ chính là gì?",
          "options": [
            "Cây thiếu ánh sáng",
            "Cây dễ nhiễm bệnh hại",
            "Quả bị nứt do thiếu canxi",
            "Cây ra hoa sớm"
          ],
          "answer": 1,
          "explain": "Ẩm độ không khí thích hợp 45–55%; trên 65% cây dễ bị nhiễm bệnh hại (tr. 1)."
        },
        {
          "q": "Nhiệt độ nào được xem là thích hợp nhất cho cà chua?",
          "options": [
            "15–18 độ C",
            "22–24 độ C",
            "28–30 độ C",
            "32–35 độ C"
          ],
          "answer": 1,
          "explain": "Cà chua sinh trưởng 15–35 độ C nhưng thích hợp nhất 22–24 độ C (tr. 1)."
        },
        {
          "q": "Loại đất và pH nào phù hợp với cà chua?",
          "options": [
            "Đất sét, pH 4,5–5,0",
            "Đất thịt nhẹ hoặc cát pha, pH 6,0–6,5",
            "Đất phèn, pH 3,5–4,0",
            "Đất cát thô, pH 7,5–8,0"
          ],
          "answer": 1,
          "explain": "Đất phù hợp là thịt nhẹ, cát pha, tơi xốp, pH 6,0–6,5 (tr. 1)."
        },
        {
          "q": "Vụ Đông Xuân chính vụ gieo hạt trong khoảng nào?",
          "options": [
            "Tháng 7–8",
            "Tháng 9 đến trung tuần tháng 10",
            "Cuối tháng 10 đến tháng 11",
            "Trung tuần tháng Giêng"
          ],
          "answer": 1,
          "explain": "Đông Xuân sớm gieo tháng 7–8; chính vụ tháng 9 đến trung tuần tháng 10; muộn cuối tháng 10–11; vụ Xuân trung tuần tháng Giêng (tr. 1)."
        }
      ]
    },
    {
      "id": "e11",
      "lessonId": "l13",
      "title": "Xử lý hạt và trồng cà chua đúng mật độ",
      "cropId": "c3",
      "level": "Trung bình",
      "status": "published",
      "steps": [
        {
          "q": "Ngâm hạt cà chua trong nước 40–50 độ C trong bao lâu?",
          "options": [
            "30 phút",
            "1–2 giờ",
            "3–6 giờ",
            "12–24 giờ"
          ],
          "answer": 2,
          "explain": "Ngâm hạt 40–50 độ C trong 3–6 giờ, vớt ra rửa sạch rồi ủ ở 28–30 độ C (tr. 1)."
        },
        {
          "q": "Cây giống đủ tiêu chuẩn xuất vườn có bao nhiêu lá thật?",
          "options": [
            "2–3 lá",
            "3–4 lá",
            "5–6 lá",
            "8–10 lá"
          ],
          "answer": 2,
          "explain": "Cây giống cao 12–15 cm, 5–6 lá thật, cổ rễ 2,5–3,5 mm, 25–30 ngày tuổi (tr. 1–2)."
        },
        {
          "q": "Trồng hàng đôi 70 x 50 cm đạt mật độ bao nhiêu cây/ha?",
          "options": [
            "10.000–12.000",
            "18.000–20.000",
            "27.000–30.000",
            "40.000–45.000"
          ],
          "answer": 2,
          "explain": "Hàng đôi 70 x 50 cm kiểu nanh sấu đạt 27.000–30.000 cây/ha; hàng đơn 50–60 cm đạt 18.000–20.000 cây/ha (tr. 2)."
        },
        {
          "q": "Trước khi trồng, đất cần được phơi bao lâu?",
          "options": [
            "1–2 ngày",
            "3–5 ngày",
            "7–10 ngày",
            "30 ngày"
          ],
          "answer": 2,
          "explain": "Cày bừa kỹ, nhặt sạch cỏ và phơi đất trước trồng ít nhất 7–10 ngày (tr. 2)."
        }
      ]
    },
    {
      "id": "e12",
      "lessonId": "l14",
      "title": "Tính phân và nước cho 1 ha cà chua",
      "cropId": "c3",
      "level": "Trung bình",
      "status": "published",
      "steps": [
        {
          "q": "Lượng đạm nguyên chất khuyến cáo cho 1 ha cà chua là bao nhiêu?",
          "options": [
            "120 kg N",
            "180 kg N",
            "240 kg N",
            "300 kg N"
          ],
          "answer": 2,
          "explain": "Công thức cho 1 ha là 240 kg N – 90 kg P2O5 – 275 kg K2O (tr. 2)."
        },
        {
          "q": "Quy đổi theo cách 1 cần bao nhiêu urê cho 1 ha?",
          "options": [
            "300 kg",
            "420 kg",
            "522 kg",
            "650 kg"
          ],
          "answer": 2,
          "explain": "Cách 1 dùng 522 kg urê + 562,5 kg super lân + 458 kg kali/ha (tr. 3)."
        },
        {
          "q": "Khi cây ra hoa, cần duy trì độ ẩm đất bao nhiêu?",
          "options": [
            "40–50%",
            "60–70%",
            "70–80%",
            "85–90%"
          ],
          "answer": 2,
          "explain": "Từ trồng đến hồi xanh tưới 1–2 lần/ngày; sau đó giữ ẩm 60–70%; khi ra hoa duy trì 70–80% (tr. 3)."
        },
        {
          "q": "Nguồn nước nào KHÔNG được dùng để tưới cà chua?",
          "options": [
            "Nước giếng khoan",
            "Nước suối đầu nguồn",
            "Nước ao tù ứ đọng",
            "Nước sạch đã trữ"
          ],
          "answer": 2,
          "explain": "Không dùng nước thải, nước ao tù, nước ứ đọng lâu ngày (tr. 3)."
        }
      ]
    },
    {
      "id": "e13",
      "lessonId": "l15",
      "title": "Tạo hình và rung hoa cho cà chua thân cao",
      "cropId": "c3",
      "level": "Trung bình",
      "status": "published",
      "steps": [
        {
          "q": "Cà chua thân cao cần làm giàn vào thời điểm nào?",
          "options": [
            "Sau trồng 10 ngày",
            "Sau trồng 20 ngày",
            "Sau trồng 35–40 ngày",
            "Sau thu hoạch lứa đầu"
          ],
          "answer": 2,
          "explain": "Thời gian làm giàn sau trồng 35–40 ngày, thường làm giàn chữ A (tr. 4)."
        },
        {
          "q": "Với cà chua thân cao, nên để lại bao nhiêu thân chính và nhánh?",
          "options": [
            "1 thân chính, không nhánh",
            "1 thân chính + 1 nhánh sát chùm hoa thứ nhất",
            "2 thân chính + 2 nhánh",
            "4 thân chính"
          ],
          "answer": 1,
          "explain": "Tỉa bỏ chồi trên thân chính, để 1 thân chính và 1 nhánh ngay sát chùm hoa thứ nhất; cành cấp 1 để 2 nhánh (tr. 4)."
        },
        {
          "q": "Mỗi chùm hoa cà chua nên để bao nhiêu quả?",
          "options": [
            "1–2 quả",
            "4–6 quả",
            "8–10 quả",
            "Không cần tỉa"
          ],
          "answer": 1,
          "explain": "Mỗi chùm hoa chỉ để 4–6 quả (tr. 4)."
        },
        {
          "q": "Rung hoa thụ phấn vào khung giờ nào?",
          "options": [
            "6–7 giờ",
            "8 giờ 30–10 giờ 30",
            "12–14 giờ",
            "16–18 giờ"
          ],
          "answer": 1,
          "explain": "Rung hoa hằng ngày từ 8 giờ 30 đến 10 giờ 30 cho đến khi kết thúc thu hái (tr. 4)."
        }
      ]
    },
    {
      "id": "e14",
      "lessonId": "l16",
      "title": "Xử lý sâu bệnh và thu hoạch cà chua",
      "cropId": "c3",
      "level": "Trung bình",
      "status": "published",
      "steps": [
        {
          "q": "Trước thu hoạch bao nhiêu ngày phải ngừng phun thuốc bảo vệ thực vật?",
          "options": [
            "1 ngày",
            "3 ngày",
            "5 ngày",
            "15 ngày"
          ],
          "answer": 2,
          "explain": "Trước thu hoạch 5 ngày không được phun thuốc bảo vệ thực vật (tr. 5)."
        },
        {
          "q": "Bọ phấn trắng và rầy mềm có thể dùng nhóm thuốc nào?",
          "options": [
            "Ridomil 72WP",
            "Mopride 500WP",
            "Validacin 3SC",
            "Sofit 300EC"
          ],
          "answer": 1,
          "explain": "Bọ phấn trắng, rầy mềm dùng Mopride 500WP, Nopara 35NDG hoặc Oncol 25WP (tr. 5)."
        },
        {
          "q": "Bệnh sương mai và thối gốc được xử lý bằng thuốc nào?",
          "options": [
            "Ridomil 72WP hoặc Curzate M.1.8",
            "Mopride 500WP",
            "Oncol 25WP",
            "Nopara 35NDG"
          ],
          "answer": 0,
          "explain": "Bệnh giả sương mai, sương mai, thối gốc dùng Ridomil 72WP hoặc Curzate M.1.8 (tr. 5)."
        },
        {
          "q": "Dấu hiệu nào cho biết quả cà chua đã đến lúc thu hoạch?",
          "options": [
            "Quả còn xanh cứng",
            "Vỏ căng bóng, chuyển đỏ, vàng hoặc đen",
            "Quả mềm nhũn",
            "Cuống quả khô rụng"
          ],
          "answer": 1,
          "explain": "Thu khi vỏ quả căng, bóng láng, chuyển từ xanh sang đỏ, vàng hoặc đen (tr. 6)."
        }
      ]
    },
    {
      "id": "e15",
      "lessonId": "l17",
      "title": "Theo dõi các giai đoạn sinh trưởng của ngô",
      "cropId": "c2",
      "level": "Cơ bản",
      "status": "published",
      "steps": [
        {
          "q": "Giai đoạn nở hoa của ngô gồm những bước nào?",
          "options": [
            "Nảy mầm, 3 lá, phân hóa hoa",
            "Trỗ cờ, tung phấn, phun râu, thụ tinh",
            "Chín sữa, chín sáp, chín hoàn toàn",
            "Đẻ nhánh, vươn cao, chín"
          ],
          "answer": 1,
          "explain": "Nở hoa gồm trỗ cờ, tung phấn, phun râu và thụ tinh (tr. 10)."
        },
        {
          "q": "Thời kỳ nở hoa cần độ ẩm đất bao nhiêu?",
          "options": [
            "50–55%",
            "60–65%",
            "70–75%",
            "75–80%"
          ],
          "answer": 3,
          "explain": "Thời kỳ nở hoa cần 75–80% độ ẩm tối đa đồng ruộng (tr. 11)."
        },
        {
          "q": "Hạt ngô tẻ đạt độ ẩm bao nhiêu thì cất giữ an toàn?",
          "options": [
            "13–15%",
            "16–18%",
            "20–22%",
            "25–30%"
          ],
          "answer": 0,
          "explain": "Hạt ngô tẻ khô đến khoảng 13–15% ẩm thì cất giữ an toàn (tr. 11)."
        },
        {
          "q": "Đặc điểm nào đúng với cây ngô?",
          "options": [
            "Chịu ngập úng tốt",
            "Cần nhiều nước nhưng không chịu ngập úng",
            "Không cần ánh sáng",
            "Chỉ trồng được trên đất sét"
          ],
          "answer": 1,
          "explain": "Ngô cần nhiều nước, đặc biệt giai đoạn trổ cờ – phun râu, nhưng không chịu được ngập úng (tr. 13)."
        }
      ]
    },
    {
      "id": "e16",
      "lessonId": "l18",
      "title": "Chọn giống và chuẩn bị đất trồng ngô",
      "cropId": "c2",
      "level": "Cơ bản",
      "status": "published",
      "steps": [
        {
          "q": "Giống nào sau đây KHÔNG được giới thiệu trong tài liệu trồng ngô?",
          "options": [
            "LVN10",
            "NK54",
            "TRS1",
            "Nếp lai số 1"
          ],
          "answer": 2,
          "explain": "TRS1 là giống cà phê vối lai; tài liệu ngô giới thiệu LVN10, NK54, nếp lai số 1 cùng nhiều giống khác (tr. 14–21)."
        },
        {
          "q": "Cày đất trồng ngô bằng máy cần đạt độ sâu bao nhiêu?",
          "options": [
            "5–8 cm",
            "10–12 cm",
            "15–18 cm",
            "25–30 cm"
          ],
          "answer": 2,
          "explain": "Cày bằng máy sâu 15–18 cm; cày bằng máy công nông, trâu bò sâu 10–12 cm (tr. 22–23)."
        },
        {
          "q": "Trên đất trũng, luống ngô nên rộng và cao bao nhiêu?",
          "options": [
            "0,6–0,8 m, cao 10–15 cm",
            "1–1,1 m, cao 30–40 cm",
            "1,5–2 m, cao 50–60 cm",
            "Không cần lên luống"
          ],
          "answer": 1,
          "explain": "Đất trũng cần lên luống rộng 1–1,1 m, cao 30–40 cm, rãnh rộng 0,3–0,4 m (tr. 25)."
        },
        {
          "q": "Hạt giống ngô mua về thường đã được xử lý gì?",
          "options": [
            "Thuốc phòng trừ sâu bệnh",
            "Chất kích thích ra rễ",
            "Phân bón lá",
            "Chất giữ ẩm"
          ],
          "answer": 0,
          "explain": "Hạt giống mua về thường đã được xử lý thuốc phòng trừ sâu bệnh nên có thể gieo ngay (tr. 21)."
        }
      ]
    },
    {
      "id": "e17",
      "lessonId": "l19",
      "title": "Tính mật độ và chia phân cho ngô",
      "cropId": "c2",
      "level": "Trung bình",
      "status": "published",
      "steps": [
        {
          "q": "Mật độ ngô phổ biến trong tài liệu là bao nhiêu cây/ha?",
          "options": [
            "25.000",
            "35.000",
            "47.000",
            "60.000"
          ],
          "answer": 2,
          "explain": "Mật độ phổ biến 47.000 cây/ha, tương đương 2.350 cây/sào 500 m2, khoảng cách 70 x 30–35 cm (tr. 26)."
        },
        {
          "q": "Lượng giống ngô cần cho 1 ha là bao nhiêu?",
          "options": [
            "5–8 kg",
            "10–12 kg",
            "15–20 kg",
            "30–40 kg"
          ],
          "answer": 2,
          "explain": "Lượng giống 15–20 kg/ha; nếu tỷ lệ nảy mầm 95% cần 25–30 kg/ha (tr. 26)."
        },
        {
          "q": "Phân đạm cho ngô được chia như thế nào?",
          "options": [
            "Toàn bộ bón lót",
            "1/3 bón lót, 2/3 chia hai lần thúc",
            "1/2 bón lót, 1/2 bón sau thu hoạch",
            "Không bón lót"
          ],
          "answer": 1,
          "explain": "Bón lót toàn bộ phân chuồng, lân và 1/3 đạm; hai lần thúc chia 1/3 + 1/3 đạm còn lại (tr. 26 và tr. 35)."
        },
        {
          "q": "Bón thúc lần 1 cho ngô khi cây có bao nhiêu lá?",
          "options": [
            "2–3 lá",
            "6–7 lá",
            "12–13 lá",
            "Khi trỗ cờ"
          ],
          "answer": 1,
          "explain": "Bón thúc lần 1 khi ngô 6–7 lá với 1/3 đạm + 1/2 kali; lần 2 khi 9–10 lá (tr. 35)."
        }
      ]
    },
    {
      "id": "e18",
      "lessonId": "l20",
      "title": "Quản lý nước và rút cờ cho ngô",
      "cropId": "c2",
      "level": "Trung bình",
      "status": "published",
      "steps": [
        {
          "q": "Cả vụ, một cây ngô cần khoảng bao nhiêu nước?",
          "options": [
            "50 lít",
            "120 lít",
            "220 lít",
            "500 lít"
          ],
          "answer": 2,
          "explain": "Cả vụ cây ngô cần khoảng 220 lít nước (tr. 30)."
        },
        {
          "q": "Giai đoạn 7–9 lá đến trổ cờ cần lượng nước bao nhiêu mỗi ngày?",
          "options": [
            "10–15 m3/ha",
            "20–25 m3/ha",
            "35–40 m3/ha",
            "60–70 m3/ha"
          ],
          "answer": 2,
          "explain": "Giai đoạn 7–9 lá đến trổ cờ cần 35–40 m3/ha/ngày, độ ẩm đất 70–75% (tr. 31)."
        },
        {
          "q": "Khi cờ ngô mới nhú 5–7 cm, có thể rút bỏ bao nhiêu phần trăm số cây?",
          "options": [
            "5–10%",
            "20–30%",
            "40–50%",
            "70–80%"
          ],
          "answer": 1,
          "explain": "Khi cờ mới nhú 5–7 cm có thể rút bỏ 20–30% số cây sinh trưởng kém; rút cờ tăng năng suất 10–20% (tr. 36)."
        },
        {
          "q": "Thụ phấn bổ sung cho ngô nên thực hiện vào lúc nào?",
          "options": [
            "5–6 giờ sáng",
            "8–10 giờ sáng",
            "12–14 giờ",
            "17–18 giờ"
          ],
          "answer": 1,
          "explain": "Thụ phấn bổ sung vào giai đoạn tung phấn rộ, 8–10 giờ sáng, hai lần cách nhau 2–3 ngày (tr. 37)."
        }
      ]
    },
    {
      "id": "e19",
      "lessonId": "l21",
      "title": "Quyết định tái canh vườn cà phê già cỗi",
      "cropId": "c8",
      "level": "Trung bình",
      "status": "published",
      "steps": [
        {
          "q": "Vườn cà phê 22 năm tuổi, năng suất nhiều năm dưới 2,0 tấn nhân/ha. Nên làm gì?",
          "options": [
            "Tiếp tục chăm sóc",
            "Tái canh cuốn chiếu 30–50%/năm",
            "Bón thêm đạm",
            "Thay giống bằng hạt"
          ],
          "answer": 1,
          "explain": "Vườn trên 20 năm, năng suất dưới 2,0 tấn nhân/ha và không thể phục hồi thì phải tái canh, mỗi năm 30–50% diện tích (tr. 8)."
        },
        {
          "q": "Đất có 300 con tuyến trùng/100 g đất. Cần luân canh bao lâu?",
          "options": [
            "Tái canh ngay",
            "1 năm",
            "2 năm",
            "3 năm"
          ],
          "answer": 1,
          "explain": "Mật độ 250–350 con cần luân canh 1 năm; 350–450 con cần 2 năm; trên 450 con cần ít nhất 3 năm (tr. 9)."
        },
        {
          "q": "Sau khi cày phơi đất, cần bón bao nhiêu vôi bột cho 1 ha?",
          "options": [
            "200 kg",
            "500 kg",
            "1.000 kg",
            "2.000 kg"
          ],
          "answer": 2,
          "explain": "Cày 2 lần sâu 30–40 cm, phơi 1,5–2 tháng, bừa 20–30 cm và bón 1.000 kg vôi bột/ha (tr. 8–9)."
        },
        {
          "q": "Giống nào là giống cà phê vối lai được nêu trong tài liệu?",
          "options": [
            "TR4",
            "TRS1",
            "LVN10",
            "NK54"
          ],
          "answer": 1,
          "explain": "Tài liệu nêu các giống TR4–TR9, TR11–TR13 và giống lai TRS1 (tr. 11)."
        }
      ]
    },
    {
      "id": "e20",
      "lessonId": "l22",
      "title": "Trồng cây cà phê giống xuống hố",
      "cropId": "c8",
      "level": "Trung bình",
      "status": "published",
      "steps": [
        {
          "q": "Hố trồng cà phê tái canh có kích thước bao nhiêu?",
          "options": [
            "40 x 40 x 40 cm",
            "60 x 60 x 60 cm",
            "80 x 80 x 80 cm",
            "100 x 100 x 100 cm"
          ],
          "answer": 2,
          "explain": "Hố trồng 80 x 80 x 80 cm, khoảng cách 3 x 3 m, mật độ 1.111 cây/ha (tr. 12)."
        },
        {
          "q": "Một cây ghép 18–20 tháng tuổi cần bầu tối thiểu kích thước nào?",
          "options": [
            "10 x 15 cm",
            "13 x 23 cm",
            "15 x 25 cm",
            "20 x 30 cm"
          ],
          "answer": 3,
          "explain": "Cây ghép 18–20 tháng dùng bầu 20 x 30 cm; cây ghép nhỏ hơn dùng bầu tối thiểu 15 x 25 cm (tr. 12)."
        },
        {
          "q": "Khi trồng, đặt bầu cà phê như thế nào so với mặt đất?",
          "options": [
            "Cao hơn mặt đất 5 cm",
            "Bằng mặt đất",
            "Thấp hơn mặt đất 10–15 cm",
            "Sâu hơn 30 cm"
          ],
          "answer": 2,
          "explain": "Đặt bầu thấp hơn mặt đất 10–15 cm, lấp và nén chặt (tr. 14)."
        },
        {
          "q": "Trước khi trồng, xử lý tuyến trùng vào thời điểm nào?",
          "options": [
            "Trước trồng 15 ngày",
            "Trước trồng 1 ngày",
            "Sau trồng 1 tuần",
            "Sau trồng 1 tháng"
          ],
          "answer": 0,
          "explain": "Xử lý tuyến trùng trước trồng 15 ngày bằng Clinoptilolite, Ethoprophos, Carbosulfan, Benfuracarb hoặc chế phẩm sinh học (tr. 13)."
        }
      ]
    },
    {
      "id": "e21",
      "lessonId": "l23",
      "title": "Thiết kế đai chắn gió và cây che bóng",
      "cropId": "c8",
      "level": "Trung bình",
      "status": "published",
      "steps": [
        {
          "q": "Đai rừng chắn gió cho vườn cà phê nên rộng bao nhiêu?",
          "options": [
            "2–3 m",
            "4–5 m",
            "6–9 m",
            "15–20 m"
          ],
          "answer": 2,
          "explain": "Đai chắn gió thẳng góc hoặc lệch 60 độ so với hướng gió chính, rộng 6–9 m (tr. 14)."
        },
        {
          "q": "Cây muồng đen làm cây che bóng lâu dài được trồng với khoảng cách nào?",
          "options": [
            "5 x 5 m",
            "10 x 10 m",
            "20 x 20 m",
            "30 x 30 m"
          ],
          "answer": 2,
          "explain": "Muồng đen trồng 20 x 20 m; keo dậu, muồng lá nhọn 10 x 10 m; cây ăn quả 12–18 m (tr. 14–15)."
        },
        {
          "q": "Tán cây che bóng khi ổn định phải cao hơn tán cà phê bao nhiêu?",
          "options": [
            "0,5–1 m",
            "2–3 m",
            "4–5 m",
            "Không cần cao hơn"
          ],
          "answer": 0,
          "explain": "Tán cây che bóng khi ổn định phải cách mặt trên tán cà phê ít nhất 0,5–1 m (tr. 15)."
        },
        {
          "q": "Từ năm thứ mấy nên giảm 30–50% mật độ cây che bóng?",
          "options": [
            "Năm thứ 1–2",
            "Năm thứ 2–3",
            "Năm thứ 4–5",
            "Năm thứ 10"
          ],
          "answer": 2,
          "explain": "Từ năm thứ 4–5 giảm dần mật độ che bóng 30–50% (tr. 15)."
        }
      ]
    },
    {
      "id": "e22",
      "lessonId": "l24",
      "title": "Lên lịch tưới và tính phân cho cà phê kinh doanh",
      "cropId": "c8",
      "level": "Trung bình",
      "status": "published",
      "steps": [
        {
          "q": "Trên đất bazan, độ ẩm cần tưới ở tầng 0–30 cm khoảng bao nhiêu?",
          "options": [
            "15%",
            "20%",
            "27%",
            "40%"
          ],
          "answer": 2,
          "explain": "Độ ẩm cần tưới ở tầng 0–30 cm với đất bazan khoảng 27% so với trọng lượng đất khô (tr. 17)."
        },
        {
          "q": "Cà phê kinh doanh tưới bao nhiêu lít/gốc mỗi lần?",
          "options": [
            "100–200 lít",
            "200–300 lít",
            "400–500 lít",
            "700–800 lít"
          ],
          "answer": 2,
          "explain": "Lượng nước 400–500 lít/gốc, chu kỳ 25–30 ngày; thời kỳ kinh doanh 500–600 m3/ha/lần (tr. 18)."
        },
        {
          "q": "Tưới nhỏ giọt cho cà phê tiết kiệm bao nhiêu phần trăm nước?",
          "options": [
            "10–20%",
            "30–50%",
            "60–70%",
            "80–90%"
          ],
          "answer": 1,
          "explain": "Tưới nhỏ giọt 2–6 lít/giờ, tiết kiệm 30–50% nước (tr. 19)."
        },
        {
          "q": "Mỗi tấn nhân tăng thêm cần bón thêm bao nhiêu urê?",
          "options": [
            "50 kg",
            "100 kg",
            "150 kg",
            "250 kg"
          ],
          "answer": 2,
          "explain": "Mỗi tấn nhân tăng thêm bón 150 kg urê + 100 kg lân nung chảy + 120 kg kali clorua (tr. 19)."
        }
      ]
    },
    {
      "id": "e23",
      "lessonId": "l25",
      "title": "Nhận diện sâu hại cà phê",
      "cropId": "c8",
      "level": "Trung bình",
      "status": "published",
      "steps": [
        {
          "q": "Rệp sáp hại rễ cà phê cần xử lý khi mật độ vượt ngưỡng nào?",
          "options": [
            "10 con/gốc",
            "50 con/gốc",
            "100 con/gốc",
            "500 con/gốc"
          ],
          "answer": 2,
          "explain": "Khi mật độ rệp sáp hại rễ trên 100 con/gốc thì xử lý; cây nặng đào bỏ, thu gom và đốt (tr. 25)."
        },
        {
          "q": "Cành cà phê bị mọt đục, cần cắt cách lỗ đục bao xa về phía gốc?",
          "options": [
            "2 cm",
            "5 cm",
            "8 cm",
            "20 cm"
          ],
          "answer": 2,
          "explain": "Cắt bỏ sớm cành mới bị đục, cách lỗ đục ít nhất 8 cm về phía gốc và đốt; hiện chưa có thuốc đặc trị (tr. 26)."
        },
        {
          "q": "Dấu hiệu ve sầu gây hại nặng dưới bồn cà phê là bao nhiêu lỗ?",
          "options": [
            "Trên 50 lỗ/bồn",
            "Trên 100 lỗ/bồn",
            "Trên 500 lỗ/bồn",
            "Trên 1.000 lỗ/bồn"
          ],
          "answer": 2,
          "explain": "Ve sầu gây trên 500 lỗ/bồn; dùng Metarhizium anisopliae và bảo vệ kiến (tr. 26)."
        },
        {
          "q": "Bảo quản hạt cà phê ở độ ẩm nào để hạn chế mọt đục quả?",
          "options": [
            "Dưới 13%",
            "15–16%",
            "18–20%",
            "Trên 22%"
          ],
          "answer": 0,
          "explain": "Bảo quản hạt cà phê ở ẩm độ dưới 13% để hạn chế mọt đục quả (tr. 25)."
        }
      ]
    },
    {
      "id": "e24",
      "lessonId": "l26",
      "title": "Xử lý bệnh gỉ sắt và vàng lá thối rễ",
      "cropId": "c8",
      "level": "Trung bình",
      "status": "published",
      "steps": [
        {
          "q": "Biện pháp hiệu quả nhất để phòng bệnh gỉ sắt cà phê là gì?",
          "options": [
            "Phun thuốc hằng tuần",
            "Dùng giống kháng bệnh",
            "Bón thật nhiều đạm",
            "Tưới nước mỗi ngày"
          ],
          "answer": 1,
          "explain": "Dùng giống kháng cao như Cartimor, TR4, TR5, TR6, TR9, TR13 là biện pháp hiệu quả nhất (tr. 26)."
        },
        {
          "q": "Bệnh thán thư nên phun thuốc vào thời gian nào?",
          "options": [
            "Tháng 1–2",
            "Tháng 4–5",
            "Tháng 6–8",
            "Tháng 11–12"
          ],
          "answer": 2,
          "explain": "Phun thuốc tháng 6–8, 2–3 lần cách nhau 15 ngày (tr. 27)."
        },
        {
          "q": "Bệnh nấm hồng dùng Validacin 3SC pha tỷ lệ bao nhiêu?",
          "options": [
            "0,1%",
            "0,2%",
            "2%",
            "10%"
          ],
          "answer": 2,
          "explain": "Validacin 3SC hoặc Tung vali 3SL pha 2%; Anvil 5SC pha 0,2% (tr. 28)."
        },
        {
          "q": "Sau khi nhổ bỏ cây vàng lá thối rễ nặng, nên trồng dặm sau bao lâu?",
          "options": [
            "7 ngày",
            "15 ngày",
            "30 ngày",
            "45 ngày"
          ],
          "answer": 3,
          "explain": "Đào phơi hố và xử lý trước khi trồng dặm 45 ngày (tr. 29)."
        }
      ]
    },
    {
      "id": "e25",
      "lessonId": "l24",
      "title": "Tạo hình cà phê sau thu hoạch",
      "cropId": "c8",
      "level": "Trung bình",
      "status": "published",
      "steps": [
        {
          "q": "Hãm ngọn lần đầu cho cây cà phê thực sinh ở độ cao nào?",
          "options": [
            "0,8–0,9 m",
            "1,0–1,1 m",
            "1,2–1,4 m",
            "1,6–1,7 m"
          ],
          "answer": 2,
          "explain": "Cây thực sinh hãm ngọn 1,2–1,4 m; cây ghép 1,0–1,1 m; cắt cách đốt trên cùng 4–5 cm (tr. 22)."
        },
        {
          "q": "Chiều cao cây cà phê được duy trì sau các lần hãm ngọn là bao nhiêu?",
          "options": [
            "1,0–1,1 m",
            "1,3–1,4 m",
            "1,6–1,7 m",
            "2,5–3,0 m"
          ],
          "answer": 2,
          "explain": "Duy trì chiều cao cây 1,6–1,7 m và đánh bỏ chồi vượt thường xuyên (tr. 22)."
        },
        {
          "q": "Mỗi năm cắt tỉa cà phê mấy lần và cách nhau bao lâu?",
          "options": [
            "1 lần/năm",
            "2 lần/năm, cách 5–6 tháng",
            "4 lần/năm, cách 2 tháng",
            "Chỉ cắt sau thu hoạch"
          ],
          "answer": 1,
          "explain": "Cắt tỉa 2 lần/năm, cách nhau 5–6 tháng: sau thu hoạch và giữa mùa mưa tháng 6–7 (tr. 22)."
        },
        {
          "q": "Loại cành nào cần cắt bỏ khi tỉa cà phê?",
          "options": [
            "Cành cấp 1 khỏe",
            "Cành vô hiệu, khô, sâu bệnh",
            "Cành mang quả non",
            "Toàn bộ cành cấp 2"
          ],
          "answer": 1,
          "explain": "Cắt bỏ cành vô hiệu, cành khô, sâu bệnh, cành mọc sát đất và chồi vượt (tr. 22–23)."
        }
      ]
    },
    {
      "id": "e26",
      "lessonId": "l27",
      "title": "Hiểu đúng về nông nghiệp hữu cơ",
      "cropId": "c1",
      "level": "Cơ bản",
      "status": "published",
      "steps": [
        {
          "q": "Phát biểu nào đúng với nông nghiệp hữu cơ?",
          "options": [
            "Dựa trên quá trình tự nhiên và đa dạng sinh học",
            "Chỉ cần thay phân hóa học bằng phân chuồng",
            "Cho phép dùng giống biến đổi gen",
            "Bắt buộc dùng thuốc hóa học"
          ],
          "answer": 0,
          "explain": "Nông nghiệp hữu cơ dựa trên quá trình tự nhiên, đa dạng sinh học và chu trình sinh thái; không dùng GMO (tr. 9–16)."
        },
        {
          "q": "Bốn trụ cột trong 12 nguyên tắc IFOAM là gì?",
          "options": [
            "Năng suất, lợi nhuận, xuất khẩu, thương hiệu",
            "Sức khỏe, sinh thái, công bằng, cẩn trọng",
            "Đất, nước, giống, phân",
            "Canh tác, chăn nuôi, chế biến, bán hàng"
          ],
          "answer": 1,
          "explain": "IFOAM 1992 có 12 nguyên tắc, xoay quanh sức khỏe, sinh thái, công bằng và cẩn trọng (tr. 16–17)."
        },
        {
          "q": "Vì sao năng suất thường giảm khi mới chuyển sang hữu cơ?",
          "options": [
            "Do không tưới nước",
            "Do đất và hệ sinh vật chưa cân bằng",
            "Do thiếu ánh sáng",
            "Do không sử dụng giống"
          ],
          "answer": 1,
          "explain": "Giai đoạn chuyển đổi giảm năng suất 20–30% do đất chưa phục hồi, hệ sinh vật chưa cân bằng (tr. 18)."
        },
        {
          "q": "Năm 2009, diện tích hữu cơ thế giới đạt bao nhiêu?",
          "options": [
            "3,7 triệu ha",
            "17,2 triệu ha",
            "37,23 triệu ha",
            "370 triệu ha"
          ],
          "answer": 2,
          "explain": "Năm 2009 thế giới có 37,23 triệu ha hữu cơ, 1,8 triệu nông dân (tr. 19–21)."
        }
      ]
    },
    {
      "id": "e27",
      "lessonId": "l28",
      "title": "Đánh giá sức khỏe đất hữu cơ",
      "cropId": "c1",
      "level": "Trung bình",
      "status": "published",
      "steps": [
        {
          "q": "Đất khỏe trong nông nghiệp hữu cơ cần đạt bao nhiêu tiêu chí?",
          "options": [
            "3 tiêu chí",
            "4 tiêu chí",
            "5 tiêu chí",
            "8 tiêu chí"
          ],
          "answer": 2,
          "explain": "Giáo trình nêu 5 tiêu chí: tầng canh tác sâu, giàu hữu cơ, kết cấu tốt, đa dạng sinh vật, không ô nhiễm (tr. 27)."
        },
        {
          "q": "Kết cấu đất tốt được nhận diện qua hạt kết có kích thước bao nhiêu?",
          "options": [
            "0,1–0,5 mm",
            "2–3 mm",
            "5–10 mm",
            "Trên 20 mm"
          ],
          "answer": 1,
          "explain": "Đất kết cấu tốt hình thành hạt kết 2–3 mm (tr. 27)."
        },
        {
          "q": "Một tấn mùn chứa khoảng bao nhiêu kg đạm?",
          "options": [
            "10 kg N",
            "50 kg N",
            "150 kg N",
            "250 kg N"
          ],
          "answer": 1,
          "explain": "Một tấn mùn chứa khoảng 50 kg N và 580 kg C; hệ số mùn phân chuồng 0,35 (tr. 31)."
        },
        {
          "q": "Theo bảng 2.1, cây nào làm cân bằng hữu cơ đất dương cao nhất?",
          "options": [
            "Củ cải đường",
            "Khoai tây",
            "Ngô",
            "Đồng cỏ"
          ],
          "answer": 3,
          "explain": "Đồng cỏ đạt +1,80 tấn/ha, cao nhất; luân canh họ đậu +1,50; củ cải đường –3,40 (tr. 33)."
        }
      ]
    },
    {
      "id": "e28",
      "lessonId": "l29",
      "title": "Ủ compost và sử dụng vôi đúng cách",
      "cropId": "c1",
      "level": "Trung bình",
      "status": "published",
      "steps": [
        {
          "q": "Trong quá trình ủ phân, tỷ lệ C/N thay đổi như thế nào?",
          "options": [
            "10:1 lên 20:1",
            "20:1 xuống 10:1",
            "30:1 xuống 25:1",
            "Không thay đổi"
          ],
          "answer": 1,
          "explain": "Quá trình ủ đưa tỷ lệ C/N từ 20:1 xuống 10:1 (tr. 42)."
        },
        {
          "q": "Đống compost cần đạt nhiệt độ bao nhiêu sau 5–6 ngày?",
          "options": [
            "25–30 độ C",
            "35–40 độ C",
            "55–60 độ C",
            "80–90 độ C"
          ],
          "answer": 2,
          "explain": "Compost đạt 55–60 độ C sau 5–6 ngày, đảo ngày 10 và tháng thứ nhất, hoai sau 2–3 tháng (tr. 45–46)."
        },
        {
          "q": "Loại vôi nào được khuyến cáo dùng cho đất hữu cơ?",
          "options": [
            "CaO",
            "CaCO3",
            "Ca(OH)2",
            "Vôi sống"
          ],
          "answer": 1,
          "explain": "Dùng vôi CaCO3, không dùng CaO; tối đa 1,5 tấn/ha và cách năm (tr. 50)."
        },
        {
          "q": "50 tấn phân tươi sau khi ủ còn lại bao nhiêu kg đạm?",
          "options": [
            "50 kg",
            "100 kg",
            "150 kg",
            "250 kg"
          ],
          "answer": 2,
          "explain": "50 tấn phân tươi có 250 kg N; sau ủ còn 150 kg N và 1.750 kg C (tr. 43)."
        }
      ]
    },
    {
      "id": "e29",
      "lessonId": "l30",
      "title": "Thiết kế luân canh, xen canh hữu cơ",
      "cropId": "c1",
      "level": "Trung bình",
      "status": "published",
      "steps": [
        {
          "q": "Cây trồng sau trong luân canh hữu cơ cần tránh điều gì?",
          "options": [
            "Khác họ với cây trước",
            "Cùng họ với cây trước",
            "Khác độ sâu rễ",
            "Khác nhu cầu dinh dưỡng"
          ],
          "answer": 1,
          "explain": "Cây sau không cùng họ, không cùng nhóm bệnh, không cùng độ sâu rễ và nhu cầu dinh dưỡng với cây trước (tr. 57)."
        },
        {
          "q": "Cây nào KHÔNG nên đưa vào luân canh hữu cơ?",
          "options": [
            "Ngô",
            "Đậu",
            "Chè",
            "Cải bắp"
          ],
          "answer": 2,
          "explain": "Chè, cây ăn quả lâu năm và lúa nước không phù hợp luân canh (tr. 58)."
        },
        {
          "q": "Ví dụ nào là xen canh giảm sâu tơ trên cải bắp?",
          "options": [
            "Cà chua xen cải bắp",
            "Ngô xen lúa",
            "Chè xen cam",
            "Lúa xen khoai tây"
          ],
          "answer": 0,
          "explain": "Cà chua xen cải bắp giúp giảm sâu tơ; ổi, cam xen giảm rầy chổng cánh (tr. 58)."
        },
        {
          "q": "Chè hữu cơ cần đai cách ly tối thiểu và thời gian chuyển đổi bao lâu?",
          "options": [
            "2 m và 12 tháng",
            "5 m và 24 tháng",
            "10 m và 36 tháng",
            "20 m và 48 tháng"
          ],
          "answer": 1,
          "explain": "Chè hữu cơ có đai cách ly tối thiểu 5 m và thời gian chuyển đổi 24 tháng (tr. 61–62)."
        }
      ]
    },
    {
      "id": "e30",
      "lessonId": "l31",
      "title": "Bón phân và thu hái chè hữu cơ",
      "cropId": "c6",
      "level": "Trung bình",
      "status": "published",
      "steps": [
        {
          "q": "Lượng phân hữu cơ cho 1 ha chè là bao nhiêu?",
          "options": [
            "10–15 tấn",
            "20–25 tấn",
            "35–40 tấn",
            "60–70 tấn"
          ],
          "answer": 2,
          "explain": "Phân hữu cơ ủ hoai 35–40 tấn/ha, tương đương 1,5 tấn/sào 360 m2 (tr. 63)."
        },
        {
          "q": "Phân hữu cơ cho chè được chia vào hai thời điểm nào?",
          "options": [
            "Tháng 1–2 và tháng 7–8",
            "Tháng 11–12 và tháng 6–7",
            "Tháng 3–4 và tháng 9–10",
            "Chỉ bón một lần"
          ],
          "answer": 1,
          "explain": "Chia 50% tháng 11–12 và 50% tháng 6–7 (tr. 63)."
        },
        {
          "q": "Phân bón lá hữu cơ pha theo tỷ lệ nào để phun chè?",
          "options": [
            "1 lít + 100 lít nước",
            "0,5 lít/12 lít nước",
            "2 lít + 5 lít nước",
            "Nguyên chất"
          ],
          "answer": 1,
          "explain": "Pha 1 lít + 10–20 lít nước hoặc 0,5 lít/12 lít; phun 7–10 ngày/lần, ngừng 7–10 ngày trước hái (tr. 63)."
        },
        {
          "q": "Chè hữu cơ cần bao nhiêu cây che bóng mỗi sào?",
          "options": [
            "1–2 cây",
            "3–5 cây",
            "7–10 cây",
            "20–30 cây"
          ],
          "answer": 2,
          "explain": "Giữ 7–10 cây che bóng/sào và tủ gốc 10–15 cm vào tháng 12–1, tháng 8 (tr. 64)."
        }
      ]
    },
    {
      "id": "e31",
      "lessonId": "l32",
      "title": "Sản xuất rau hữu cơ an toàn",
      "cropId": "c4",
      "level": "Trung bình",
      "status": "published",
      "steps": [
        {
          "q": "Quyết định nào quy định điều kiện sản xuất rau an toàn?",
          "options": [
            "Quyết định 43/2007/QĐ-BNN",
            "Quyết định 106/2007/QĐ-BNN",
            "Quyết định 379/QĐ-BNN-KHCN",
            "Nghị định 2092/91"
          ],
          "answer": 1,
          "explain": "Quyết định 106/2007/QĐ-BNN quy định điều kiện sản xuất rau an toàn (tr. 66 và tr. 86–87)."
        },
        {
          "q": "Luân canh rau hữu cơ nên xoay vòng theo nhóm nào?",
          "options": [
            "Lá – củ – quả – họ đậu",
            "Cây cao – cây thấp",
            "Cây một năm – cây lâu năm",
            "Cây ưa nắng – cây ưa bóng"
          ],
          "answer": 0,
          "explain": "Luân canh theo nhóm rau ăn lá – ăn củ – ăn quả – cây họ đậu (tr. 67)."
        },
        {
          "q": "Phân hữu cơ dùng cho rau phải ủ trong bao lâu và đạt nhiệt độ nào?",
          "options": [
            "1 tháng, 30–40 độ C",
            "2–3 tháng, 60–70 độ C",
            "6 tháng, 40–50 độ C",
            "Không cần ủ"
          ],
          "answer": 1,
          "explain": "Phân hữu cơ ủ hoai 2–3 tháng, đạt 60–70 độ C; không dùng phân tươi, nước tiểu chưa xử lý (tr. 67)."
        },
        {
          "q": "Rau ăn lá cần thời gian cách ly thu hoạch bao nhiêu ngày?",
          "options": [
            "10 ngày",
            "25 ngày",
            "35 ngày",
            "60 ngày"
          ],
          "answer": 1,
          "explain": "Rau ăn lá cách ly 25 ngày; nhóm rau khác 35 ngày (tr. 69)."
        }
      ]
    },
    {
      "id": "e32",
      "lessonId": "l33",
      "title": "Áp dụng IPM trong vườn hữu cơ",
      "cropId": "c1",
      "level": "Trung bình",
      "status": "published",
      "steps": [
        {
          "q": "Nguyên tắc đầu tiên của IPM hữu cơ là gì?",
          "options": [
            "Phun thuốc định kỳ",
            "Phòng bệnh và giữ cây khỏe",
            "Tiêu hủy toàn bộ vườn",
            "Tăng phân đạm"
          ],
          "answer": 1,
          "explain": "IPM lấy phòng bệnh là chính: giống khỏe, đất tốt, dinh dưỡng cân đối, luân canh, vệ sinh đồng ruộng (tr. 69–70)."
        },
        {
          "q": "Bt và Bti thuộc nhóm tác nhân nào?",
          "options": [
            "Nấm ký sinh",
            "Vi khuẩn",
            "Virus",
            "Ong ký sinh"
          ],
          "answer": 1,
          "explain": "Bt, Bti là vi khuẩn; NPV là virus; Beauveria, Metarhizium, Nomuraea là nấm (tr. 69–82)."
        },
        {
          "q": "Nước nóng xử lý hạt giống phải dưới nhiệt độ nào?",
          "options": [
            "40 độ C",
            "45 độ C",
            "54 độ C",
            "70 độ C"
          ],
          "answer": 2,
          "explain": "Xử lý nước nóng phải dưới 54 độ C để không làm chết phôi hạt (tr. 80)."
        },
        {
          "q": "Ong Apanteles, Cotesia, Bracon thuộc nhóm nào?",
          "options": [
            "Bắt mồi",
            "Ký sinh",
            "Nấm bệnh",
            "Vi khuẩn đối kháng"
          ],
          "answer": 1,
          "explain": "Apanteles, Cotesia, Bracon, họ Drinidae là nhóm ký sinh; chuồn chuồn, bọ ngựa, bọ rùa là bắt mồi (tr. 74–78)."
        }
      ]
    },
    {
      "id": "e33",
      "lessonId": "l34",
      "title": "Đối chiếu tiêu chuẩn VietGAP",
      "cropId": "c1",
      "level": "Trung bình",
      "status": "published",
      "steps": [
        {
          "q": "VietGAP cho chè được quy định trong quyết định nào?",
          "options": [
            "Quyết định 43/2007/QĐ-BNN",
            "Quyết định 106/2007/QĐ-BNN",
            "Quyết định 379/QĐ-BNN-KHCN",
            "Quyết định 2092/91"
          ],
          "answer": 0,
          "explain": "Chè theo Quyết định 43/2007/QĐ-BNN (tr. 83–85)."
        },
        {
          "q": "Quyết định 379/QĐ-BNN-KHCN áp dụng cho nhóm sản phẩm nào?",
          "options": [
            "Chè",
            "Rau quả",
            "Lúa",
            "Cà phê"
          ],
          "answer": 1,
          "explain": "Quyết định 379/QĐ-BNN-KHCN là VietGAP cho rau quả, gồm 11 phần (tr. 88–94)."
        },
        {
          "q": "Quyết định 379 gồm bao nhiêu phần?",
          "options": [
            "5 phần",
            "8 phần",
            "11 phần",
            "15 phần"
          ],
          "answer": 2,
          "explain": "Quyết định 379 gồm 11 phần, từ chọn vùng, thiết kế vườn, giống đến ghi chép và kiểm tra nội bộ (tr. 88–94)."
        },
        {
          "q": "Yêu cầu chung nào giúp truy xuất khi có sự cố?",
          "options": [
            "Tăng năng suất",
            "Ghi chép đầy đủ và có mã lô",
            "Phun thuốc mạnh hơn",
            "Bán sản phẩm sớm"
          ],
          "answer": 1,
          "explain": "VietGAP yêu cầu ghi chép đầy đủ, mã lô, kiểm tra nội bộ định kỳ để truy xuất và khắc phục (tr. 88–94)."
        }
      ]
    }
  ],
  "submissions": [
    {
      "id": "sub1",
      "exerciseId": "e1",
      "userId": "u2",
      "answers": [
        1,
        2,
        0
      ],
      "score": 8,
      "status": "graded",
      "feedback": "Lập luận tốt ở bước 2, cần chú ý ngưỡng phun thuốc ở bước 3.",
      "submittedAt": "2026-03-08T10:20:00+07:00",
      "gradedAt": "2026-03-09T08:00:00+07:00"
    },
    {
      "id": "sub2",
      "exerciseId": "e1",
      "userId": "u3",
      "answers": [
        1,
        2,
        1
      ],
      "score": null,
      "status": "pending",
      "feedback": "",
      "submittedAt": "2026-03-10T14:05:00+07:00",
      "gradedAt": null
    },
    {
      "id": "sub3",
      "exerciseId": "e2",
      "userId": "u1",
      "answers": [
        0,
        1,
        0
      ],
      "score": null,
      "status": "pending",
      "feedback": "",
      "submittedAt": "2026-03-12T09:40:00+07:00",
      "gradedAt": null
    },
    {
      "id": "sub4",
      "exerciseId": "e2",
      "userId": "u2",
      "answers": [
        0,
        0,
        0
      ],
      "score": 7,
      "status": "graded",
      "feedback": "Sai bước 2, cần ghi nhớ thời điểm kiểm tra ruộng.",
      "submittedAt": "2026-03-11T16:10:00+07:00",
      "gradedAt": "2026-03-12T07:30:00+07:00"
    },
    {
      "id": "sub5",
      "exerciseId": "e3",
      "userId": "u3",
      "answers": [
        0,
        1,
        0
      ],
      "score": null,
      "status": "pending",
      "feedback": "",
      "submittedAt": "2026-03-13T11:15:00+07:00",
      "gradedAt": null
    }
  ],
  "diagnoses": [
    {
      "id": "d1",
      "userId": "u1",
      "cropId": "c1",
      "symptoms": [
        "lá vàng",
        "cháy rầy"
      ],
      "pestId": "p2",
      "confidence": 67,
      "createdAt": "2026-03-06T15:20:00+07:00"
    }
  ],
  "notifications": [
    {
      "id": "n1",
      "userId": null,
      "title": "Lịch gieo cấy vụ Xuân–Hè đã mở",
      "body": "Cập nhật lịch mùa vụ cho lúa tại Đồng bằng sông Hồng trước ngày 20/01/2026.",
      "type": "info",
      "read": false,
      "createdAt": "2026-01-10T08:00:00+07:00"
    },
    {
      "id": "n2",
      "userId": "u1",
      "title": "Bài tập chẩn đoán đang chờ chấm",
      "body": "Bài nộp 'Lá lúa quăn thành ống và bị cắt' đã được ghi nhận, giảng viên sẽ phản hồi sớm.",
      "type": "info",
      "read": false,
      "createdAt": "2026-03-12T09:45:00+07:00"
    },
    {
      "id": "n3",
      "userId": "u1",
      "title": "Cảnh báo sâu bệnh trên lúa",
      "body": "Theo dõi rầy nâu và đạo ôn trong tuần này, ghi nhật ký sau mỗi lần thăm đồng.",
      "type": "warning",
      "read": true,
      "createdAt": "2026-03-05T07:00:00+07:00"
    },
    {
      "id": "n4",
      "userId": "u4",
      "title": "3 bài nộp mới cần chấm",
      "body": "Vào trang Chấm bài để xem chi tiết và gửi phản hồi cho sinh viên.",
      "type": "warning",
      "read": false,
      "createdAt": "2026-03-13T11:20:00+07:00"
    },
    {
      "id": "n5",
      "userId": null,
      "title": "Thư viện sâu bệnh có hồ sơ chờ duyệt",
      "body": "Quản trị viên duyệt hồ sơ 'Bọ nhảy' và 'Bệnh chùn ngọn cam' trong mục Sâu bệnh.",
      "type": "info",
      "read": false,
      "createdAt": "2026-03-09T10:00:00+07:00"
    }
  ],
  "activities": [
    {
      "id": "a1",
      "text": "Nguyễn Văn An đăng ký lịch mùa vụ lúa vụ Xuân–Hè",
      "at": "2026-01-20T09:10:00+07:00"
    },
    {
      "id": "a2",
      "text": "ThS. Phạm Thu Hà xuất bản bài giảng 'Kỹ thuật trồng cà chua vụ Đông'",
      "at": "2026-02-18T09:00:00+07:00"
    },
    {
      "id": "a3",
      "text": "Trần Thị Bình nộp bài tập chẩn đoán rầy nâu",
      "at": "2026-03-08T10:20:00+07:00"
    },
    {
      "id": "a4",
      "text": "ThS. Phạm Thu Hà chấm bài cho Trần Thị Bình (8/10)",
      "at": "2026-03-09T08:00:00+07:00"
    },
    {
      "id": "a5",
      "text": "Hồ sơ sâu bệnh 'Bọ nhảy' được gửi duyệt",
      "at": "2026-03-09T10:00:00+07:00"
    },
    {
      "id": "a6",
      "text": "Lê Minh Cường nộp bài tập chẩn đoán",
      "at": "2026-03-13T11:15:00+07:00"
    }
  ]
};
