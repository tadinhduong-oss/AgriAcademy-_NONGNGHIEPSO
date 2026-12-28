/* =========================================================
   static-mode.js – Bản demo tĩnh cho GitHub Pages
   Dữ liệu seed lấy từ SQLite (js/data/static-db.js) và được
   lưu lại trong localStorage. Chỉ kích hoạt trên *.github.io
   hoặc khi URL có ?static=1 / ?demo=1.
   ========================================================= */
(function () {
  "use strict";

  var DEMO_PASSWORD = "Agri@123";
  var DB_KEY = "agriacademy.staticdb.v1";
  var SESSION_KEY = "agriacademy.static.session.v1";
  var CACHE = null;

  function isStaticHost() {
    var flagged = false;
    try {
      if (/[?&](static|demo)=1\b/.test(location.search)) {
        sessionStorage.setItem("agriacademy.static.demo", "1");
        flagged = true;
      } else {
        flagged = sessionStorage.getItem("agriacademy.static.demo") === "1";
      }
    } catch (err) { /* bỏ qua */ }
    return /(^|\.)github\.io$/i.test(location.hostname) || flagged;
  }

  if (!isStaticHost()) return;

  var Auth = window.AgriAuth;
  if (!Auth) return;

  /* ---------- Tiện ích ---------- */

  function nowISO() { return new Date().toISOString(); }
  function clone(value) { return JSON.parse(JSON.stringify(value)); }
  function round1(value) { return value == null ? null : Math.round(Number(value) * 10) / 10; }
  function uid(prefix) {
    return prefix + "_" + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  }
  function lower(value) { return String(value == null ? "" : value).toLowerCase(); }
  function fail(status, code, message, fields) {
    return Auth.ApiError(status, code, message, fields);
  }
  function text(value, max) { return String(value == null ? "" : value).trim().slice(0, max || 1000); }

  function sha256(value) {
    var source = String(value || "");
    if (window.crypto && window.crypto.subtle && window.TextEncoder) {
      return window.crypto.subtle.digest("SHA-256", new TextEncoder().encode(source)).then(function (buffer) {
        return Array.prototype.map.call(new Uint8Array(buffer), function (b) {
          return ("0" + b.toString(16)).slice(-2);
        }).join("");
      });
    }
    var hash = 5381;
    for (var i = 0; i < source.length; i += 1) hash = ((hash << 5) + hash + source.charCodeAt(i)) | 0;
    return Promise.resolve("fallback$" + (hash >>> 0).toString(16));
  }

  /* ---------- Kho dữ liệu ---------- */

  function seedData() {
    var seed = window.AGRI_STATIC_DB;
    if (!seed) throw new Error("Thiếu js/data/static-db.js – hãy chạy npm run build:static.");
    return {
      version: 1,
      exportedAt: seed.exportedAt,
      users: clone(seed.users),
      classes: clone(seed.classes),
      members: clone(seed.members),
      assignments: clone(seed.assignments),
      submissions: clone(seed.submissions),
      feedback: clone(seed.feedback)
    };
  }

  function readStore() {
    if (CACHE) return CACHE;
    var data = null;
    try {
      var raw = localStorage.getItem(DB_KEY);
      if (raw) data = JSON.parse(raw);
    } catch (err) { data = null; }
    if (!data || data.version !== 1 || !Array.isArray(data.users)) data = seedData();
    CACHE = data;
    return CACHE;
  }

  function saveStore() {
    try { localStorage.setItem(DB_KEY, JSON.stringify(CACHE)); } catch (err) { /* demo: bỏ qua */ }
  }

  function store() { return readStore(); }

  function resetStore() {
    CACHE = seedData();
    saveStore();
    try { localStorage.removeItem(SESSION_KEY); } catch (err) { /* bỏ qua */ }
  }

  /* ---------- Phiên đăng nhập ---------- */

  function readSession() {
    var s = null;
    try { s = JSON.parse(localStorage.getItem(SESSION_KEY) || "null"); } catch (err) { s = null; }
    if (!s || !s.userId) return null;
    if (new Date(s.expiresAt).getTime() <= Date.now()) {
      try { localStorage.removeItem(SESSION_KEY); } catch (err) { /* bỏ qua */ }
      return null;
    }
    return s;
  }

  function saveSession(session) {
    try { localStorage.setItem(SESSION_KEY, JSON.stringify(session)); } catch (err) { /* bỏ qua */ }
  }

  function clearSession() {
    try { localStorage.removeItem(SESSION_KEY); } catch (err) { /* bỏ qua */ }
  }

  function sessionUser() {
    var s = readSession();
    if (!s) return null;
    return store().users.filter(function (u) { return String(u.id) === String(s.userId); })[0] || null;
  }

  function requireAuth() {
    var user = sessionUser();
    if (!user) throw fail(401, "UNAUTHORIZED", "Phiên đăng nhập đã hết hạn. Vui lòng đăng nhập lại.");
    if (user.active === false) throw fail(403, "ACCOUNT_LOCKED", "Tài khoản đang bị khóa. Liên hệ quản trị viên để mở khóa.");
    var session = readSession();
    if (session) {
      session.lastSeenAt = nowISO();
      saveSession(session);
    }
    return user;
  }

  function requireStaff() {
    var user = requireAuth();
    if (user.role !== "teacher" && user.role !== "admin") {
      throw fail(403, "FORBIDDEN", "Chỉ giảng viên và quản trị viên mới được truy cập.");
    }
    return user;
  }

  function requireAdmin() {
    var user = requireAuth();
    if (user.role !== "admin") throw fail(403, "FORBIDDEN", "Chỉ quản trị viên mới được truy cập.");
    return user;
  }

  function staffClass(user, classId) {
    var cls = store().classes.filter(function (c) { return String(c.id) === String(classId); })[0];
    if (!cls) throw fail(404, "CLASS_NOT_FOUND", "Không tìm thấy lớp học.");
    if (user.role !== "admin" && String(cls.teacherId) !== String(user.id)) {
      throw fail(403, "FORBIDDEN", "Bạn không phụ trách lớp học này.");
    }
    return cls;
  }

  /* ---------- Người dùng ---------- */

  function userById(id) {
    return store().users.filter(function (u) { return String(u.id) === String(id); })[0] || null;
  }

  function publicUser(user) {
    if (!user) return null;
    return {
      id: user.id,
      name: user.name,
      email: user.email,
      username: user.username,
      role: user.role,
      class: user.class || "",
      phone: user.phone || "",
      studentCode: user.studentCode || "",
      active: user.active !== false,
      completedLessons: user.completedLessons || [],
      createdAt: user.createdAt,
      updatedAt: user.updatedAt || null
    };
  }

  function sessionPayload(user, session) {
    return {
      user: publicUser(user),
      session: {
        id: "static-session",
        createdAt: session.createdAt,
        expiresAt: session.expiresAt,
        lastSeenAt: session.lastSeenAt,
        remember: !!session.remember
      }
    };
  }

  function emailExists(email, excludeId) {
    return store().users.some(function (u) {
      return lower(u.email) === lower(email) && String(u.id) !== String(excludeId || "");
    });
  }

  function usernameExists(username, excludeId) {
    return store().users.some(function (u) {
      return lower(u.username) === lower(username) && String(u.id) !== String(excludeId || "");
    });
  }

  function codeOwner(code, excludeId) {
    var value = text(code, 40);
    if (!value) return null;
    return store().users.filter(function (u) {
      return lower(u.studentCode) === lower(value) && String(u.id) !== String(excludeId || "");
    })[0] || null;
  }

  function findStudent(code, email) {
    var users = store().users;
    var value = text(code, 40);
    if (value) {
      var byCode = users.filter(function (u) { return lower(u.studentCode) === lower(value); })[0];
      if (byCode) return byCode;
    }
    if (email) {
      return users.filter(function (u) { return lower(u.email) === lower(email); })[0] || null;
    }
    return null;
  }

  function validPassword(password) {
    var value = String(password || "");
    return value.length >= 8 && /[A-Za-zÀ-ỹ]/.test(value) && /\d/.test(value);
  }

  function verifyPassword(user, password) {
    if (!user.passwordHash) return Promise.resolve(String(password) === DEMO_PASSWORD);
    return sha256(password).then(function (hash) { return hash === user.passwordHash; });
  }

  function login(identifier, password, remember) {
    var key = lower(text(identifier, 120));
    var user = store().users.filter(function (u) {
      return lower(u.email) === key || lower(u.username) === key;
    })[0];
    if (!user) return Promise.reject(fail(401, "INVALID_CREDENTIALS", "Email/tên tài khoản hoặc mật khẩu không đúng."));
    if (user.active === false) {
      return Promise.reject(fail(403, "ACCOUNT_LOCKED", "Tài khoản đang bị khóa. Liên hệ quản trị viên để mở khóa."));
    }
    return verifyPassword(user, password).then(function (ok) {
      if (!ok) throw fail(401, "INVALID_CREDENTIALS", "Email/tên tài khoản hoặc mật khẩu không đúng.");
      var ttl = remember ? 30 * 24 * 60 * 60 * 1000 : 12 * 60 * 60 * 1000;
      var session = {
        userId: user.id,
        createdAt: nowISO(),
        lastSeenAt: nowISO(),
        expiresAt: new Date(Date.now() + ttl).toISOString(),
        remember: !!remember
      };
      user.lastLoginAt = nowISO();
      saveStore();
      saveSession(session);
      return { user: publicUser(user) };
    });
  }

  function register(body) {
    var name = text(body.name, 80);
    var username = lower(text(body.username, 32));
    var email = lower(text(body.email, 120));
    var password = String(body.password || "");
    var fields = {};
    if (name.length < 3) fields.name = "Họ tên phải có ít nhất 3 ký tự.";
    if (!/^[a-z0-9._-]{2,32}$/.test(username)) fields.username = "Tên tài khoản gồm 2–32 ký tự: a-z, 0-9, dấu chấm, gạch dưới, gạch ngang.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) fields.email = "Email chưa hợp lệ.";
    if (!validPassword(password)) fields.password = "Mật khẩu cần ít nhất 8 ký tự, có chữ cái và chữ số.";
    if (Object.keys(fields).length) return Promise.reject(fail(400, "VALIDATION", "Vui lòng kiểm tra lại thông tin.", fields));
    if (emailExists(email)) return Promise.reject(fail(409, "EMAIL_TAKEN", "Email đã tồn tại.", { email: "Email đã tồn tại." }));
    if (usernameExists(username)) return Promise.reject(fail(409, "USERNAME_TAKEN", "Tên tài khoản đã tồn tại.", { username: "Tên tài khoản đã tồn tại." }));
    return sha256(password).then(function (hash) {
      var user = {
        id: uid("u"),
        name: name,
        email: email,
        username: username,
        passwordHash: hash,
        role: "student",
        class: "",
        phone: "",
        studentCode: "",
        active: true,
        completedLessons: [],
        createdAt: nowISO(),
        updatedAt: null,
        lastLoginAt: nowISO()
      };
      store().users.push(user);
      saveStore();
      var session = {
        userId: user.id,
        createdAt: nowISO(),
        lastSeenAt: nowISO(),
        expiresAt: new Date(Date.now() + 12 * 60 * 60 * 1000).toISOString(),
        remember: false
      };
      saveSession(session);
      return { user: publicUser(user) };
    });
  }

  function updateProfile(body) {
    var user = requireAuth();
    var name = text(body.name, 80);
    if (name.length < 3) throw fail(400, "VALIDATION", "Vui lòng kiểm tra lại thông tin.", { name: "Họ tên phải có ít nhất 3 ký tự." });
    var code = text(body.studentCode, 40).toUpperCase();
    if (code) {
      var owner = codeOwner(code, user.id);
      if (owner) throw fail(409, "STUDENT_CODE_TAKEN", "Mã sinh viên đã thuộc về tài khoản khác.", { studentCode: "Mã sinh viên đã được dùng." });
    }
    user.name = name;
    user.class = text(body.class, 80);
    user.phone = text(body.phone, 40);
    user.studentCode = code;
    user.updatedAt = nowISO();
    saveStore();
    return { user: publicUser(user) };
  }

  function changePassword(body) {
    var user = requireAuth();
    var current = String(body.currentPassword || "");
    var next = String(body.newPassword || "");
    return verifyPassword(user, current).then(function (ok) {
      if (!ok) throw fail(401, "INVALID_PASSWORD", "Mật khẩu hiện tại không đúng.", { currentPassword: "Mật khẩu hiện tại không đúng." });
      if (!validPassword(next)) throw fail(400, "VALIDATION", "Mật khẩu mới chưa hợp lệ.", { newPassword: "Mật khẩu cần ít nhất 8 ký tự, có chữ cái và chữ số." });
      return sha256(next);
    }).then(function (hash) {
      user.passwordHash = hash;
      user.updatedAt = nowISO();
      saveStore();
      return { ok: true };
    });
  }

  function adminList() {
    var current = sessionUser();
    var order = { admin: 0, teacher: 1, student: 2 };
    return store().users.slice().sort(function (a, b) {
      var diff = (order[a.role] == null ? 3 : order[a.role]) - (order[b.role] == null ? 3 : order[b.role]);
      return diff || String(a.name).localeCompare(String(b.name), "vi");
    }).map(function (u) {
      return Object.assign(publicUser(u), {
        lastLoginAt: u.lastLoginAt || null,
        activeSessions: current && current.id === u.id ? 1 : 0,
        online: !!(current && current.id === u.id)
      });
    });
  }

  function validateAdminUser(body, target) {
    var fields = {};
    var name = text(body.name, 80);
    var email = lower(text(body.email, 120));
    var username = lower(text(body.username, 32));
    if (name.length < 3) fields.name = "Họ tên phải có ít nhất 3 ký tự.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) fields.email = "Email chưa hợp lệ.";
    if (!/^[a-z0-9._-]{2,32}$/.test(username)) fields.username = "Tên tài khoản gồm 2–32 ký tự: a-z, 0-9, dấu chấm, gạch dưới, gạch ngang.";
    if (Object.keys(fields).length) throw fail(400, "VALIDATION", "Vui lòng kiểm tra lại thông tin.", fields);
    if (emailExists(email, target && target.id)) throw fail(409, "EMAIL_TAKEN", "Email đã tồn tại.", { email: "Email đã tồn tại." });
    if (usernameExists(username, target && target.id)) throw fail(409, "USERNAME_TAKEN", "Tên tài khoản đã tồn tại.", { username: "Tên tài khoản đã tồn tại." });
    return { name: name, email: email, username: username };
  }

  function countActiveAdmins() {
    return store().users.filter(function (u) { return u.role === "admin" && u.active !== false; }).length;
  }

  function adminCreate(body) {
    var admin = requireAdmin();
    var base = validateAdminUser(body, null);
    var role = ["student", "teacher", "admin"].indexOf(body.role) >= 0 ? body.role : "student";
    var password = String(body.password || "");
    if (!validPassword(password)) {
      throw fail(400, "VALIDATION", "Mật khẩu chưa hợp lệ.", { password: "Mật khẩu cần ít nhất 8 ký tự, có chữ cái và chữ số." });
    }
    var code = text(body.studentCode, 40).toUpperCase();
    if (code && codeOwner(code)) throw fail(409, "STUDENT_CODE_TAKEN", "Mã sinh viên đã được dùng.", { studentCode: "Mã sinh viên đã được dùng." });
    return sha256(password).then(function (hash) {
      var user = {
        id: uid("u"),
        name: base.name,
        email: base.email,
        username: base.username,
        passwordHash: hash,
        role: role,
        class: text(body.class, 80),
        phone: text(body.phone, 40),
        studentCode: code,
        active: true,
        completedLessons: [],
        createdAt: nowISO(),
        updatedAt: null,
        lastLoginAt: null
      };
      store().users.push(user);
      saveStore();
      return { user: publicUser(user), createdBy: admin.id };
    });
  }

  function adminUpdate(id, body) {
    var admin = requireAdmin();
    var target = userById(id);
    if (!target) throw fail(404, "USER_NOT_FOUND", "Không tìm thấy tài khoản.");
    var nextRole = body.role !== undefined ? body.role : target.role;
    if (["student", "teacher", "admin"].indexOf(nextRole) < 0) {
      throw fail(400, "VALIDATION", "Vai trò không hợp lệ.", { role: "Vai trò không hợp lệ." });
    }
    var nextActive = body.active !== undefined ? !!body.active : target.active !== false;
    var isSelf = String(target.id) === String(admin.id);
    if (isSelf && (nextRole !== "admin" || !nextActive)) {
      throw fail(400, "SELF_LOCK", "Không thể tự hạ quyền hoặc khóa tài khoản đang đăng nhập.");
    }
    if (target.role === "admin" && target.active !== false && (nextRole !== "admin" || !nextActive) && countActiveAdmins() <= 1) {
      throw fail(400, "LAST_ADMIN", "Hệ thống cần ít nhất một quản trị viên đang hoạt động.");
    }
    var base = validateAdminUser({
      name: body.name !== undefined ? body.name : target.name,
      email: body.email !== undefined ? body.email : target.email,
      username: body.username !== undefined ? body.username : target.username
    }, target);
    var code = body.studentCode !== undefined ? text(body.studentCode, 40).toUpperCase() : target.studentCode;
    if (body.studentCode !== undefined && code) {
      var owner = codeOwner(code, target.id);
      if (owner) throw fail(409, "STUDENT_CODE_TAKEN", "Mã sinh viên đã được dùng.", { studentCode: "Mã sinh viên đã được dùng." });
    }
    target.name = base.name;
    target.email = base.email;
    target.username = base.username;
    target.role = nextRole;
    target.active = nextActive;
    if (body.class !== undefined) target.class = text(body.class, 80);
    if (body.phone !== undefined) target.phone = text(body.phone, 40);
    target.studentCode = code || "";
    target.updatedAt = nowISO();
    var password = String(body.password || "");
    var pending = password ? sha256(password) : Promise.resolve(null);
    return pending.then(function (hash) {
      var changed = false;
      if (hash) {
        target.passwordHash = hash;
        changed = true;
      }
      saveStore();
      return { user: publicUser(target), passwordChanged: changed, sessionsRevoked: changed || nextActive === false };
    });
  }

  function adminDelete(id) {
    var admin = requireAdmin();
    var target = userById(id);
    if (!target) throw fail(404, "USER_NOT_FOUND", "Không tìm thấy tài khoản.");
    if (String(target.id) === String(admin.id)) throw fail(400, "SELF_DELETE", "Không thể xóa tài khoản đang đăng nhập.");
    if (target.role === "admin" && target.active !== false && countActiveAdmins() <= 1) {
      throw fail(400, "LAST_ADMIN", "Hệ thống cần ít nhất một quản trị viên đang hoạt động.");
    }
    var data = store();
    data.users = data.users.filter(function (u) { return String(u.id) !== String(id); });
    data.members = data.members.filter(function (m) { return String(m.userId) !== String(id); });
    data.submissions = data.submissions.filter(function (s) { return String(s.userId) !== String(id); });
    data.feedback = data.feedback.filter(function (f) { return String(f.userId) !== String(id); });
    saveStore();
    return { ok: true };
  }

  /* ---------- Lớp học ---------- */

  function classById(id) {
    return store().classes.filter(function (c) { return String(c.id) === String(id); })[0] || null;
  }

  function activeMembers(classId) {
    return store().members.filter(function (m) {
      return String(m.classId) === String(classId) && m.status === "active";
    });
  }

  function publishedAssignments(classId) {
    return store().assignments.filter(function (a) {
      return String(a.classId) === String(classId) && a.published !== false;
    });
  }

  function decorateClass(cls) {
    var members = activeMembers(cls.id);
    var assignments = publishedAssignments(cls.id);
    var memberIds = members.map(function (m) { return String(m.userId); });
    var assignmentIds = assignments.map(function (a) { return String(a.id); });
    var subs = store().submissions.filter(function (s) {
      return assignmentIds.indexOf(String(s.assignmentId)) >= 0 && memberIds.indexOf(String(s.userId)) >= 0;
    });
    var graded = subs.filter(function (s) { return s.status === "graded" && s.score != null; });
    var avg = graded.length
      ? round1(graded.reduce(function (sum, s) { return sum + Number(s.score); }, 0) / graded.length)
      : null;
    var total = members.length * assignments.length;
    var teacher = cls.teacherId ? userById(cls.teacherId) : null;
    return {
      id: cls.id,
      code: cls.code,
      name: cls.name,
      subject: cls.subject || "",
      teacherId: cls.teacherId || null,
      teacherName: teacher ? teacher.name : "",
      teacherEmail: teacher ? teacher.email : "",
      semester: cls.semester || "",
      schoolYear: cls.schoolYear || "",
      description: cls.description || "",
      status: cls.status,
      showLeaderboard: !!cls.showLeaderboard,
      createdAt: cls.createdAt,
      updatedAt: cls.updatedAt || null,
      memberCount: members.length,
      assignmentCount: assignments.length,
      avgScore: avg,
      completionRate: total ? Math.round((subs.length / total) * 1000) / 10 : 0
    };
  }

  function listClasses(user) {
    var data = store();
    var rows;
    if (user.role === "admin") rows = data.classes.slice();
    else if (user.role === "teacher") {
      rows = data.classes.filter(function (c) { return String(c.teacherId) === String(user.id); });
    } else {
      var ids = data.members.filter(function (m) {
        return String(m.userId) === String(user.id) && m.status === "active";
      }).map(function (m) { return String(m.classId); });
      rows = data.classes.filter(function (c) { return ids.indexOf(String(c.id)) >= 0; });
    }
    rows.sort(function (a, b) {
      var sa = a.status === "active" ? 0 : 1;
      var sb = b.status === "active" ? 0 : 1;
      if (sa !== sb) return sa - sb;
      if (user.role === "student") return String(a.name).localeCompare(String(b.name), "vi");
      return String(b.createdAt || "").localeCompare(String(a.createdAt || ""));
    });
    return rows.map(decorateClass);
  }

  function classCodeExists(code, excludeId) {
    return store().classes.some(function (c) {
      return lower(c.code) === lower(code) && String(c.id) !== String(excludeId || "");
    });
  }

  function readClassData(body, user, current) {
    var data = {};
    if (body.code !== undefined) {
      var code = text(body.code, 24).toUpperCase();
      if (!/^[A-Z0-9._-]{2,24}$/.test(code)) {
        throw fail(400, "VALIDATION", "Mã lớp không hợp lệ.", { code: "Mã lớp gồm 2–24 ký tự chữ, số, dấu chấm, gạch dưới hoặc gạch ngang." });
      }
      data.code = code;
    }
    if (body.name !== undefined) {
      var name = text(body.name, 80);
      if (name.length < 3) throw fail(400, "VALIDATION", "Tên lớp quá ngắn.", { name: "Tên lớp phải có ít nhất 3 ký tự." });
      data.name = name;
    }
    ["subject", "semester", "schoolYear", "description"].forEach(function (key) {
      if (body[key] !== undefined) data[key] = text(body[key], key === "description" ? 600 : 100);
    });
    if (body.status !== undefined) {
      if (["active", "archived"].indexOf(body.status) < 0) {
        throw fail(400, "VALIDATION", "Trạng thái lớp không hợp lệ.", { status: "Trạng thái lớp không hợp lệ." });
      }
      data.status = body.status;
    }
    if (body.showLeaderboard !== undefined) data.showLeaderboard = !!body.showLeaderboard;
    if (body.teacherId !== undefined) {
      if (user.role !== "admin") data.teacherId = user.id;
      else {
        var teacher = body.teacherId ? userById(body.teacherId) : null;
        if (body.teacherId && (!teacher || teacher.role !== "teacher")) {
          throw fail(400, "VALIDATION", "Giảng viên phụ trách không hợp lệ.", { teacherId: "Giảng viên phụ trách không hợp lệ." });
        }
        data.teacherId = teacher ? teacher.id : null;
      }
    }
    return data;
  }

  function createClass(body, user) {
    var data = readClassData(body, user);
    if (!data.code) throw fail(400, "VALIDATION", "Thiếu mã lớp.", { code: "Nhập mã lớp." });
    if (!data.name) throw fail(400, "VALIDATION", "Thiếu tên lớp.", { name: "Nhập tên lớp." });
    if (classCodeExists(data.code)) throw fail(409, "CLASS_CODE_TAKEN", "Mã lớp đã tồn tại.", { code: "Mã lớp đã tồn tại." });
    var cls = {
      id: uid("cls"),
      code: data.code,
      name: data.name,
      subject: data.subject || "",
      teacherId: user.role === "teacher" ? user.id : (data.teacherId || null),
      semester: data.semester || "",
      schoolYear: data.schoolYear || "",
      description: data.description || "",
      status: data.status === "archived" ? "archived" : "active",
      showLeaderboard: !!data.showLeaderboard,
      createdAt: nowISO(),
      updatedAt: null
    };
    store().classes.push(cls);
    saveStore();
    return decorateClass(cls);
  }

  function updateClass(id, body, user) {
    var cls = staffClass(user, id);
    var data = readClassData(body, user, cls);
    if (data.code && classCodeExists(data.code, cls.id)) {
      throw fail(409, "CLASS_CODE_TAKEN", "Mã lớp đã tồn tại.", { code: "Mã lớp đã tồn tại." });
    }
    ["code", "name", "subject", "semester", "schoolYear", "description", "status", "showLeaderboard", "teacherId"].forEach(function (key) {
      if (data[key] !== undefined) cls[key] = data[key];
    });
    cls.updatedAt = nowISO();
    saveStore();
    return decorateClass(cls);
  }

  function deleteClass(id) {
    var data = store();
    var assignmentIds = data.assignments.filter(function (a) { return String(a.classId) === String(id); })
      .map(function (a) { return String(a.id); });
    data.classes = data.classes.filter(function (c) { return String(c.id) !== String(id); });
    data.members = data.members.filter(function (m) { return String(m.classId) !== String(id); });
    data.assignments = data.assignments.filter(function (a) { return String(a.classId) !== String(id); });
    data.submissions = data.submissions.filter(function (s) { return assignmentIds.indexOf(String(s.assignmentId)) < 0; });
    data.feedback = data.feedback.filter(function (f) { return String(f.classId) !== String(id); });
    saveStore();
    return { ok: true };
  }

  /* ---------- Thành viên ---------- */

  function memberRows(classId) {
    var data = store();
    var list = activeMembers(classId).map(function (m) {
      var u = userById(m.userId);
      if (!u) return null;
      return {
        userId: u.id,
        name: u.name,
        email: u.email,
        username: u.username,
        studentCode: u.studentCode || "",
        active: u.active !== false,
        joinedAt: m.joinedAt,
        role: u.role
      };
    }).filter(Boolean);
    list.sort(function (a, b) { return String(a.name).localeCompare(String(b.name), "vi"); });
    return list;
  }

  function uniqueUsername(email) {
    var base = String(email || "student").split("@")[0].toLowerCase().replace(/[^a-z0-9._-]/g, "") || "student";
    var candidate = base;
    var index = 1;
    while (usernameExists(candidate)) {
      index += 1;
      candidate = base + index;
    }
    return candidate;
  }

  function addMember(classId, payload) {
    var user;
    if (payload.userId) user = userById(payload.userId);
    else {
      user = findStudent(payload.studentCode, payload.email);
      if (user && user.role !== "student") throw fail(400, "NOT_STUDENT", "Tài khoản này không phải sinh viên.");
      if (user && payload.studentCode && user.studentCode && lower(user.studentCode) !== lower(payload.studentCode)) {
        throw fail(400, "CODE_MISMATCH", "MSSV không khớp với tài khoản có email này.");
      }
      if (!user) {
        if (payload.studentCode && codeOwner(payload.studentCode)) {
          throw fail(400, "STUDENT_CODE_TAKEN", "MSSV đã thuộc về một sinh viên khác.");
        }
        var email = lower(text(payload.email, 120));
        if (!email) throw fail(400, "EMAIL_REQUIRED", "Cần email để tạo tài khoản sinh viên mới.");
        if (emailExists(email)) throw fail(400, "EMAIL_TAKEN", "Email đã thuộc về một tài khoản khác.");
        user = {
          id: uid("u"),
          name: text(payload.name, 80) || "Sinh viên",
          email: email,
          username: text(payload.username, 32).toLowerCase() || uniqueUsername(email),
          passwordHash: null,
          role: "student",
          class: text(payload.class, 80),
          phone: text(payload.phone, 40),
          studentCode: text(payload.studentCode, 40).toUpperCase(),
          active: true,
          completedLessons: [],
          createdAt: nowISO(),
          updatedAt: null,
          lastLoginAt: null
        };
        store().users.push(user);
      } else if (payload.studentCode && !user.studentCode) {
        user.studentCode = text(payload.studentCode, 40).toUpperCase();
        user.updatedAt = nowISO();
      }
    }
    if (!user || user.role !== "student") throw fail(400, "STUDENT_NOT_FOUND", "Không tìm thấy sinh viên phù hợp.");
    if (payload.studentCode && !user.studentCode) {
      if (codeOwner(payload.studentCode, user.id)) throw fail(400, "STUDENT_CODE_TAKEN", "MSSV đã thuộc về một sinh viên khác.");
      user.studentCode = text(payload.studentCode, 40).toUpperCase();
      user.updatedAt = nowISO();
    }
    var exists = store().members.some(function (m) {
      return String(m.classId) === String(classId) && String(m.userId) === String(user.id);
    });
    if (exists) throw fail(400, "ALREADY_MEMBER", "Sinh viên đã là thành viên của lớp.");
    store().members.push({ classId: String(classId), userId: user.id, joinedAt: nowISO(), status: "active" });
    saveStore();
    return { userId: user.id, name: user.name, studentCode: user.studentCode };
  }

  function removeMember(classId, userId) {
    var before = store().members.length;
    store().members = store().members.filter(function (m) {
      return !(String(m.classId) === String(classId) && String(m.userId) === String(userId));
    });
    if (store().members.length === before) throw fail(404, "MEMBER_NOT_FOUND", "Sinh viên không thuộc lớp này.");
    saveStore();
    return { ok: true };
  }

  function moveMember(classId, userId, toClassId) {
    var from = store().members.filter(function (m) {
      return String(m.classId) === String(classId) && String(m.userId) === String(userId);
    })[0];
    if (!from) throw fail(400, "NOT_MEMBER", "Sinh viên không thuộc lớp hiện tại.");
    if (!classById(toClassId)) throw fail(404, "CLASS_NOT_FOUND", "Không tìm thấy lớp đích.");
    var exists = store().members.some(function (m) {
      return String(m.classId) === String(toClassId) && String(m.userId) === String(userId);
    });
    if (exists) throw fail(400, "ALREADY_MEMBER", "Sinh viên đã thuộc lớp đích.");
    from.classId = String(toClassId);
    from.joinedAt = nowISO();
    saveStore();
    return { ok: true };
  }

  function importMembers(classId, rows) {
    var summary = { added: 0, linked: 0, skipped: 0, errors: [] };
    rows.forEach(function (row, index) {
      try {
        var code = text(row.studentCode, 40);
        var email = lower(text(row.email, 120));
        if (!code || !/^[A-Za-z0-9._-]{3,20}$/.test(code)) {
          summary.errors.push({ row: index + 2, studentCode: code, message: "MSSV không hợp lệ (3–20 ký tự chữ, số, ., _, -)." });
          return;
        }
        if (!row.name || text(row.name, 80).length < 3) {
          summary.errors.push({ row: index + 2, studentCode: code, message: "Họ tên phải có ít nhất 3 ký tự." });
          return;
        }
        var before = findStudent(code, email);
        addMember(classId, {
          studentCode: code,
          email: email,
          name: text(row.name, 80),
          username: row.username ? lower(row.username) : "",
          class: row.className || ""
        });
        if (before) summary.linked += 1;
        else summary.added += 1;
      } catch (err) {
        if (err.code === "ALREADY_MEMBER") summary.skipped += 1;
        else summary.errors.push({ row: index + 2, studentCode: String(row.studentCode || ""), message: err.message });
      }
    });
    return summary;
  }

  function searchStudents(keyword) {
    var q = lower(keyword);
    var rows = store().users.filter(function (u) {
      return u.role === "student" && (!q ||
        lower(u.name).indexOf(q) >= 0 ||
        lower(u.email).indexOf(q) >= 0 ||
        lower(u.username).indexOf(q) >= 0 ||
        lower(u.studentCode).indexOf(q) >= 0);
    }).slice(0, 20);
    rows.sort(function (a, b) { return String(a.name).localeCompare(String(b.name), "vi"); });
    return rows.map(function (u) {
      return {
        id: u.id,
        name: u.name,
        email: u.email,
        username: u.username,
        studentCode: u.studentCode || "",
        active: u.active !== false,
        class: u.class || ""
      };
    });
  }

  /* ---------- Bài tập & bài nộp ---------- */

  function assignmentRows(classId, filters) {
    var f = filters || {};
    var subs = store().submissions;
    return store().assignments.filter(function (a) {
      if (String(a.classId) !== String(classId) || a.published === false) return false;
      if (f.assignmentId && String(a.id) !== String(f.assignmentId)) return false;
      if (f.from && String(a.dueAt || "") < String(f.from)) return false;
      if (f.to && String(a.dueAt || "") > String(f.to)) return false;
      return true;
    }).sort(function (a, b) {
      return String(a.dueAt || "").localeCompare(String(b.dueAt || "")) ||
        String(a.createdAt || "").localeCompare(String(b.createdAt || ""));
    }).map(function (a) {
      var rows = subs.filter(function (s) { return String(s.assignmentId) === String(a.id); });
      var graded = rows.filter(function (s) { return s.status === "graded" && s.score != null; });
      return {
        id: a.id,
        classId: a.classId,
        title: a.title,
        description: a.description || "",
        dueAt: a.dueAt || null,
        maxScore: Number(a.maxScore || 10),
        published: true,
        createdBy: a.createdBy || null,
        createdAt: a.createdAt,
        updatedAt: a.updatedAt || null,
        submittedCount: rows.length,
        gradedCount: rows.filter(function (s) { return s.status === "graded"; }).length,
        pendingCount: rows.filter(function (s) { return s.status === "submitted"; }).length,
        avgScore: graded.length
          ? round1(graded.reduce(function (sum, s) { return sum + Number(s.score); }, 0) / graded.length)
          : null
      };
    });
  }

  function getAssignment(id) {
    var a = store().assignments.filter(function (row) { return String(row.id) === String(id); })[0];
    if (!a) return null;
    var cls = classById(a.classId);
    return {
      id: a.id,
      classId: a.classId,
      classCode: cls ? cls.code : "",
      className: cls ? cls.name : "",
      classTeacherId: cls ? cls.teacherId : null,
      title: a.title,
      description: a.description || "",
      dueAt: a.dueAt || null,
      maxScore: Number(a.maxScore || 10),
      published: a.published !== false,
      createdBy: a.createdBy || null,
      createdAt: a.createdAt,
      updatedAt: a.updatedAt || null
    };
  }

  function readDueDate(value) {
    var date = text(value, 30);
    if (!date) return null;
    if (!/^\d{4}-\d{2}-\d{2}/.test(date)) {
      throw fail(400, "VALIDATION", "Hạn nộp không hợp lệ.", { dueAt: "Hạn nộp phải có dạng YYYY-MM-DD." });
    }
    return date.slice(0, 10);
  }

  function createAssignment(classId, body, user) {
    var title = text(body.title, 140);
    if (title.length < 3) throw fail(400, "VALIDATION", "Tên bài tập quá ngắn.", { title: "Tên bài tập phải có ít nhất 3 ký tự." });
    var maxScore = body.maxScore === undefined ? 10 : Number(body.maxScore);
    if (!isFinite(maxScore) || maxScore <= 0 || maxScore > 100) {
      throw fail(400, "VALIDATION", "Điểm tối đa không hợp lệ.", { maxScore: "Điểm tối đa phải nằm trong khoảng 0–100." });
    }
    var assignment = {
      id: uid("asg"),
      classId: String(classId),
      title: title,
      description: text(body.description, 1200),
      dueAt: readDueDate(body.dueAt),
      maxScore: Math.round(maxScore * 10) / 10,
      published: body.published !== false,
      createdBy: user.id,
      createdAt: nowISO(),
      updatedAt: null
    };
    store().assignments.push(assignment);
    saveStore();
    return getAssignment(assignment.id);
  }

  function updateAssignment(id, body) {
    var a = store().assignments.filter(function (row) { return String(row.id) === String(id); })[0];
    if (!a) throw fail(404, "ASSIGNMENT_NOT_FOUND", "Không tìm thấy bài tập.");
    if (body.title !== undefined) {
      var title = text(body.title, 140);
      if (title.length < 3) throw fail(400, "VALIDATION", "Tên bài tập quá ngắn.", { title: "Tên bài tập phải có ít nhất 3 ký tự." });
      a.title = title;
    }
    if (body.description !== undefined) a.description = text(body.description, 1200);
    if (body.dueAt !== undefined) a.dueAt = readDueDate(body.dueAt);
    if (body.maxScore !== undefined) {
      var maxScore = Number(body.maxScore);
      if (!isFinite(maxScore) || maxScore <= 0 || maxScore > 100) {
        throw fail(400, "VALIDATION", "Điểm tối đa không hợp lệ.", { maxScore: "Điểm tối đa phải nằm trong khoảng 0–100." });
      }
      a.maxScore = Math.round(maxScore * 10) / 10;
    }
    if (body.published !== undefined) a.published = !!body.published;
    a.updatedAt = nowISO();
    saveStore();
    return getAssignment(a.id);
  }

  function deleteAssignment(id) {
    store().assignments = store().assignments.filter(function (a) { return String(a.id) !== String(id); });
    store().submissions = store().submissions.filter(function (s) { return String(s.assignmentId) !== String(id); });
    saveStore();
    return { ok: true };
  }

  function submissionsForClass(classId, filters) {
    var f = filters || {};
    var data = store();
    var assignmentMap = {};
    data.assignments.forEach(function (a) { assignmentMap[String(a.id)] = a; });
    return data.submissions.filter(function (s) {
      var a = assignmentMap[String(s.assignmentId)];
      if (!a || a.published === false || String(a.classId) !== String(classId)) return false;
      if (f.assignmentId && String(a.id) !== String(f.assignmentId)) return false;
      if (f.from && String(a.dueAt || "") < String(f.from)) return false;
      if (f.to && String(a.dueAt || "") > String(f.to)) return false;
      return true;
    }).map(function (s) {
      var a = assignmentMap[String(s.assignmentId)];
      var u = userById(s.userId);
      return {
        id: s.id,
        assignmentId: s.assignmentId,
        assignmentTitle: a.title,
        userId: s.userId,
        studentName: u ? u.name : "",
        studentCode: u ? u.studentCode : "",
        dueAt: a.dueAt || null,
        maxScore: Number(a.maxScore || 10),
        submittedAt: s.submittedAt,
        status: s.status,
        late: !!s.late,
        score: s.score == null ? null : Number(s.score),
        feedback: s.feedback || "",
        gradedAt: s.gradedAt || null,
        gradedBy: s.gradedBy || null
      };
    });
  }

  function listAssignmentSubmissions(assignmentId) {
    var asg = getAssignment(assignmentId);
    if (!asg) return null;
    var rows = memberRows(asg.classId).map(function (m) {
      var sub = store().submissions.filter(function (s) {
        return String(s.assignmentId) === String(assignmentId) && String(s.userId) === String(m.userId);
      })[0];
      return {
        userId: m.userId,
        name: m.name,
        studentCode: m.studentCode || "",
        email: m.email,
        active: m.active,
        submissionId: sub ? sub.id : null,
        submittedAt: sub ? sub.submittedAt : null,
        status: sub ? sub.status : "not_submitted",
        late: sub ? !!sub.late : false,
        score: sub && sub.score != null ? Number(sub.score) : null,
        feedback: sub ? (sub.feedback || "") : "",
        gradedAt: sub ? (sub.gradedAt || null) : null
      };
    });
    return { assignment: asg, rows: rows };
  }

  function gradeSubmission(id, body, user) {
    var sub = store().submissions.filter(function (s) { return String(s.id) === String(id); })[0];
    if (!sub) throw fail(404, "SUBMISSION_NOT_FOUND", "Không tìm thấy bài nộp.");
    var asg = store().assignments.filter(function (a) { return String(a.id) === String(sub.assignmentId); })[0];
    var max = asg ? Number(asg.maxScore || 10) : 10;
    var score = null;
    if (body.score !== null && body.score !== undefined && body.score !== "") {
      score = Number(body.score);
      if (!isFinite(score) || score < 0 || score > max) {
        throw fail(400, "VALIDATION", "Điểm không hợp lệ.", { score: "Điểm phải nằm trong khoảng 0–" + max + "." });
      }
      score = Math.round(score * 10) / 10;
    }
    sub.score = score;
    sub.feedback = text(body.feedback, 1000);
    sub.status = score == null ? "submitted" : "graded";
    sub.gradedAt = score == null ? null : nowISO();
    sub.gradedBy = score == null ? null : user.id;
    saveStore();
    return { ok: true, classId: asg ? asg.classId : null, score: score };
  }

  /* ---------- Phân tích ---------- */

  function computeAnalytics(classId, options) {
    var opts = options || {};
    var cls = classById(classId);
    if (!cls) return null;
    var decorated = decorateClass(cls);
    var members = memberRows(classId);
    var assignments = assignmentRows(classId, opts);
    var assignmentIds = assignments.map(function (a) { return String(a.id); });
    var submissions = submissionsForClass(classId, opts).filter(function (s) {
      return assignmentIds.indexOf(String(s.assignmentId)) >= 0;
    });
    var subMap = {};
    submissions.forEach(function (s) { subMap[s.assignmentId + ":" + s.userId] = s; });

    var rows = members.map(function (member) {
      var gradedCount = 0;
      var submittedCount = 0;
      var completedCount = 0;
      var lateCount = 0;
      var onTimeCount = 0;
      var scoreSum = 0;
      assignments.forEach(function (asg) {
        var sub = subMap[asg.id + ":" + member.userId];
        if (!sub) return;
        completedCount += 1;
        if (sub.status === "graded") {
          gradedCount += 1;
          if (sub.score != null) scoreSum += sub.score;
        } else submittedCount += 1;
        if (sub.late) lateCount += 1;
        else onTimeCount += 1;
      });
      var total = assignments.length;
      return {
        userId: member.userId,
        name: member.name,
        email: member.email,
        studentCode: member.studentCode,
        active: member.active,
        joinedAt: member.joinedAt,
        totalAssignments: total,
        completedCount: completedCount,
        gradedCount: gradedCount,
        pendingCount: submittedCount,
        missingCount: Math.max(0, total - completedCount),
        lateCount: lateCount,
        onTimeCount: onTimeCount,
        avgScore: gradedCount ? round1(scoreSum / gradedCount) : null,
        completionRate: total ? Math.round((completedCount / total) * 1000) / 10 : 0
      };
    });

    var gradedScores = submissions.filter(function (s) {
      return s.status === "graded" && s.score != null;
    }).map(function (s) { return s.score; });
    var completionValues = rows.map(function (r) { return r.completionRate; });
    var stats = {
      totalStudents: rows.length,
      avgScore: gradedScores.length
        ? round1(gradedScores.reduce(function (sum, v) { return sum + v; }, 0) / gradedScores.length)
        : null,
      avgCompletion: completionValues.length
        ? round1(completionValues.reduce(function (sum, v) { return sum + v; }, 0) / completionValues.length)
        : 0,
      incompleteStudents: rows.filter(function (r) { return r.completionRate < 100; }).length,
      belowAverage: rows.filter(function (r) { return r.avgScore != null && r.avgScore < 5; }).length,
      assignmentCount: assignments.length,
      pendingCount: submissions.filter(function (s) { return s.status === "submitted"; }).length,
      lateCount: rows.reduce(function (sum, r) { return sum + r.lateCount; }, 0)
    };

    var bands = [
      { key: "excellent", label: "Xuất sắc (90–100%)", min: 90, max: 101, count: 0 },
      { key: "good", label: "Tốt (75–89%)", min: 75, max: 90, count: 0 },
      { key: "average", label: "Trung bình (50–74%)", min: 50, max: 75, count: 0 },
      { key: "improve", label: "Cần cải thiện (<50%)", min: -1, max: 50, count: 0 }
    ];
    rows.forEach(function (r) {
      var band = bands.filter(function (b) { return r.completionRate >= b.min && r.completionRate < b.max; })[0];
      if (band) band.count += 1;
    });

    var buckets = [
      { label: "0–3.9", min: 0, max: 4, count: 0 },
      { label: "4.0–5.4", min: 4, max: 5.5, count: 0 },
      { label: "5.5–6.9", min: 5.5, max: 7, count: 0 },
      { label: "7.0–8.4", min: 7, max: 8.5, count: 0 },
      { label: "8.5–10", min: 8.5, max: 10.01, count: 0 }
    ];
    rows.forEach(function (r) {
      if (r.avgScore == null) return;
      var bucket = buckets.filter(function (b) { return r.avgScore >= b.min && r.avgScore < b.max; })[0];
      if (bucket) bucket.count += 1;
    });

    var sort = opts.sort || "score";
    var ranked = rows.slice().sort(function (a, b) {
      if (sort === "completion") return b.completionRate - a.completionRate || (b.avgScore || 0) - (a.avgScore || 0);
      if (sort === "composite") {
        var av = (a.avgScore || 0) * 0.7 + (a.completionRate / 10) * 0.3;
        var bv = (b.avgScore || 0) * 0.7 + (b.completionRate / 10) * 0.3;
        return bv - av;
      }
      return (b.avgScore == null ? -1 : b.avgScore) - (a.avgScore == null ? -1 : a.avgScore);
    }).map(function (row, index) { return Object.assign({}, row, { rank: index + 1 }); });

    var attention = rows.filter(function (r) {
      return (r.avgScore != null && r.avgScore < 5) || r.completionRate < 50 || r.lateCount >= 2 || r.missingCount >= 2;
    }).map(function (r) {
      var reasons = [];
      if (r.avgScore != null && r.avgScore < 5) reasons.push("Điểm trung bình dưới 5");
      if (r.completionRate < 50) reasons.push("Hoàn thành dưới 50% bài tập");
      if (r.lateCount >= 2) reasons.push(r.lateCount + " lần nộp trễ");
      if (r.missingCount >= 2) reasons.push(r.missingCount + " bài chưa nộp");
      return Object.assign({}, r, {
        reasons: reasons,
        severity: (r.avgScore != null && r.avgScore < 5) || r.completionRate < 50 ? "high" : "medium"
      });
    }).sort(function (a, b) {
      if (a.severity === b.severity) return (a.avgScore || 0) - (b.avgScore || 0);
      return a.severity === "high" ? -1 : 1;
    });

    var activity = [];
    submissions.forEach(function (s) {
      activity.push({
        type: "submitted",
        studentId: s.userId,
        studentName: s.studentName,
        assignmentTitle: s.assignmentTitle,
        at: s.submittedAt,
        late: s.late
      });
      if (s.status === "graded" && s.gradedAt) {
        activity.push({
          type: "graded",
          studentId: s.userId,
          studentName: s.studentName,
          assignmentTitle: s.assignmentTitle,
          at: s.gradedAt,
          score: s.score
        });
      }
    });
    activity.sort(function (a, b) { return new Date(b.at || 0) - new Date(a.at || 0); });

    return {
      class: decorated,
      members: rows.length,
      stats: stats,
      students: rows,
      scoreChart: rows.slice().sort(function (a, b) {
        return (b.avgScore == null ? -1 : b.avgScore) - (a.avgScore == null ? -1 : a.avgScore);
      }).map(function (r) {
        return { label: r.studentCode || r.name, name: r.name, code: r.studentCode, value: r.avgScore };
      }),
      completionChart: rows.slice().sort(function (a, b) {
        return b.completionRate - a.completionRate;
      }).map(function (r) {
        return { label: r.studentCode || r.name, name: r.name, code: r.studentCode, value: r.completionRate };
      }),
      bands: bands,
      buckets: buckets,
      scatter: rows.map(function (r) {
        return { x: r.completionRate, y: r.avgScore, name: r.name, code: r.studentCode, id: r.userId, gradedCount: r.gradedCount };
      }),
      ranking: ranked,
      attention: attention,
      activity: activity.slice(0, 12),
      assignments: assignments.map(function (a) { return { id: a.id, title: a.title, dueAt: a.dueAt }; }),
      sort: sort
    };
  }

  function listFeedback(classId, userId) {
    return store().feedback.filter(function (f) {
      return String(f.classId) === String(classId) && String(f.userId) === String(userId);
    }).sort(function (a, b) {
      return String(b.createdAt).localeCompare(String(a.createdAt));
    }).map(function (f) {
      var author = f.authorId ? userById(f.authorId) : null;
      return {
        id: f.id,
        classId: f.classId,
        userId: f.userId,
        authorId: f.authorId || null,
        authorName: author ? author.name : "Giảng viên",
        note: f.note,
        createdAt: f.createdAt
      };
    });
  }

  function getStudentProfile(classId, userId) {
    var cls = classById(classId);
    if (!cls) return null;
    var member = memberRows(classId).filter(function (m) { return String(m.userId) === String(userId); })[0];
    if (!member) return null;
    var assignments = assignmentRows(classId);
    var submissions = submissionsForClass(classId).filter(function (s) { return String(s.userId) === String(userId); });
    var subMap = {};
    submissions.forEach(function (s) { subMap[s.assignmentId] = s; });
    var history = assignments.map(function (asg) {
      var sub = subMap[asg.id];
      var status = sub ? (sub.status === "graded" ? "graded" : "submitted") : "missing";
      return {
        assignmentId: asg.id,
        title: asg.title,
        assignedAt: asg.createdAt,
        dueAt: asg.dueAt,
        submittedAt: sub ? sub.submittedAt : null,
        status: status,
        late: sub ? sub.late : false,
        score: sub ? sub.score : null,
        feedback: sub ? sub.feedback : "",
        gradedAt: sub ? sub.gradedAt : null
      };
    });
    var graded = history.filter(function (h) { return h.status === "graded" && h.score != null; });
    var scores = graded.map(function (h) { return h.score; });
    var completionSeries = [];
    var done = 0;
    history.forEach(function (h, index) {
      if (h.status !== "missing") done += 1;
      completionSeries.push({
        label: h.title,
        date: h.dueAt,
        value: Math.round((done / (index + 1)) * 1000) / 10
      });
    });
    return {
      class: decorateClass(cls),
      student: member,
      stats: {
        avgScore: scores.length ? round1(scores.reduce(function (sum, v) { return sum + v; }, 0) / scores.length) : null,
        maxScore: scores.length ? Math.max.apply(null, scores) : null,
        minScore: scores.length ? Math.min.apply(null, scores) : null,
        lateCount: history.filter(function (h) { return h.late; }).length,
        missingCount: history.filter(function (h) { return h.status === "missing"; }).length,
        completedCount: history.filter(function (h) { return h.status !== "missing"; }).length,
        gradedCount: graded.length,
        completionRate: history.length
          ? Math.round((history.filter(function (h) { return h.status !== "missing"; }).length / history.length) * 1000) / 10
          : 0
      },
      history: history,
      scoreSeries: history.map(function (h) {
        return { label: h.title, date: h.dueAt, value: h.status === "graded" ? h.score : null };
      }),
      completionSeries: completionSeries,
      feedback: listFeedback(classId, userId)
    };
  }

  function addFeedback(classId, userId, note, author) {
    var feedback = {
      id: uid("fb"),
      classId: String(classId),
      userId: String(userId),
      authorId: author.id,
      note: text(note, 600),
      createdAt: nowISO()
    };
    store().feedback.push(feedback);
    saveStore();
    return listFeedback(classId, userId)[0];
  }

  function classComparison(user) {
    return listClasses(user).map(function (c) {
      return {
        id: c.id,
        code: c.code,
        name: c.name,
        teacherName: c.teacherName,
        status: c.status,
        memberCount: c.memberCount,
        assignmentCount: c.assignmentCount,
        avgScore: c.avgScore,
        completionRate: c.completionRate
      };
    });
  }

  /* ---------- CSV ---------- */

  function csvCell(value) {
    var s = value == null ? "" : String(value);
    if (/[",\r\n]/.test(s)) return '"' + s.replace(/"/g, '""') + '"';
    return s;
  }

  function csvText(rows) {
    return "\uFEFF" + rows.map(function (row) {
      return row.map(csvCell).join(",");
    }).join("\r\n");
  }

  function csvRowsFor(path, user) {
    var match = path.match(/^\/api\/classes\/([^/]+)\/(members\/export|report)\.csv$/);
    if (!match) return null;
    var cls = staffClass(user, decodeURIComponent(match[1]));
    var analytics = computeAnalytics(cls.id, {});
    var rows;
    if (match[2] === "members") {
      rows = [["MSSV", "Họ tên", "Email", "Tên tài khoản", "Lớp", "Trạng thái", "Ngày tham gia", "Điểm trung bình", "Tỷ lệ hoàn thành (%)"]];
      (analytics ? analytics.students : []).forEach(function (m) {
        rows.push([
          m.studentCode, m.name, m.email, "", cls.name,
          m.active ? "Hoạt động" : "Đang khóa",
          String(m.joinedAt || "").slice(0, 10),
          m.avgScore == null ? "" : m.avgScore,
          m.completionRate
        ]);
      });
    } else {
      rows = [["MSSV", "Họ tên", "Email", "Điểm trung bình", "Tỷ lệ hoàn thành (%)", "Đã hoàn thành", "Đã chấm", "Chờ chấm", "Chưa nộp", "Nộp trễ"]];
      (analytics ? analytics.students : []).forEach(function (m) {
        rows.push([m.studentCode, m.name, m.email, m.avgScore == null ? "" : m.avgScore,
          m.completionRate, m.completedCount, m.gradedCount, m.pendingCount, m.missingCount, m.lateCount]);
      });
      rows.push([]);
      rows.push(["Lớp", cls.name, "Mã lớp", cls.code, "Giảng viên", (userById(cls.teacherId) || {}).name || ""]);
      if (analytics) {
        rows.push(["Tổng sinh viên", analytics.stats.totalStudents, "Điểm TB lớp", analytics.stats.avgScore,
          "Hoàn thành TB (%)", analytics.stats.avgCompletion, "Bài tập", analytics.stats.assignmentCount]);
      }
    }
    return csvText(rows);
  }

  function jsonResponse(payload, status) {
    return new Response(JSON.stringify(payload), {
      status: status || 200,
      headers: { "Content-Type": "application/json; charset=utf-8" }
    });
  }

  function errorResponse(err) {
    return jsonResponse({
      error: {
        code: (err && err.code) || "ERROR",
        message: (err && err.message) || "Yêu cầu không thành công.",
        fields: err && err.fields ? err.fields : undefined
      }
    }, (err && err.status) || 400);
  }

  var nativeFetch = window.fetch ? window.fetch.bind(window) : null;
  if (nativeFetch) {
    window.fetch = function (input, init) {
      var url = typeof input === "string" ? input : (input && input.url) || "";
      var path = url;
      try { path = new URL(url, location.href).pathname; } catch (err) { path = url; }

      if (/^\/api\/classes\/[^/]+\/(members\/export|report)\.csv$/.test(path)) {
        try {
          var user = requireStaff();
          var csv = csvRowsFor(path, user);
          return Promise.resolve(new Response(csv, {
            status: 200,
            headers: { "Content-Type": "text/csv; charset=utf-8" }
          }));
        } catch (err) {
          return Promise.reject(err);
        }
      }

      if (path.indexOf("/api/") === 0) {
        var opts = init || {};
        var method = String(opts.method || "GET").toUpperCase();
        var body = undefined;
        if (typeof opts.body === "string" && opts.body) {
          try { body = JSON.parse(opts.body); } catch (err) { body = {}; }
        }
        return request(method, path.slice(4), body)
          .then(function (data) { return jsonResponse(data, 200); })
          .catch(function (err) { return errorResponse(err); });
      }

      return nativeFetch(input, init);
    };
  }

  /* ---------- Router API ---------- */

  function parsePath(raw) {
    var url = new URL(raw, "https://static.local");
    return { path: url.pathname, query: url.searchParams };
  }

  function request(method, rawPath, body) {
    return Promise.resolve().then(function () {
      var parsed = parsePath(rawPath);
      var p = parsed.path;
      var m = method.toUpperCase();
      var data = body || {};
      var match;

      if (p === "/auth/me" && m === "GET") {
        var user = requireAuth();
        return sessionPayload(user, readSession());
      }
      if (p === "/auth/login" && m === "POST") {
        return login(data.identifier, data.password, data.remember);
      }
      if (p === "/auth/register" && m === "POST") {
        return register(data);
      }
      if (p === "/auth/logout" && m === "POST") {
        clearSession();
        return { ok: true };
      }
      if (p === "/auth/forgot-password" || p === "/auth/reset-password") {
        throw fail(400, "STATIC_UNAVAILABLE", "Bản demo tĩnh không gửi email đặt lại mật khẩu. Hãy dùng mật khẩu demo Agri@123.");
      }

      if (p === "/users" && m === "GET") {
        requireAuth();
        return { users: store().users.map(publicUser) };
      }
      if (p === "/users/me" && m === "PATCH") return updateProfile(data);
      if (p === "/users/me/password" && m === "POST") return changePassword(data);

      if (p === "/admin/users" && m === "GET") {
        requireAdmin();
        return { users: adminList() };
      }
      if (p === "/admin/users" && m === "POST") return adminCreate(data);
      match = p.match(/^\/admin\/users\/([^/]+)$/);
      if (match && m === "PATCH") return adminUpdate(decodeURIComponent(match[1]), data);
      if (match && m === "DELETE") return adminDelete(decodeURIComponent(match[1]));

      if (p === "/staff/teachers" && m === "GET") {
        requireAdmin();
        return {
          teachers: store().users.filter(function (u) { return u.role === "teacher"; })
            .sort(function (a, b) { return String(a.name).localeCompare(String(b.name), "vi"); })
            .map(function (u) { return { id: u.id, name: u.name, email: u.email }; })
        };
      }
      if (p === "/staff/students" && m === "GET") {
        requireStaff();
        return { students: searchStudents(parsed.query.get("q") || "") };
      }
      if (p === "/analytics/classes" && m === "GET") {
        return { classes: classComparison(requireStaff()) };
      }

      if (p === "/classes" && m === "GET") {
        return { classes: listClasses(requireAuth()) };
      }
      if (p === "/classes" && m === "POST") {
        return { class: createClass(data, requireStaff()) };
      }

      match = p.match(/^\/classes\/([^/]+)$/);
      if (match) {
        var singleId = decodeURIComponent(match[1]);
        if (m === "GET") {
          var viewer = requireStaff();
          return { class: decorateClass(staffClass(viewer, singleId)) };
        }
        if (m === "PATCH") {
          return { class: updateClass(singleId, data, requireStaff()) };
        }
        if (m === "DELETE") {
          requireAdmin();
          if (!classById(singleId)) throw fail(404, "CLASS_NOT_FOUND", "Không tìm thấy lớp học.");
          return deleteClass(singleId);
        }
      }

      match = p.match(/^\/classes\/([^/]+)\/analytics$/);
      if (match && m === "GET") {
        var au = requireStaff();
        var acid = decodeURIComponent(match[1]);
        staffClass(au, acid);
        return {
          analytics: computeAnalytics(acid, {
            assignmentId: text(parsed.query.get("assignment"), 60),
            from: text(parsed.query.get("from"), 30),
            to: text(parsed.query.get("to"), 30),
            sort: text(parsed.query.get("sort"), 20)
          })
        };
      }

      match = p.match(/^\/classes\/([^/]+)\/members\/import$/);
      if (match && m === "POST") {
        var iu = requireStaff();
        var icid = decodeURIComponent(match[1]);
        staffClass(iu, icid);
        if (!Array.isArray(data.rows) || !data.rows.length) {
          throw fail(400, "VALIDATION", "Không có dòng dữ liệu để nhập.", { rows: "Không có dòng dữ liệu để nhập." });
        }
        if (data.rows.length > 500) {
          throw fail(400, "VALIDATION", "Quá nhiều dòng.", { rows: "Mỗi lần chỉ nhập tối đa 500 sinh viên." });
        }
        return { summary: importMembers(icid, data.rows) };
      }

      match = p.match(/^\/classes\/([^/]+)\/members\/([^/]+)\/move$/);
      if (match && m === "POST") {
        var mu = requireStaff();
        var mcid = decodeURIComponent(match[1]);
        staffClass(mu, mcid);
        var toClassId = text(data.toClassId, 60);
        if (!toClassId) throw fail(400, "VALIDATION", "Chọn lớp đích.", { toClassId: "Chọn lớp đích." });
        staffClass(mu, toClassId);
        return moveMember(mcid, decodeURIComponent(match[2]), toClassId);
      }

      match = p.match(/^\/classes\/([^/]+)\/members\/([^/]+)$/);
      if (match && m === "DELETE") {
        var du = requireStaff();
        var dcid = decodeURIComponent(match[1]);
        staffClass(du, dcid);
        return removeMember(dcid, decodeURIComponent(match[2]));
      }

      match = p.match(/^\/classes\/([^/]+)\/members$/);
      if (match && m === "GET") {
        var gu = requireStaff();
        var gcid = decodeURIComponent(match[1]);
        staffClass(gu, gcid);
        var analytics = computeAnalytics(gcid, {});
        return { members: analytics ? analytics.students : [] };
      }
      if (match && m === "POST") {
        var pu = requireStaff();
        var pcid = decodeURIComponent(match[1]);
        staffClass(pu, pcid);
        return { member: addMember(pcid, data) };
      }

      match = p.match(/^\/classes\/([^/]+)\/assignments$/);
      if (match) {
        var cu = requireStaff();
        var ccid = decodeURIComponent(match[1]);
        staffClass(cu, ccid);
        if (m === "GET") return { assignments: assignmentRows(ccid) };
        if (m === "POST") return { assignment: createAssignment(ccid, data, cu) };
      }

      match = p.match(/^\/assignments\/([^/]+)\/submissions$/);
      if (match && m === "GET") {
        var su = requireStaff();
        var asg = getAssignment(decodeURIComponent(match[1]));
        if (!asg) throw fail(404, "ASSIGNMENT_NOT_FOUND", "Không tìm thấy bài tập.");
        staffClass(su, asg.classId);
        return listAssignmentSubmissions(asg.id);
      }

      match = p.match(/^\/assignments\/([^/]+)$/);
      if (match) {
        var asg2 = getAssignment(decodeURIComponent(match[1]));
        if (!asg2) throw fail(404, "ASSIGNMENT_NOT_FOUND", "Không tìm thấy bài tập.");
        var asgu = requireStaff();
        staffClass(asgu, asg2.classId);
        if (m === "PATCH") return { assignment: updateAssignment(asg2.id, data) };
        if (m === "DELETE") return deleteAssignment(asg2.id);
      }

      match = p.match(/^\/submissions\/([^/]+)\/grade$/);
      if (match && m === "PATCH") {
        var gu2 = requireStaff();
        var sub = store().submissions.filter(function (s) { return String(s.id) === decodeURIComponent(match[1]); })[0];
        if (!sub) throw fail(404, "SUBMISSION_NOT_FOUND", "Không tìm thấy bài nộp.");
        var asg3 = store().assignments.filter(function (a) { return String(a.id) === String(sub.assignmentId); })[0];
        if (asg3) staffClass(gu2, asg3.classId);
        return gradeSubmission(sub.id, data, gu2);
      }

      match = p.match(/^\/students\/([^/]+)\/profile$/);
      if (match && m === "GET") {
        var viewer = requireAuth();
        var uid2 = decodeURIComponent(match[1]);
        var classId = text(parsed.query.get("classId"), 60);
        if (!classId) throw fail(400, "VALIDATION", "Thiếu lớp học cần xem.", { classId: "Thiếu lớp học cần xem." });
        if (viewer.role === "student" && String(viewer.id) !== String(uid2)) {
          throw fail(403, "FORBIDDEN", "Bạn chỉ xem được hồ sơ của chính mình.");
        }
        if (viewer.role !== "student") staffClass(viewer, classId);
        else if (!classById(classId)) throw fail(404, "CLASS_NOT_FOUND", "Không tìm thấy lớp học.");
        var profile = getStudentProfile(classId, uid2);
        if (!profile) throw fail(404, "STUDENT_NOT_IN_CLASS", "Sinh viên không thuộc lớp này.");
        return { profile: profile };
      }

      match = p.match(/^\/students\/([^/]+)\/feedback$/);
      if (match && m === "POST") {
        var author = requireStaff();
        var studentId = decodeURIComponent(match[1]);
        var clsId = text(data.classId, 60);
        if (!clsId) throw fail(400, "VALIDATION", "Thiếu lớp học.", { classId: "Thiếu lớp học." });
        staffClass(author, clsId);
        if (!getStudentProfile(clsId, studentId)) throw fail(404, "STUDENT_NOT_IN_CLASS", "Sinh viên không thuộc lớp này.");
        if (text(data.note, 600).length < 3) {
          throw fail(400, "VALIDATION", "Nhận xét quá ngắn.", { note: "Nhận xét phải có ít nhất 3 ký tự." });
        }
        return { feedback: addFeedback(clsId, studentId, data.note, author) };
      }

      throw fail(404, "NOT_FOUND", "Không tìm thấy API tĩnh: " + m + " " + p);
    });
  }

  /* ---------- Gắn vào client ---------- */

  Auth.hasServer = function () { return true; };
  Auth.request = request;

  window.AgriStatic = {
    active: true,
    reset: function () {
      resetStore();
      location.reload();
    }
  };

  /* ---------- Nhãn demo ---------- */

  function mountBadge() {
    if (document.getElementById("agri-static-badge")) return;
    var badge = document.createElement("div");
    badge.id = "agri-static-badge";
    badge.setAttribute("role", "note");
    badge.style.cssText = "position:fixed;left:12px;bottom:12px;z-index:9999;display:flex;gap:8px;align-items:center;" +
      "background:rgba(27,94,32,.94);color:#fff;font:12px/1.3 system-ui,sans-serif;padding:7px 10px;" +
      "border-radius:999px;box-shadow:0 6px 18px rgba(0,0,0,.18);max-width:calc(100vw - 24px)";
    badge.innerHTML = '<span><b>DEMO TĨNH</b> · dữ liệu mẫu trong trình duyệt</span>' +
      '<button type="button" style="border:0;border-radius:999px;padding:3px 8px;cursor:pointer;' +
      'background:rgba(255,255,255,.18);color:#fff;font:inherit">Đặt lại</button>';
    badge.querySelector("button").addEventListener("click", function () {
      if (window.confirm("Khôi phục dữ liệu demo ban đầu trên trình duyệt này?")) window.AgriStatic.reset();
    });
    document.body.appendChild(badge);

    /* Câu nào nói về máy chủ thì thay bằng câu đúng với bản demo */
    document.querySelectorAll("[data-static-text]").forEach(function (node) {
      node.textContent = node.getAttribute("data-static-text");
    });

    var form = document.querySelector("#login-form, #register-form");
    var target = form || document.querySelector(".hero__note") ||
      (/\/(profile|settings|admin-user-management)\.html$/.test(location.pathname) && document.querySelector("main"));
    if (target) {
      var info = document.createElement("p");
      info.className = "callout callout--warn";
      info.textContent = "Bản demo chỉ lưu dữ liệu trong trình duyệt này. Không dùng mật khẩu thật.";
      if (form) form.before(info);
      else target.prepend(info);
    }
    var loginForm = document.getElementById("login-form");
    if (loginForm) {
      var note = document.createElement("p");
      note.className = "small muted";
      note.style.marginTop = "10px";
      note.textContent = "Bản GitHub Pages chạy hoàn toàn trong trình duyệt: đăng nhập bằng tài khoản demo, dữ liệu thay đổi được lưu cục bộ.";
      loginForm.parentNode.insertBefore(note, loginForm.nextSibling);
    }
  }

  document.addEventListener("DOMContentLoaded", mountBadge);
})();
