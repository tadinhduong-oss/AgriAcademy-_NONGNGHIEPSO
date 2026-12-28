/* =========================================================
   tomato-data.js – Dữ liệu tĩnh của "Vườn ảo – Một vụ cà chua"
   Gồm: giai đoạn, loại đất, giá vật tư, hành động, thành tựu
   ========================================================= */
(function () {
  "use strict";

  var VA = window.VuonAo = window.VuonAo || {};

  VA.VERSION = 1;
  VA.SAVE_KEY = "agriacademy.vuon-ao.v1";
  VA.MAX_DAY = 70;
  VA.START_MONEY = 600000;
  VA.SEED_COST = 45000;
  VA.BASE_PRICE = 45000;          // đồng / kg cà chua loại chuẩn
  VA.WATER_CAP = 100;             // lít trong bể
  VA.WATER_PER_IRRIGATION = 15;   // lít mỗi lần tưới
  VA.HARVEST_MIN_RIPENESS = 60;   // % độ chín tối thiểu để thu hoạch
  VA.OPTIMAL_RIPENESS = 85;       // % độ chín cho chất lượng tốt nhất

  VA.ASSET_BASE = "../assets/tomato/stages/";

  VA.VISUALS = [
    { file: "tomato_stage1_seed.gif", alt: "Hạt giống trong đất" },
    { file: "tomato_stage2_sprout.gif", alt: "Hạt bắt đầu nảy mầm" },
    { file: "tomato_stage3_seedling.gif", alt: "Cây con" },
    { file: "tomato_stage4_leafy.gif", alt: "Cây phát triển thân và lá" },
    { file: "tomato_stage5_flowering.gif", alt: "Cây ra hoa" },
    { file: "tomato_stage6_green_fruit.gif", alt: "Cây có quả xanh" },
    { file: "tomato_stage7_ripe.gif", alt: "Cây có quả chín" }
  ];

  /* growthEnd: mốc tích lũy tăng trưởng để chuyển sang giai đoạn kế tiếp.
     Một ngày tăng trưởng bình thường cộng khoảng 1.0 điểm. */
  VA.PHASES = [
    { id: 0, name: "Gieo hạt & nảy mầm", short: "Nảy mầm", window: "Ngày 1–7",
      growthEnd: 7, minMoisture: 36, nutrientNeed: 0.5, et: 2.0,
      tip: "Giữ đất ẩm đều 60–75%, tránh úng. Hạt hút nước để nảy mầm." },
    { id: 1, name: "Cây con", short: "Cây con", window: "Ngày 8–18",
      growthEnd: 17, minMoisture: 40, nutrientNeed: 1.0, et: 3.2,
      tip: "Bộ rễ còn yếu: tưới vừa phải, bón hữu cơ nhẹ, tránh nắng gắt." },
    { id: 2, name: "Phát triển thân & lá", short: "Thân lá", window: "Ngày 19–32",
      growthEnd: 31, minMoisture: 45, nutrientNeed: 1.9, et: 4.8,
      tip: "Giai đoạn cần nhiều nước và đạm nhất. Thời điểm tốt để làm giàn, tỉa nhánh." },
    { id: 3, name: "Ra hoa", short: "Ra hoa", window: "Ngày 33–42",
      growthEnd: 42, minMoisture: 48, nutrientNeed: 2.2, et: 5.6,
      tip: "Hoa rất nhạy với nắng nóng (>34°C) và thiếu nước: dễ rụng hoa, giảm đậu quả." },
    { id: 4, name: "Đậu quả & phát triển quả", short: "Đậu quả", window: "Ngày 43–55",
      growthEnd: 52, minMoisture: 50, nutrientNeed: 2.7, et: 6.0,
      tip: "Quả đang lớn cần ẩm ổn định và kali. Sâu đục quả, nấm bệnh gây mất mùa." },
    { id: 5, name: "Quả chín & thu hoạch", short: "Thu hoạch", window: "Ngày 56–70",
      growthEnd: 999, minMoisture: 45, nutrientNeed: 1.4, et: 5.0,
      tip: "Quả đủ chín (≥60%) có thể thu hoạch. Chín 85–100% cho chất lượng tốt nhất; để quá chín sẽ giảm phẩm chất." }
  ];

  VA.SOILS = {
    "phu-sa": {
      id: "phu-sa", name: "Đất phù sa", icon: "🌾", cost: 0,
      desc: "Giàu mùn, giữ ẩm và thoát nước ở mức khá. Lựa chọn cân bằng, dễ chăm.",
      strategy: "Tưới đều tay theo độ ẩm, bón NPK khi đất đủ ẩm.",
      ph: 6.4, moisture: 55, nutrients: 55, organic: 50,
      fc: 68, wp: 30, retention: 0.62, drainage: 0.55, aeration: 0.6, fertility: 0.68, evap: 1.0
    },
    "cat": {
      id: "cat", name: "Đất cát", icon: "🏖", cost: 0,
      desc: "Thoát nước rất nhanh, nghèo mùn, dễ khô hạn nhưng ít khi úng.",
      strategy: "Tưới ít và nhiều lần, phủ gốc giữ ẩm; tránh bón nhiều phân một lúc vì dễ rửa trôi.",
      ph: 6.2, moisture: 36, nutrients: 36, organic: 22,
      fc: 50, wp: 26, retention: 0.38, drainage: 0.88, aeration: 0.78, fertility: 0.4, evap: 1.06
    },
    "set": {
      id: "set", name: "Đất sét", icon: "🧱", cost: 0,
      desc: "Giữ nước và dinh dưỡng rất tốt nhưng thoát nước kém, dễ úng và chua.",
      strategy: "Làm rãnh thoát nước sớm, bón vôi nâng pH, không tưới nhiều khi sắp mưa.",
      ph: 5.5, moisture: 70, nutrients: 66, organic: 52,
      fc: 86, wp: 42, retention: 0.86, drainage: 0.22, aeration: 0.3, fertility: 0.58, evap: 0.88
    },
    "cai-tao": {
      id: "cai-tao", name: "Đất cải tạo", icon: "🌱", cost: 80000,
      desc: "Đất pha cát đã bổ sung hữu cơ, tơi xốp và cân bằng nhất. Tốn phí cải tạo ban đầu.",
      strategy: "Dễ chăm nhưng chi phí đầu vào cao hơn 80.000đ — cần canh tác hiệu quả để bù vốn.",
      ph: 6.5, moisture: 60, nutrients: 62, organic: 64,
      fc: 74, wp: 30, retention: 0.68, drainage: 0.62, aeration: 0.7, fertility: 0.78, evap: 0.95
    }
  };

  VA.SOIL_ORDER = ["phu-sa", "cat", "set", "cai-tao"];

  VA.PRICES = {
    water: { cost: 8000, amount: 50, label: "Nước (+50 L)", icon: "💧" },
    organic: { cost: 35000, label: "Phân hữu cơ (1 bao)", icon: "🍂" },
    npk: { cost: 42000, label: "Phân NPK (1 gói)", icon: "🧪" },
    pesticide: { cost: 28000, label: "Thuốc sinh học (1 liều)", icon: "🌿" },
    mulch: { cost: 24000, label: "Màng phủ gốc (1 bó)", icon: "🪵" }
  };
  VA.SHOP_ORDER = ["water", "organic", "npk", "pesticide", "mulch"];

  VA.COSTS = {
    inspectSoil: 8000,
    shade: 40000,
    drain: 55000,
    prune: 35000,
    lime: 25000
  };

  VA.LIMITS = {
    waterPerDay: 2,
    organicSeason: 5,
    npkSeason: 4,
    organicGapDays: 2,
    npkGapDays: 3,
    pestGapDays: 3,
    shadeSeason: 3,
    limeSeason: 2,
    limeGapDays: 7,
    inspectSoilGapDays: 3,
    prunePhaseMin: 2,
    prunePhaseMax: 3
  };

  VA.ACTIONS = [
    { id: "water_small", label: "Tưới nhẹ · 5 L", icon: "💧", group: "daily", desc:"Dùng chung giới hạn hai lượt tưới mỗi ngày." },
    { id: "care_fungus", label: "Vệ sinh vườn", icon: "✂️", group: "daily", desc:"Loại bỏ lá bệnh sau khi kiểm tra." },
    { id: "water", label: "Tưới nước · 15 L", icon: "💧", group: "daily",
      desc: "Dùng 15 L nước trong bể, tăng khoảng 20% độ ẩm đất. Tối đa 2 lần/ngày; tưới khi đất đã đủ ẩm dễ gây úng." },
    { id: "fertilize_organic", label: "Bón hữu cơ", icon: "🍂", group: "daily",
      desc: "Dùng 1 bao: nhả dinh dưỡng chậm trong 4 ngày, tăng mùn giúp giữ ẩm và đệm phân. An toàn, khó gây sốc." },
    { id: "fertilize_npk", label: "Bón NPK", icon: "🧪", group: "daily",
      desc: "Dùng 1 gói: cấp nhanh 24 điểm dinh dưỡng. Nếu đất khô (<38%) sẽ gây sốc rễ; bón khi đã giàu dinh dưỡng dễ thừa phân." },
    { id: "mulch", label: "Phủ gốc", icon: "🪵", group: "daily",
      desc: "Dùng 1 bó màng phủ: giảm bốc hơi nước khoảng 42% trong 6 ngày, hạn chế bệnh bắn từ đất." },
    { id: "inspect_plant", label: "Kiểm tra cây", icon: "🔍", group: "daily",
      desc: "Miễn phí, 1 lần/ngày: xem chính xác mức sâu bệnh ẩn và tình trạng cây. Giúp phun thuốc đúng lúc, hiệu quả cao hơn." },
    { id: "inspect_soil", label: "Kiểm tra đất", icon: "🪴", group: "daily",
      desc: "8.000đ, mỗi 3 ngày: xem chính xác pH, dinh dưỡng và khuyến nghị xử lý đất." },
    { id: "pest_control", label: "Xử lý sâu sinh học", icon: "🌿", group: "daily",
      desc: "Kiểm tra trước khi xử lý sâu. Hiệu quả trong game giảm khi sâu đã lan rộng." },
    { id: "shade", label: "Che nắng", icon: "⛱", group: "invest",
      desc: "40.000đ: dựng lưới che 4 ngày, giảm sốc nhiệt và thoát hơi. Đổi lại giảm nhẹ ánh sáng." },
    { id: "drain", label: "Làm rãnh thoát", icon: "〰", group: "invest",
      desc: "55.000đ, một lần: tăng mạnh khả năng thoát nước, phòng úng cho cả vụ." },
    { id: "prune", label: "Làm giàn & tỉa nhánh", icon: "🪜", group: "invest",
      desc: "35.000đ, một lần ở giai đoạn thân lá/ra hoa: tăng tỷ lệ đậu quả, giảm bệnh nấm." },
    { id: "lime", label: "Bón vôi", icon: "🧂", group: "invest",
      desc: "25.000đ: nâng pH khoảng 0,45 đơn vị, tối đa 2 lần, cách nhau 7 ngày. Cần cho đất chua." },
    { id: "harvest", label: "Thu hoạch", icon: "🧺", group: "harvest",
      desc: "Chủ động thu hoạch khi quả đạt độ chín từ 60% trở lên. Chín 85–100% cho năng suất và phẩm cấp tốt nhất." }
  ];

  VA.WEATHER = {
    sunny: { label: "Nắng", icon: "☀", tone: "ok" },
    partly: { label: "Ít mây", icon: "⛅", tone: "ok" },
    cloudy: { label: "Nhiều mây", icon: "☁", tone: "muted" },
    heat: { label: "Nắng nóng", icon: "🔥", tone: "warn" },
    rain: { label: "Mưa", icon: "🌧", tone: "info" },
    heavy: { label: "Mưa lớn", icon: "⛈", tone: "danger" }
  };

  VA.ISSUE_LABELS = {
    drought: "Thiếu nước",
    waterlog: "Ngập úng / thiếu oxy rễ",
    nutrientDef: "Thiếu dinh dưỡng",
    nutrientExcess: "Thừa dinh dưỡng (sốc phân)",
    dryFert: "Bón NPK khi đất khô",
    heatFlower: "Sốc nhiệt thời kỳ ra hoa",
    pest: "Sâu hại",
    disease: "Bệnh nấm",
    residue: "Tồn dư thuốc bảo vệ thực vật",
    overripe: "Thu hoạch muộn / quá chín",
    slowGrowth: "Tăng trưởng chậm"
  };

  VA.ACHIEVEMENTS = [
    { id: "first_harvest", icon: "🧺", name: "Lần đầu thu hoạch", desc: "Hoàn thành vụ đầu tiên và thu hoạch quả." },
    { id: "golden_farmer", icon: "🥇", name: "Nông dân vàng", desc: "Một vụ có lợi nhuận từ 250.000đ trở lên." },
    { id: "perfect_crop", icon: "🍅", name: "Mùa bội thu", desc: "Sản lượng ≥ 10 kg với tỷ lệ loại A ≥ 75%." },
    { id: "sustainable", icon: "🌱", name: "Canh tác xanh", desc: "Không phun thuốc bảo vệ thực vật lần nào mà vẫn có lãi." },
    { id: "drought_master", icon: "🏜", name: "Vượt qua hạn hán", desc: "Trải qua ít nhất 4 ngày thiếu nước và vẫn có lãi." },
    { id: "budget_master", icon: "🧮", name: "Chi tiêu thông minh", desc: "Có lãi với tổng chi phí cả vụ không quá 170.000đ." }
  ];

  /* ---------- Tiện ích dùng chung ---------- */

  function clamp(value, min, max) {
    var n = Number(value);
    if (!isFinite(n)) return min;
    return Math.max(min, Math.min(max, n));
  }

  function round1(value) { return Math.round(Number(value) * 10) / 10; }
  function round2(value) { return Math.round(Number(value) * 100) / 100; }

  function nextRandom(state) {
    state.rng = (Math.imul(state.rng >>> 0, 1664525) + 1013904223) >>> 0;
    return state.rng / 4294967296;
  }

  function fmtMoney(value) {
    var n = Math.round(Number(value) || 0);
    var sign = n < 0 ? "−" : "";
    var s = String(Math.abs(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
    return sign + s + "đ";
  }

  function spend(state, amount, category) {
    amount = Math.round(Number(amount) || 0);
    if (amount <= 0) return true;
    if (state.money < amount) return false;
    state.money -= amount;
    var cat = category || "actions";
    state.spent[cat] = (state.spent[cat] || 0) + amount;
    state.spent.total += amount;
    return true;
  }

  function log(state, text, tone) {
    state.log.push({ day: state.day, text: text, tone: tone || "info" });
    if (state.log.length > 140) state.log.splice(0, state.log.length - 140);
  }

  function decision(state, text, cost, kind) {
    state.decisions.push({ day: state.day, text: text, cost: Math.round(cost || 0), kind: kind || "action" });
    if (state.decisions.length > 220) state.decisions.splice(0, state.decisions.length - 220);
  }

  VA.util = {
    clamp: clamp,
    round1: round1,
    round2: round2,
    nextRandom: nextRandom,
    fmtMoney: fmtMoney,
    spend: spend,
    log: log,
    decision: decision
  };
})();
