/* =========================================================
   crop-simulation.js – Trang Mô phỏng sinh trưởng & Kỹ thuật
   cây trồng: chọn cây, chọn kỹ thuật, chạy dòng thời gian,
   điểm tương tác trên cây và hiệu ứng tưới, bón, cắt, ghép.
   ========================================================= */
(function () {
  "use strict";

  var A = window.Agri;
  var D = window.CropSimData;
  var G = window.CropSimDraw;

  /* Mỗi kiểu kỹ thuật gắn với một điểm trên hình */
  var FX_ANCHOR = { layering: "bag", graft: "union", prune: "prune", thin: "fruit", bagging: "fruit",
    cutting: "tray", seed: "tray", ricetray: "tray", transplant: "field", grow: "top", harvest: "top" };
  var FX_EN = { layering: "Air layering", graft: "Grafting", prune: "Pruning", thin: "Fruit thinning", bagging: "Fruit bagging",
    cutting: "Cuttings", seed: "Seedlings", ricetray: "Nursery", transplant: "Transplanting", grow: "Crop care", harvest: "Harvesting" };

  var state = { crop: null, tech: null, pos: 0, timer: null, autoplay: null, opStart: 0, anchors: {}, hotsKey: "" };
  var ui = {};

  document.addEventListener("agri:shell-ready", function () {
    if (document.body.dataset.page !== "crop-simulation") return;
    init();
  });

  function init() {
    ["crops", "stage-card", "stage-title", "stage", "viewport", "svg", "hots", "fx", "daybadge", "tools", "zoom", "full",
      "daylabel", "play", "skip", "speed", "run", "range", "dots", "ms", "info"].forEach(function (id) {
      ui[id] = document.getElementById("sim-" + id);
    });

    ui.crops.innerHTML = D.crops.map(function (c) {
      return '<button type="button" class="sim-crop" role="tab" aria-selected="false" data-crop="' + c.key + '">' +
        '<span class="sim-crop__icon">' + G.icon(c.key) + "</span>" +
        "<strong>" + A.esc(c.name) + "</strong>" +
        '<span class="sim-crop__group">' + A.esc(c.group) + "</span>" +
        '<span class="sim-crop__short">' + A.esc(c.short) + "</span></button>";
    }).join("");

    ui.crops.addEventListener("click", function (e) {
      var b = e.target.closest("[data-crop]");
      if (b) selectCrop(b.dataset.crop);
    });
    ui.hots.addEventListener("click", onAction);
    ui.tools.addEventListener("click", onAction);
    ui.info.addEventListener("click", onAction);

    ui.range.addEventListener("input", function () {
      stop();
      state.pos = Number(ui.range.value);
      draw();
    });
    ui.play.addEventListener("click", function () { state.timer ? stop() : play(); });
    ui.run.addEventListener("click", function () {
      if (state.pos >= 1000) state.pos = 0;
      play();
    });
    ui.skip.addEventListener("click", function () {
      stop();
      var n = state.tech.ms.length - 1, step = 1000 / n;
      state.pos = Math.min(1000, (Math.floor(state.pos / step + 1e-6) + 1) * step);
      draw();
    });
    ui.zoom.addEventListener("click", toggleZoom);
    ui.full.addEventListener("click", function () {
      var card = ui["stage-card"];
      if (document.fullscreenElement) document.exitFullscreen();
      else if (card.requestFullscreen) card.requestFullscreen();
    });

    var q = new URLSearchParams(location.search);
    selectCrop(q.get("crop") || D.crops[0].key, q.get("tech"));
  }

  /* ---------- Chọn cây / kỹ thuật ---------- */

  function findCrop(key) {
    return D.crops.filter(function (c) { return c.key === key; })[0] || D.crops[0];
  }

  function selectCrop(key, techKey) {
    state.crop = findCrop(key);
    A.$$("[data-crop]", ui.crops).forEach(function (b) {
      var on = b.dataset.crop === state.crop.key;
      b.classList.toggle("is-active", on);
      b.setAttribute("aria-selected", String(on));
    });
    ui["stage-title"].textContent = "Phòng mô phỏng tương tác – " + state.crop.name;
    selectTech(techKey, false);
  }

  function selectTech(techKey, autoplay) {
    stop();
    var c = state.crop;
    state.tech = c.techs.filter(function (t) { return t.key === techKey; })[0] || c.techs[0];
    state.pos = 0;
    ui.viewport.classList.remove("is-zoomed");
    ui.zoom.textContent = "＋";
    renderTools();
    renderInfo();
    renderTimeline();
    draw();
    try {
      history.replaceState(null, "", "?crop=" + c.key + "&tech=" + state.tech.key);
    } catch (err) { /* bỏ qua */ }
    if (autoplay) startOp();
  }

  /* ---------- Dòng thời gian ---------- */
  /* Các mốc cách đều nhau trên thanh trượt; ngày giữa hai mốc nội suy tuyến tính */

  function posToDay(pos) {
    var ms = state.tech.ms, n = ms.length - 1, x = pos / 1000 * n;
    var i = Math.min(n - 1, Math.floor(x)), fr = x - i;
    return ms[i][0] + (ms[i + 1][0] - ms[i][0]) * fr;
  }

  /* Diễn thao tác (khoanh vỏ, cắt cành…) ở ngày 0 rồi mới chạy thời gian */
  function startOp() {
    stop();
    state.pos = 0;
    state.opStart = performance.now();
    draw();
    state.autoplay = setTimeout(play, (G.OP_LEN + 0.2) * 1000);
  }

  function opElapsed() {
    if (!state.opStart) return -1;
    var e = (performance.now() - state.opStart) / 1000;
    return e < G.OP_LEN ? e : -1;
  }

  function play() {
    stop();
    if (state.pos >= 1000) state.pos = 0;
    ui.play.textContent = "⏸";
    ui.play.setAttribute("aria-label", "Tạm dừng");
    state.timer = setInterval(function () {
      state.pos = Math.min(1000, state.pos + Number(ui.speed.value) * 1.6);
      draw();
      if (state.pos >= 1000) stop();
    }, 100);
  }

  function stop() {
    clearTimeout(state.autoplay);
    state.autoplay = null;
    state.opStart = 0;
    if (state.timer) clearInterval(state.timer);
    state.timer = null;
    if (ui.play) {
      ui.play.textContent = "▶";
      ui.play.setAttribute("aria-label", "Chạy");
    }
  }

  function renderTimeline() {
    var ms = state.tech.ms, n = ms.length - 1;
    ui.dots.innerHTML = ms.map(function (m, i) {
      return '<span style="left:' + (i / n * 100) + '%"></span>';
    }).join("");
    ui.ms.innerHTML = ms.map(function (m, i) {
      return '<div class="sim-ms__item" style="left:' + (i / n * 100) + '%"><b>Ngày ' + m[0] + "</b><span>" + A.esc(m[1]) + "</span></div>";
    }).join("");
  }

  /* ---------- Vẽ ---------- */

  function draw() {
    var c = state.crop, t = state.tech, exact = posToDay(state.pos), day = Math.round(exact);
    var res = G.scene(c, t, exact, opElapsed());
    ui.svg.innerHTML = res.svg;
    state.anchors = res.anchors;
    renderHots();

    ui.range.value = state.pos;
    ui.range.style.setProperty("--p", (state.pos / 10) + "%");
    ui.daylabel.textContent = "Tiến trình thời gian: Ngày " + day + " / " + t.total + " ngày";

    var cur = 0;
    t.ms.forEach(function (m, i) { if (m[0] <= day + 0.01) cur = i; });
    ui.daybadge.innerHTML = '<span class="sim-daybadge__day">Ngày ' + day + "</span> " + A.esc(t.ms[cur][1]);

    A.$$("span", ui.dots).forEach(function (d, i) {
      d.classList.toggle("is-done", i <= cur);
      d.classList.toggle("is-current", i === cur);
    });
    A.$$(".sim-ms__item", ui.ms).forEach(function (d, i) {
      d.classList.toggle("is-done", i <= cur);
    });
    A.$$("#sim-progress li", ui.info).forEach(function (li, i) {
      li.classList.toggle("is-done", i <= cur);
      li.classList.toggle("is-current", i === cur);
    });
  }

  function pct(p) { return "left:" + (p[0] / G.W * 100) + "%;top:" + (p[1] / G.H * 100) + "%"; }

  function renderHots() {
    var a = state.anchors, c = state.crop, items = [], seen = {};
    c.techs.forEach(function (tc) {
      var k = FX_ANCHOR[tc.fx], p = a[k];
      if (!p || seen[k]) return;
      seen[k] = true;
      if (k === "bag" || k === "union" || k === "fruit") p = [p[0] + 20, p[1] + 6];   // chấm nằm cạnh, không che vật thể
      items.push({ p: p, icon: tc.icon, label: tc.tool, sub: FX_EN[tc.fx], act: "tech:" + tc.key, active: tc === state.tech });
    });
    var b = a.base || [400, 404];
    items.push({ p: a.care || [b[0] + (c.prof === "rice" ? 120 : 70), b[1] - 4], icon: "🧪", label: "Bón phân & Tưới nước", sub: "Care", act: "care" });

    var key = state.tech.key + "|" + items.map(function (it) { return it.act; }).join(",");
    var btns = ui.hots.children;
    if (key === state.hotsKey && btns.length === items.length) {
      items.forEach(function (it, i) {
        btns[i].style.left = (it.p[0] / G.W * 100) + "%";
        btns[i].style.top = (it.p[1] / G.H * 100) + "%";
        btns[i].className = "sim-hot sim-hot--" + (it.p[0] > G.W / 2 ? "r" : "l") + (it.active ? " is-active" : "");
      });
      return;
    }
    state.hotsKey = key;
    ui.hots.innerHTML = items.map(function (it) {
      var side = it.p[0] > G.W / 2 ? "r" : "l";
      return '<button type="button" class="sim-hot sim-hot--' + side + (it.active ? " is-active" : "") + '" style="' + pct(it.p) +
        '" data-act="' + it.act + '" title="' + A.esc(it.label) + '">' +
        '<span class="sim-hot__dot"></span><span class="sim-hot__lbl"><span class="sim-hot__ico" aria-hidden="true">' + it.icon +
        "</span><span>" + A.esc(it.label) + "<small>(" + A.esc(it.sub) + ")</small></span></span></button>";
    }).join("");
  }

  function renderTools() {
    var c = state.crop;
    ui.tools.innerHTML = c.techs.map(function (tc) {
      return '<button type="button" data-act="tech:' + tc.key + '" class="' + (tc === state.tech ? "is-active" : "") + '">' +
        '<span aria-hidden="true">' + tc.icon + "</span>" + A.esc(tc.tool) + "</button>";
    }).join("") +
      '<button type="button" data-act="water"><span aria-hidden="true">💧</span>Tưới nước</button>' +
      '<button type="button" data-act="fert"><span aria-hidden="true">🧪</span>Bón phân</button>';
  }

  function renderInfo() {
    var c = state.crop, t = state.tech;
    ui.info.innerHTML =
      '<div class="sim-info__head"><span class="sim-info__icon">' + G.icon(c.key) + "</span><div>" +
      "<h2>" + A.esc(c.name.toUpperCase()) + " <em>(" + A.esc(c.sci) + ")</em></h2>" +
      '<div class="sim-tags">' + c.tags.map(function (tg) {
        return '<span class="sim-tag sim-tag--' + tg[2] + '"><span aria-hidden="true">' + tg[0] + "</span> " + A.esc(tg[1]) + "</span>";
      }).join("") + "</div></div></div>" +
      '<h3 class="sim-h">Đặc điểm thích nghi &amp; Ưu điểm</h3>' +
      '<ul class="sim-traits">' + c.traits.map(function (tr) {
        return "<li><b>" + A.esc(tr[0]) + ":</b> " + A.esc(tr[1]) + "</li>";
      }).join("") + "</ul>" +
      '<h3 class="sim-h sim-h--caps">Kỹ thuật nhân giống &amp; chăm sóc</h3>' +
      '<div class="sim-tabs" role="tablist">' + c.techs.map(function (tc) {
        var on = tc === t;
        return '<button type="button" role="tab" aria-selected="' + on + '" class="sim-tab' + (on ? " is-active" : "") +
          '" data-act="tab:' + tc.key + '">' + A.esc(tc.name) + "</button>";
      }).join("") + "</div>" +
      '<div class="sim-tabpanel" role="tabpanel">' +
      '<p class="sim-label">Phương pháp:</p><p class="sim-text">' + A.esc(t.method) + "</p>" +
      '<p class="sim-label">Dự báo tiến độ:</p><ul class="sim-progress" id="sim-progress">' + t.ms.map(function (m) {
        return "<li><b>" + (m[0] ? "Sau " + m[0] + " ngày" : "Ngày 0") + ":</b> " + A.esc(m[1]) + "</li>";
      }).join("") + "</ul>" +
      '<div class="sim-kpis">' + t.kpi.map(function (k) {
        return '<div class="sim-kpi"><span>' + A.esc(k[0]) + "</span><b>" + A.esc(k[1]) + "</b></div>";
      }).join("") + "</div>" +
      '<div class="sim-actions">' +
      '<button type="button" class="btn btn--primary btn--sm" data-act="try">▶ Thử nghiệm ' + A.esc(t.name) + "</button>" +
      '<button type="button" class="btn btn--primary btn--sm" data-act="end">⏭ Xem kết quả sau ' + t.total + " ngày</button></div>" +
      (c.link ? '<a class="btn btn--ghost btn--sm mt-1" href="' + c.link.href + '">🍅 ' + A.esc(c.link.text) + "</a>" : "") +
      '<p class="sim-note">Số liệu mang tính tham khảo cho mục đích học tập.</p></div>';
  }

  /* ---------- Thao tác ---------- */

  function onAction(e) {
    var b = e.target.closest("[data-act]");
    if (!b) return;
    var act = b.dataset.act, c = state.crop;
    if (act.indexOf("tab:") === 0) { selectTech(act.slice(4), false); return; }
    if (act.indexOf("tech:") === 0) {
      selectTech(act.slice(5), true);
      techEffect();
      return;
    }
    if (act === "try") { stop(); state.pos = 0; techEffect(); startOp(); return; }
    if (act === "end") { stop(); state.pos = 1000; draw(); return; }
    if (act === "water" || act === "care") {
      waterEffect();
      A.toast("info", "Tưới nước – " + c.name, c.water);
    }
    if (act === "fert" || act === "care") {
      setTimeout(fertEffect, act === "care" ? 500 : 0);
      if (act === "fert") A.toast("info", "Bón phân – " + c.name, c.fert);
      else setTimeout(function () { A.toast("info", "Bón phân – " + c.name, c.fert); }, 400);
    }
  }

  function toggleZoom() {
    var vp = ui.viewport, p = state.anchors[FX_ANCHOR[state.tech.fx]] || state.anchors.top || [400, 230];
    vp.style.transformOrigin = (p[0] / G.W * 100) + "% " + (p[1] / G.H * 100) + "%";
    vp.classList.toggle("is-zoomed");
    ui.zoom.textContent = vp.classList.contains("is-zoomed") ? "－" : "＋";
  }

  /* ---------- Hiệu ứng ---------- */

  function spawn(cls, p, style, text) {
    var s = document.createElement("span");
    s.className = cls;
    s.style.left = (p[0] / G.W * 100) + "%";
    s.style.top = (p[1] / G.H * 100) + "%";
    Object.keys(style || {}).forEach(function (k) { s.style.setProperty(k, style[k]); });
    if (text) s.textContent = text;
    ui.fx.appendChild(s);
    setTimeout(function () { s.remove(); }, 2600);
  }

  function scaleY(units) { return units / G.H * ui.viewport.clientHeight; }

  function waterEffect() {
    var top = state.anchors.top || [400, 150], base = state.anchors.base || [400, 404];
    for (var i = 0; i < 34; i++) {
      var x = top[0] + (Math.random() - 0.5) * 260, y = Math.max(20, top[1] - 20 + Math.random() * 40);
      spawn("sim-drop", [x, y], { "--fall": scaleY(base[1] - y + 10) + "px", "animation-delay": (Math.random() * 0.7) + "s" });
    }
    setTimeout(function () {
      for (var k = 0; k < 6; k++) spawn("sim-splash", [base[0] + (Math.random() - 0.5) * 180, base[1] + 4], { "animation-delay": (k * 0.08) + "s" });
    }, 900);
  }

  function fertEffect() {
    var base = state.anchors.base || [400, 404];
    for (var i = 0; i < 30; i++) {
      var x = base[0] + (Math.random() - 0.5) * 170, y = base[1] - 70 - Math.random() * 30;
      spawn("sim-granule" + (i % 3 ? "" : " sim-granule--w"), [x, y], { "--fall": scaleY(base[1] - y) + "px", "animation-delay": (Math.random() * 0.5) + "s" });
    }
  }

  function techEffect() {
    var t = state.tech, p = state.anchors[FX_ANCHOR[t.fx]] || state.anchors.top || [400, 230];
    spawn("sim-ring", p);
    spawn("sim-pop", p, null, t.icon);
    if (t.fx === "prune") {
      for (var i = 0; i < 10; i++) {
        spawn("sim-leaf", [p[0] + (Math.random() - 0.5) * 40, p[1]], {
          "--fall": scaleY(404 - p[1]) + "px", "--drift": ((Math.random() - 0.5) * 80) + "px", "animation-delay": (Math.random() * 0.4) + "s" });
      }
    }
  }
})();
