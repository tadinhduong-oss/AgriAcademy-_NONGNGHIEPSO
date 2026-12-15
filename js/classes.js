/* =========================================================
   classes.js – Client cho API quản lý lớp & phân tích học tập
   ========================================================= */
(function () {
  "use strict";

  function client() {
    if (!window.AgriAuth) throw new Error("Máy chủ trung tâm chưa sẵn sàng.");
    return window.AgriAuth;
  }

  function q(value) {
    return encodeURIComponent(value);
  }

  function call(method, path, body) {
    return client().request(method, path, body);
  }

  function download(path, filename) {
    return fetch("/api" + path, { credentials: "same-origin", cache: "no-store" })
      .then(function (res) {
        if (!res.ok) throw new Error("Không tải được tệp (" + res.status + ").");
        return res.blob();
      })
      .then(function (blob) {
        var url = URL.createObjectURL(blob);
        var a = document.createElement("a");
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(function () { URL.revokeObjectURL(url); }, 3000);
      });
  }

  function parseCsv(text) {
    var source = String(text || "").replace(/^\uFEFF/, "").replace(/\r\n?/g, "\n");
    var rows = [];
    var row = [];
    var cell = "";
    var quoted = false;
    for (var i = 0; i < source.length; i += 1) {
      var ch = source[i];
      if (quoted) {
        if (ch === '"' && source[i + 1] === '"') { cell += '"'; i += 1; }
        else if (ch === '"') quoted = false;
        else cell += ch;
      } else if (ch === '"') {
        quoted = true;
      } else if (ch === ",") {
        row.push(cell.trim());
        cell = "";
      } else if (ch === "\n") {
        row.push(cell.trim());
        if (row.some(function (v) { return v !== ""; })) rows.push(row);
        row = [];
        cell = "";
      } else {
        cell += ch;
      }
    }
    row.push(cell.trim());
    if (row.some(function (v) { return v !== ""; })) rows.push(row);

    if (!rows.length) return [];

    function norm(value) {
      return String(value || "").toLowerCase()
        .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
        .replace(/đ/g, "d");
    }

    var header = rows[0].map(norm);
    var hasHeader = header.some(function (h) { return /mssv|ma sv|student|email|ho ten|name/.test(h); });
    var map = { studentCode: -1, name: -1, email: -1, username: -1, className: -1 };

    if (hasHeader) {
      header.forEach(function (h, index) {
        if (map.studentCode < 0 && /mssv|ma sv|student.?code|ma so/.test(h)) map.studentCode = index;
        else if (map.name < 0 && /ho ten|ho va ten|full.?name|^ten$|name/.test(h)) map.name = index;
        else if (map.email < 0 && /email|e-mail/.test(h)) map.email = index;
        else if (map.username < 0 && /username|tai khoan|ten dang nhap/.test(h)) map.username = index;
        else if (map.className < 0 && /^lop|class/.test(h)) map.className = index;
      });
      if (map.studentCode < 0) map.studentCode = 0;
      if (map.name < 0) map.name = 1;
      if (map.email < 0) map.email = 2;
    } else {
      map.studentCode = 0;
      map.name = 1;
      map.email = 2;
      map.username = 3;
    }

    var body = hasHeader ? rows.slice(1) : rows;
    return body.map(function (cells) {
      function at(index) { return index >= 0 ? (cells[index] || "") : ""; }
      return {
        studentCode: at(map.studentCode).toUpperCase(),
        name: at(map.name),
        email: at(map.email).toLowerCase(),
        username: at(map.username).toLowerCase(),
        className: at(map.className)
      };
    }).filter(function (row) { return row.studentCode || row.email || row.name; });
  }

  window.AgriClasses = {
    list: function () { return call("GET", "/classes").then(function (d) { return d.classes || []; }); },
    get: function (id) { return call("GET", "/classes/" + q(id)).then(function (d) { return d.class; }); },
    create: function (payload) { return call("POST", "/classes", payload).then(function (d) { return d.class; }); },
    update: function (id, patch) { return call("PATCH", "/classes/" + q(id), patch).then(function (d) { return d.class; }); },
    remove: function (id) { return call("DELETE", "/classes/" + q(id)); },

    analytics: function (id, params) {
      var query = [];
      Object.keys(params || {}).forEach(function (key) {
        var value = params[key];
        if (value !== "" && value != null) query.push(q(key) + "=" + q(value));
      });
      return call("GET", "/classes/" + q(id) + "/analytics" + (query.length ? "?" + query.join("&") : ""))
        .then(function (d) { return d.analytics; });
    },
    members: function (id) { return call("GET", "/classes/" + q(id) + "/members").then(function (d) { return d.members || []; }); },
    addMember: function (id, payload) { return call("POST", "/classes/" + q(id) + "/members", payload).then(function (d) { return d.member; }); },
    removeMember: function (id, userId) { return call("DELETE", "/classes/" + q(id) + "/members/" + q(userId)); },
    moveMember: function (id, userId, toClassId) { return call("POST", "/classes/" + q(id) + "/members/" + q(userId) + "/move", { toClassId: toClassId }); },
    importMembers: function (id, rows) { return call("POST", "/classes/" + q(id) + "/members/import", { rows: rows }).then(function (d) { return d.summary; }); },
    exportMembers: function (id, className) {
      return download("/classes/" + q(id) + "/members/export.csv", "class-" + (className || id) + "-members.csv");
    },
    exportReport: function (id, className) {
      return download("/classes/" + q(id) + "/report.csv", "class-" + (className || id) + "-report.csv");
    },

    assignments: function (id) { return call("GET", "/classes/" + q(id) + "/assignments").then(function (d) { return d.assignments || []; }); },
    createAssignment: function (id, payload) { return call("POST", "/classes/" + q(id) + "/assignments", payload).then(function (d) { return d.assignment; }); },
    updateAssignment: function (id, patch) { return call("PATCH", "/assignments/" + q(id), patch).then(function (d) { return d.assignment; }); },
    deleteAssignment: function (id) { return call("DELETE", "/assignments/" + q(id)); },
    submissions: function (assignmentId) { return call("GET", "/assignments/" + q(assignmentId) + "/submissions"); },
    grade: function (submissionId, payload) { return call("PATCH", "/submissions/" + q(submissionId) + "/grade", payload); },

    profile: function (userId, classId) {
      return call("GET", "/students/" + q(userId) + "/profile?classId=" + q(classId)).then(function (d) { return d.profile; });
    },
    addFeedback: function (userId, payload) { return call("POST", "/students/" + q(userId) + "/feedback", payload).then(function (d) { return d.feedback; }); },

    comparison: function () { return call("GET", "/analytics/classes").then(function (d) { return d.classes || []; }); },
    teachers: function () { return call("GET", "/staff/teachers").then(function (d) { return d.teachers || []; }); },
    searchStudents: function (keyword) {
      return call("GET", "/staff/students?q=" + q(keyword || "")).then(function (d) { return d.students || []; });
    },

    parseCsv: parseCsv,
    download: download
  };
})();
