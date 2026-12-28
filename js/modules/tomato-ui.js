/* =========================================================
   tomato-ui.js – Dựng HTML cho "Vườn ảo – Một vụ cà chua"
   Thuần hiển thị (không gắn sự kiện, không giữ trạng thái game).
   ========================================================= */
(function () {
  "use strict";

  var VA = window.VuonAo = window.VuonAo || {};
  var U = VA.util;
  var Sim = VA.Sim;

  function esc(v) { return window.Agri ? window.Agri.esc(v) : String(v == null ? "" : v); }
  function fmt(v) { return U.fmtMoney(v); }
  function fmtSigned(v) {
    var n = Math.round(Number(v) || 0);
    return (n >= 0 ? "+" : "−") + U.fmtMoney(Math.abs(n));
  }
  function clampPct(v) { v = Number(v); if (!isFinite(v)) return 0; return Math.max(0, Math.min(100, v)); }
  function badge(text, kind) {
    return '<span class="badge badge--' + (kind || "muted") + '">' + esc(text) + "</span>";
  }
  function toneKind(tone) {
    return { "ok": "success", "success": "success", "warn": "warning", "warning": "warning", "danger": "danger", "info": "info", "muted": "muted" }[tone] || "muted";
  }
  function bar(pct, tone) {
    var p = clampPct(pct);
    return '<div class="va-bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + Math.round(p) + '">' +
      '<span class="va-bar__fill va-bar__fill--' + (tone || "ok") + '" style="width:' + p + '%"></span></div>';
  }
  function metric(label, valueText, pct, tone, sub) {
    return '<div class="va-metric">' +
      '<div class="va-metric__top"><span class="va-metric__label">' + esc(label) + "</span>" +
      '<span class="va-metric__val">' + esc(valueText) + "</span></div>" +
      bar(pct, tone) +
      (sub ? '<span class="va-metric__sub">' + esc(sub) + "</span>" : "") +
      "</div>";
  }
  function phaseName(state) { return VA.PHASES[state.phase].name; }
  function phaseBadgeText(state) { return "Giai đoạn " + (state.phase + 1) + "/" + VA.PHASES.length; }
  function weatherOf(state, offset) {
    var idx = state.day - 1 + (offset || 0);
    return state.weather[idx] || null;
  }
  function weatherLabel(w) {
    var def = VA.WEATHER[w.type] || VA.WEATHER.sunny;
    return def.icon + " " + def.label;
  }
  function healthTone(h) { return h >= 70 ? "ok" : h >= 45 ? "warn" : "danger"; }
  function sevKind(sev) { return sev === "Nặng" ? "danger" : sev === "Trung bình" ? "warning" : "info"; }
  function achDef(id) {
    for (var i = 0; i < VA.ACHIEVEMENTS.length; i++) if (VA.ACHIEVEMENTS[i].id === id) return VA.ACHIEVEMENTS[i];
    return null;
  }

  /* ================= Màn hình bắt đầu ================= */

  function soilStatRow(label, valueText, pct, tone) {
    return '<div class="va-soil__row"><dt>' + esc(label) + "</dt><dd>" +
      bar(pct, tone) + "<span>" + esc(valueText) + "</span></dd></div>";
  }

  function startScreen(saveInfo) {
    var info = saveInfo || {};
    var html = '<section class="va-start">' +
      '<div class="card va-hero">' +
      '<div class="va-hero__text">' +
      badge("Mô phỏng nông nghiệp", "success") +
      '<h2 class="va-hero__title">Một vụ cà chua trong 70 ngày</h2>' +
      '<p class="va-hero__lead">Bạn có <strong>' + fmt(VA.START_MONEY) + "</strong> vốn. Chọn đất, gieo hạt (phí giống " + fmt(VA.SEED_COST) +
      ") rồi chăm cây qua từng ngày: cân đối nước – dinh dưỡng – đất, theo dõi thời tiết, xử lý sâu bệnh và sự kiện để thu hoạch quả chín chất lượng cao có lãi.</p>" +
      '<ul class="va-hero__list">' +
      "<li><strong>6 giai đoạn dự kiến</strong>: Gieo hạt &amp; nảy mầm (ngày 1–7) → Cây con (8–18) → Thân &amp; lá (19–32) → Ra hoa (33–42) → Đậu quả (43–55) → Quả chín &amp; thu hoạch (56–70).</li>" +
      "<li><strong>Thu hoạch chủ động</strong>: quả chín từ 60% đã hái được; chín 85–100% cho phẩm cấp và giá bán tốt nhất. Quá ngày 70 vụ mùa tự kết thúc theo đúng thực trạng.</li>" +
      "<li><strong>Mọi lựa chọn đều có giá</strong>: hành động tốn tiền hoặc tài nguyên, có giới hạn và tác dụng phụ. Không có cách nào luôn thắng.</li>" +
      "<li><strong>Truy vết nguyên nhân</strong>: cuối vụ bạn thấy rõ vấn đề nào xảy ra ngày nào, thiệt hại bao nhiêu, do quyết định nào và cách khắc phục cho vụ sau.</li>" +
      "</ul>" +
      "</div>" +
      '<div class="va-hero__side">' +
      '<div class="va-hero__note"><strong>Một luống giả định 10 m² · 70 ngày mô phỏng rút gọn.</strong> Các mức nước, chi phí và hiệu quả là thông số trò chơi. Tiến độ được lưu tự động trên trình duyệt này (khóa riêng <code>' + esc(VA.SAVE_KEY) + "</code>). Bạn có thể đóng trang và quay lại chăm tiếp.</div>" +
      (info.stats && info.stats.seasons ? '<div class="va-hero__stats"><span><b>' + info.stats.seasons + "</b> vụ đã chơi</span><span><b>" + info.stats.harvests +
        "</b> vụ thu hoạch</span><span><b>" + esc(fmtSigned(info.stats.bestProfit)) + "</b> lãi cao nhất</span></div>" : "") +
      "</div>" +
      "</div>";

    // Thành tựu đã đạt
    var ach = info.achievements || {};
    var got = VA.ACHIEVEMENTS.filter(function (a) { return !!ach[a.id]; });
    if (got.length) {
      html += '<div class="va-ach-strip"><span class="va-ach-strip__label">Thành tựu đã đạt:</span>' +
        got.map(function (a) {
          return '<span class="va-ach" title="' + esc(a.desc) + '">' + a.icon + " " + esc(a.name) + "</span>";
        }).join("") + "</div>";
    }

    html += '<h2 class="va-section-title">Chọn loại đất để gieo hạt</h2>' +
      '<p class="va-section-sub">Mỗi loại đất có khả năng giữ nước, thoát nước, pH, mùn và dinh dưỡng khác nhau — chọn cách chăm phù hợp với đất bạn chọn.</p>' +
      '<div class="va-soil-grid">';

    VA.SOIL_ORDER.forEach(function (id) {
      var s = VA.SOILS[id];
      var costText = s.cost > 0 ? "Phí cải tạo: " + fmt(s.cost) : "Miễn phí đất";
      var phTone = s.ph >= 6.2 ? "ok" : s.ph >= 5.8 ? "warn" : "danger";
      html += '<article class="card va-soil">' +
        '<div class="va-soil__head"><span class="va-soil__icon" aria-hidden="true">' + s.icon + "</span>" +
        '<div><h3 class="va-soil__name">' + esc(s.name) + "</h3>" +
        '<span class="va-soil__cost">' + esc(costText) + "</span></div></div>" +
        '<p class="va-soil__desc">' + esc(s.desc) + "</p>" +
        '<dl class="va-soil__stats">' +
        soilStatRow("pH đất", s.ph.toFixed(2), (s.ph / 8) * 100, phTone) +
        soilStatRow("Độ ẩm ban đầu", Math.round(s.moisture) + "%", s.moisture, s.moisture < 40 ? "warn" : "ok") +
        soilStatRow("Dinh dưỡng", Math.round(s.nutrients) + "/100", s.nutrients, s.nutrients < 40 ? "warn" : "ok") +
        soilStatRow("Độ mùn", Math.round(s.organic) + "/100", s.organic, s.organic < 30 ? "warn" : "ok") +
        soilStatRow("Giữ nước", Math.round(s.retention * 100) + "%", s.retention * 100, "info") +
        soilStatRow("Thoát nước", Math.round(s.drainage * 100) + "%", s.drainage * 100, s.drainage < 0.4 ? "danger" : "info") +
        "</dl>" +
        '<p class="va-soil__tip"><strong>Gợi ý canh tác:</strong> ' + esc(s.strategy) + "</p>" +
        '<button type="button" class="btn btn--primary btn--block" data-start-soil="' + esc(id) + '">Gieo hạt ở đất này</button>' +
        "</article>";
    });
    html += "</div></section>";
    return html;
  }

  /* ================= Màn hình chơi ================= */

  function gameShell() {
    var first = VA.VISUALS[0];
    return '<section class="va-game">' +
      '<div class="card va-top" id="va-top"></div>' +
      '<div id="va-tiles"></div>' +
      '<div class="va-board">' +
      '<div class="va-col va-col--plant">' +
      '<section class="card va-plant" aria-label="Khu vực cây trồng">' +
      '<div class="va-plant__stage">' +
      (document.createElement("video").canPlayType("video/mp4") ?
        '<video id="va-plant-img" class="va-plant__img" role="img" muted autoplay loop playsinline width="600" height="800"></video>' :
      '<img id="va-plant-img" class="va-plant__img" src="' + esc(VA.ASSET_BASE + first.file) + '" alt="' + esc(first.alt) + '" width="600" height="800">' +
      "") +
      '<div class="va-plant__badges" id="va-plant-badges"></div>' +
      '<div class="va-plant__ribbon" id="va-plant-ribbon"></div>' +
      "</div>" +
      '<div class="va-plant__body" id="va-plant-body"></div>' +
      "</section>" +
      '<div id="va-event-banner"></div>' +
      "</div>" +
      '<div class="va-col va-col--main">' +
      '<div id="va-env"></div>' +
      '<div id="va-actions"></div>' +
      "</div>" +
      '<div class="va-col va-col--side">' +
      '<div id="va-warnings"></div>' +
      '<div id="va-info"></div>' +
      "</div>" +
      "</div>" +
      '<div class="va-footbar" id="va-footbar"></div>' +
      "</section>";
  }

  function tilesArea(state) {
    var inv = state.inventory;
    var investList = VA.ACTIONS.filter(function (a) { return a.group === "invest"; });
    var available = 0;
    investList.forEach(function (a) {
      if (!Sim.describeAction(state, a.id).disabled) available++;
    });
    return '<div class="va-tiles" role="group" aria-label="Bảng phụ: nhật ký, kho vật tư, đầu tư dài hạn">' +
      '<button type="button" class="va-tile va-tile--journal" data-act="open-journal">' +
      '<span class="va-tile__ico" aria-hidden="true">📒</span>' +
      '<span class="va-tile__body"><strong>Nhật ký vụ mùa</strong>' +
      '<small>' + state.decisions.length + " quyết định · " + state.log.length + " dòng ghi chép</small></span>" +
      '<span class="va-tile__arrow" aria-hidden="true">↗</span>' +
      "</button>" +
      '<button type="button" class="va-tile va-tile--shop" data-act="open-shop">' +
      '<span class="va-tile__ico" aria-hidden="true">🧺</span>' +
      '<span class="va-tile__body"><strong>Kho vật tư</strong>' +
      '<small>💧 ' + Math.round(inv.water) + "L · 🍂 " + inv.organic + " · 🧪 " + inv.npk + " · 🌿 " + inv.pesticide + " · 🪵 " + inv.mulch + "</small></span>" +
      '<span class="va-tile__arrow" aria-hidden="true">↗</span>' +
      "</button>" +
      '<button type="button" class="va-tile va-tile--invest" data-act="open-invest">' +
      '<span class="va-tile__ico" aria-hidden="true">🏗️</span>' +
      '<span class="va-tile__body"><strong>Đầu tư dài hạn</strong>' +
      '<small>' + available + "/" + investList.length + " khoản khả dụng · rãnh thoát, giàn tỉa, lưới che nắng, bón vôi</small></span>" +
      '<span class="va-tile__arrow" aria-hidden="true">↗</span>' +
      "</button>" +
      "</div>";
  }

  function topStrip(state) {
    var phase = VA.PHASES[state.phase];
    var w = weatherOf(state);
    var prog = Sim.phaseProgress(state);
    var dayPct = (state.day / VA.MAX_DAY) * 100;
    return '<div class="va-top__row">' +
      '<div class="va-top__cell va-top__cell--day"><span class="va-top__k">Ngày</span>' +
      '<strong class="va-top__v">' + state.day + ' <small>/ ' + VA.MAX_DAY + "</small></strong>" +
      '<span class="va-top__sub">Còn ' + (VA.MAX_DAY - state.day) + " ngày</span></div>" +
      '<div class="va-top__cell"><span class="va-top__k">Giai đoạn</span>' +
      '<strong class="va-top__v va-top__v--sm">' + (state.phase + 1) + "/" + VA.PHASES.length + " · " + esc(phase.name) + "</strong>" +
      '<span class="va-top__sub">' + esc(VA.Field.timing(state)) + "</span></div>" +
      '<div class="va-top__cell"><span class="va-top__k">Thời tiết hôm nay</span>' +
      '<strong class="va-top__v va-top__v--sm">' + weatherLabel(w) + " · " + Math.round(w.temp) + "°C</strong>" +
      '<span class="va-top__sub">' + (w.rain > 0 ? "Mưa " + Math.round(w.rain) + " mm" : "Không mưa") + " · ánh sáng " + Math.round(w.light) + "/12</span></div>" +
      '<div class="va-top__cell"><span class="va-top__k">Tiền còn lại</span>' +
      '<strong class="va-top__v va-top__v--money">' + fmt(state.money) + "</strong>" +
      '<span class="va-top__sub">Đã chi ' + fmt(state.spent.total) + " / " + fmt(VA.START_MONEY) + "</span></div>" +
      "</div>" +
      '<div class="va-top__bars">' +
      '<div class="va-top__bar"><span>Tiến độ vụ (' + state.day + "/" + VA.MAX_DAY + " ngày)</span>" + bar(dayPct, "info") + "</div>" +
      '<div class="va-top__bar"><span>' + esc(prog.label) + "</span>" + bar(prog.pct, state.phase === 5 ? "ok" : "ok") + "</div>" +
      "</div>";
  }

  function plantBody(state) {
    var plant = state.plant, phase = VA.PHASES[state.phase];
    var health = state.health;
    var prog = Sim.phaseProgress(state);
    var html = "";
    html += '<div class="va-plant__quick">' +
      '<div class="va-quick"><span class="va-quick__k">Sức khỏe cây</span><strong class="va-quick__v">' + Math.round(health) + '%</strong>' + bar(health, healthTone(health)) + "</div>" +
      '<div class="va-quick"><span class="va-quick__k">' + esc(prog.label) + '</span><strong class="va-quick__v">' + prog.pct + "%</strong>" + bar(prog.pct, "ok") + "</div>" +
      "</div>";
    html += '<div class="va-plant__facts">' +
      '<span><b>' + esc(VA.Field.timing(state)) + "</b></span>" +
      (state.phase >= 4 ? '<span>Số quả đã đậu: <b>' + plant.fruitCount + "</b></span>" : "") +
      (state.phase === 5 ? '<span>Độ chín: <b>' + U.round1(plant.ripeness) + "%</b></span>" : "") +
      (plant.fruitDamage > 0 ? '<span>Tổn thương quả: <b>' + Math.round(plant.fruitDamage * 100) + "%</b></span>" : "") +
      (plant.overripeDays > 0 ? '<span>Quá chín: <b>' + plant.overripeDays + " ngày</b></span>" : "") +
      "</div>";
    html += '<p class="va-plant__tip"><span class="va-tip-ico" aria-hidden="true">💡</span> ' + esc(phase.tip) + "</p>";
    return html;
  }

  function statusChips(state) {
    var list = Sim.statusEffects(state);
    if (!list.length) return '<span class="badge badge--success">Chưa thấy dấu hiệu bất thường</span>';
    return list.map(function (it) { return badge(it.label, toneKind(it.tone)); }).join("");
  }

  function eventBanner(state) {
    if (!state.events.pending) return "";
    var ev = VA.getEvent(state.events.pending.id);
    if (!ev) return "";
    return '<section class="card va-event-banner">' +
      '<div class="va-event-banner__ico" aria-hidden="true">' + ev.icon + "</div>" +
      '<div class="va-event-banner__body"><span class="badge badge--warning">Sự kiện đang chờ xử lý</span>' +
      "<h3>" + esc(ev.title) + "</h3>" +
      '<p class="small muted">Hãy chọn cách xử lý trước khi thực hiện hành động khác hoặc qua ngày.</p></div>' +
      '<button type="button" class="btn btn--primary btn--sm" data-act="open-event">Xem &amp; xử lý</button>' +
      "</section>";
  }

  function envArea(state) {
    var soil = state.soil, phase = VA.PHASES[state.phase];
    var soilDef = VA.SOILS[state.soilType];
    var w = weatherOf(state), next = weatherOf(state, 1);
    var moistTone = soil.moisture > 90 ? "danger" : soil.moisture < phase.minMoisture ? (soil.moisture < phase.minMoisture * 0.72 ? "danger" : "warn") : "ok";
    var nutTone = soil.nutrients > 85 ? "danger" : soil.nutrients < 24 ? "warn" : soil.nutrients < 40 ? "info" : "ok";
    var phTone = soil.ph < 5.6 ? "warn" : (soil.ph >= 6.0 && soil.ph <= 7.2) ? "ok" : "info";
    var html = '<section class="card va-env">' +
      '<div class="va-card-head"><h3>Môi trường &amp; đất trồng</h3>' +
      '<span class="badge badge--muted">' + soilDef.icon + " " + esc(soilDef.name) + "</span></div>" +
      '<div class="va-env__now">' +
      '<span class="va-env__weather">' + weatherLabel(w) + " · <b>" + U.round1(w.temp) + "°C</b></span>" +
      '<span class="small muted">Ánh sáng ' + U.round1(w.light) + "/12 · Mưa " + U.round1(w.rain) + " mm hôm nay</span>" +
      "</div>" +
      '<div class="va-metrics">' +
      metric("Độ ẩm đất", Math.round(soil.moisture) + "%", soil.moisture, moistTone, "Cần ≥ " + phase.minMoisture + "% · >90% dễ úng") +
      metric("Dinh dưỡng khả dụng", Math.round(soil.nutrients) + "/100", soil.nutrients, nutTone, "Cần " + phase.nutrientNeed + "/ngày · >85 dễ thừa") +
      metric("pH đất", soil.ph.toFixed(2), (soil.ph / 8) * 100, phTone, "Tốt 6,0–7,2 · <5,6 hấp thu kém") +
      metric("Độ mùn hữu cơ", Math.round(soil.organicMatter) + "/100", soil.organicMatter, "info", "Giữ ẩm, giữ phân, đệm pH") +
      "</div>";
    if (next) {
      var nxParts = [weatherLabel(next) + " " + Math.round(next.temp) + "°C"];
      if (next.type === "heat" || next.temp > 34) nxParts.push("cần chống nóng");
      if (next.type === "heavy" || next.rain >= 40) nxParts.push("mưa lớn " + Math.round(next.rain) + " mm");
      else if (next.rain > 0) nxParts.push("mưa " + Math.round(next.rain) + " mm");
      html += '<div class="va-forecast"><span class="va-forecast__label">Dự báo ngày mai</span> ' + esc(nxParts.join(" · ")) + "</div>";
    }
    html += '<details class="va-soil-detail"><summary>Đặc tính ' + esc(soilDef.name.toLowerCase()) + "</summary>" +
      '<div class="va-soil-detail__grid">' +
      "<span>Giữ nước: <b>" + Math.round(soilDef.retention * 100) + "%</b></span>" +
      "<span>Thoát nước: <b>" + Math.round(soilDef.drainage * 100) + "%</b></span>" +
      "<span>Thoáng khí: <b>" + Math.round(soilDef.aeration * 100) + "%</b></span>" +
      "<span>Độ phì: <b>" + Math.round(soilDef.fertility * 100) + "%</b></span>" +
      "<span>Bốc hơi: <b>×" + soilDef.evap.toFixed(2) + "</b></span>" +
      "<span>Hệ số nhân giá: <b>×" + state.market.mult.toFixed(2) + "</b></span>" +
      "</div></details>";
    var inspectRecent = state.hidden.inspectedDay >= state.day - 2;
    html += '<div class="va-pest-box">' +
      '<div><span class="va-pest-box__k">Sâu hại ẩn</span>' +
      (inspectRecent ? "<b>" + Math.round(state.hidden.pest) + "/100</b>" : '<span class="muted">Chưa rõ — hãy kiểm tra cây</span>') + "</div>" +
      '<div><span class="va-pest-box__k">Bệnh nấm ẩn</span>' +
      (inspectRecent ? "<b>" + Math.round(state.hidden.disease) + "/100</b>" : '<span class="muted">Chưa rõ — hãy kiểm tra cây</span>') + "</div>" +
      '<div><span class="va-pest-box__k">Tồn dư thuốc</span><b>' + state.flags.residue + "</b></div>" +
      '<div><span class="va-pest-box__k">Số lần phun</span><b>' + state.flags.sprays + "</b></div>" +
      "</div>";
    html += "</section>";
    return html;
  }

  function actionButton(state, def) {
    var info = Sim.describeAction(state, def.id);
    var disabled = info.disabled ? " disabled" : "";
    var infoText = info.disabled ? info.reason : info.note;
    var cls = "va-action va-action--" + def.group + (info.disabled ? " is-disabled" : "");
    return '<button type="button" class="' + cls + '" data-action="' + esc(def.id) + '"' + disabled + ">" +
      '<span class="va-action__ico" aria-hidden="true">' + def.icon + "</span>" +
      '<span class="va-action__body"><strong>' + esc(def.label) + "</strong>" +
      '<small class="' + (info.disabled ? "va-action__why" : "va-action__note") + '">' + esc(infoText || def.desc) + "</small></span>" +
      "</button>";
  }

  function actionsArea(state) {
    var groups = { daily: [], invest: [], harvest: [] };
    VA.ACTIONS.forEach(function (a) { if (groups[a.group]) groups[a.group].push(a); });
    function renderGroup(list) { return list.map(function (a) { return actionButton(state, a); }).join(""); }
    var html = '<section class="card va-actions">' +
      '<div class="va-card-head"><h3>Hành động chăm sóc</h3>' +
      '<span class="small muted">' + fmt(VA.COSTS.inspectSoil).replace("đ", "") + "đ kiểm tra đất · kiểm tra cây miễn phí</span></div>";
    if (state.events.pending) {
      html += '<div class="callout callout--warn va-lock-note"><span class="ico">!</span><span>Có sự kiện đang chờ — hãy xử lý sự kiện trước khi chăm cây.</span></div>';
    }
    html += '<h4 class="va-group-title">Chăm sóc hằng ngày</h4>' +
      '<div class="va-actions__grid">' + renderGroup(groups.daily) + "</div>" +
      '<div class="va-harvest-row">' +
      '<div class="va-harvest-row__text"><h4 class="va-group-title">Thu hoạch</h4>' +
      '<p class="small muted">Thu hoạch khi quả đạt từ ' + VA.HARVEST_MIN_RIPENESS + "% độ chín. " +
      (state.phase === 5 ? "Hiện tại: <b>" + U.round1(state.plant.ripeness) + "%</b>." : "Cây chưa vào giai đoạn quả chín.") + "</p></div>" +
      '<div class="va-harvest-row__btn">' + actionButton(state, groups.harvest[0]) + "</div>" +
      "</div>" +
      "</section>";
    return html;
  }

  function investModalBody(state) {
    var list = VA.ACTIONS.filter(function (a) { return a.group === "invest"; });
    return '<div class="va-invest">' +
      '<p class="small muted va-invest__lead">Rãnh và giàn dùng cả vụ. Che nắng có thời hạn, bón vôi theo giới hạn lượt. Số dư trong ví: <b>' + fmt(state.money) + "</b>.</p>" +
      '<div class="va-actions__grid">' + list.map(function (a) { return actionButton(state, a); }).join("") + "</div>" +
      "</div>";
  }

  /* ================= Sổ tay lật mở (nhật ký & tổng kết) ================= */

  function noteCover(extraClass, icon, title, metas, hint) {
    return '<button type="button" class="va-note__cover' + (extraClass ? " " + extraClass : "") + '" data-note-open aria-expanded="false" aria-label="Lật mở ' + esc(title) + '">' +
      '<span class="va-note__rings" aria-hidden="true"></span>' +
      '<span class="va-note__cover-top">AgriAcademy · Vườn ảo cà chua</span>' +
      '<span class="va-note__cover-ico" aria-hidden="true">' + icon + "</span>" +
      '<strong class="va-note__cover-title">' + esc(title) + "</strong>" +
      metas +
      '<span class="va-note__hint">' + esc(hint || "📖 Nhấn để lật mở →") + "</span>" +
      "</button>";
  }

  function journalBody(state) {
    var list = state.decisions.slice(-40).slice().reverse();
    var hist = state.events.history.slice(-20).slice().reverse();
    var logs = state.log.slice(-30).slice().reverse();
    var logHtml = logs.length ? '<ul class="va-log">' + logs.map(function (l) {
      return '<li class="va-log__item va-log__item--' + esc(l.tone) + '"><span class="va-log__day">N' + l.day + "</span><span>" + esc(l.text) + "</span></li>";
    }).join("") + "</ul>" : '<p class="small muted">Chưa có ghi chép.</p>';
    var decHtml = list.length ? '<ol class="va-decisions">' + list.map(function (d) {
      return '<li><span class="va-decisions__day">Ngày ' + d.day + "</span><span>" + esc(d.text) + "</span>" +
        (d.cost > 0 ? '<span class="va-decisions__cost">−' + fmt(d.cost) + "</span>" : "") + "</li>";
    }).join("") + "</ol>" : '<p class="small muted">Chưa có quyết định nào.</p>';
    var evHtml = hist.length ? '<ul class="va-log">' + hist.map(function (h) {
      return '<li class="va-log__item"><span class="va-log__day">N' + h.day + "</span><span><b>" + esc(h.title) + "</b>: " + esc(h.choiceLabel) + "</span></li>";
    }).join("") + "</ul>" : '<p class="small muted">Chưa gặp sự kiện nào.</p>';

    var cover = noteCover("", "📒", "Nhật ký vụ mùa",
      '<span class="va-note__cover-meta">Ngày ' + state.day + "/" + VA.MAX_DAY + " · " + state.decisions.length + " quyết định</span>" +
      '<span class="va-note__cover-meta">' + state.log.length + " dòng ghi chép · " + state.events.history.length + " sự kiện</span>");

    return '<div class="va-note va-note--journal">' +
      '<div class="va-note__scene">' +
      '<div class="va-note__pages">' +
      '<div class="va-note__page-head">' +
      '<div><span class="va-note__kicker">Sổ tay vụ mùa · Ngày ' + state.day + "/" + VA.MAX_DAY + '</span>' +
      '<p class="small muted va-note__lead">' + state.decisions.length + " quyết định · " + state.log.length + " dòng ghi chép · " + state.events.history.length + " sự kiện đã xử lý</p></div>" +
      "</div>" +
      '<div class="va-note__tabs" role="tablist">' +
      '<button type="button" class="va-tab is-active" data-info-tab="log">Nhật ký ngày</button>' +
      '<button type="button" class="va-tab" data-info-tab="decisions">Lịch sử quyết định</button>' +
      '<button type="button" class="va-tab" data-info-tab="events">Sự kiện</button>' +
      "</div>" +
      '<div class="va-note__paper">' +
      '<div class="va-info__pane" data-info-pane="log">' + logHtml + "</div>" +
      '<div class="va-info__pane" data-info-pane="decisions" hidden>' + decHtml + "</div>" +
      '<div class="va-info__pane" data-info-pane="events" hidden>' + evHtml + "</div>" +
      "</div>" +
      "</div>" +
      cover +
      "</div></div>";
  }

  function shopArea(state) {
    var inv = state.inventory;
    var html = '<section class="card va-shop">' +
      '<div class="va-card-head"><h3>Kho vật tư</h3><span class="small muted">Nước trong bể: <b>' + Math.round(inv.water) + " / " + VA.WATER_CAP + " L</b></span></div>" +
      '<div class="va-shop__grid">';
    VA.SHOP_ORDER.forEach(function (id) {
      var p = Sim.quote(state,id);
      var stock;
      if (id === "water") stock = "Trong bể: " + Math.round(inv.water) + " L";
      else stock = "Trong kho: " + Math.floor(inv[id] || 0);
      var reason = "";
      if (state.money < p.cost) reason = "Không đủ tiền";
      if (id === "water" && inv.water >= VA.WATER_CAP) reason = "Bể đã đầy";
      html += '<div class="va-shop__item">' +
        '<span class="va-shop__ico" aria-hidden="true">' + p.icon + "</span>" +
        '<div class="va-shop__info"><strong>' + esc(p.label) + "</strong>" +
        '<span class="small muted">' + fmt(p.cost) + " · " + esc(stock) + "</span>" +
        (reason ? '<span class="va-shop__why">⛔ ' + esc(reason) + "</span>" : "") + "</div>" +
        '<button type="button" class="btn btn--ghost btn--sm" data-buy="' + esc(id) + '"' + (reason ? " disabled" : "") + ">Mua</button>" +
        "</div>";
    });
    html += "</div></section>";
    return html;
  }

  function warningsArea(state) {
    var list = Sim.getWarnings(state);
    var html = '<section class="card va-warnings">' +
      '<div class="va-card-head"><h3>Cảnh báo &amp; dự báo</h3>' + badge(list.length ? list.length + " lưu ý" : "Ổn định", list.length ? "warning" : "success") + "</div>";
    if (!list.length) {
      html += '<p class="small muted va-warnings__empty">Chưa có dấu hiệu bất thường. Hãy kiểm tra cây mỗi ngày để phát hiện sâu bệnh sớm.</p>';
    } else {
      html += '<ul class="va-warnings__list">' + list.map(function (w) {
        var ico = w.tone === "danger" ? "⛔" : w.tone === "warn" ? "⚠" : w.tone === "success" ? "✅" : "ℹ";
        return '<li class="va-warn va-warn--' + esc(w.tone) + '"><span aria-hidden="true">' + ico + "</span><span>" + esc(w.text) + "</span></li>";
      }).join("") + "</ul>";
    }
    html += "</section>";
    return html;
  }

  function financeArea(state) {
    var inv = state.inventory;
    var spent = state.spent;
    return '<section class="card va-finance">' +
      '<div class="va-card-head"><h3>Tài chính &amp; kho</h3><span class="badge badge--info">' + fmt(state.money) + "</span></div>" +
      '<div class="va-kv"><span>Vốn ban đầu</span><b>' + fmt(VA.START_MONEY) + "</b></div>" +
      '<div class="va-kv"><span>Giống + đất</span><b>' + fmt(spent.seed + spent.soil) + "</b></div>" +
      '<div class="va-kv"><span>Vật tư đã mua</span><b>' + fmt(spent.supplies) + "</b></div>" +
      '<div class="va-kv"><span>Hành động &amp; đầu tư</span><b>' + fmt(spent.actions) + "</b></div>" +
      '<div class="va-kv"><span>Xử lý sự kiện</span><b>' + fmt(spent.events) + "</b></div>" +
      '<div class="va-kv va-kv--total"><span>Tổng đã chi</span><b>' + fmt(spent.total) + "</b></div>" +
      '<div class="va-inv">' +
      '<span class="va-inv__chip" title="Nước trong bể">💧 ' + Math.round(inv.water) + " L</span>" +
      '<span class="va-inv__chip" title="Phân hữu cơ">🍂 ' + inv.organic + "</span>" +
      '<span class="va-inv__chip" title="Phân NPK">🧪 ' + inv.npk + "</span>" +
      '<span class="va-inv__chip" title="Thuốc sinh học">🌿 ' + inv.pesticide + "</span>" +
      '<span class="va-inv__chip" title="Màng phủ gốc">🪵 ' + inv.mulch + "</span>" +
      "</div>" +
      "</section>";
  }

  function footBar(state) {
    var pending = !!state.events.pending;
    var lastDay = state.day >= VA.MAX_DAY;
    var label = lastDay ? "Kết thúc vụ mùa (ngày " + VA.MAX_DAY + ") ⏭" : "Qua ngày " + (state.day + 1) + " ▶";
    return '<div class="va-footbar__hint">' +
      '<strong>Ngày ' + state.day + "/" + VA.MAX_DAY + ".</strong> " +
      (pending ? "Bạn cần xử lý sự kiện đang chờ trước khi qua ngày." :
        lastDay ? "Hôm nay là ngày cuối cùng của vụ. Qua ngày sẽ kết thúc vụ và tổng kết theo đúng độ chín thực tế." :
        "Đi nhanh sẽ dừng khi có rủi ro, sự kiện, chuyển giai đoạn hoặc có thể thu hoạch.") +
      "</div>" +
      '<div class="va-footbar__btns">' +
      '<button type="button" class="btn btn--ghost btn--sm" data-act="abandon">Bỏ vụ, chọn đất khác</button>' +
      (!pending && !lastDay ? '<button type="button" class="btn btn--ghost btn--sm" data-act="skip3">+3 ngày</button><button type="button" class="btn btn--ghost btn--sm" data-act="skipEvent">Tới sự kiện</button>' : '') +
      '<button type="button" class="btn btn--primary btn--lg" data-act="advance"' + (pending ? " disabled" : "") + ">" + esc(label) + "</button>" +
      "</div>";
  }

  /* ================= Sự kiện & thu hoạch (nội dung modal) ================= */

  function eventModalBody(state, ev) {
    var html = '<div class="va-event">' +
      '<div class="va-event__head"><span class="va-event__ico" aria-hidden="true">' + ev.icon + "</span>" +
      '<div><h3 class="va-event__title">' + esc(ev.title) + '</h3><p class="va-event__text">' + esc(ev.text(state)) + "</p></div></div>" +
      '<p class="small muted">Chọn cách xử lý — mỗi phương án đều có lợi ích và cái giá riêng, không có phương án nào luôn đúng:</p>' +
      '<div class="va-event__choices">';
    ev.choices.forEach(function (c) {
      var why = c.disabled ? (c.disabled(state) || "") : "";
      var costBadge = c.cost > 0 ? badge("−" + fmt(c.cost), "warning") : badge("Miễn phí", "muted");
      html += '<button type="button" class="va-choice' + (why ? " is-disabled" : "") + '" data-choice="' + esc(c.id) + '"' + (why ? " disabled" : "") + ">" +
        '<span class="va-choice__head"><strong>' + esc(c.label) + "</strong>" + costBadge + "</span>" +
        '<span class="va-choice__desc">' + esc(c.desc || "") + "</span>" +
        (why ? '<span class="va-choice__why">⛔ Không khả dụng: ' + esc(why) + "</span>" : "") +
        "</button>";
    });
    html += "</div></div>";
    return html;
  }

  function harvestModalBody(state) {
    var est = Sim.estimateHarvest(state);
    if (!est) return '<p>Không thể ước tính lúc này.</p>';
    var html = '<div class="va-harvest-est">' +
      '<p class="va-harvest-est__lead">Bạn sắp thu hoạch vụ cà chua vào <strong>ngày ' + state.day + "</strong>. Sau khi thu hoạch, vụ mùa kết thúc và không thể hoàn tác.</p>" +
      '<div class="va-kpi-grid">' +
      '<div class="va-kpi"><span>Độ chín</span><b>' + U.round1(est.ripeness) + "%</b></div>" +
      '<div class="va-kpi"><span>Số quả</span><b>' + est.fruitCount + "</b></div>" +
      '<div class="va-kpi"><span>Sản lượng dự kiến</span><b>' + est.yieldKg + " kg</b></div>" +
      '<div class="va-kpi"><span>Tỷ lệ loại A</span><b>' + est.gradeA + "%</b></div>" +
      '<div class="va-kpi"><span>Giá bán dự kiến</span><b>' + fmt(est.pricePerKg) + "/kg</b></div>" +
      '<div class="va-kpi"><span>Doanh thu dự kiến</span><b>' + fmt(est.revenue) + "</b></div>" +
      '<div class="va-kpi"><span>Chi phí đã chi</span><b>' + fmt(state.spent.total) + "</b></div>" +
      '<div class="va-kpi va-kpi--main"><span>Lợi nhuận dự kiến</span><b class="' + (est.profit >= 0 ? "is-pos" : "is-neg") + '">' + fmtSigned(est.profit) + "</b></div>" +
      "</div>";
    if (est.optimal) {
      html += '<div class="callout callout--ok"><span class="ico">✓</span><span>Quả đang ở vùng tối ưu 85–100% độ chín: phẩm cấp và giá bán cao nhất.</span></div>';
    } else if (state.plant.overripeDays > 0) {
      html += '<div class="callout callout--danger"><span class="ico">!</span><span>Quả đã quá chín ' + state.plant.overripeDays + " ngày: chất lượng, giá bán giảm và có nguy cơ rụng quả.</span></div>";
    } else if (est.ripeness < VA.OPTIMAL_RIPENESS) {
      html += '<div class="callout callout--warn"><span class="ico">!</span><span>Quả mới chín ' + U.round1(est.ripeness) + "% (dưới " + VA.OPTIMAL_RIPENESS + "%): thu hoạch được nhưng phẩm cấp và giá bán sẽ thấp hơn. Chờ thêm vài ngày nếu còn thời gian.</span></div>";
    }
    if (est.damagePct > 0) {
      html += '<p class="small muted">Tỷ lệ quả bị tổn thương (sâu bệnh, quá chín, nứt do mưa): <b>' + est.damagePct + "%</b> — phần này không bán được.</p>";
    }
    html += '<p class="small muted">Công thức: Sản lượng = Số quả × (1 − tổn thương) × trọng lượng TB × hệ số kích cỡ; Giá bán = Giá chuẩn (' + fmt(VA.BASE_PRICE) + "/kg) × hệ số thị trường × hệ số độ chín × hệ số phẩm cấp; Lợi nhuận = Doanh thu − Tổng chi phí.</p>" +
      "</div>";
    return html;
  }

  /* ================= Màn hình kết quả ================= */

  function costTable(costs) {
    return '<div class="table-wrap"><table class="table"><thead><tr><th>Khoản chi</th><th class="num">Số tiền</th></tr></thead><tbody>' +
      '<tr><td>Hạt giống</td><td class="num">' + fmt(costs.seed) + "</td></tr>" +
      '<tr><td>Phí cải tạo đất</td><td class="num">' + fmt(costs.soil) + "</td></tr>" +
      '<tr><td>Vật tư (nước, phân, thuốc, màng phủ)</td><td class="num">' + fmt(costs.supplies) + "</td></tr>" +
      '<tr><td>Hành động &amp; đầu tư (rãnh, giàn, lưới, kiểm tra đất…)</td><td class="num">' + fmt(costs.actions) + "</td></tr>" +
      '<tr><td>Xử lý sự kiện</td><td class="num">' + fmt(costs.events) + "</td></tr>" +
      '<tr><td class="cell-main">Tổng chi phí</td><td class="num cell-main">' + fmt(costs.total) + "</td></tr>" +
      "</tbody></table></div>";
  }

  function causeCard(c) {
    return '<article class="va-cause va-cause--' + sevKind(c.severity) + '">' +
      '<header class="va-cause__head">' +
      '<div><h4 class="va-cause__title">' + esc(c.title) + "</h4>" +
      '<span class="va-cause__meta">' + esc(c.period || "") + " · " + (c.days || 0) + " ngày · Mức độ: <b>" + esc(c.severity) + "</b>" +
      (c.damagePct ? " · Thiệt hại ước tính ~" + c.damagePct + "%" : "") + "</span></div>" +
      badge(c.severity, sevKind(c.severity)) +
      "</header>" +
      (c.damageText ? '<p class="va-cause__dmg"><strong>Thiệt hại:</strong> ' + esc(c.damageText) + "</p>" : "") +
      '<dl class="va-cause__dl">' +
      "<dt>Nguyên nhân trực tiếp</dt><dd>" + esc(c.direct || "") + "</dd>" +
      "<dt>Nguyên nhân gián tiếp / quyết định liên quan</dt><dd>" + esc(c.indirect || "") + "</dd>" +
      "<dt>Cách khắc phục cho vụ sau</dt><dd>" + esc(c.fix || "") + "</dd>" +
      "</dl></article>";
  }

  function resultScreen(state, summary) {
    var r = state.result || {};
    var soilDef = VA.SOILS[r.soilType || state.soilType] || { name: state.soilType };
    var outcomeBadge, outcomeTitle, outcomeText;
    if (r.harvested) {
      outcomeBadge = r.reason === "deadline" ? badge("Thu hoạch đúng hạn ngày 70", "info") :
        r.reason === "event" ? badge("Thu hoạch sớm theo sự kiện", "info") : badge("Thu hoạch thành công", "success");
      outcomeTitle = "🧺 Vụ mùa bội thu!";
      outcomeText = "Bạn thu hoạch ngày " + r.harvestDay + " khi quả đạt " + U.round1(r.ripeness) + "% độ chín" +
        (r.overripeDays > 0 ? " (" + r.overripeDays + " ngày quá chín)" : "") + ". " +
        (r.profit >= 0 ? "Vụ mùa có lãi " + fmt(r.profit) + "." : "Dù thu hoạch được quả nhưng chi phí đầu tư vượt doanh thu " + fmt(-r.profit) + ".");
    } else if (r.reason === "dead") {
      outcomeBadge = badge("Cây chết trước khi thu hoạch", "danger");
      outcomeTitle = "🥀 Vụ mùa thất bại";
      outcomeText = "Cây đã chết vào ngày " + r.harvestDay + " do tổn thương tích lũy quá nặng. Không có sản lượng thu hoạch — toàn bộ chi phí " + fmt(r.costs.total) + " coi như mất.";
    } else if (r.greenSale) {
      outcomeBadge = badge("Hết hạn vụ — bán quả xanh", "warning");
      outcomeTitle = "⌛ Hết 70 ngày, quả chưa chín";
      outcomeText = "Cây còn sống và đã đậu quả nhưng đến ngày 70 quả mới chín " + U.round1(r.ripeness) + "% (dưới ngưỡng 60%). Bạn chỉ bán được " + r.yieldKg + " kg quả xanh với giá rất thấp (" + fmt(r.pricePerKg) + "/kg).";
    } else {
      outcomeBadge = badge("Hết hạn vụ — không có thu hoạch", "danger");
      outcomeTitle = "⌛ Hết 70 ngày, chưa có quả";
      outcomeText = state.phase >= 5
        ? "Đến ngày 70 quả mới chín " + U.round1(r.ripeness) + "% (dưới ngưỡng 60%) nên chưa đủ điều kiện thu hoạch. Không có sản lượng để bán — tổng chi phí " + fmt(r.costs.total) + " coi như mất."
        : "Đến ngày 70 cây mới ở giai đoạn “" + phaseName(state) + "”, chưa cho quả để thu hoạch. Không có sản lượng — tổng chi phí " + fmt(r.costs.total) + " coi như mất.";
    }

    var pages = '<div class="va-note__pages va-note__pages--result">' +
      '<div class="va-note__page-head">' +
      '<div><span class="va-note__kicker">Tổng kết vụ mùa · Ngày ' + (r.harvestDay || state.day) + "/" + VA.MAX_DAY + " · Đất " + soilDef.icon + " " + esc(soilDef.name) + " · Thực hành " + (state.practice || []).filter(Boolean).length + "/6</span>" +
      '<p class="small muted va-note__lead">Doanh thu ' + fmt(r.revenue || 0) + " − Chi phí " + fmt(r.costs.total) + " = <strong>" + fmtSigned(r.profit) + "</strong></p></div>" +
      '<button type="button" class="va-note__fold" data-note-close>↺ Gập sổ</button>' +
      "</div>" +
      '<div class="va-note__paper">' +
      '<div class="va-kpi-grid va-kpi-grid--result">' +
      '<div class="va-kpi"><span>Tổng sản lượng</span><b>' + (r.yieldKg || 0) + " kg</b></div>" +
      '<div class="va-kpi"><span>Quả thu / đã đậu</span><b>' + (r.harvested ? Math.round(r.marketableFruits) + " / " + r.fruitCount + " quả" : "0 / " + (r.fruitCount || 0) + " quả") + "</b></div>" +
      '<div class="va-kpi"><span>Tỷ lệ loại A</span><b>' + (r.gradeA || 0) + "%</b></div>" +
      '<div class="va-kpi"><span>Điểm chất lượng</span><b>' + (r.qualityScore || 0) + "/100</b></div>" +
      '<div class="va-kpi"><span>Giá bán bình quân</span><b>' + (r.pricePerKg ? fmt(r.pricePerKg) + "/kg" : "—") + "</b></div>" +
      '<div class="va-kpi"><span>Độ chín lúc thu</span><b>' + (r.harvested ? U.round1(r.ripeness) + "%" : "—") + "</b></div>" +
      '<div class="va-kpi"><span>Tổn thương quả</span><b>' + Math.round((r.fruitDamage || 0) * 100) + "%</b></div>" +
      '<div class="va-kpi"><span>Tổng chi phí</span><b>' + fmt(r.costs.total) + "</b></div>" +
      "</div>" +
      '<div class="callout callout--info va-formula"><span class="ico">ƒ</span><span><strong>Cách tính:</strong> Sản lượng ' + (r.yieldKg || 0) + " kg × Giá bán " + fmt(r.pricePerKg || 0) + "/kg = Doanh thu " + fmt(r.revenue || 0) + " · Doanh thu − Tổng chi phí " + fmt(r.costs.total) + " = <strong>" + fmtSigned(r.profit) + "</strong>" +
      (r.harvested && r.fruitCount ? " · Hệ số đậu quả " + Math.round((r.fruitSetRate || 0) * 100) + "% · " + r.fruitCount + " quả đậu → " + r.marketableFruits + " quả bán được" : "") + ".</span></div>" +

      // Chi phí & điểm mạnh
      '<div class="grid--2 va-result__grid">' +
      '<section class="card"><div class="va-card-head"><h3>Bảng chi phí</h3><span class="small muted">Vốn ban đầu ' + fmt(VA.START_MONEY) + "</span></div>" +
      costTable(r.costs) +
      '<p class="small muted">Còn lại trong ví sau vụ: <b>' + fmt(state.money) + "</b> (vốn " + fmt(VA.START_MONEY) + " − tổng chi " + fmt(r.costs.total) + ").</p>" +
      "</section>" +
      '<section class="card"><div class="va-card-head"><h3>Điểm mạnh đã làm tốt</h3>' + badge((r.strengths || []).length + " điểm", "success") + "</div>" +
      ((r.strengths && r.strengths.length) ? '<ul class="va-strengths">' + r.strengths.map(function (s) { return "<li>✅ " + esc(s) + "</li>"; }).join("") + "</ul>" : '<p class="small muted">Chưa có điểm mạnh nổi bật trong vụ này.</p>') +
      "</section></div>" +

      // Truy vết nguyên nhân
      '<section class="va-causes">' +
      '<div class="va-card-head"><h3>🔎 Truy vết nguyên nhân</h3>' + badge((r.causes || []).length ? (r.causes.length + " vấn đề được ghi nhận") : "Không phát hiện vấn đề đáng kể", (r.causes || []).length ? "warning" : "success") + "</div>" +
      ((r.causes && r.causes.length) ?
        '<p class="small muted">Các vấn đề được sắp xếp theo mức ảnh hưởng giảm dần: thời gian xảy ra, thiệt hại ước tính, nguyên nhân trực tiếp, quyết định gián tiếp và cách khắc phục.</p>' +
        '<div class="va-cause-list">' + r.causes.map(causeCard).join("") + "</div>" :
        '<div class="callout callout--ok"><span class="ico">✓</span><span>Không có vấn đề nào ảnh hưởng đáng kể trong vụ này. Hãy giữ vững nhịp chăm sóc như trên cho vụ sau!</span></div>') +
      "</section>";

    // Thành tựu
    var achs = VA.ACHIEVEMENTS.filter(function (a) { return (r.achievementIds || []).indexOf(a.id) >= 0; });
    pages += '<section class="card va-result__ach"><div class="va-card-head"><h3>Thành tựu vụ này</h3><span class="small muted">' + achs.length + "/" + VA.ACHIEVEMENTS.length + "</span></div>" +
      '<div class="va-ach-grid">' + VA.ACHIEVEMENTS.map(function (a) {
        var got = (r.achievementIds || []).indexOf(a.id) >= 0;
        return '<div class="va-ach-card' + (got ? " is-got" : "") + '" title="' + esc(a.desc) + '"><span class="va-ach-card__ico">' + a.icon + "</span>" +
          '<div><strong>' + esc(a.name) + "</strong><small>" + esc(a.desc) + "</small></div>" + (got ? badge("Đạt", "success") : badge("Chưa đạt", "muted")) + "</div>";
      }).join("") + "</div></section>";

    // Lịch sử quyết định
    var decisions = state.decisions.slice().reverse();
    pages += '<section class="card va-result__decisions"><details><summary><h3>Lịch sử quyết định cả vụ (' + state.decisions.length + ")</h3></summary>" +
      (decisions.length ? '<ol class="va-decisions va-decisions--full">' + decisions.map(function (d) {
        return '<li><span class="va-decisions__day">Ngày ' + d.day + "</span><span>" + esc(d.text) + "</span>" +
          (d.cost > 0 ? '<span class="va-decisions__cost">−' + fmt(d.cost) + "</span>" : "") + "</li>";
      }).join("") + "</ol>" : '<p class="small muted">Không có quyết định nào.</p>') + "</details></section>" +
      "</div></div>";

    var cover = noteCover("va-note__cover--result", "📘", "Tổng kết vụ mùa",
      '<span class="va-note__cover-outcome">' + outcomeBadge + "<b>" + outcomeTitle + "</b></span>" +
      '<span class="va-note__cover-profit ' + (r.profit >= 0 ? "is-pos" : "is-neg") + '"><span>Lợi nhuận</span><strong>' + fmtSigned(r.profit) + "</strong></span>" +
      '<span class="va-note__cover-meta">' + esc(outcomeText) + "</span>" +
      '<span class="va-note__cover-meta">Đất: ' + soilDef.icon + " " + esc(soilDef.name) + " · Thời tiết cả vụ: " + esc(r.weatherSummary || "—") + "</span>",
      "📖 Nhấn để lật mở tổng kết →");

    return '<section class="va-result">' +
      '<div class="va-note va-note--result">' +
      '<div class="va-note__scene">' + pages + cover + "</div>" +
      "</div>" +
      '<div class="va-result__actions">' +
      '<button type="button" class="btn btn--primary btn--lg" data-act="new-season">🌱 Bắt đầu vụ mới</button>' +
      '<button type="button" class="btn btn--ghost" data-act="open-history">📜 Lịch sử vụ mùa</button>' +
      "</div></section>";
  }

  /* ================= Lịch sử & hướng dẫn ================= */

  function historyBody(history) {
    if (!history || !history.length) {
      return '<p class="muted">Chưa có vụ mùa nào được ghi lại. Hãy hoàn thành một vụ để xem lịch sử.</p>';
    }
    return '<div class="table-wrap"><table class="table"><thead><tr><th>Thời điểm</th><th>Đất</th><th>Kết quả</th><th class="num">Sản lượng</th><th class="num">Loại A</th><th class="num">Doanh thu</th><th class="num">Lợi nhuận</th></tr></thead><tbody>' +
      history.map(function (h) {
        var res = h.harvested ? badge("Thu hoạch ngày " + h.day, "success") :
          h.reason === "dead" ? badge("Cây chết ngày " + h.day, "danger") :
            h.greenSale ? badge("Bán xanh ngày " + h.day, "warning") : badge("Không thu hoạch", "danger");
        var when = h.endedAt ? window.Agri.formatDateTime(h.endedAt) : "—";
        return "<tr><td>" + esc(when) + '</td><td class="cell-main">' + esc(h.soilName || h.soilType) + "</td><td>" + res + "</td>" +
          '<td class="num">' + (h.yieldKg || 0) + ' kg</td><td class="num">' + (h.gradeA || 0) + '%</td><td class="num">' + fmt(h.revenue || 0) +
          '</td><td class="num"><b class="' + ((h.profit || 0) >= 0 ? "is-pos" : "is-neg") + '">' + fmtSigned(h.profit || 0) + "</b></td></tr>";
      }).join("") + "</tbody></table></div>";
  }

  function helpBody() {
    return '<div class="va-help">' +
      "<h3>Mục tiêu</h3><p>Chăm cây cà chua từ hạt (ngày 1) đến khi thu hoạch trong tối đa 70 ngày, sao cho <strong>lợi nhuận = doanh thu − tổng chi phí</strong> cao nhất và quả đạt phẩm cấp tốt.</p>" +
      "<h3>Mỗi ngày bạn có thể</h3><ul>" +
      "<li><strong>Tưới</strong> tối đa 2 lần/ngày (5 hoặc 15 L/lượt, hiệu quả theo đất và tình trạng bơm).</li>" +
      "<li><strong>Bón phân</strong>: hữu cơ nhả chậm 3 điểm/ngày trong 4 ngày, tăng độ mùn; NPK cấp nhanh +24 nhưng gây sốc rễ (−6 sức khỏe) nếu đất khô (&lt; 38%) và làm pH giảm nhẹ. Bón thừa (&gt; 85 dinh dưỡng) làm cây sốc và hút sâu.</li>" +
      "<li><strong>Phủ gốc</strong> giảm ~42% bốc hơi trong 6 ngày.</li>" +
      "<li><strong>Kiểm tra cây</strong> miễn phí 1 lần/ngày: xem chính xác sâu hại/bệnh nấm ẩn. <strong>Xử lý sâu</strong> sau kiểm tra. Vệ sinh vườn giúp giảm áp lực nấm riêng. Các mức hiệu quả chỉ dùng trong game.</li>" +
      "<li><strong>Đầu tư dài hạn</strong>: rãnh thoát nước (cả vụ), giàn &amp; tỉa nhánh (giai đoạn thân lá/ra hoa), lưới che nắng (4 ngày), bón vôi (pH +0,45).</li>" +
      "<li><strong>Kho vật tư</strong>: mua nước, phân, thuốc, màng phủ bằng tiền trong ví. Hết tiền là hết đường xoay xở!</li>" +
      "</ul>" +
      "<h3>Giai đoạn &amp; thu hoạch</h3><ul>" +
      "<li>Cây đi tuần tự 6 giai đoạn dự kiến (có thể chậm nếu cây bị stress): Gieo hạt &amp; nảy mầm (ngày 1–7) → Cây con (8–18) → Thân &amp; lá (19–32) → Ra hoa (33–42) → Đậu quả (43–55) → Quả chín (56–70). Cây chỉ chuyển giai đoạn khi đủ tăng trưởng và sức khỏe ≥ 20.</li>" +
      "<li>Thu hoạch được khi quả chín ≥ 60%. Chín 85–100% cho hệ số giá và phẩm cấp cao nhất; để chín 100% rồi qua thêm ngày sẽ thành quả <strong>quá chín</strong> (mất giá, rụng quả, chất lượng giảm).</li>" +
      "<li>Đến hết ngày 70 vụ mùa tự kết thúc: nếu quả đủ chín ≥ 60% sẽ thu hoạch đúng hạn; nếu chưa đủ chín thì tổng kết trung thực theo hiện trạng (chỉ có thể bán xanh với giá 28% giá chuẩn nếu cây đã có quả).</li>" +
      "</ul>" +
      "<h3>Công thức kinh tế</h3><ul>" +
      "<li>Số quả đậu = 84 × tỷ lệ đậu quả (tỷ lệ này phụ thuộc số ngày hoa bị sốc nhiệt, sức khỏe lúc ra hoa, giàn tỉa và độ mùn).</li>" +
      "<li>Quả bán được = Số quả × (1 − tổn thương quả). Tổn thương tăng do sâu bệnh hại quả, quá chín, mưa lớn lúc quả chín.</li>" +
      "<li>Sản lượng (kg) = Quả bán được × trọng lượng TB (0,18 kg × (0,8 + 0,25 × sức khỏe TB/100)) × hệ số kích cỡ (0,72–1,0 theo độ chín).</li>" +
      "<li>Giá bán (đ/kg) = 45.000 × hệ số thị trường × hệ số độ chín (1 nếu ≥ 85%, 0,9 nếu ≥ 75%, 0,8 nếu ≥ 60%, trừ 0,08 mỗi ngày quá chín) × hệ số phẩm cấp (0,82–1,15).</li>" +
      "<li>Phẩm cấp loại A (%) = (Điểm chất lượng − 42) × 1,85. Điểm chất lượng cộng từ sức khỏe TB, mức tổn thương, độ chín, giàn tỉa, độ mùn và trừ đi tồn dư thuốc, ngày quá chín, phun quá nhiều.</li>" +
      "<li>Lợi nhuận = Doanh thu (Sản lượng × Giá bán) − Tổng chi phí (giống + đất + vật tư + hành động + sự kiện).</li>" +
      "</ul>" +
      "<h3>Sự kiện</h3><p>Thời tiết xấu, hạn hán, úng ngập, sâu bệnh, giảm giá thị trường, khuyến mãi vật tư, hỏng bơm… xuất hiện tùy điều kiện và lịch sử chăm sóc. Mỗi sự kiện có 2–4 phương án, không phương án nào luôn đúng: hãy cân nhắc tiền, nước, thời điểm và tình trạng cây.</p>" +
      "<h3>Lưu &amp; chơi lại</h3><p>Tiến trình được lưu tự động trong trình duyệt dưới khóa riêng <code>" + esc(VA.SAVE_KEY) + "</code>. Mỗi lần chỉ có một vụ đang chơi; lịch sử lưu tối đa 10 vụ gần nhất cùng thành tựu. Bạn có thể bỏ vụ hiện tại để chọn đất khác.</p>" +
      "</div>";
  }

  VA.UI = {
    startScreen: startScreen,
    gameShell: gameShell,
    topStrip: topStrip,
    tilesArea: tilesArea,
    plantBody: plantBody,
    statusChips: statusChips,
    eventBanner: eventBanner,
    envArea: envArea,
    actionsArea: actionsArea,
    investModalBody: investModalBody,
    journalBody: journalBody,
    shopArea: shopArea,
    warningsArea: warningsArea,
    financeArea: financeArea,
    footBar: footBar,
    eventModalBody: eventModalBody,
    harvestModalBody: harvestModalBody,
    resultScreen: resultScreen,
    historyBody: historyBody,
    helpBody: helpBody
  };
})();
