/* =========================================================
   crop-sim-data.js – Dữ liệu 8 cây trồng và kỹ thuật cho trang
   Mô phỏng sinh trưởng & Kỹ thuật cây trồng.
   Số liệu mang tính tham khảo cho mục đích học tập.
   fx: kiểu hình ảnh mô phỏng (xem crop-sim-draw.js)
   ========================================================= */
(function () {
  "use strict";

  var CROPS = [
    {
      key: "buoi", name: "Bưởi da xanh", sci: "Citrus maxima", group: "Cây ăn quả", short: "Chịu hạn, đất phù sa",
      prof: "citrus", seed: 11, scene: "orchard",
      /* Ảnh thật: toạ độ điểm theo khung 800 × 460 */
      photo: { src: "../assets/sim/buoi/cover.jpg", canopyBottom: 340,
        anchors: { base: [392, 408], union: [366, 352], bag: [478, 296], prune: [285, 230], fruit: [441, 262], top: [397, 40], care: [470, 438] } },
      fruit: { shape: "round", r: 12, green: "#6fae3a", ripe: "#b9cf3c", count: 9 },
      tags: [["☀", "Ưa sáng mạnh", "amber"], ["🔥", "Chịu hạn khá", "clay"], ["💧", "Chống úng trung bình", "sky"]],
      traits: [
        ["Sinh trưởng", "Cây thân gỗ lâu năm, tán rộng, rễ ăn sâu. Ưa đất phù sa cổ, đất thịt nhẹ, thoát nước tốt."],
        ["Thích nghi", "Hợp khí hậu nhiệt đới gió mùa, trồng nhiều ở Bến Tre, các tỉnh ĐBSCL và Đông Nam Bộ."],
        ["Ưu điểm", "Quả to, ruột hồng, vị ngọt; vỏ xanh mỏng, dễ bảo quản; cây cho thu hoạch nhiều năm."]
      ],
      water: "Tưới đẫm gốc 2–3 ngày/lần vào mùa khô, giữ rãnh thoát nước mùa mưa để tránh úng rễ.",
      fert: "Bón phân hữu cơ hoai mục kết hợp NPK sau thu hoạch, trước ra hoa và khi nuôi quả.",
      techs: [
        { key: "chiet", name: "Chiết cành", tool: "Chiết cành", icon: "🌰", fx: "layering", total: 120, cutAt: 0.5,
          method: "Chọn cành bánh tẻ 1–2 năm tuổi, đường kính 1–1,5 cm, ở phía ngoài tán. Khoanh vỏ dài 2–3 cm, cạo sạch lớp tượng tầng, bó bầu xơ dừa trộn đất ẩm rồi bọc kín nilon.",
          ms: [[0, "Khoanh vỏ, bó bầu"], [20, "Hình thành mô sẹo"], [45, "Rễ xuyên bầu, chuyển nâu"], [60, "Cắt hạ bầu"], [120, "Cây con xuất vườn"]],
          kpi: [["Thời gian ra rễ", "30–45 ngày"], ["Tỷ lệ thành công", "85–90%"], ["Cho quả sau", "2–3 năm"]] },
        { key: "ghep", name: "Ghép mắt", tool: "Ghép cành", icon: "🩹", fx: "graft", total: 90,
          method: "Gốc ghép là cây bưởi hoặc chanh khỏe 8–12 tháng tuổi. Lấy mắt ngủ trên cành bánh tẻ của cây mẹ đầu dòng, ghép cửa sổ cách mặt đất 15–20 cm rồi quấn kín băng nilon.",
          ms: [[0, "Ghép mắt, quấn băng"], [15, "Mắt ghép liền, còn xanh"], [25, "Mở băng, cắt ngọn gốc"], [45, "Chồi ghép ra lá"], [90, "Cây ghép xuất vườn"]],
          kpi: [["Liền mắt ghép", "15–20 ngày"], ["Tỷ lệ sống", "80–90%"], ["Ưu điểm", "Gốc khỏe, đúng giống"]] },
        { key: "tia", name: "Cắt tỉa cành", tool: "Cắt cành", icon: "✂️", fx: "prune", total: 100,
          method: "Sau thu hoạch, cắt bỏ cành khô, cành sâu bệnh, cành vượt và cành mọc chen vào trong tán. Giữ tán thông thoáng hình bán cầu, bôi thuốc gốc đồng lên vết cắt lớn.",
          ms: [[0, "Cắt tỉa sau thu hoạch"], [20, "Ra đợt lộc mới"], [45, "Lộc thành thục"], [70, "Ra hoa"], [100, "Đậu quả non"]],
          kpi: [["Lộc mới sau", "15–20 ngày"], ["Số lần tỉa", "2–3 lần/năm"], ["Hiệu quả", "Tán thoáng, ít sâu bệnh"]] }
      ]
    },
    {
      key: "saurieng", name: "Sầu riêng Ri6", sci: "Durio zibethinus", group: "Cây lâu năm", short: "Ưa ẩm, nhạy cảm mặn",
      prof: "durian", seed: 23, scene: "orchard",
      fruit: { shape: "spiky", r: 15, green: "#a3ad45", ripe: "#a8963c", count: 8 },
      tags: [["💧", "Ưa ẩm", "sky"], ["⚠", "Không chịu úng", "clay"], ["🧂", "Nhạy cảm mặn", "amber"]],
      traits: [
        ["Sinh trưởng", "Cây thân gỗ cao, phân tầng cành rõ, rễ cọc ăn sâu nhưng rễ tơ rất mẫn cảm với úng."],
        ["Thích nghi", "Cần nóng ẩm quanh năm, đất giàu hữu cơ, thoát nước tốt; trồng nhiều ở ĐBSCL, Đông Nam Bộ, Tây Nguyên."],
        ["Ưu điểm", "Cơm vàng, ráo, hạt lép nhiều; giá trị kinh tế cao, thị trường xuất khẩu rộng."]
      ],
      water: "Giữ ẩm đều, tưới phun quanh tán; tuyệt đối không để đọng nước quanh gốc, tránh tưới nước nhiễm mặn.",
      fert: "Bón hữu cơ và vôi cải tạo đất; bón NPK theo từng giai đoạn ra cơi đọt, ra hoa và nuôi trái.",
      techs: [
        { key: "ghep", name: "Ghép nêm", tool: "Ghép cành", icon: "🩹", fx: "graft", total: 120,
          method: "Gốc ghép là cây sầu riêng hạt 3–4 tháng tuổi. Cắt ngọn gốc, chẻ dọc 2–3 cm; vạt ngọn ghép Ri6 hình nêm rồi cắm vào, quấn chặt và chụp túi nilon giữ ẩm.",
          ms: [[0, "Ghép nêm, bọc túi"], [20, "Vết ghép liền"], [35, "Mở túi, chồi nhú"], [60, "Chồi ra 2 cơi lá"], [120, "Cây ghép xuất vườn"]],
          kpi: [["Liền vết ghép", "15–20 ngày"], ["Tỷ lệ sống", "75–85%"], ["Cho trái sau", "4–5 năm"]] },
        { key: "tia", name: "Tỉa cành tạo tán", tool: "Cắt cành", icon: "✂️", fx: "prune", total: 100,
          method: "Giữ thân chính thẳng, tầng cành đầu cách đất 0,6–0,8 m; cành cấp 1 cách nhau 20–25 cm, phân bố đều các hướng. Cắt bỏ cành sát đất, cành yếu, cành sâu bệnh sau mỗi vụ.",
          ms: [[0, "Tỉa cành sau thu hoạch"], [25, "Ra cơi đọt mới"], [50, "Cơi đọt già"], [75, "Ra hoa"], [100, "Hoa nở rộ"]],
          kpi: [["Số cơi đọt", "2–3 cơi/vụ"], ["Tầng cành", "Cách 20–25 cm"], ["Hiệu quả", "Thông thoáng, dễ chăm"]] },
        { key: "tiaqua", name: "Tỉa quả", tool: "Tỉa quả", icon: "🍈", fx: "thin", total: 110,
          method: "Tỉa bỏ quả méo, quả nhỏ, quả bị sâu; mỗi chùm giữ 1–2 quả cân đối, phân bố đều trên các cành lớn để cây đủ sức nuôi trái.",
          ms: [[0, "Quả non đậu dày"], [7, "Tỉa quả lần 1"], [30, "Tỉa lần 2, giữ quả đẹp"], [70, "Quả lớn nhanh"], [110, "Thu hoạch"]],
          kpi: [["Từ đậu đến chín", "~3,5 tháng"], ["Số quả giữ", "Theo tuổi cây"], ["Hiệu quả", "Quả to, cơm đều"]] }
      ]
    },
    {
      key: "caphe", name: "Cà phê Robusta", sci: "Coffea canephora", group: "Cây công nghiệp", short: "Thích nghi cao, chịu hạn",
      prof: "coffee", seed: 37, scene: "orchard",
      fruit: { shape: "cherry", r: 8, green: "#6ea53a", ripe: "#c62828", count: 14 },
      tags: [["⛰", "Đất đỏ bazan", "clay"], ["🔥", "Chịu hạn khá", "amber"], ["☁", "Ưa bóng che nhẹ", "sky"]],
      traits: [
        ["Sinh trưởng", "Cây bụi thân gỗ, cành ngang mọc đối, quả mọc thành chùm ở các đốt cành."],
        ["Thích nghi", "Hợp vùng cao nguyên nóng, độ cao 300–800 m; trồng chủ yếu ở Tây Nguyên."],
        ["Ưu điểm", "Năng suất cao, kháng gỉ sắt tốt hơn cà phê chè; hạt nhiều caffeine, vị đậm."]
      ],
      water: "Tưới gốc theo đợt vào mùa khô; đợt tưới đầu tiên quyết định cây ra hoa đồng loạt.",
      fert: "Bón NPK 3–4 lần/năm theo mùa mưa, bổ sung phân hữu cơ và vôi mỗi 2–3 năm.",
      techs: [
        { key: "ghep", name: "Ghép chồi cải tạo", tool: "Ghép cành", icon: "🩹", fx: "graft", total: 90,
          method: "Cưa đốn cây già cỗi cách đất 30–40 cm, nuôi chồi vượt rồi ghép nêm ngọn ghép từ dòng vô tính năng suất cao. Giữ ẩm và che nắng cho chồi ghép.",
          ms: [[0, "Cưa thân, ghép chồi"], [15, "Mắt ghép liền"], [30, "Chồi ghép nhú"], [60, "Ra 3–4 cặp lá"], [90, "Chồi ghép phát triển"]],
          kpi: [["Cho quả lại sau", "1,5–2 năm"], ["Tỷ lệ sống", "80–90%"], ["Ưu điểm", "Đổi giống nhanh"]] },
        { key: "giam", name: "Giâm cành", tool: "Giâm cành", icon: "🌱", fx: "cutting", total: 120,
          method: "Cắt hom từ chồi vượt khỏe, mỗi hom một đốt mang cặp lá cắt bớt một nửa. Nhúng gốc hom vào thuốc kích rễ, cắm vào bầu đất trong nhà giâm có che và giữ ẩm.",
          ms: [[0, "Cắm hom vào bầu"], [30, "Hom ra mô sẹo"], [50, "Ra rễ"], [80, "Ra cặp lá mới"], [120, "Cây giống xuất vườn"]],
          kpi: [["Ra rễ sau", "45–60 ngày"], ["Tỷ lệ sống", "70–80%"], ["Ưu điểm", "Giữ đặc tính cây mẹ"]] },
        { key: "tia", name: "Tỉa cành", tool: "Cắt cành", icon: "✂️", fx: "prune", total: 90,
          method: "Sau thu hoạch, cắt cành tăm, cành vô hiệu, chồi vượt mọc sát gốc và cành sâu bệnh; giữ cành thứ cấp phân bố đều để ra quả vụ sau.",
          ms: [[0, "Tỉa cành sau thu hoạch"], [20, "Ra cành thứ cấp"], [45, "Cành mới thành thục"], [70, "Tưới nước ra hoa"], [90, "Hoa nở trắng vườn"]],
          kpi: [["Thời điểm", "Ngay sau thu hoạch"], ["Số lần", "2 lần/năm"], ["Hiệu quả", "Cành quả khỏe"]] }
      ]
    },
    {
      key: "xoai", name: "Xoài cát Hòa Lộc", sci: "Mangifera indica", group: "Cây ăn quả", short: "Chịu phèn nhẹ, ưa sáng",
      prof: "mango", seed: 41, scene: "orchard",
      fruit: { shape: "oval", r: 12, green: "#7cb342", ripe: "#f2b51f", count: 9 },
      tags: [["☀", "Ưa sáng", "amber"], ["🌾", "Chịu phèn nhẹ", "clay"], ["💧", "Cần khô khi ra hoa", "sky"]],
      traits: [
        ["Sinh trưởng", "Cây thân gỗ lớn, tán dày hình dù, lá dài; ra hoa ở đầu cành thành chùm."],
        ["Thích nghi", "Ưa nắng, cần mùa khô rõ để phân hóa mầm hoa; trồng nhiều ở Tiền Giang, Đồng Tháp."],
        ["Ưu điểm", "Thịt vàng, mịn, thơm ngọt, ít xơ; là giống xoài đặc sản giá trị cao."]
      ],
      water: "Hạn chế tưới 2–3 tuần trước khi xử lý ra hoa; khi nuôi quả tưới đều để quả không rụng.",
      fert: "Bón sau thu hoạch để ra cơi đọt, bón lân – kali trước ra hoa, bổ sung kali khi nuôi quả.",
      techs: [
        { key: "ghep", name: "Ghép nêm", tool: "Ghép cành", icon: "🩹", fx: "graft", total: 90,
          method: "Gốc ghép là cây xoài hạt 6–8 tháng tuổi. Lấy ngọn ghép từ cành bánh tẻ của cây mẹ Hòa Lộc, vạt hình nêm cắm vào gốc đã chẻ, quấn kín và chụp túi giữ ẩm.",
          ms: [[0, "Ghép nêm, quấn băng"], [15, "Vết ghép liền"], [25, "Mở túi, chồi nhú"], [50, "Chồi ra cơi lá"], [90, "Cây ghép xuất vườn"]],
          kpi: [["Liền vết ghép", "15–20 ngày"], ["Tỷ lệ sống", "80–90%"], ["Cho trái sau", "3 năm"]] },
        { key: "tia", name: "Tỉa cành", tool: "Cắt cành", icon: "✂️", fx: "prune", total: 100,
          method: "Sau thu hoạch, cắt bỏ cành mang quả cũ, cành già, cành vượt và cành trong tán; giữ tán hình dù cho ánh sáng lọt vào giữa.",
          ms: [[0, "Tỉa sau thu hoạch"], [20, "Ra cơi đọt 1"], [45, "Cơi đọt thành thục"], [75, "Xử lý ra hoa"], [100, "Hoa nở, đậu quả"]],
          kpi: [["Số cơi đọt", "2–3 cơi"], ["Thời điểm", "Ngay sau thu hoạch"], ["Hiệu quả", "Ra hoa đồng loạt"]] },
        { key: "bao", name: "Bao trái", tool: "Bao trái", icon: "🛍", fx: "bagging", total: 75,
          method: "Khi quả được 40–45 ngày tuổi, tỉa bớt quả xấu rồi bao từng quả bằng túi giấy chuyên dụng. Bao quả giúp vỏ đẹp, giảm ruồi đục quả và hạn chế dùng thuốc.",
          ms: [[0, "Quả non 40–45 ngày"], [5, "Bao quả bằng túi giấy"], [30, "Quả lớn trong bao"], [60, "Quả già, vai nở"], [75, "Thu hoạch"]],
          kpi: [["Bao quả lúc", "40–45 ngày tuổi"], ["Từ đậu đến chín", "~110 ngày"], ["Hiệu quả", "Vỏ vàng đẹp, ít sâu"]] }
      ]
    },
    {
      key: "cam", name: "Cam sành", sci: "Citrus nobilis", group: "Cây có múi", short: "Sinh trưởng khỏe, chống sâu bệnh",
      prof: "citrus", seed: 53, scene: "orchard",
      fruit: { shape: "round", r: 9, green: "#5f9e35", ripe: "#f08a1c", count: 14 },
      tags: [["☀", "Ưa sáng", "amber"], ["🛡", "Sinh trưởng khỏe", "sky"], ["💧", "Cần đủ ẩm", "sky"]],
      traits: [
        ["Sinh trưởng", "Cây thân gỗ nhỡ, tán tròn, phân cành nhiều; ra hoa và đậu quả trên cành non."],
        ["Thích nghi", "Trồng tốt trên đất phù sa ven sông, đất đồi thoát nước; nổi tiếng ở Vĩnh Long, Tuyên Quang."],
        ["Ưu điểm", "Vỏ sần dày, mọng nước, vị ngọt đậm; chịu vận chuyển xa, cho thu hoạch nhiều năm."]
      ],
      water: "Tưới đều giữ ẩm khi cây ra hoa và nuôi quả; tránh để khô hạn rồi tưới đẫm gây nứt quả.",
      fert: "Bón hữu cơ hoai mục và NPK chia 4–5 lần/năm theo các đợt lộc, ra hoa và nuôi quả.",
      techs: [
        { key: "chiet", name: "Chiết cành", tool: "Chiết cành", icon: "🌰", fx: "layering", total: 110, cutAt: 0.5,
          method: "Chọn cành khỏe ngoài tán, không sâu bệnh. Khoanh vỏ 2–3 cm, bó bầu đất trộn rơm mục hoặc xơ dừa, bọc nilon kín; giữ ẩm đến khi rễ chuyển màu nâu.",
          ms: [[0, "Khoanh vỏ, bó bầu"], [20, "Hình thành mô sẹo"], [40, "Rễ trắng xuyên bầu"], [55, "Cắt hạ bầu"], [110, "Cây con xuất vườn"]],
          kpi: [["Thời gian ra rễ", "30–40 ngày"], ["Tỷ lệ thành công", "80–90%"], ["Cho quả sau", "2 năm"]] },
        { key: "ghep", name: "Ghép mắt", tool: "Ghép cành", icon: "🩹", fx: "graft", total: 90,
          method: "Dùng gốc bưởi hoặc chanh sần khỏe. Ghép mắt chữ T hoặc cửa sổ cách đất 15–20 cm, quấn băng kín; sau 15–20 ngày mở băng, cắt ngọn gốc ghép.",
          ms: [[0, "Ghép mắt, quấn băng"], [15, "Mắt ghép liền"], [25, "Mở băng, cắt ngọn gốc"], [45, "Chồi ghép ra lá"], [90, "Cây ghép xuất vườn"]],
          kpi: [["Liền mắt ghép", "15–20 ngày"], ["Tỷ lệ sống", "80–90%"], ["Ưu điểm", "Rễ khỏe, kháng bệnh"]] },
        { key: "tia", name: "Cắt tỉa cành", tool: "Cắt cành", icon: "✂️", fx: "prune", total: 90,
          method: "Cắt bỏ cành vượt, cành tăm, cành khô và cành sâu bệnh; tỉa thưa đợt lộc để mỗi cành chỉ giữ 2–3 lộc khỏe.",
          ms: [[0, "Cắt tỉa sau thu hoạch"], [18, "Ra đợt lộc mới"], [40, "Lộc thành thục"], [65, "Ra hoa"], [90, "Đậu quả non"]],
          kpi: [["Lộc mới sau", "15–18 ngày"], ["Lộc giữ lại", "2–3 lộc/cành"], ["Hiệu quả", "Ít sâu vẽ bùa"]] }
      ]
    },
    {
      key: "cachua", name: "Cà chua", sci: "Solanum lycopersicum", group: "Rau màu", short: "Ngắn ngày, ưa ấm",
      prof: "tomato", seed: 61, scene: "bed",
      fruit: { shape: "round", r: 7, green: "#8bc34a", ripe: "#e53935", count: 8 },
      tags: [["🌡", "Ưa ấm 20–25°C", "amber"], ["💧", "Cần ẩm ổn định", "sky"], ["⚠", "Dễ nhiễm sương mai", "clay"]],
      traits: [
        ["Sinh trưởng", "Cây thân thảo, sinh trưởng vô hạn hoặc bán hữu hạn, cần làm giàn đỡ thân."],
        ["Thích nghi", "Trồng tốt vụ Đông ở miền Bắc và vùng cao như Lâm Đồng; nhạy cảm với nóng ẩm."],
        ["Ưu điểm", "Thời gian sinh trưởng ngắn, thu hoạch rải rác nhiều lứa, giá trị dinh dưỡng cao."]
      ],
      water: "Tưới rãnh hoặc nhỏ giọt, giữ ẩm đều; tránh tưới lên lá vào chiều tối để hạn chế bệnh.",
      fert: "Bón lót phân chuồng và lân; bón thúc đạm – kali khi cây ra hoa và khi đậu quả.",
      link: { href: "visitor-tomato-growth.html", text: "Xem hoạt hình sinh trưởng cà chua" },
      techs: [
        { key: "uom", name: "Ươm cây con", tool: "Ươm cây", icon: "🌱", fx: "seed", total: 30,
          method: "Ngâm hạt trong nước ấm 2–3 giờ, gieo vào bầu giá thể tơi xốp, giữ ẩm và che mưa. Cây con 25–30 ngày tuổi, có 4–5 lá thật là đem trồng.",
          ms: [[0, "Gieo hạt vào bầu"], [5, "Hạt nảy mầm"], [12, "Ra lá thật đầu tiên"], [20, "Cây có 3–4 lá thật"], [30, "Đủ tuổi đem trồng"]],
          kpi: [["Nảy mầm sau", "4–6 ngày"], ["Tuổi cây con", "25–30 ngày"], ["Tỷ lệ mọc", "85–95%"]] },
        { key: "ghep", name: "Ghép gốc cà tím", tool: "Ghép cành", icon: "🩹", fx: "graft", total: 30,
          method: "Gốc cà tím (hoặc cà dại) và ngọn cà chua cùng có 2–3 lá thật. Cắt vát hai mặt, áp khớp và kẹp bằng kẹp ghép, giữ trong buồng ẩm tối 4–5 ngày.",
          ms: [[0, "Ghép ngọn lên gốc cà tím"], [5, "Giữ buồng ẩm tối"], [10, "Vết ghép liền"], [20, "Cây ghép ra lá mới"], [30, "Đem trồng"]],
          kpi: [["Liền vết ghép", "7–10 ngày"], ["Tỷ lệ sống", "85–90%"], ["Ưu điểm", "Kháng héo xanh"]] },
        { key: "cham", name: "Tỉa nhánh & làm giàn", tool: "Tỉa nhánh", icon: "✂️", fx: "grow", total: 100,
          method: "Cắm giàn chữ A, buộc thân bằng dây mềm. Tỉa bỏ nhánh phụ dưới chùm hoa thứ nhất, giữ 1–2 thân chính; tỉa lá già, lá bệnh ở gốc cho thông thoáng.",
          ms: [[0, "Trồng cây con"], [20, "Làm giàn, tỉa nhánh phụ"], [40, "Ra chùm hoa"], [60, "Đậu quả xanh"], [100, "Quả chín, thu hoạch"]],
          kpi: [["Thu hoạch sau", "70–90 ngày"], ["Số thân giữ", "1–2 thân"], ["Hiệu quả", "Quả to, ít bệnh"]] }
      ]
    },
    {
      key: "lua", name: "Lúa ST25", sci: "Oryza sativa", group: "Lương thực", short: "Chống chịu mặn nhẹ",
      prof: "rice", seed: 71, scene: "paddy",
      fruit: { shape: "grain", r: 3, green: "#a5d06a", ripe: "#e2b33c", count: 0 },
      tags: [["🧂", "Chịu mặn nhẹ", "amber"], ["🌾", "Gạo thơm", "clay"], ["💧", "Cần nước theo giai đoạn", "sky"]],
      traits: [
        ["Sinh trưởng", "Cây thân thảo một năm, đẻ nhánh mạnh; thời gian sinh trưởng khoảng 95–105 ngày."],
        ["Thích nghi", "Phù hợp vùng ĐBSCL, kể cả vùng lúa – tôm nhiễm mặn nhẹ ở Sóc Trăng."],
        ["Ưu điểm", "Gạo dài, thơm, cơm dẻo; từng đạt giải gạo ngon nhất thế giới."]
      ],
      water: "Giữ 3–5 cm nước sau cấy; áp dụng tưới ướt – khô xen kẽ, rút cạn 7–10 ngày trước thu hoạch.",
      fert: "Bón lót trước khi cấy, bón thúc lúc đẻ nhánh và lúc làm đòng; không bón thừa đạm để tránh đổ ngã.",
      techs: [
        { key: "ma", name: "Ngâm ủ & gieo mạ", tool: "Gieo mạ", icon: "🌱", fx: "ricetray", total: 25,
          method: "Ngâm hạt 24–36 giờ, ủ 24 giờ đến khi nứt nanh. Gieo đều lên khay hoặc ruộng mạ, giữ ẩm; mạ 15–20 ngày tuổi, có 3–4 lá là đem cấy.",
          ms: [[0, "Ngâm ủ hạt giống"], [3, "Hạt nứt nanh"], [8, "Mạ 1–2 lá"], [15, "Mạ 3 lá"], [25, "Nhổ mạ đem cấy"]],
          kpi: [["Nứt nanh sau", "~2 ngày"], ["Tuổi mạ cấy", "15–20 ngày"], ["Hình thức", "Mạ khay, mạ dược"]] },
        { key: "cay", name: "Cấy lúa", tool: "Cấy lúa", icon: "🌾", fx: "transplant", total: 40,
          method: "Cấy nông 2–3 cm, 2–3 dảnh mỗi khóm, theo hàng thẳng để dễ chăm sóc. Giữ mực nước 3–5 cm sau cấy để mạ nhanh bén rễ hồi xanh.",
          ms: [[0, "Cấy mạ thành hàng"], [7, "Bén rễ hồi xanh"], [20, "Đẻ nhánh"], [30, "Đẻ nhánh rộ"], [40, "Kết thúc đẻ nhánh"]],
          kpi: [["Hồi xanh sau", "5–7 ngày"], ["Số dảnh/khóm", "2–3 dảnh"], ["Mực nước", "3–5 cm"]] },
        { key: "cham", name: "Bón phân & quản lý nước", tool: "Chăm sóc", icon: "🧪", fx: "grow", total: 100,
          method: "Bón lót trước khi cấy, bón thúc lúc đẻ nhánh và lúc làm đòng. Áp dụng tưới ướt – khô xen kẽ, rút nước 7–10 ngày trước thu hoạch.",
          ms: [[0, "Bón lót"], [20, "Bón thúc đẻ nhánh"], [45, "Bón đón đòng"], [70, "Trổ bông"], [100, "Chín vàng, thu hoạch"]],
          kpi: [["Sinh trưởng", "95–105 ngày"], ["Đặc điểm", "Thơm, chịu mặn nhẹ"], ["Tưới", "Ướt – khô xen kẽ"]] }
      ]
    },
    {
      key: "tra", name: "Trà xanh", sci: "Camellia sinensis", group: "Cây công nghiệp", short: "Đất dốc, chịu lạnh nhẹ",
      prof: "tea", seed: 83, scene: "hill",
      fruit: { shape: "bud", r: 4, green: "#a6d94f", ripe: "#a6d94f", count: 0 },
      tags: [["⛰", "Ưa đất dốc", "clay"], ["❄", "Chịu lạnh nhẹ", "sky"], ["🌧", "Cần mưa nhiều", "sky"]],
      traits: [
        ["Sinh trưởng", "Cây bụi lâu năm, được đốn thành tán bằng; thu hoạch búp non nhiều lứa trong năm."],
        ["Thích nghi", "Ưa đất chua, thoát nước, khí hậu mát ẩm; trồng nhiều ở Thái Nguyên, Phú Thọ, Lâm Đồng."],
        ["Ưu điểm", "Cho thu hoạch 20–30 năm, búp chế biến trà xanh có hương cốm đặc trưng."]
      ],
      water: "Tưới phun mưa vào mùa khô để cây bật búp đều; làm rãnh chống xói mòn trên đất dốc.",
      fert: "Bón phân hữu cơ hằng năm, bón NPK chia theo các lứa hái để búp ra đều.",
      techs: [
        { key: "giam", name: "Giâm cành", tool: "Giâm cành", icon: "🌱", fx: "cutting", total: 240,
          method: "Chọn hom bánh tẻ dài 3–4 cm, mỗi hom một lá và một mầm nách. Cắm nghiêng vào bầu đất, che nắng 70–80% và giữ ẩm thường xuyên.",
          ms: [[0, "Cắm hom vào bầu"], [30, "Hom ra mô sẹo"], [50, "Ra rễ"], [90, "Bật mầm lá mới"], [240, "Cây giống xuất vườn"]],
          kpi: [["Ra rễ sau", "40–50 ngày"], ["Xuất vườn", "8–10 tháng"], ["Tỷ lệ sống", "75–85%"]] },
        { key: "don", name: "Đốn tạo tán", tool: "Đốn cành", icon: "✂️", fx: "prune", total: 90,
          method: "Đốn vào cuối đông khi cây nghỉ sinh trưởng. Đốn phẳng mặt tán ở độ cao 60–70 cm, cắt bỏ cành tăm hương, cành sâu bệnh trong tán.",
          ms: [[0, "Đốn cao 60–70 cm"], [20, "Bật mầm mới"], [45, "Mầm phát triển thành tán"], [70, "Tán bằng, nhiều búp"], [90, "Hái búp lứa đầu"]],
          kpi: [["Thời điểm", "Tháng 12 – tháng 1"], ["Độ cao đốn", "60–70 cm"], ["Hiệu quả", "Tán rộng, nhiều búp"]] },
        { key: "hai", name: "Hái búp", tool: "Hái búp", icon: "🍃", fx: "harvest", total: 40,
          method: "Hái búp 1 tôm 2–3 lá non, hái đều tay cả mặt tán; để lại lá cá và một lá thật để cây tiếp tục bật mầm.",
          ms: [[0, "Vừa hái lứa trước"], [10, "Mầm nách bật"], [25, "Búp 1 tôm 2 lá"], [35, "Búp đạt chuẩn"], [40, "Hái lứa mới"]],
          kpi: [["Chu kỳ hái", "30–40 ngày/lứa"], ["Tiêu chuẩn", "1 tôm 2–3 lá"], ["Hiệu quả", "Búp đều, chất lượng"]] }
      ]
    }
  ];

  window.CropSimData = { crops: CROPS };
})();
