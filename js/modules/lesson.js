/* =========================================================
   lesson.js – Bài giảng dành cho sinh viên
   ========================================================= */
(function () {
  "use strict";

  var API = window.AgriAPI;
  var A = window.Agri;

  var state = { user: null, lessonId: null };

  document.addEventListener("agri:shell-ready", function (event) {
    if (document.body.dataset.page !== "student-lesson-view") return;
    state.user = event.detail.user;
    if (!state.user) return;
    init();
  });

  function published() {
    return A.orderedLessons(API.where("lessons", function (l) { return l.status === "published"; }));
  }

  function init() {
    var lessons = published();
    if (!lessons.length) {
      A.$("#lesson-list").innerHTML = A.emptyState({ icon: "▤", title: "Chưa có bài giảng", text: "Giảng viên chưa xuất bản bài giảng nào." });
      A.$("#lesson-content").innerHTML = "";
      return;
    }

    var requested = new URLSearchParams(location.search).get("lesson");
    state.lessonId = lessons.some(function (l) { return l.id === requested; }) ? requested : lessons[0].id;

    renderList();
    renderLesson();
  }

  function completedIds() {
    var user = API.find("users", state.user.id);
    return (user && user.completedLessons) || [];
  }

  function renderBody(content) {
    var text = String(content || "");
    if (/^\s*</.test(text)) return text;
    return text.split(/\n{2,}/).filter(Boolean).map(function (block) {
      var lines = block.split("\n");
      if (lines.length > 1 && /^\d+(\.\d+)*\.\s/.test(lines[0])) {
        return "<p><strong>" + A.esc(lines[0]) + "</strong><br>" +
          A.esc(lines.slice(1).join("\n")).replace(/\n/g, "<br>") + "</p>";
      }
      return "<p>" + A.esc(block).replace(/\n/g, "<br>") + "</p>";
    }).join("");
  }

  function tocItem(lesson, done) {
    var active = lesson.id === state.lessonId;
    var mark;
    if (lesson.lessonNumber) {
      mark = '<span class="toc-num">' + lesson.lessonNumber + "</span>";
    } else {
      var related = lesson.relation === "related";
      mark = '<span class="toc-num ' + (related ? "toc-num--related" : "toc-num--other") + '" aria-hidden="true">' +
        (related ? "↳" : "•") + "</span>";
    }
    return '<a href="?lesson=' + lesson.id + '" data-lesson="' + lesson.id + '"' + (active ? ' class="is-active"' : "") + ">" +
      mark + "<span>" + A.esc(lesson.title) + "</span>" +
      (done.indexOf(lesson.id) >= 0 ? '<span class="state-mini">✓</span>' : "") + "</a>";
  }

  function renderList() {
    var done = completedIds();
    var host = A.$("#lesson-list");
    var grouped = A.groupLessons(published());
    var html = grouped.groups.map(function (g) {
      return '<div class="toc-group"><span class="toc-group__label">' + A.esc(g.label) + " · " + g.lessons.length + " bài</span>" +
        '<span class="toc-group__title">' + A.esc(g.title) + "</span></div>" +
        g.lessons.map(function (l) { return tocItem(l, done); }).join("") +
        (g.related.length
          ? '<div class="toc-subhead">Liên quan</div>' + g.related.map(function (l) { return tocItem(l, done); }).join("")
          : "");
    }).join("");
    if (grouped.other.lessons.length) {
      html += '<div class="toc-group toc-group--other"><span class="toc-group__label">Khác</span>' +
        '<span class="toc-group__title">' + A.esc(grouped.other.title) + "</span></div>" +
        grouped.other.lessons.map(function (l) { return tocItem(l, done); }).join("");
    }
    host.innerHTML = html;

    A.$$("[data-lesson]", host).forEach(function (link) {
      link.addEventListener("click", function (event) {
        event.preventDefault();
        state.lessonId = link.dataset.lesson;
        history.replaceState(null, "", "?lesson=" + state.lessonId);
        renderList();
        renderLesson();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    });
  }

  function renderLesson() {
    var lessons = published();
    var index = lessons.findIndex(function (l) { return l.id === state.lessonId; });
    var lesson = lessons[index];
    var done = completedIds();
    var isDone = done.indexOf(lesson.id) >= 0;

    var grouped = A.groupLessons(lessons);
    var group = null;
    grouped.groups.forEach(function (g) {
      if (g.lessons.concat(g.related).some(function (l) { return l.id === lesson.id; })) group = g;
    });
    var groupText = group ? group.label + ": " + group.title : "Ngoài giáo trình";
    var pages = A.sourcePages(lesson.source);
    var chip = A.$("#lesson-source");
    if (chip) {
      var chipText;
      if (lesson.lessonNumber) chipText = "Bài " + lesson.lessonNumber + "/" + grouped.total + " · " + groupText;
      else if (lesson.relation === "related") chipText = "Liên quan · " + groupText;
      else chipText = "Khác · " + groupText;
      chip.textContent = chipText + (pages ? " · " + pages : "");
    }

    A.$("#lesson-title").textContent = lesson.title;
    A.$("#lesson-summary").textContent = lesson.summary;
    A.$("#lesson-topic").textContent = lesson.topic;
    A.$("#lesson-duration").textContent = lesson.durationMin + " phút";
    A.$("#lesson-updated").textContent = A.formatDate(lesson.updatedAt);
    A.$("#lesson-body").innerHTML = renderBody(lesson.content);

    var btn = A.$("#mark-done");
    btn.classList.toggle("btn--primary", !isDone);
    btn.classList.toggle("btn--ghost", isDone);
    btn.innerHTML = isDone ? "✓ Đã học (bấm để bỏ đánh dấu)" : "Đánh dấu đã học";
    btn.disabled = false;
    btn.onclick = function () { toggleDone(lesson); };

    var prev = A.$("#lesson-prev");
    var next = A.$("#lesson-next");
    prev.disabled = index <= 0;
    next.disabled = index >= lessons.length - 1;
    prev.onclick = function () { if (index > 0) go(lessons[index - 1].id); };
    next.onclick = function () { if (index < lessons.length - 1) go(lessons[index + 1].id); };

    var percent = Math.round((done.length / lessons.length) * 100);
    A.$("#lesson-progress-bar").style.width = percent + "%";
    A.$("#lesson-progress-text").textContent = done.length + "/" + lessons.length + " bài đã học";
    A.$("#lesson-progress-percent").textContent = percent + "%";

    var related = A.$("#related-exercises");
    if (related) {
      var cropId = lesson.cropId || "c1";
      var pool = API.where("exercises", function (e) { return e.status === "published"; });
      var exs = pool.filter(function (e) { return e.lessonId === lesson.id; });
      if (!exs.length) {
        exs = pool.filter(function (e) { return !e.lessonId && e.cropId === cropId; });
      }
      related.innerHTML = exs.length
        ? exs.slice(0, 3).map(function (e) {
          return '<a class="list-row" href="student-exercise-do.html?id=' + e.id + '">' +
            '<span class="ico" aria-hidden="true">✎</span><span class="grow"><strong>' + A.esc(e.title) +
            "</strong><span>" + e.steps.length + " bước · " + A.esc(e.level) + "</span></span></a>";
        }).join("")
        : '<p class="small muted" style="margin:0">Chưa có bài tập cho chủ đề này.</p>';
    }
  }

  function go(id) {
    state.lessonId = id;
    history.replaceState(null, "", "?lesson=" + id);
    renderList();
    renderLesson();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function toggleDone(lesson) {
    var user = API.find("users", state.user.id);
    var done = (user.completedLessons || []).slice();
    var at = done.indexOf(lesson.id);

    if (at >= 0) {
      done.splice(at, 1);
      A.toast("info", "Đã bỏ đánh dấu", lesson.title);
    } else {
      done.push(lesson.id);
      A.toast("success", "Đã hoàn thành bài học", lesson.title);
      API.logActivity(state.user.name + " hoàn thành bài giảng " + lesson.title);
    }

    API.update("users", state.user.id, { completedLessons: done });
    renderList();
    renderLesson();
  }
})();
