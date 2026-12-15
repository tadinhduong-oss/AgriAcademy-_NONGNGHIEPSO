/* =========================================================
   modules/class-detail.js – Tổng quan, thành viên, bài tập
   ========================================================= */
(function () {
  "use strict";

  var A = window.Agri;
  var C = window.AgriClasses;
  var Charts = window.AgriCharts;

  var state = {
    user: null,
    classId: null,
    cls: null,
    analytics: null,
    assignments: [],
    classes: [],
    filters: { assignment: "", from: "", to: "" },
    sort: "score",
    memberQuery: "",
    analyticsLoading: false
  };

  var BAND_COLORS = ["#2e7d32", "#7cb342", "#d69e2e", "#c53030"];
  var BUCKET_COLORS = ["#c53030", "#d69e2e", "#e3b341", "#7cb342", "#2e7d32"];

  document.addEventListener("agri:shell-ready", function (event) {
    if (document.body.dataset.page !== "class-detail") return;
    var user = event.detail.user;
    if (!user) return;
    init(user);
  });

  function init(user) {
    state.user = user;
    var params = new URLSearchParams(location.search);
    state.classId = params.get("id");
    if (!state.classId) {
      showError("Thiếu mã lớp học trong đường dẫn.");
      return;
    }

    A.bindTabs(document);

    A.$("#analytics-assignment").addEventListener("change", function (event) {
      state.filters.assignment = event.target.value;
      loadAnalytics();
    });
    A.$("#analytics-from").addEventListener("change", function (event) {
      state.filters.from = event.target.value;
      loadAnalytics();
    });
    A.$("#analytics-to").addEventListener("change", function (event) {
      state.filters.to = event.target.value;
      loadAnalytics();
    });
    A.$("#analytics-reset").addEventListener("click", function () {
      state.filters = { assignment: "", from: "", to: "" };
      A.$("#analytics-assignment").value = "";
      A.$("#analytics-from").value = "";
      A.$("#analytics-to").value = "";
      loadAnalytics();
    });
    A.$("#analytics-sort").addEventListener("change", function (event) {
      state.sort = event.target.value;
      A.$("#rank-sort").value = state.sort;
      loadAnalytics();
    });
    A.$("#rank-sort").addEventListener("change", function (event) {
      state.sort = event.target.value;
      A.$("#analytics-sort").value = state.sort;
      loadAnalytics();
    });

    A.$("#member-search").addEventListener("input", function (event) {
      state.memberQuery = event.target.value.trim().toLowerCase();
      renderMembers();
    });
    A.$("#member-add").addEventListener("click", openAddMember);
    A.$("#member-import").addEventListener("click", openImport);
    A.$("#member-export").addEventListener("click", function () {
      C.exportMembers(state.classId, state.cls && state.cls.code).catch(function (err) {
        A.toast("error", "Không xuất được tệp", err.message);
      });
    });
    A.$("#class-report").addEventListener("click", function () {
      C.exportReport(state.classId, state.cls && state.cls.code).catch(function (err) {
        A.toast("error", "Không xuất được báo cáo", err.message);
      });
    });

    A.$("#assignment-add").addEventListener("click", function () { openAssignmentEditor(null); });
    A.$("#detail-add-assignment").addEventListener("click", function () { openAssignmentEditor(null); });
    A.$("#assignment-list").addEventListener("click", function (event) {
      var btn = event.target.closest("[data-act]");
      if (!btn) return;
      var id = btn.getAttribute("data-id");
      if (btn.getAttribute("data-act") === "grade") openGrading(id);
      if (btn.getAttribute("data-act") === "edit") openAssignmentEditor(id);
      if (btn.getAttribute("data-act") === "delete") deleteAssignment(id);
    });

    loadAll();
  }

  function loadAll() {
    Promise.all([
      C.get(state.classId),
      C.analytics(state.classId, filterParams()),
      C.assignments(state.classId),
      C.list().catch(function () { return []; })
    ]).then(function (results) {
      state.cls = results[0];
      state.analytics = results[1];
      state.assignments = results[2];
      state.classes = results[3] || [];
      A.$("#detail-loading").hidden = true;
      A.$("#detail-content").hidden = false;
      renderHead();
      renderAnalytics();
      renderAssignments();
    }).catch(function (err) {
      showError((err && err.message) || "Không tải được lớp học.");
    });
  }

  function filterParams() {
    return {
      assignment: state.filters.assignment,
      from: state.filters.from,
      to: state.filters.to,
      sort: state.sort
    };
  }

  function showError(message) {
    A.$("#detail-loading").hidden = true;
    var host = A.$("#detail-error");
    host.hidden = false;
    host.innerHTML = A.emptyState({
      icon: "!",
      title: "Không mở được lớp học",
      text: message,
      action: '<a class="btn btn--primary mt-1" href="classes.html">← Về danh sách lớp</a>'
    });
  }

  function renderHead() {
    var cls = state.cls;
    document.title = cls.name + " · AgriAcademy";
    A.$("#crumb-class").textContent = cls.name;
    A.$("#detail-code").textContent = cls.code;
    A.$("#detail-title").textContent = cls.name;
    A.$("#detail-sub").textContent = cls.description || "Chưa có mô tả cho lớp học này.";

    var items = [
      "Giảng viên: <b>" + A.esc(cls.teacherName || "Chưa phân công") + "</b>",
      cls.subject ? "Học phần: <b>" + A.esc(cls.subject) + "</b>" : "",
      cls.semester || cls.schoolYear
        ? "Thời gian: <b>" + A.esc([cls.semester, cls.schoolYear].filter(Boolean).join(" · ")) + "</b>"
        : "",
      "Thành viên: <b>" + cls.memberCount + "</b>",
      "Bài tập: <b>" + cls.assignmentCount + "</b>",
      cls.status === "archived" ? A.badge("Đã lưu trữ", "muted") : A.badge("Đang hoạt động", "success")
    ];
    A.$("#detail-meta").innerHTML = items.filter(Boolean).join("");

    var select = A.$("#analytics-assignment");
    var current = state.filters.assignment;
    select.innerHTML = '<option value="">Tất cả bài tập</option>' + state.assignments.map(function (a) {
      return '<option value="' + A.esc(a.id) + '"' + (String(a.id) === String(current) ? " selected" : "") + ">" +
        A.esc(a.title) + "</option>";
    }).join("");

    A.$("#tab-member-count").textContent = "(" + cls.memberCount + ")";
    A.$("#tab-assignment-count").textContent = "(" + cls.assignmentCount + ")";
  }

  function loadAnalytics() {
    if (state.analyticsLoading) return;
    state.analyticsLoading = true;
    A.$("#analytics-note").textContent = "Đang cập nhật…";

    C.analytics(state.classId, filterParams()).then(function (analytics) {
      state.analyticsLoading = false;
      state.analytics = analytics;
      renderAnalytics();
      A.$("#tab-member-count").textContent = "(" + analytics.class.memberCount + ")";
    }).catch(function (err) {
      state.analyticsLoading = false;
      A.$("#analytics-note").textContent = "Không cập nhật được";
      A.toast("error", "Không tải được phân tích", err.message);
    });
  }

  function fmtScore(value) {
    return value == null ? "—" : Number(value).toFixed(1);
  }

  function profileHref(userId) {
    return "student-profile.html?id=" + encodeURIComponent(userId) + "&classId=" + encodeURIComponent(state.classId);
  }

  function renderAnalytics() {
    var analytics = state.analytics;
    if (!analytics) return;
    var stats = analytics.stats;

    A.$("#kpi-students").textContent = stats.totalStudents;
    A.$("#kpi-avg").innerHTML = stats.avgScore == null ? "—" : Number(stats.avgScore).toFixed(1) + " <small>/10</small>";
    A.$("#kpi-completion").innerHTML = Math.round(stats.avgCompletion) + "<small>%</small>";
    A.$("#kpi-incomplete").textContent = stats.incompleteStudents;
    A.$("#kpi-below").textContent = stats.belowAverage;
    A.$("#kpi-assignments").textContent = stats.assignmentCount;
    A.$("#kpi-pending-hint").textContent = stats.pendingCount
      ? stats.pendingCount + " bài chờ chấm · " + stats.lateCount + " lượt trễ"
      : stats.lateCount + " lượt nộp trễ";
    A.$("#analytics-note").textContent = stats.totalStudents + " sinh viên · " + stats.assignmentCount + " bài tập";

    var students = analytics.students.slice();
    var scoreItems = students.slice().sort(function (a, b) {
      return (b.avgScore == null ? -1 : b.avgScore) - (a.avgScore == null ? -1 : a.avgScore);
    }).map(function (s) {
      return { label: s.studentCode || s.name, name: s.name, code: s.studentCode, value: s.avgScore, id: s.userId };
    });

    var completionItems = students.slice().sort(function (a, b) {
      return b.completionRate - a.completionRate;
    }).map(function (s) {
      return { label: s.studentCode || s.name, name: s.name, code: s.studentCode, value: s.completionRate, id: s.userId };
    });

    Charts.bar(A.$("#chart-score"), scoreItems, {
      max: 10,
      height: 300,
      title: "Điểm trung bình từng sinh viên",
      valueLabel: "Điểm trung bình",
      format: fmtScore,
      emptyText: "Chưa có bài nào được chấm.",
      onClick: function (index) {
        if (scoreItems[index]) location.href = profileHref(scoreItems[index].id);
      }
    });

    Charts.hbar(A.$("#chart-completion"), completionItems, {
      max: 100,
      title: "Tỷ lệ hoàn thành bài tập",
      valueLabel: "Hoàn thành",
      format: function (v) { return Math.round(v) + "%"; },
      emptyText: "Lớp chưa có bài tập.",
      color: function (item, value) {
        return value >= 90 ? BAND_COLORS[0] : value >= 75 ? BAND_COLORS[1] : value >= 50 ? BAND_COLORS[2] : BAND_COLORS[3];
      },
      onClick: function (index) {
        if (completionItems[index]) location.href = profileHref(completionItems[index].id);
      }
    });
    A.$("#completion-legend").innerHTML = Charts.legend([
      { color: BAND_COLORS[0], label: "Xuất sắc 90–100%" },
      { color: BAND_COLORS[1], label: "Tốt 75–89%" },
      { color: BAND_COLORS[2], label: "Trung bình 50–74%" },
      { color: BAND_COLORS[3], label: "Cần cải thiện <50%" }
    ]);

    var maxBuckets = Math.max.apply(null, analytics.buckets.map(function (b) { return b.count; }).concat([1]));
    var distributionItems = analytics.buckets.map(function (b) {
      return { label: b.label, name: b.label + " điểm", value: b.count };
    });
    Charts.bar(A.$("#chart-distribution"), distributionItems, {
      max: maxBuckets,
      ticks: 4,
      height: 240,
      title: "Phân bố điểm trung bình",
      valueLabel: "Số sinh viên",
      format: function (v) { return String(Math.round(v)); },
      axisFormat: function (v) { return String(Math.round(v)); },
      emptyText: "Chưa có điểm để phân bố.",
      color: function (item, value, index) { return BUCKET_COLORS[distributionItems.indexOf(item)]; }
    });

    var scatterItems = students.map(function (s) {
      return { x: s.completionRate, y: s.avgScore, name: s.name, code: s.studentCode, id: s.userId };
    });
    Charts.scatter(A.$("#chart-scatter"), scatterItems, {
      title: "Điểm trung bình và tỷ lệ hoàn thành",
      xMid: 75,
      yMid: 5,
      emptyText: "Chưa có dữ liệu điểm và tiến độ.",
      onClick: function (index) {
        if (scatterItems[index]) location.href = profileHref(scatterItems[index].id);
      }
    });

    renderRanking();
    renderAttention();
    renderActivity();
    renderMembers();
  }

  function renderRanking() {
    var analytics = state.analytics;
    if (!analytics) return;
    var rows = analytics.ranking || [];
    A.$("#rank-sort").value = analytics.sort || state.sort;

    if (!rows.length) {
      A.$("#rank-body").innerHTML = '<tr><td colspan="6" class="text-center muted">Chưa có sinh viên trong lớp.</td></tr>';
      return;
    }

    A.$("#rank-body").innerHTML = rows.map(function (s) {
      return "<tr>" +
        '<td class="num">' + s.rank + "</td>" +
        '<td><div class="rank-name"><span class="avatar">' + A.esc(A.initials(s.name)) + "</span>" +
        '<div><a href="' + profileHref(s.userId) + '">' + A.esc(s.name) + "</a>" +
        "<span>" + A.esc(s.studentCode || "Chưa có MSSV") + "</span></div></div></td>" +
        '<td class="num"><span class="rank-score' + (s.avgScore != null && s.avgScore < 5 ? " is-low" : "") + '">' + fmtScore(s.avgScore) + "</span></td>" +
        '<td class="num">' + Math.round(s.completionRate) + "%</td>" +
        '<td class="num">' + (s.pendingCount || "—") + "</td>" +
        '<td class="actions"><a class="btn btn--ghost btn--sm" href="' + profileHref(s.userId) + '">Hồ sơ</a></td>' +
        "</tr>";
    }).join("");
  }

  function renderAttention() {
    var analytics = state.analytics;
    var host = A.$("#attention-list");
    if (!analytics) return;
    if (!analytics.attention.length) {
      host.innerHTML = '<p class="muted small" style="margin:0">Không có sinh viên nào cần cảnh báo trong phạm vi đang lọc.</p>';
      return;
    }
    host.innerHTML = analytics.attention.map(function (s) {
      return '<div class="attention-item' + (s.severity === "high" ? " is-high" : "") + '">' +
        "<strong><a href=\"" + profileHref(s.userId) + "\">" + A.esc(s.name) + "</a></strong> " +
        A.badge(s.severity === "high" ? "Ưu tiên cao" : "Theo dõi", s.severity === "high" ? "danger" : "warning") +
        '<p class="reasons">' + A.esc(s.reasons.join(" · ")) + "</p></div>";
    }).join("");
  }

  function renderActivity() {
    var analytics = state.analytics;
    var host = A.$("#activity-feed");
    if (!analytics) return;
    if (!analytics.activity.length) {
      host.innerHTML = '<p class="muted small" style="margin:0">Chưa có hoạt động nộp bài nào.</p>';
      return;
    }
    host.innerHTML = analytics.activity.map(function (a) {
      var graded = a.type === "graded";
      return '<div class="item">' +
        '<span class="ico' + (graded ? " is-grade" : "") + '" aria-hidden="true">' + (graded ? "✓" : "↥") + "</span>" +
        '<div class="txt"><b>' + A.esc(a.studentName) + "</b> " +
        (graded ? "được chấm <b>" + (a.score == null ? "—" : a.score) + "</b> điểm" : "đã nộp bài") +
        " · " + A.esc(a.assignmentTitle) + (a.late ? ' <span class="badge badge--warning badge--plain">Nộp trễ</span>' : "") +
        '</div><span class="when">' + A.esc(A.relativeTime(a.at)) + "</span></div>";
    }).join("");
  }

  /* ================= THÀNH VIÊN ================= */

  function renderMembers() {
    var analytics = state.analytics;
    if (!analytics) return;
    var query = state.memberQuery;
    var rows = analytics.students.filter(function (s) {
      return !query || [s.name, s.studentCode, s.email].join(" ").toLowerCase().indexOf(query) >= 0;
    });
    A.$("#member-count").textContent = rows.length + " / " + analytics.students.length + " sinh viên";
    A.$("#tab-member-count").textContent = "(" + analytics.students.length + ")";

    if (!rows.length) {
      A.$("#member-list").innerHTML = '<tr><td colspan="7">' +
        A.emptyState({ icon: "👥", title: "Chưa có sinh viên", text: "Thêm sinh viên bằng MSSV hoặc nhập danh sách từ CSV." }) +
        "</td></tr>";
      return;
    }

    A.$("#member-list").innerHTML = rows.map(function (s) {
      var pct = Math.round(s.completionRate);
      return "<tr>" +
        '<td><div class="member-name"><span class="avatar">' + A.esc(A.initials(s.name)) + "</span>" +
        '<div><a href="' + profileHref(s.userId) + '"><strong>' + A.esc(s.name) + "</strong></a>" +
        "<span>" + A.esc(s.studentCode || "Chưa có MSSV") + "</span></div></div></td>" +
        '<td><span class="mono">' + A.esc(s.studentCode || "—") + "</span></td>" +
        "<td>" + A.esc(s.email) + "</td>" +
        "<td>" + (s.active ? A.badge("Hoạt động", "success") : A.badge("Đang khóa", "danger")) + "</td>" +
        '<td class="num"><span class="rank-score' + (s.avgScore != null && s.avgScore < 5 ? " is-low" : "") + '">' + fmtScore(s.avgScore) + "</span></td>" +
        '<td class="completion-cell"><span class="small">' + pct + '%</span>' +
        '<div class="progress' + (pct < 50 ? " progress--amber" : "") + '"><span style="width:' + Math.min(100, pct) + '%"></span></div></td>' +
        '<td class="actions">' +
        '<a class="btn btn--ghost btn--sm" href="' + profileHref(s.userId) + '">Hồ sơ</a>' +
        '<button class="btn btn--ghost btn--sm" type="button" data-act="move" data-user="' + A.esc(s.userId) + '" data-name="' + A.esc(s.name) + '">Chuyển lớp</button>' +
        '<button class="btn btn--danger btn--sm" type="button" data-act="remove" data-user="' + A.esc(s.userId) + '" data-name="' + A.esc(s.name) + '">Xóa</button>' +
        "</td></tr>";
    }).join("");

    A.$("#member-list").onclick = function (event) {
      var btn = event.target.closest("[data-act]");
      if (!btn) return;
      var userId = btn.getAttribute("data-user");
      var name = btn.getAttribute("data-name");
      if (btn.getAttribute("data-act") === "remove") removeMember(userId, name);
      if (btn.getAttribute("data-act") === "move") openMoveMember(userId, name);
    };
  }

  function openAddMember() {
    var modal = A.openModal({
      title: "Thêm sinh viên vào lớp",
      wide: true,
      body:
        '<p class="import-help">Nhập MSSV và email. Nếu tài khoản đã tồn tại, hệ thống sẽ liên kết vào lớp; nếu chưa, tài khoản sinh viên sẽ được tạo với mật khẩu mặc định <code>Agri@123</code>.</p>' +
        '<form id="member-form" novalidate><div class="form-grid">' +
        '<div class="field"><label for="mf-code">MSSV <span class="req">*</span></label>' +
        '<input class="input" id="mf-code" name="studentCode" maxlength="20" placeholder="VD: 67AG011" autocomplete="off"><span class="field__error"></span></div>' +
        '<div class="field"><label for="mf-name">Họ tên <span class="req">*</span></label>' +
        '<input class="input" id="mf-name" name="name" maxlength="80" placeholder="Nguyễn Văn A"><span class="field__error"></span></div>' +
        '<div class="field"><label for="mf-email">Email <span class="req">*</span></label>' +
        '<input class="input" id="mf-email" name="email" type="email" maxlength="120" placeholder="sinhvien@agri.vn"><span class="field__error"></span></div>' +
        '<div class="field"><label for="mf-username">Tên tài khoản</label>' +
        '<input class="input" id="mf-username" name="username" maxlength="32" placeholder="Tùy chọn" autocomplete="off"><span class="field__error"></span></div>' +
        '<div class="field"><label for="mf-class">Lớp hành chính</label>' +
        '<input class="input" id="mf-class" name="className" maxlength="80" placeholder="VD: K67A"></div>' +
        "</div></form>",
      actions:
        '<button class="btn btn--ghost" type="button" data-act="cancel">Hủy</button>' +
        '<button class="btn btn--primary" type="button" data-act="save">Thêm vào lớp</button>'
    });

    modal.querySelector('[data-act="cancel"]').addEventListener("click", A.closeModal);
    modal.querySelector('[data-act="save"]').addEventListener("click", function () {
      var form = A.$("#member-form", modal);
      A.clearErrors(form);
      var values = A.formValues(form);
      var btn = modal.querySelector('[data-act="save"]');
      btn.disabled = true;
      btn.textContent = "Đang thêm…";

      C.addMember(state.classId, values).then(function (member) {
        A.closeModal();
        A.toast("success", "Đã thêm sinh viên", member.name + " · " + (member.studentCode || ""));
        loadAnalytics();
        C.assignments(state.classId).then(function (rows) { state.assignments = rows; renderHead(); renderAssignments(); });
      }).catch(function (err) {
        btn.disabled = false;
        btn.textContent = "Thêm vào lớp";
        if (err.fields) {
          Object.keys(err.fields).forEach(function (key) {
            var input = form.querySelector('[name="' + key + '"]');
            if (input) A.setFieldError(input, err.fields[key]);
          });
        }
        A.toast("error", "Không thêm được sinh viên", err.message);
      });
    });
  }

  function openImport() {
    var modal = A.openModal({
      title: "Nhập danh sách sinh viên từ CSV",
      wide: true,
      body:
        '<p class="import-help">Tệp CSV (UTF-8) cần có các cột <code>MSSV</code>, <code>Họ tên</code>, <code>Email</code>. Có thể xuất tệp mẫu từ nút "Xuất CSV" của lớp rồi chỉnh sửa.</p>' +
        '<div class="field"><label for="import-file">Chọn tệp CSV</label>' +
        '<input class="input" id="import-file" type="file" accept=".csv,text/csv"></div>' +
        '<div class="field mt-1"><label for="import-text">Hoặc dán nội dung CSV</label>' +
        '<textarea class="textarea" id="import-text" rows="7" placeholder="MSSV,Họ tên,Email&#10;67AG011,Nguyễn Văn A,a@agri.vn"></textarea></div>' +
        '<div class="import-summary" id="import-preview"></div>',
      actions:
        '<button class="btn btn--ghost" type="button" data-act="cancel">Hủy</button>' +
        '<button class="btn btn--primary" type="button" data-act="save" disabled>Nhập danh sách</button>'
    });

    var textarea = A.$("#import-text", modal);
    var preview = A.$("#import-preview", modal);
    var saveBtn = modal.querySelector('[data-act="save"]');
    var parsedRows = [];

    function refreshPreview() {
      parsedRows = C.parseCsv(textarea.value);
      var valid = parsedRows.filter(function (r) { return r.studentCode && r.name && r.email; });
      saveBtn.disabled = !valid.length;
      if (!textarea.value.trim()) {
        preview.innerHTML = "";
        return;
      }
      preview.innerHTML = '<p><span class="ok">' + valid.length + "</span> dòng hợp lệ · " +
        '<span class="warn">' + (parsedRows.length - valid.length) + "</span> dòng thiếu thông tin (bỏ qua).</p>" +
        '<div class="table-wrap import-preview"><table class="table"><thead><tr><th>MSSV</th><th>Họ tên</th><th>Email</th></tr></thead><tbody>' +
        parsedRows.slice(0, 8).map(function (r) {
          return "<tr><td>" + A.esc(r.studentCode) + "</td><td>" + A.esc(r.name) + "</td><td>" + A.esc(r.email) + "</td></tr>";
        }).join("") +
        "</tbody></table></div>";
    }

    A.$("#import-file", modal).addEventListener("change", function (event) {
      var file = event.target.files && event.target.files[0];
      if (!file) return;
      var reader = new FileReader();
      reader.onload = function () {
        textarea.value = String(reader.result || "");
        refreshPreview();
      };
      reader.readAsText(file, "utf-8");
    });
    textarea.addEventListener("input", refreshPreview);
    modal.querySelector('[data-act="cancel"]').addEventListener("click", A.closeModal);
    saveBtn.addEventListener("click", function () {
      parsedRows = C.parseCsv(textarea.value).filter(function (r) { return r.studentCode && r.name && r.email; });
      if (!parsedRows.length) return;
      saveBtn.disabled = true;
      saveBtn.textContent = "Đang nhập…";

      C.importMembers(state.classId, parsedRows).then(function (summary) {
        var errors = summary.errors || [];
        preview.innerHTML = '<p class="import-summary"><span class="ok">Đã thêm ' + summary.added + " sinh viên mới, liên kết " +
          summary.linked + " tài khoản có sẵn, bỏ qua " + summary.skipped + ".</span>" +
          (errors.length ? '<br><span class="warn">' + errors.length + " dòng lỗi:</span> " +
            errors.slice(0, 5).map(function (e) { return "dòng " + e.row + " – " + A.esc(e.message); }).join("; ") : "") +
          "</p>";
        saveBtn.textContent = "Nhập danh sách";
        saveBtn.disabled = false;
        A.toast("success", "Đã nhập danh sách", summary.added + " mới · " + summary.linked + " liên kết");
        loadAnalytics();
      }).catch(function (err) {
        saveBtn.disabled = false;
        saveBtn.textContent = "Nhập danh sách";
        A.toast("error", "Không nhập được danh sách", err.message);
      });
    });
  }

  function openMoveMember(userId, name) {
    var options = state.classes.filter(function (c) {
      return String(c.id) !== String(state.classId) && c.status === "active";
    });
    if (!options.length) {
      A.toast("info", "Không có lớp đích", "Bạn chưa phụ trách lớp nào khác đang hoạt động.");
      return;
    }
    var modal = A.openModal({
      title: "Chuyển lớp cho " + name,
      body:
        '<p class="import-help">Sinh viên sẽ được gỡ khỏi lớp hiện tại và thêm vào lớp đích. Tài khoản và điểm của lớp cũ vẫn được giữ.</p>' +
        '<div class="field"><label for="move-target">Lớp đích</label><select class="select" id="move-target">' +
        options.map(function (c) {
          return '<option value="' + A.esc(c.id) + '">' + A.esc(c.name) + " · " + A.esc(c.code) + "</option>";
        }).join("") + "</select></div>",
      actions:
        '<button class="btn btn--ghost" type="button" data-act="cancel">Hủy</button>' +
        '<button class="btn btn--primary" type="button" data-act="save">Chuyển lớp</button>'
    });
    modal.querySelector('[data-act="cancel"]').addEventListener("click", A.closeModal);
    modal.querySelector('[data-act="save"]').addEventListener("click", function () {
      var target = A.$("#move-target", modal).value;
      var btn = modal.querySelector('[data-act="save"]');
      btn.disabled = true;
      btn.textContent = "Đang chuyển…";
      C.moveMember(state.classId, userId, target).then(function () {
        A.closeModal();
        A.toast("success", "Đã chuyển lớp", name);
        loadAnalytics();
      }).catch(function (err) {
        btn.disabled = false;
        btn.textContent = "Chuyển lớp";
        A.toast("error", "Không chuyển được sinh viên", err.message);
      });
    });
  }

  function removeMember(userId, name) {
    A.confirm({
      title: "Gỡ sinh viên khỏi lớp?",
      message: "Sinh viên \"" + name + "\" sẽ không còn trong lớp này. Tài khoản và dữ liệu học tập vẫn được giữ lại.",
      confirmText: "Gỡ khỏi lớp",
      danger: true
    }).then(function (ok) {
      if (!ok) return;
      C.removeMember(state.classId, userId).then(function () {
        A.toast("success", "Đã gỡ sinh viên", name);
        loadAnalytics();
      }).catch(function (err) {
        A.toast("error", "Không gỡ được sinh viên", err.message);
      });
    });
  }

  /* ================= BÀI TẬP ================= */

  function renderAssignments() {
    var host = A.$("#assignment-list");
    if (!state.assignments.length) {
      host.innerHTML = A.emptyState({
        icon: "📝",
        title: "Chưa có bài tập",
        text: "Giao bài tập đầu tiên để bắt đầu theo dõi tiến độ và điểm số của lớp."
      });
      return;
    }
    host.innerHTML = state.assignments.map(function (a) {
      var avg = a.avgScore == null ? "Chưa có điểm" : "Điểm TB " + Number(a.avgScore).toFixed(1);
      return '<div class="assignment-row">' +
        '<div class="info"><strong>' + A.esc(a.title) + "</strong>" +
        "<span>Hạn nộp: " + A.esc(a.dueAt ? A.formatDate(a.dueAt) : "Không đặt hạn") + " · Tối đa " + a.maxScore + " điểm" +
        " · " + a.submittedCount + " đã nộp · " + a.pendingCount + " chờ chấm</span></div>" +
        "<div>" + A.badge(avg, a.avgScore == null ? "muted" : "info") + " " +
        (a.published ? A.badge("Đã giao", "success") : A.badge("Nháp", "muted")) + "</div>" +
        '<div class="row-actions">' +
        '<button class="btn btn--primary btn--sm" type="button" data-act="grade" data-id="' + A.esc(a.id) + '">Chấm bài</button>' +
        '<button class="btn btn--ghost btn--sm" type="button" data-act="edit" data-id="' + A.esc(a.id) + '">Sửa</button>' +
        '<button class="btn btn--danger btn--sm" type="button" data-act="delete" data-id="' + A.esc(a.id) + '">Xóa</button>' +
        "</div></div>";
    }).join("");
  }

  function openAssignmentEditor(id) {
    var asg = id ? state.assignments.find(function (a) { return String(a.id) === String(id); }) : null;
    var modal = A.openModal({
      title: asg ? "Chỉnh sửa bài tập" : "Giao bài tập mới",
      wide: true,
      body:
        '<form id="assignment-form" novalidate><div class="form-grid">' +
        '<div class="field full"><label for="af-title">Tên bài tập <span class="req">*</span></label>' +
        '<input class="input" id="af-title" name="title" maxlength="140" placeholder="VD: Phân tích mẫu đất" value="' + A.esc(asg ? asg.title : "") + '"><span class="field__error"></span></div>' +
        '<div class="field"><label for="af-due">Hạn nộp</label>' +
        '<input class="input" id="af-due" name="dueAt" type="date" value="' + A.esc(asg && asg.dueAt ? String(asg.dueAt).slice(0, 10) : "") + '"><span class="field__error"></span></div>' +
        '<div class="field"><label for="af-max">Điểm tối đa</label>' +
        '<input class="input" id="af-max" name="maxScore" type="number" min="1" max="100" step="0.5" value="' + (asg ? asg.maxScore : 10) + '"><span class="field__error"></span></div>' +
        '<div class="field full"><label for="af-desc">Mô tả / yêu cầu</label>' +
        '<textarea class="textarea" id="af-desc" name="description" maxlength="1200" rows="4">' + A.esc(asg ? asg.description : "") + "</textarea></div>" +
        "</div>" +
        '<label class="check mt-1"><input type="checkbox" name="published"' + (!asg || asg.published ? " checked" : "") + ">" +
        "<span>Giao ngay cho sinh viên (bỏ chọn để lưu nháp)</span></label></form>",
      actions:
        '<button class="btn btn--ghost" type="button" data-act="cancel">Hủy</button>' +
        '<button class="btn btn--primary" type="button" data-act="save">' + (asg ? "Lưu thay đổi" : "Giao bài tập") + "</button>"
    });

    modal.querySelector('[data-act="cancel"]').addEventListener("click", A.closeModal);
    modal.querySelector('[data-act="save"]').addEventListener("click", function () {
      var form = A.$("#assignment-form", modal);
      A.clearErrors(form);
      var values = A.formValues(form);
      var payload = {
        title: values.title,
        dueAt: values.dueAt || null,
        maxScore: values.maxScore,
        description: values.description,
        published: values.published
      };
      var btn = modal.querySelector('[data-act="save"]');
      btn.disabled = true;
      btn.textContent = "Đang lưu…";

      (asg ? C.updateAssignment(asg.id, payload) : C.createAssignment(state.classId, payload)).then(function () {
        A.closeModal();
        A.toast("success", asg ? "Đã cập nhật bài tập" : "Đã giao bài tập", payload.title);
        refreshAssignmentsAndAnalytics();
      }).catch(function (err) {
        btn.disabled = false;
        btn.textContent = asg ? "Lưu thay đổi" : "Giao bài tập";
        if (err.fields) {
          Object.keys(err.fields).forEach(function (key) {
            var input = form.querySelector('[name="' + key + '"]');
            if (input) A.setFieldError(input, err.fields[key]);
          });
        }
        A.toast("error", "Không lưu được bài tập", err.message);
      });
    });
  }

  function refreshAssignmentsAndAnalytics() {
    C.assignments(state.classId).then(function (rows) {
      state.assignments = rows;
      renderAssignments();
      if (state.cls) {
        state.cls.assignmentCount = rows.length;
        A.$("#tab-assignment-count").textContent = "(" + rows.length + ")";
      }
      renderHead();
      loadAnalytics();
    }).catch(function () { /* giữ dữ liệu cũ */ });
  }

  function deleteAssignment(id) {
    var asg = state.assignments.find(function (a) { return String(a.id) === String(id); });
    if (!asg) return;
    A.confirm({
      title: "Xóa bài tập?",
      message: "Xóa bài tập \"" + asg.title + "\" cùng toàn bộ bài nộp và điểm liên quan. Không thể hoàn tác.",
      confirmText: "Xóa bài tập",
      danger: true
    }).then(function (ok) {
      if (!ok) return;
      C.deleteAssignment(asg.id).then(function () {
        A.toast("success", "Đã xóa bài tập", asg.title);
        refreshAssignmentsAndAnalytics();
      }).catch(function (err) {
        A.toast("error", "Không xóa được bài tập", err.message);
      });
    });
  }

  function openGrading(assignmentId) {
    C.submissions(assignmentId).then(function (data) {
      var asg = data.assignment;
      var rows = data.rows || [];
      var body =
        '<div class="flex-between mb-1"><div><strong>' + A.esc(asg.title) + "</strong>" +
        '<p class="small muted" style="margin:2px 0 0">Tối đa ' + asg.maxScore + " điểm · " +
        A.esc(asg.dueAt ? "Hạn " + A.formatDate(asg.dueAt) : "Không đặt hạn") + "</p></div>" +
        '<span class="badge badge--info badge--plain">' + rows.filter(function (r) { return r.status === "submitted"; }).length + " chờ chấm</span></div>" +
        '<div class="table-wrap"><table class="table submission-table"><thead><tr>' +
        "<th>Sinh viên</th><th>Trạng thái</th><th>Điểm</th><th>Nhận xét</th><th></th>" +
        "</tr></thead><tbody>" +
        rows.map(function (r) {
          var canGrade = !!r.submissionId;
          var statusBadge = !r.submissionId ? A.badge("Chưa nộp", "muted")
            : r.status === "graded" ? A.badge("Đã chấm", "success") : A.badge("Chờ chấm", "warning");
          var late = r.late ? " " + A.badge("Trễ", "danger") : "";
          return '<tr data-user="' + A.esc(r.userId) + '">' +
            '<td><strong>' + A.esc(r.name) + "</strong><div class=\"cell-sub\">" + A.esc(r.studentCode || "") + "</div></td>" +
            "<td>" + statusBadge + late + "</td>" +
            '<td><input class="input score-input" type="number" min="0" max="' + asg.maxScore + '" step="0.1" ' +
            (canGrade ? "" : "disabled ") + 'value="' + (r.score == null ? "" : r.score) + '"></td>' +
            '<td><input class="input feedback-input" type="text" maxlength="300" placeholder="Nhận xét ngắn…" ' +
            (canGrade ? "" : "disabled ") + 'value="' + A.esc(r.feedback || "") + '"></td>' +
            "<td>" + (canGrade
              ? '<button class="btn btn--primary btn--sm" type="button" data-save="' + A.esc(r.submissionId) + '">Lưu</button>'
              : '<span class="small muted">—</span>') +
            "</td></tr>";
        }).join("") + "</tbody></table></div>";

      var modal = A.openModal({
        title: "Chấm bài · " + asg.title,
        body: body,
        wide: true,
        actions: '<button class="btn btn--ghost" type="button" data-act="close">Đóng</button>'
      });
      modal.querySelector('[data-act="close"]').addEventListener("click", A.closeModal);

      modal.addEventListener("click", function (event) {
        var btn = event.target.closest("[data-save]");
        if (!btn) return;
        var tr = btn.closest("tr");
        var scoreInput = tr.querySelector(".score-input");
        var feedbackInput = tr.querySelector(".feedback-input");
        var scoreValue = scoreInput.value.trim();
        var score = scoreValue === "" ? null : Number(scoreValue);
        if (score != null && (isNaN(score) || score < 0 || score > Number(asg.maxScore))) {
          A.toast("error", "Điểm không hợp lệ", "Điểm phải nằm trong khoảng 0–" + asg.maxScore + ".");
          scoreInput.focus();
          return;
        }
        btn.disabled = true;
        btn.textContent = "Đang lưu…";
        C.grade(btn.getAttribute("data-save"), { score: score, feedback: feedbackInput.value }).then(function () {
          btn.textContent = "Đã lưu";
          btn.classList.remove("btn--primary");
          btn.classList.add("btn--ghost");
          var statusCell = tr.children[1];
          statusCell.innerHTML = (score == null ? A.badge("Chờ chấm", "warning") : A.badge("Đã chấm", "success")) +
            (tr.querySelector(".badge--danger") ? ' <span class="badge badge--danger badge--plain">Trễ</span>' : "");
          A.toast("success", "Đã lưu điểm", score == null ? "Bài nộp chuyển về chờ chấm" : score + " điểm");
          refreshAssignmentsAndAnalytics();
        }).catch(function (err) {
          btn.disabled = false;
          btn.textContent = "Lưu";
          A.toast("error", "Không lưu được điểm", err.message);
        });
      });
    }).catch(function (err) {
      A.toast("error", "Không tải được bài nộp", err.message);
    });
  }
})();
