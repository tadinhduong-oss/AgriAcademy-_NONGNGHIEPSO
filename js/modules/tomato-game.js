/* =========================================================
   tomato-game.js – Bộ điều khiển "Vườn ảo – Một vụ cà chua"
   Nối engine (VA.Sim), lưu trữ (VA.Save), giao diện (VA.UI)
   và các tương tác người dùng. Một listener ủy quyền duy nhất,
   không tạo timer riêng, an toàn khi chơi lại nhiều vụ.
   ========================================================= */
(function () {
  "use strict";

  var VA = window.VuonAo;
  if (!VA || !VA.UI || !VA.Sim || !VA.Save) return;

  var Sim = VA.Sim, UI = VA.UI, Save = VA.Save;
  var Agri = window.Agri || {};

  var state = null;
  var skeletonMounted = false;
  var currentVisualIdx = -1;
  var shownPendingKey = null;
  var bound = false;

  function $(id) { return document.getElementById(id); }
  function root() { return $("va-app"); }

  function toastType(tone) {
    if (tone === "ok" || tone === "success") return "success";
    if (tone === "warn" || tone === "warning") return "warn";
    if (tone === "danger" || tone === "error") return "error";
    return "info";
  }
  function notify(tone, title, message) {
    if (Agri.toast) Agri.toast(toastType(tone), title, message || "", 5200);
  }
  function actionLabel(id) {
    for (var i = 0; i < VA.ACTIONS.length; i++) if (VA.ACTIONS[i].id === id) return VA.ACTIONS[i].label;
    return "Hành động";
  }
  function scrollTop() {
    try { window.scrollTo({ top: 0, behavior: "smooth" }); } catch (e) { window.scrollTo(0, 0); }
  }

  /* ---------- Lưu & vòng đời ---------- */

  function save() {
    if (state && !Save.saveCurrent(state)) notify("warn","Không lưu được","Kiểm tra dung lượng trình duyệt trước khi thoát.");
  }

  function ensureRecorded() {
    if (state && state.status === "ended" && state.result && !state.result.recorded) {
      if (!Save.recordResult(state, state.result)) notify("warn","Chưa lưu được kết quả","Kiểm tra dung lượng trình duyệt trước khi thoát.");
    } else if (state) {
      save();
    }
  }

  function pendingKey() {
    return state && state.events && state.events.pending ? state.day + ":" + state.events.pending.id : null;
  }

  function afterChange() {
    if (!state) { render(); return; }
    if (state.status !== "active") {
      ensureRecorded();
      render();
      return;
    }
    save();
    render();
    applyPendingEventIfNew();
  }

  /* ---------- Dựng & làm mới giao diện ---------- */

  function refreshGame() {
    if (!state || state.status !== "active") return;
    var top = $("va-top");
    if (!top) { mountGame(); }
    $("va-top").innerHTML = UI.topStrip(state);
    $("va-tiles").innerHTML = UI.tilesArea(state);

    var vis = Sim.visual(state);
    var idx = Sim.visualIndex(state);
    var img = $("va-plant-img");
    if (img && idx !== currentVisualIdx) {
      if (img.tagName === "VIDEO") {
        img.muted = true;
        img.setAttribute("aria-label", vis.alt);
        img.onerror = function () {
          var fallback = document.createElement("img");
          fallback.id = img.id;
          fallback.className = img.className;
          fallback.src = VA.ASSET_BASE + vis.file;
          fallback.alt = vis.alt;
          fallback.dataset.stage = String(idx);
          img.replaceWith(fallback);
        };
        img.src = VA.ASSET_BASE + vis.file.replace(/\.gif$/, ".mp4");
      } else {
      img.setAttribute("src", VA.ASSET_BASE + vis.file);
      img.setAttribute("alt", vis.alt);
      }
      img.setAttribute("data-stage", String(idx));
      currentVisualIdx = idx;
    }

    var healthTone = state.health >= 70 ? "success" : state.health >= 45 ? "warning" : "danger";
    $("va-plant-badges").innerHTML =
      '<span class="va-plant__badge va-plant__badge--stage">' + Agri.esc("Giai đoạn " + (state.phase + 1) + "/" + VA.PHASES.length) + "</span>" +
      '<span class="va-plant__badge va-plant__badge--health badge badge--' + healthTone + '">' +
      Agri.esc("Sức khỏe " + Math.round(state.health) + "%") + "</span>";
    $("va-plant-ribbon").innerHTML = UI.statusChips(state);
    $("va-plant-body").innerHTML = UI.plantBody(state) + VA.Field.panel(state);
    VA.Field.paint(state,img);
    $("va-event-banner").innerHTML = UI.eventBanner(state);
    $("va-env").innerHTML = UI.envArea(state);
    $("va-actions").innerHTML = UI.actionsArea(state);
    $("va-warnings").innerHTML = UI.warningsArea(state);
    $("va-info").innerHTML = UI.financeArea(state);
    $("va-footbar").innerHTML = UI.footBar(state);
  }

  function mountGame() {
    root().innerHTML = UI.gameShell();
    skeletonMounted = true;
    currentVisualIdx = -1;
  }

  function render() {
    if (!root()) return;
    if (!state) {
      if (Agri.closeModal) Agri.closeModal();
      skeletonMounted = false;
      currentVisualIdx = -1;
      shownPendingKey = null;
      root().innerHTML = UI.startScreen({ stats: Save.getStats(), achievements: Save.getAchievements() });
      return;
    }
    if (state.status !== "active") {
      if (Agri.closeModal) Agri.closeModal();
      skeletonMounted = false;
      currentVisualIdx = -1;
      root().innerHTML = UI.resultScreen(state);
      return;
    }
    if (!skeletonMounted || !$("va-plant-img")) mountGame();
    refreshGame();
  }

  /* ---------- Sự kiện ---------- */

  function applyPendingEventIfNew() {
    var key = pendingKey();
    if (!key || key === shownPendingKey) return;
    openEventModal();
  }

  function openEventModal() {
    if (!state || !state.events.pending) return;
    var ev = VA.getEvent(state.events.pending.id);
    if (!ev) { state.events.pending = null; save(); return; }
    shownPendingKey = pendingKey();
    var modal = Agri.openModal({
      title: "Sự kiện ngày " + state.day,
      body: UI.eventModalBody(state, ev),
      wide: true
    });
    if (!modal) return;
    modal.addEventListener("click", function (event) {
      var btn = event.target.closest ? event.target.closest("[data-choice]") : null;
      if (!btn || btn.disabled) return;
      if (modal.getAttribute("data-locked") === "1") return;
      modal.setAttribute("data-locked", "1");
      var cid = btn.getAttribute("data-choice");
      var res = Sim.applyEventChoice(state, cid);
      if (!res.ok) {
        modal.removeAttribute("data-locked");
        notify("warn", ev.title, res.message || res.text || "Không thể chọn phương án này.");
        return;
      }
      Agri.closeModal();
      notify(res.tone || "info", ev.title, res.text || "");
      afterChange();
    });
  }

  function openHarvestModal() {
    if (!state || state.events.pending) { if (state && state.events.pending) openEventModal(); return; }
    var info = Sim.describeAction(state, "harvest");
    if (info.disabled) { notify("warn", "Chưa thể thu hoạch", info.reason); return; }
    var modal = Agri.openModal({
      title: "Xác nhận thu hoạch",
      body: UI.harvestModalBody(state),
      wide: true,
      actions:
        '<button type="button" class="btn btn--ghost" data-act="cancel-harvest">Chưa vội – ở lại chăm tiếp</button>' +
        '<button type="button" class="btn btn--primary" data-act="confirm-harvest">Thu hoạch ngay</button>'
    });
    if (!modal) return;
    var cancelBtn = modal.querySelector('[data-act="cancel-harvest"]');
    var okBtn = modal.querySelector('[data-act="confirm-harvest"]');
    if (cancelBtn) cancelBtn.addEventListener("click", function () { Agri.closeModal(); });
    if (okBtn) okBtn.addEventListener("click", function () {
      Agri.closeModal();
      var res = Sim.applyAction(state, "harvest");
      if (!res.ok) { notify(res.tone || "warn", "Chưa thể thu hoạch", res.message); render(); return; }
      afterChange();
      scrollTop();
    });
  }

  function openAdvanceConfirm() {
    if (!state || state.events.pending) { openEventModal(); return; }
    if (state.day < VA.MAX_DAY) { doAdvance(); return; }
    var can = Sim.canHarvest(state);
    var message;
    if (can) {
      message = "Hôm nay là ngày " + VA.MAX_DAY + " — ngày cuối của vụ. Quả đang chín " +
        VA.util.round1(state.plant.ripeness) + "%. Khi kết thúc, hệ thống sẽ thu hoạch đúng hạn theo độ chín hiện tại và tổng kết vụ mùa.";
    } else {
      message = "Hôm nay là ngày " + VA.MAX_DAY + " — ngày cuối của vụ, nhưng quả chưa đủ điều kiện thu hoạch (" +
        (state.phase === 5 ? "độ chín " + VA.util.round1(state.plant.ripeness) + "% dưới ngưỡng 60%" : "cây đang ở " + VA.PHASES[state.phase].name.toLowerCase()) +
        "). Nếu kết thúc hôm nay, vụ mùa sẽ tổng kết trung thực theo hiện trạng và bạn không thể chăm tiếp.";
    }
    Agri.confirm({
      title: "Kết thúc vụ mùa?",
      message: message,
      confirmText: "Kết thúc vụ",
      cancelText: "Quay lại chăm cây",
      danger: true
    }).then(function (ok) { if (ok) doAdvance(); });
  }

  function doAdvance() {
    if (!state || state.events.pending) { openEventModal(); return; }
    var res = Sim.advanceDay(state);
    if (!res || !res.ok) {
      if (res && res.needsEvent) { render(); openEventModal(); }
      else notify(res && res.tone ? res.tone : "warn", "Chưa thể qua ngày", (res && res.message) || "Hãy thử lại.");
      return;
    }
    if (state.status !== "active") {
      afterChange();
      scrollTop();
      return;
    }
    afterChange();
  }

  function openHistoryModal() {
    var modal = Agri.openModal({
      title: "Lịch sử vụ mùa",
      body: UI.historyBody(Save.getHistory()) +
        '<p class="small muted va-history-note">Thống kê tổng: ' + Save.getStats().seasons + " vụ · " + Save.getStats().harvests +
        " vụ thu hoạch · lãi cao nhất " + VA.util.fmtMoney(Save.getStats().bestProfit) + ".</p>",
      wide: true,
      actions: '<button type="button" class="btn btn--ghost" data-act="close-modal">Đóng</button>'
    });
    if (modal) {
      var b = modal.querySelector('[data-act="close-modal"]');
      if (b) b.addEventListener("click", function () { Agri.closeModal(); });
    }
  }

  function openHelpModal() {
    var modal = Agri.openModal({
      title: "Hướng dẫn & công thức mô phỏng",
      body: UI.helpBody(),
      wide: true,
      actions: '<button type="button" class="btn btn--ghost" data-act="close-modal">Đã rõ</button>'
    });
    if (modal) {
      var b = modal.querySelector('[data-act="close-modal"]');
      if (b) b.addEventListener("click", function () { Agri.closeModal(); });
    }
  }

  function openJournalModal() {
    if (!state) return;
    var modal = Agri.openModal({
      title: "📒 Nhật ký vụ mùa",
      body: UI.journalBody(state),
      wide: true,
      actions: '<button type="button" class="btn btn--ghost" data-act="close-modal">Đóng sổ</button>'
    });
    if (!modal) return;
    modal.addEventListener("click", function (event) {
      var t = event.target;
      if (!t || !t.closest) return;
      var openBtn = t.closest("[data-note-open]");
      if (openBtn) {
        var note = openBtn.closest(".va-note");
        if (note) {
          note.classList.add("is-open");
          openBtn.setAttribute("aria-expanded", "true");
        }
        return;
      }
      var tab = t.closest("[data-info-tab]");
      if (tab) {
        var box = tab.closest(".va-note");
        if (!box) return;
        var key = tab.getAttribute("data-info-tab");
        var tabs = box.querySelectorAll("[data-info-tab]");
        var panes = box.querySelectorAll("[data-info-pane]");
        var i;
        for (i = 0; i < tabs.length; i++) tabs[i].classList.toggle("is-active", tabs[i].getAttribute("data-info-tab") === key);
        for (i = 0; i < panes.length; i++) panes[i].hidden = panes[i].getAttribute("data-info-pane") !== key;
        return;
      }
      if (t.closest('[data-act="close-modal"]')) Agri.closeModal();
    });
  }

  function openShopModal() {
    if (!state) return;
    var modal = Agri.openModal({
      title: "🧺 Kho vật tư",
      body: UI.shopArea(state),
      wide: true,
      actions: '<button type="button" class="btn btn--ghost" data-act="close-modal">Đóng</button>'
    });
    if (!modal) return;
    modal.addEventListener("click", function (event) {
      var t = event.target;
      if (!t || !t.closest) return;
      if (t.closest('[data-act="close-modal"]')) { Agri.closeModal(); return; }
      var buyBtn = t.closest("[data-buy]");
      if (!buyBtn || buyBtn.disabled) return;
      if (!state || state.status !== "active") return;
      var id = buyBtn.getAttribute("data-buy");
      var res = Sim.buySupply(state, id);
      var p = VA.PRICES[id];
      notify(res.ok ? "ok" : "warn", res.ok ? "Đã mua" : "Chưa mua được", res.message || (p ? p.label : ""));
      if (res.ok) {
        save();
        refreshGame();
        var bodyEl = modal.querySelector(".modal__body");
        if (bodyEl) bodyEl.innerHTML = UI.shopArea(state);
      }
    });
  }

  function openInvestModal() {
    if (!state) return;
    var modal = Agri.openModal({
      title: "🏗️ Đầu tư dài hạn",
      body: UI.investModalBody(state),
      wide: true,
      actions: '<button type="button" class="btn btn--ghost" data-act="close-modal">Đóng</button>'
    });
    if (!modal) return;
    modal.addEventListener("click", function (event) {
      var t = event.target;
      if (!t || !t.closest) return;
      if (t.closest('[data-act="close-modal"]')) { Agri.closeModal(); return; }
      var actBtn = t.closest("[data-action]");
      if (!actBtn || actBtn.disabled) return;
      if (!state || state.status !== "active") return;
      if (state.events.pending) { Agri.closeModal(); openEventModal(); return; }
      var aid = actBtn.getAttribute("data-action");
      var r = Sim.applyAction(state, aid);
      notify(r.ok ? (r.tone || "ok") : (r.tone || "warn"), actionLabel(aid), r.message || "");
      if (r.ok) {
        afterChange();
        if (state && state.status === "active") {
          var bodyEl = modal.querySelector(".modal__body");
          if (bodyEl) bodyEl.innerHTML = UI.investModalBody(state);
        } else {
          Agri.closeModal();
        }
      } else {
        refreshGame();
        var bodyEl2 = modal.querySelector(".modal__body");
        if (bodyEl2 && state) bodyEl2.innerHTML = UI.investModalBody(state);
      }
    });
  }

  function startSeason(soilType) {
    if (!VA.SOILS[soilType]) return;
    state = Sim.createSeason({ soilType: soilType });
    save();
    skeletonMounted = false;
    currentVisualIdx = -1;
    shownPendingKey = null;
    render();
    notify("success", "Đã gieo hạt!", "Vụ cà chua trên " + VA.SOILS[soilType].name.toLowerCase() + " bắt đầu. Ngày 1/" + VA.MAX_DAY + " — hãy chăm cây thật tốt nhé.");
    scrollTop();
  }

  function abandonSeason() {
    Agri.confirm({
      title: "Bỏ vụ đang chơi?",
      message: "Tiến trình vụ hiện tại sẽ bị xóa và bạn quay về màn hình chọn đất. Lịch sử các vụ đã hoàn thành vẫn được giữ nguyên.",
      confirmText: "Bỏ vụ & chọn đất khác",
      cancelText: "Ở lại chăm cây",
      danger: true
    }).then(function (ok) {
      if (!ok) return;
      Save.clearCurrent();
      state = null;
      render();
      scrollTop();
    });
  }

  function onRootClick(event) {
    var t = event.target;
    if (!t || !t.closest) return;

    var field = t.closest("[data-field]");
    if (field && state && state.status === "active" && !state.events.pending) {
      VA.Field.open(state,afterChange);
      return;
    }
    var soilBtn = t.closest("[data-start-soil]");
    if (soilBtn) { startSeason(soilBtn.getAttribute("data-start-soil")); return; }

    var noteOpen = t.closest("[data-note-open]");
    if (noteOpen) {
      var note = noteOpen.closest(".va-note");
      if (note) {
        note.classList.add("is-open");
        noteOpen.setAttribute("aria-expanded", "true");
      }
      return;
    }
    var noteClose = t.closest("[data-note-close]");
    if (noteClose) {
      var noteBox = noteClose.closest(".va-note");
      if (noteBox) {
        noteBox.classList.remove("is-open");
        var cover = noteBox.querySelector("[data-note-open]");
        if (cover) cover.setAttribute("aria-expanded", "false");
      }
      return;
    }

    var actBtn = t.closest("[data-action]");
    if (actBtn) {
      if (!state || state.status !== "active") return;
      var aid = actBtn.getAttribute("data-action");
      if (state.events.pending) { openEventModal(); return; }
      if (aid === "harvest") { openHarvestModal(); return; }
      var r = Sim.applyAction(state, aid);
      notify(r.ok ? (r.tone || "ok") : (r.tone || "warn"), actionLabel(aid), r.message || "");
      if (r.ok) afterChange();
      else refreshGame();
      return;
    }

    var ctlBtn = t.closest("[data-act]");
    if (ctlBtn) {
      var cmd = ctlBtn.getAttribute("data-act");
      if (cmd === "skip3" || cmd === "skipEvent") {
        if (!state || state.status !== "active" || state.events.pending) return;
        var summary = VA.Field.skip(state,cmd === "skip3" ? 3 : VA.MAX_DAY);
        afterChange();
        if (!state.events.pending) notify("info","Đã đi " + summary.days + " ngày",summary.reason);
        return;
      }
      if (cmd === "advance") { openAdvanceConfirm(); }
      else if (cmd === "open-event") { openEventModal(); }
      else if (cmd === "abandon") { abandonSeason(); }
      else if (cmd === "new-season") { Save.clearCurrent(); state = null; render(); scrollTop(); }
      else if (cmd === "open-history") { openHistoryModal(); }
      else if (cmd === "open-journal") { openJournalModal(); }
      else if (cmd === "open-shop") { openShopModal(); }
      else if (cmd === "open-invest") { openInvestModal(); }
      else if (cmd === "close-modal") { Agri.closeModal(); }
    }
  }

  function init() {
    if (bound) return;
    var r = root();
    if (!r) return;
    bound = true;
    r.addEventListener("click", onRootClick);

    var hist = $("va-history-btn");
    if (hist) hist.addEventListener("click", openHistoryModal);
    var help = $("va-help-btn");
    if (help) help.addEventListener("click", openHelpModal);

    state = Save.loadCurrent();
    if (state && state.status === "ended" && state.result && !state.result.recorded) {
      if (!Save.recordResult(state, state.result)) notify("warn","Chưa lưu được kết quả","Kiểm tra dung lượng trình duyệt trước khi thoát.");
    }
    if (state && state.status === "active") {
      startView();
    } else {
      render();
    }
  }

  function startView() {
    skeletonMounted = false;
    currentVisualIdx = -1;
    shownPendingKey = null;
    render();
    if (state && state.status === "active" && state.events.pending) {
      shownPendingKey = null;
      openEventModal();
    }
  }

  document.addEventListener("agri:shell-ready", function () {
    if (document.body.dataset.page !== "vuon-ao") return;
    init();
  });
})();
