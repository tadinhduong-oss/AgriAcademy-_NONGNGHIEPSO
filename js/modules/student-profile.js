/* =========================================================
   modules/student-profile.js – Hồ sơ học tập của sinh viên
   ========================================================= */
(function () {
  "use strict";

  var A = window.Agri;
  var C = window.AgriClasses;
  var Charts = window.AgriCharts;

  var state = { user: null, userId: null, classId: null, profile: null };

  document.addEventListener("agri:shell-ready", function (event) {
    if (document.body.dataset.page !== "student-profile") return;
    var user = event.detail.user;
    if (!user) return;
    init(user);
  });

  function init(user) {
    state.user = user;
    var params = new URLSearchParams(location.search);
    state.userId = params.get("id");
    state.classId = params.get("classId");
    if (!state.userId || !state.classId) {
      showError("Thiếu thông tin sinh viên hoặc lớp học trong đường dẫn.");
      return;
    }

    if (user.role === "student") {
      A.$("#crumb-classes").hidden = true;
      A.$("#back-class").href = "student-dashboard.html";
      A.$("#back-class").textContent = "← Về tổng quan";
    } else {
      A.$("#back-class").href = "class-detail.html?id=" + encodeURIComponent(state.classId);
    }

    C.profile(state.userId, state.classId).then(function (profile) {
      state.profile = profile;
      A.$("#profile-loading").hidden = true;
      A.$("#profile-content").hidden = false;
      render(profile);
    }).catch(function (err) {
      showError((err && err.message) || "Không tải được hồ sơ sinh viên.");
    });
  }

  function showError(message) {
    A.$("#profile-loading").hidden = true;
    var host = A.$("#profile-error");
    host.hidden = false;
    host.innerHTML = A.emptyState({
      icon: "!",
      title: "Không mở được hồ sơ",
      text: message,
      action: state.user && state.user.role === "student"
        ? '<a class="btn btn--primary mt-1" href="student-dashboard.html">← Về tổng quan</a>'
        : '<a class="btn btn--primary mt-1" href="classes.html">← Về danh sách lớp</a>'
    });
  }

  function fmt(value) {
    return value == null ? "—" : Number(value).toFixed(1);
  }

  function statusBadge(row) {
    if (row.status === "graded") return A.badge("Đã chấm", "success");
    if (row.status === "submitted") return A.badge("Chờ chấm", "warning");
    return A.badge("Chưa nộp", "danger");
  }

  function render(profile) {
    var student = profile.student;
    var stats = profile.stats;
    var cls = profile.class;

    document.title = student.name + " · AgriAcademy";
    A.$("#crumb-student").textContent = student.name;
    A.$("#crumb-classes").href = "class-detail.html?id=" + encodeURIComponent(cls.id);
    A.$("#student-avatar").textContent = A.initials(student.name);
    A.$("#student-name").textContent = student.name;
    var classLabel = state.user.role === "student"
      ? "<b>" + A.esc(cls.name) + "</b>"
      : '<a href="class-detail.html?id=' + encodeURIComponent(cls.id) + '"><b>' + A.esc(cls.name) + "</b></a>";
    A.$("#student-meta").innerHTML =
      (student.studentCode ? "MSSV: <b>" + A.esc(student.studentCode) + "</b> · " : "") +
      A.esc(student.email) +
      " · Lớp " + classLabel +
      " · Tham gia " + A.esc(A.formatDate(student.joinedAt)) +
      " " + (student.active ? A.badge("Hoạt động", "success") : A.badge("Đang khóa", "danger"));

    A.$("#p-avg").innerHTML = fmt(stats.avgScore) + (stats.avgScore == null ? "" : " <small>/10</small>");
    A.$("#p-max").textContent = fmt(stats.maxScore);
    A.$("#p-min").textContent = fmt(stats.minScore);
    A.$("#p-completion").innerHTML = Math.round(stats.completionRate) + "<small>%</small>";
    A.$("#p-late").textContent = stats.lateCount;
    A.$("#p-missing").textContent = stats.missingCount;

    Charts.line(A.$("#chart-student-score"), profile.scoreSeries.map(function (p) {
      return { label: p.label, value: p.value, date: p.date };
    }), {
      max: 10,
      title: "Điểm qua từng bài tập",
      valueLabel: "Điểm",
      format: function (v) { return Number(v).toFixed(1); },
      axisFormat: function (v) { return Number(v).toFixed(1); },
      emptyText: "Chưa có bài nào được chấm."
    });

    Charts.line(A.$("#chart-student-completion"), profile.completionSeries.map(function (p) {
      return { label: p.label, value: p.value, date: p.date };
    }), {
      max: 100,
      title: "Tiến độ hoàn thành theo thời gian",
      valueLabel: "Hoàn thành",
      format: function (v) { return Math.round(v) + "%"; },
      axisFormat: function (v) { return Math.round(v) + "%"; },
      emptyText: "Chưa có bài tập nào."
    });

    renderHistory(profile.history || []);
    renderFeedback(profile.feedback || []);
  }

  function renderHistory(history) {
    var host = A.$("#history-body");
    if (!history.length) {
      host.innerHTML = '<tr><td colspan="6" class="text-center muted">Lớp chưa có bài tập nào.</td></tr>';
      return;
    }
    host.innerHTML = history.map(function (row) {
      var score = row.status === "graded"
        ? '<span class="rank-score' + (row.score != null && row.score < 5 ? " is-low" : "") + '">' + fmt(row.score) + "</span>"
        : '<span class="muted">—</span>';
      var late = row.late ? " " + A.badge("Trễ", "warning") : "";
      return "<tr>" +
        "<td><strong>" + A.esc(row.title) + "</strong>" +
        (row.feedback ? '<div class="cell-sub">' + A.esc(row.feedback) + "</div>" : "") + "</td>" +
        "<td>" + A.esc(A.formatDate(row.assignedAt)) + "</td>" +
        "<td>" + A.esc(A.formatDate(row.dueAt)) + "</td>" +
        "<td>" + A.esc(row.submittedAt ? A.formatDateTime(row.submittedAt) : "—") + "</td>" +
        '<td class="num">' + score + "</td>" +
        "<td>" + statusBadge(row) + late + "</td>" +
        "</tr>";
    }).join("");
  }

  function renderFeedback(items) {
    var host = A.$("#feedback-list");
    if (!items.length) {
      host.innerHTML = '<p class="muted small" style="margin:0">Chưa có nhận xét nào.</p>';
    } else {
      host.innerHTML = items.map(function (f) {
        return '<div class="feedback-item"><div class="head"><strong>' + A.esc(f.authorName) + "</strong>" +
          "<span>" + A.esc(A.relativeTime(f.createdAt)) + "</span></div>" +
          "<p>" + A.esc(f.note) + "</p></div>";
      }).join("");
    }

    var form = A.$("#feedback-form");
    if (state.user.role === "student") {
      form.hidden = true;
      return;
    }
    form.hidden = false;
    form.onsubmit = function (event) {
      event.preventDefault();
      var note = A.$("#feedback-note");
      var text = note.value.trim();
      if (text.length < 3) {
        A.setFieldError(note, "Nhận xét phải có ít nhất 3 ký tự.");
        note.focus();
        return;
      }
      A.setFieldError(note, "");
      var btn = A.$("#feedback-submit");
      btn.disabled = true;
      btn.textContent = "Đang gửi…";
      C.addFeedback(state.userId, { classId: state.classId, note: text }).then(function () {
        A.toast("success", "Đã gửi nhận xét");
        note.value = "";
        btn.disabled = false;
        btn.textContent = "Gửi nhận xét";
        return C.profile(state.userId, state.classId).then(function (profile) {
          state.profile = profile;
          renderFeedback(profile.feedback || []);
        });
      }).catch(function (err) {
        btn.disabled = false;
        btn.textContent = "Gửi nhận xét";
        A.toast("error", "Không gửi được nhận xét", err.message);
      });
    };
  }
})();
