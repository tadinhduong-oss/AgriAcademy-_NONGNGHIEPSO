/* =========================================================
   tomato-growth.js – Mô phỏng sinh trưởng cây cà chua
   (7 giai đoạn + đoạn chuyển tiếp + thí nghiệm thiếu nước)
   ========================================================= */
(function () {
  "use strict";

  var A = window.Agri;
  var BASE = "../assets/tomato/";

  var STAGES = [
    { key: "stage1_seed", title: "Hạt giống", days: "Ngày 0", icon: "●",
      desc: "Hạt được gieo vào đất ẩm. Giữ đất ẩm đều, nhiệt độ 20–30°C để hạt hút nước và nảy mầm." },
    { key: "stage2_sprout", title: "Nảy mầm", days: "Ngày 5–10", icon: "⌇",
      desc: "Rễ mầm đâm xuống, hai lá mầm nhô lên khỏi mặt đất. Tránh tưới quá đẫm làm thối mầm." },
    { key: "stage3_seedling", title: "Cây con", days: "Ngày 10–30", icon: "♣",
      desc: "Cây ra lá thật đầu tiên, bộ rễ phát triển. Cây con 25–30 ngày tuổi là đủ để đem trồng." },
    { key: "stage4_leafy", title: "Ra lá, phát triển thân", days: "Ngày 30–50", icon: "❦",
      desc: "Thân lá phát triển mạnh, cây cần nhiều nước và đạm nhất. Bắt đầu làm giàn và tỉa nhánh phụ." },
    { key: "stage5_flowering", title: "Ra hoa", days: "Ngày 50–70", icon: "✿",
      desc: "Chùm hoa vàng xuất hiện. Bổ sung lân, kali; giữ ẩm ổn định để hoa không bị rụng." },
    { key: "stage6_green_fruit", title: "Quả xanh", days: "Ngày 70–90", icon: "◍",
      desc: "Hoa đậu thành quả xanh và lớn dần. Tưới đều tay để tránh nứt quả, theo dõi bệnh sương mai." },
    { key: "stage7_ripe", title: "Quả chín", days: "Ngày 90–110", icon: "🍅",
      desc: "Quả chuyển đỏ, sẵn sàng thu hoạch. Thu quả chín cách 2–3 ngày một lứa." }
  ];

  var TRANSITIONS = [
    "1to2_seed_to_sprout",
    "2to3_sprout_to_seedling",
    "3to4_seedling_to_leafy",
    "4to5_leafy_to_flowering",
    "5to6_flowering_to_green_fruit",
    "6to7_green_fruit_to_ripe"
  ];

  var DROUGHT_STAGE = 3; // giai đoạn 4 – Ra lá

  var DROUGHT_TEXT = {
    symptom: { title: "Cây đang thiếu nước", badge: "Thiếu nước",
      desc: "Đất khô nứt, lá rũ xuống và mất màu xanh. Cây đóng khí khổng để giữ nước nên ngừng quang hợp và ngừng lớn." },
    recovery: { title: "Tưới nước – cây hồi phục", badge: "Đang hồi phục",
      desc: "Rễ hút lại nước, lá dựng lên và xanh trở lại, ngọn ra lá non mới. Tưới từ từ, đẫm gốc vào sáng sớm hoặc chiều mát." },
    grow: { title: "Hạn kéo dài", badge: "Hạn kéo dài",
      desc: "Cây vẫn cố ra hoa để duy trì nòi giống nhưng thân lá còi cọc, lá héo rũ. Hoa dễ rụng, đậu quả kém, năng suất giảm mạnh." }
  };

  var state = {
    index: 0,
    busy: false,   // đang phát đoạn chuyển tiếp, khóa thao tác
    auto: false,
    drought: null  // null | "dry" | "grow"
  };

  var el = {};

  document.addEventListener("agri:shell-ready", function () {
    if (document.body.dataset.page !== "visitor-tomato-growth") return;
    init();
  });

  function init() {
    ["video", "badge", "step", "title", "days", "desc", "prev", "next", "auto", "timeline",
      "dry", "water", "keepdry", "drought-hint"].forEach(function (id) {
      el[id] = A.$("#tg-" + id);
    });

    el.timeline.innerHTML = STAGES.map(function (s, i) {
      return '<li><button type="button" class="tomato-timeline__item" data-stage="' + i + '">' +
        '<span class="num">' + (i + 1) + "</span>" +
        '<span class="ico" aria-hidden="true">' + s.icon + "</span>" +
        "<span>" + A.esc(s.title) + "</span></button></li>";
    }).join("");

    A.$$("[data-stage]", el.timeline).forEach(function (btn) {
      btn.addEventListener("click", function () { goTo(Number(btn.dataset.stage)); });
    });
    el.prev.addEventListener("click", function () { goTo(state.index - 1); });
    el.next.addEventListener("click", function () { goTo(state.index + 1); });
    el.auto.addEventListener("click", toggleAuto);
    el.dry.addEventListener("click", startDrought);
    el.water.addEventListener("click", water);
    el.keepdry.addEventListener("click", keepDry);

    var start = Number(new URLSearchParams(location.search).get("stage"));
    showStage(start >= 1 && start <= STAGES.length ? start - 1 : 0);
  }

  /* ---------- Phát video ---------- */

  function play(src, loop, onEnd) {
    var v = el.video;
    v.loop = loop;
    v.onended = onEnd || null;
    v.src = BASE + src + ".mp4";
    var p = v.play();
    if (p && p.catch) p.catch(function () { /* trình duyệt chặn tự phát: người dùng bấm để xem */ });
  }

  function stageSrc(i) { return "stages/tomato_" + STAGES[i].key; }

  /* ---------- Giai đoạn ---------- */

  function showStage(i) {
    state.index = i;
    state.drought = null;
    state.busy = false;
    play(stageSrc(i), true);
    renderInfo();
  }

  function goTo(target) {
    if (state.busy || target < 0 || target >= STAGES.length) return;
    if (target === state.index && !state.drought) return;
    if (target === state.index + 1 && !state.drought) {
      state.busy = true;
      el.badge.textContent = "Đang chuyển sang: " + STAGES[target].title;
      updateControls();
      play("transitions/tomato_trans_" + TRANSITIONS[state.index], false, function () {
        showStage(target);
        if (state.auto) {
          if (target < STAGES.length - 1) setTimeout(function () { if (state.auto) goTo(target + 1); }, 1500);
          else stopAuto();
        }
      });
      return;
    }
    showStage(target);
  }

  function toggleAuto() {
    if (state.auto) { stopAuto(); return; }
    state.auto = true;
    el.auto.textContent = "■ Dừng";
    if (state.drought || state.index === STAGES.length - 1) showStage(0);
    goTo(state.index + 1);
  }

  function stopAuto() {
    state.auto = false;
    el.auto.textContent = "▶ Chạy cả vòng đời";
  }

  /* ---------- Thí nghiệm thiếu nước ---------- */

  function startDrought() {
    if (state.busy) return;
    stopAuto();
    if (state.index !== DROUGHT_STAGE || state.drought) {
      // đưa cây về giai đoạn ra lá khỏe mạnh trước khi thử
      showStage(DROUGHT_STAGE);
    }
    state.drought = "dry";
    state.busy = true;
    renderDrought("symptom");
    play("drought/tomato_leafy_drought_symptom", false, function () {
      state.busy = false;
      play("drought/tomato_leafy_drought_idle", true);
      updateControls();
    });
  }

  function water() {
    if (state.busy || state.drought !== "dry") return;
    state.busy = true;
    renderDrought("recovery");
    play("drought/tomato_leafy_drought_recovery", false, function () {
      showStage(DROUGHT_STAGE);
      A.toast("success", "Cây đã hồi phục", "Tưới kịp thời giúp cây quay lại phát triển bình thường.");
    });
  }

  function keepDry() {
    if (state.busy || state.drought !== "dry") return;
    state.busy = true;
    renderDrought("grow");
    play("drought/tomato_leafy_drought_grow", false, function () {
      state.busy = false;
      state.drought = "grow";
      updateControls();
      A.toast("warn", "Năng suất giảm", "Cây thiếu nước kéo dài ra hoa nhưng còi cọc. Chọn một giai đoạn để làm lại.");
    });
  }

  /* ---------- Hiển thị ---------- */

  function renderInfo() {
    var s = STAGES[state.index];
    el.step.textContent = "Giai đoạn " + (state.index + 1) + "/" + STAGES.length;
    el.title.textContent = s.title;
    el.days.textContent = s.days + " sau khi gieo";
    el.desc.textContent = s.desc;
    el.badge.textContent = s.icon + " " + s.title;
    el.badge.className = "tomato-stage__badge";
    updateControls();
  }

  function renderDrought(kind) {
    var t = DROUGHT_TEXT[kind];
    el.step.textContent = "Thí nghiệm thiếu nước · Giai đoạn 4";
    el.title.textContent = t.title;
    el.days.textContent = "";
    el.desc.textContent = t.desc;
    el.badge.textContent = t.badge;
    el.badge.className = "tomato-stage__badge " + (kind === "recovery" ? "is-ok" : "is-warn");
    updateControls();
  }

  function updateControls() {
    var b = state.busy;
    el.prev.disabled = b || state.auto || (state.index === 0 && !state.drought);
    el.next.disabled = b || state.auto || !!state.drought || state.index === STAGES.length - 1;
    el.dry.disabled = b || !!state.drought;
    el.water.disabled = b || state.drought !== "dry";
    el.keepdry.disabled = b || state.drought !== "dry";
    el.dry.textContent = state.index === DROUGHT_STAGE ? "☀ Ngừng tưới" : "☀ Thử ở giai đoạn 4";

    A.$$("[data-stage]", el.timeline).forEach(function (btn, i) {
      btn.classList.toggle("is-active", i === state.index);
      btn.classList.toggle("is-done", i < state.index);
      btn.disabled = b || state.auto;
      if (i === state.index) btn.setAttribute("aria-current", "step");
      else btn.removeAttribute("aria-current");
    });
  }
})();
