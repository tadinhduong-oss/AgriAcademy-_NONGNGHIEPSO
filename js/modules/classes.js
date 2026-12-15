/* =========================================================
   modules/classes.js – Danh sách và quản lý lớp học
   ========================================================= */
(function () {
  "use strict";

  var A = window.Agri;
  var C = window.AgriClasses;

  var state = {
    user: null,
    classes: [],
    teachers: [],
    query: "",
    status: "",
    teacher: "",
    sort: "recent",
    loaded: false,
    loading: false
  };

  document.addEventListener("agri:shell-ready", function (event) {
    if (document.body.dataset.page !== "classes") return;
    var user = event.detail.user;
    if (!user) return;
    init(user);
  });

  function init(user) {
    state.user = user;

    A.$("#class-search").addEventListener("input", function (event) {
      state.query = event.target.value.trim().toLowerCase();
      render();
    });
    A.$("#class-status").addEventListener("change", function (event) {
      state.status = event.target.value;
      render();
    });
    A.$("#class-sort").addEventListener("change", function (event) {
      state.sort = event.target.value;
      render();
    });
    A.$("#class-create").addEventListener("click", function () { openEditor(null); });

    if (user.role === "admin") {
      var teacherSelect = A.$("#class-teacher");
      teacherSelect.hidden = false;
      teacherSelect.addEventListener("change", function (event) {
        state.teacher = event.target.value;
        render();
      });
      C.teachers().then(function (teachers) {
        state.teachers = teachers;
        teacherSelect.innerHTML = '<option value="">Mọi giảng viên</option>' +
          teachers.map(function (t) {
            return '<option value="' + A.esc(t.id) + '">' + A.esc(t.name) + "</option>";
          }).join("");
      }).catch(function () { /* danh sách giảng viên không bắt buộc */ });
    }

    loadClasses();
  }

  function loadClasses() {
    if (state.loading) return Promise.resolve();
    state.loading = true;
    if (!state.loaded) renderSkeletons();
    A.$("#class-count").textContent = "Đang tải…";

    return C.list().then(function (classes) {
      state.classes = classes;
      state.loaded = true;
      state.loading = false;
      render();
    }).catch(function (err) {
      state.loading = false;
      state.classes = [];
      A.$("#class-count").textContent = "Không tải được";
      A.$("#class-grid").innerHTML =
        '<div class="state" style="grid-column:1/-1">' +
        '<div class="state__icon state__icon--error">!</div>' +
        "<h3>Không tải được danh sách lớp</h3>" +
        "<p>" + A.esc((err && err.message) || "Máy chủ trung tâm không phản hồi.") + "</p>" +
        '<button class="btn btn--ghost mt-1" type="button" id="class-retry">Thử lại</button></div>';
      var retry = A.$("#class-retry");
      if (retry) retry.addEventListener("click", loadClasses);
      A.$("#class-compare").innerHTML = '<div class="chart-empty">Không có dữ liệu.</div>';
    });
  }

  function renderSkeletons() {
    var card = '<div class="class-card"><div class="skeleton skeleton--line w-60"></div>' +
      '<div class="skeleton skeleton--line"></div><div class="skeleton skeleton--line w-80"></div></div>';
    A.$("#class-grid").innerHTML = card + card + card;
  }

  function filtered() {
    var rows = state.classes.slice();
    if (state.query) {
      rows = rows.filter(function (c) {
        return [c.name, c.code, c.subject, c.teacherName].join(" ").toLowerCase().indexOf(state.query) >= 0;
      });
    }
    if (state.status) rows = rows.filter(function (c) { return c.status === state.status; });
    if (state.teacher) rows = rows.filter(function (c) { return String(c.teacherId) === String(state.teacher); });

    return rows.sort(function (a, b) {
      if (state.sort === "name") return a.name.localeCompare(b.name, "vi");
      if (state.sort === "members") return b.memberCount - a.memberCount;
      if (state.sort === "score") return (b.avgScore == null ? -1 : b.avgScore) - (a.avgScore == null ? -1 : a.avgScore);
      if (state.sort === "completion") return b.completionRate - a.completionRate;
      return new Date(b.updatedAt || b.createdAt) - new Date(a.updatedAt || a.createdAt);
    });
  }

  function renderStats() {
    var active = state.classes.filter(function (c) { return c.status === "active"; });
    var members = state.classes.reduce(function (sum, c) { return sum + c.memberCount; }, 0);
    var scored = state.classes.filter(function (c) { return c.avgScore != null; });
    var avg = scored.length
      ? scored.reduce(function (sum, c) { return sum + c.avgScore; }, 0) / scored.length
      : null;
    var completion = state.classes.length
      ? state.classes.reduce(function (sum, c) { return sum + c.completionRate; }, 0) / state.classes.length
      : 0;

    A.$("#kpi-classes").textContent = active.length;
    A.$("#kpi-members").textContent = members;
    A.$("#kpi-avg").innerHTML = avg == null ? "—" : avg.toFixed(1) + " <small>/10</small>";
    A.$("#kpi-completion").innerHTML = Math.round(completion) + "<small>%</small>";
  }

  function statusBadge(cls) {
    return cls.status === "archived"
      ? A.badge("Đã lưu trữ", "muted")
      : A.badge("Đang hoạt động", "success");
  }

  function card(cls) {
    var avg = cls.avgScore == null ? "—" : Number(cls.avgScore).toFixed(1);
    var href = "class-detail.html?id=" + encodeURIComponent(cls.id);
    return '<article class="class-card' + (cls.status === "archived" ? " class-card--archived" : "") + '" data-class="' + A.esc(cls.id) + '">' +
      '<div class="class-card__top"><span class="class-card__code">' + A.esc(cls.code) + "</span>" + statusBadge(cls) + "</div>" +
      "<h3><a href=\"" + href + "\">" + A.esc(cls.name) + "</a></h3>" +
      '<div class="class-card__meta">' +
      '<span>Giảng viên: <b>' + A.esc(cls.teacherName || "Chưa phân công") + "</b></span>" +
      "<span>" + A.esc([cls.subject, cls.semester, cls.schoolYear].filter(Boolean).join(" · ") || "Chưa cập nhật học phần") + "</span>" +
      "</div>" +
      '<div class="class-card__stats">' +
      "<div><strong>" + cls.memberCount + "</strong><span>Sinh viên</span></div>" +
      "<div><strong>" + avg + "</strong><span>Điểm TB</span></div>" +
      "<div><strong>" + Math.round(cls.completionRate) + "%</strong><span>Hoàn thành</span></div>" +
      "</div>" +
      '<div class="class-card__foot"><a class="btn btn--ghost btn--sm" href="' + href + '">Mở lớp</a>' +
      '<div class="btn-row">' +
      '<button class="btn btn--ghost btn--sm" type="button" data-act="edit" data-id="' + A.esc(cls.id) + '">Sửa</button>' +
      '<button class="btn btn--ghost btn--sm" type="button" data-act="archive" data-id="' + A.esc(cls.id) + '">' +
      (cls.status === "archived" ? "Mở lại" : "Lưu trữ") + "</button>" +
      (state.user.role === "admin"
        ? '<button class="btn btn--danger btn--sm" type="button" data-act="delete" data-id="' + A.esc(cls.id) + '">Xóa</button>'
        : "") +
      "</div></div></article>";
  }

  function render() {
    renderStats();
    var rows = filtered();
    A.$("#class-count").textContent = rows.length + " / " + state.classes.length + " lớp";
    var grid = A.$("#class-grid");

    if (!rows.length) {
      grid.innerHTML = A.emptyState({
        icon: "🏫",
        title: state.classes.length ? "Không có lớp phù hợp" : "Chưa có lớp học",
        text: state.classes.length
          ? "Thử đổi từ khóa tìm kiếm hoặc bộ lọc trạng thái."
          : "Tạo lớp đầu tiên để bắt đầu quản lý sinh viên, bài tập và phân tích học tập.",
        action: state.classes.length ? "" :
          '<button class="btn btn--primary mt-1" type="button" id="class-create-empty">+ Tạo lớp học</button>'
      });
      var emptyBtn = A.$("#class-create-empty");
      if (emptyBtn) emptyBtn.addEventListener("click", function () { openEditor(null); });
    } else {
      grid.innerHTML = rows.map(card).join("");
      grid.onclick = function (event) {
        var btn = event.target.closest("[data-act]");
        if (!btn) return;
        var id = btn.getAttribute("data-id");
        if (btn.getAttribute("data-act") === "edit") openEditor(id);
        if (btn.getAttribute("data-act") === "archive") toggleArchive(id);
        if (btn.getAttribute("data-act") === "delete") removeClass(id);
      };
    }

    renderCompare();
  }

  function renderCompare() {
    var host = A.$("#class-compare");
    var legend = A.$("#class-compare-legend");
    var rows = state.classes.filter(function (c) { return c.status === "active"; });
    if (!rows.length) {
      host.innerHTML = '<div class="chart-empty">Chưa có lớp đang hoạt động.</div>';
      legend.innerHTML = "";
      return;
    }
    var items = rows.sort(function (a, b) { return (b.avgScore == null ? -1 : b.avgScore) - (a.avgScore == null ? -1 : a.avgScore); })
      .map(function (c) {
        return {
          label: c.code,
          name: c.name,
          code: c.code,
          value: c.avgScore,
          id: c.id
        };
      });
    window.AgriCharts.bar(host, items, {
      max: 10,
      height: 260,
      title: "Điểm trung bình theo lớp",
      valueLabel: "Điểm trung bình",
      format: function (v) { return Number(v).toFixed(1); },
      emptyText: "Chưa có điểm đã chấm.",
      onClick: function (index) {
        var item = items[index];
        if (item) location.href = "class-detail.html?id=" + encodeURIComponent(item.id);
      }
    });
    legend.innerHTML = window.AgriCharts.legend([
      { color: "var(--green-500)", label: "Điểm trung bình các bài đã chấm (thang 10) · nhấp cột để mở lớp" }
    ]);
  }

  function openEditor(id) {
    var cls = id ? state.classes.find(function (c) { return String(c.id) === String(id); }) : null;
    var isAdmin = state.user.role === "admin";
    var teacherOptions = state.teachers.map(function (t) {
      return '<option value="' + A.esc(t.id) + '"' + (cls && cls.teacherId === t.id ? " selected" : "") + ">" +
        A.esc(t.name) + "</option>";
    }).join("");

    var body =
      '<form id="class-form" novalidate>' +
      '<div class="form-grid">' +
      '<div class="field"><label for="cf-code">Mã lớp <span class="req">*</span></label>' +
      '<input class="input" id="cf-code" name="code" maxlength="24" placeholder="VD: NN-K67A" value="' + A.esc(cls ? cls.code : "") + '">' +
      '<span class="field__error"></span></div>' +
      '<div class="field"><label for="cf-name">Tên lớp <span class="req">*</span></label>' +
      '<input class="input" id="cf-name" name="name" maxlength="80" placeholder="VD: Nông nghiệp K67A" value="' + A.esc(cls ? cls.name : "") + '">' +
      '<span class="field__error"></span></div>' +
      '<div class="field"><label for="cf-subject">Học phần</label>' +
      '<input class="input" id="cf-subject" name="subject" maxlength="100" placeholder="VD: Nông nghiệp đại cương" value="' + A.esc(cls ? cls.subject : "") + '"></div>' +
      (isAdmin
        ? '<div class="field"><label for="cf-teacher">Giảng viên phụ trách</label><select class="select" id="cf-teacher" name="teacherId">' +
          '<option value="">Chưa phân công</option>' + teacherOptions + "</select></div>"
        : "") +
      '<div class="field"><label for="cf-semester">Học kỳ</label>' +
      '<input class="input" id="cf-semester" name="semester" maxlength="40" placeholder="VD: Học kỳ 2" value="' + A.esc(cls ? cls.semester : "") + '"></div>' +
      '<div class="field"><label for="cf-year">Năm học</label>' +
      '<input class="input" id="cf-year" name="schoolYear" maxlength="30" placeholder="VD: 2025–2026" value="' + A.esc(cls ? cls.schoolYear : "") + '"></div>' +
      '<div class="field"><label for="cf-status">Trạng thái</label><select class="select" id="cf-status" name="status">' +
      '<option value="active"' + (!cls || cls.status === "active" ? " selected" : "") + ">Đang hoạt động</option>" +
      '<option value="archived"' + (cls && cls.status === "archived" ? " selected" : "") + ">Đã lưu trữ</option></select></div>" +
      "</div>" +
      '<div class="field mt-1"><label for="cf-desc">Mô tả</label>' +
      '<textarea class="textarea" id="cf-desc" name="description" maxlength="600" rows="3" placeholder="Mục tiêu, ghi chú của lớp…">' + A.esc(cls ? cls.description : "") + "</textarea>" +
      '<span class="field__hint">Tối đa 600 ký tự.</span></div>' +
      '<label class="check mt-1"><input type="checkbox" name="showLeaderboard"' + (cls && cls.showLeaderboard ? " checked" : "") + '>' +
      "<span>Cho phép sinh viên xem bảng xếp hạng của lớp</span></label>" +
      "</form>";

    var modal = A.openModal({
      title: cls ? "Chỉnh sửa lớp học" : "Tạo lớp học mới",
      body: body,
      wide: true,
      actions:
        '<button class="btn btn--ghost" type="button" data-act="cancel">Hủy</button>' +
        '<button class="btn btn--primary" type="button" data-act="save">' + (cls ? "Lưu thay đổi" : "Tạo lớp") + "</button>"
    });

    modal.querySelector('[data-act="cancel"]').addEventListener("click", A.closeModal);
    modal.querySelector('[data-act="save"]').addEventListener("click", function () {
      var form = A.$("#class-form", modal);
      A.clearErrors(form);
      var values = A.formValues(form);
      var payload = {
        code: values.code,
        name: values.name,
        subject: values.subject,
        semester: values.semester,
        schoolYear: values.schoolYear,
        description: values.description,
        status: values.status,
        showLeaderboard: values.showLeaderboard
      };
      if (isAdmin) payload.teacherId = values.teacherId;

      var btn = modal.querySelector('[data-act="save"]');
      btn.disabled = true;
      btn.textContent = "Đang lưu…";

      (cls ? C.update(cls.id, payload) : C.create(payload)).then(function () {
        A.closeModal();
        A.toast("success", cls ? "Đã cập nhật lớp" : "Đã tạo lớp học", cls ? cls.name : payload.name);
        loadClasses();
      }).catch(function (err) {
        btn.disabled = false;
        btn.textContent = cls ? "Lưu thay đổi" : "Tạo lớp";
        if (err.fields) {
          Object.keys(err.fields).forEach(function (key) {
            var input = form.querySelector('[name="' + key + '"]');
            if (input) A.setFieldError(input, err.fields[key]);
          });
        }
        A.toast("error", "Không lưu được lớp", err.message);
      });
    });
  }

  function toggleArchive(id) {
    var cls = state.classes.find(function (c) { return String(c.id) === String(id); });
    if (!cls) return;
    var reopening = cls.status === "archived";
    A.confirm({
      title: reopening ? "Mở lại lớp học?" : "Lưu trữ lớp học?",
      message: reopening
        ? "Lớp sẽ trở lại trạng thái hoạt động và hiển thị trong danh sách chính."
        : "Lớp sẽ chuyển sang trạng thái lưu trữ. Dữ liệu điểm và thành viên vẫn được giữ nguyên.",
      confirmText: reopening ? "Mở lại" : "Lưu trữ"
    }).then(function (ok) {
      if (!ok) return;
      C.update(cls.id, { status: reopening ? "active" : "archived" }).then(function () {
        A.toast("success", reopening ? "Đã mở lại lớp" : "Đã lưu trữ lớp", cls.name);
        loadClasses();
      }).catch(function (err) {
        A.toast("error", "Không đổi được trạng thái", err.message);
      });
    });
  }

  function removeClass(id) {
    var cls = state.classes.find(function (c) { return String(c.id) === String(id); });
    if (!cls) return;
    A.confirm({
      title: "Xóa lớp học?",
      message: "Xóa vĩnh viễn lớp \"" + cls.name + "\" cùng bài tập, bài nộp và nhận xét. Tài khoản sinh viên vẫn được giữ. Hành động này không thể hoàn tác.",
      confirmText: "Xóa lớp",
      danger: true
    }).then(function (ok) {
      if (!ok) return;
      C.remove(cls.id).then(function () {
        A.toast("success", "Đã xóa lớp", cls.name);
        loadClasses();
      }).catch(function (err) {
        A.toast("error", "Không xóa được lớp", err.message);
      });
    });
  }
})();
