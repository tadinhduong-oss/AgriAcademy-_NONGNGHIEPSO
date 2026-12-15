/* =========================================================
   api.js – Dữ liệu học tập cục bộ + tài khoản từ máy chủ trung tâm
   - Tài khoản/phiên đăng nhập do backend (JWT + SQLite) quản lý.
   - Dữ liệu bài giảng, mùa vụ, nhật ký… vẫn là dữ liệu mẫu cục bộ.
   ========================================================= */
(function () {
  "use strict";

  var scriptUrl = document.currentScript ? document.currentScript.src : location.href;
  var DB_URL = new URL("../db.json", scriptUrl).href;

  var DB_KEY = "agriacademy.db.v1";
  var LEGACY_ROLE_KEY = "agriacademy.role.v1";
  var LEGACY_SESSION_KEY = "agriacademy.session.v1";
  var COLLECTIONS = [
    "users", "crops", "seasons", "lessons", "cropJournals",
    "pests", "exercises", "submissions", "diagnoses",
    "notifications", "activities"
  ];

  var db = null;
  var readyPromise = null;
  var authUser = null;
  var serverInfo = null;

  function clone(value) {
    return JSON.parse(JSON.stringify(value));
  }

  function nowISO() {
    return new Date().toISOString();
  }

  function uid(prefix) {
    return (prefix || "x") + "_" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  }

  function authClient() {
    return window.AgriAuth && location.protocol !== "file:" ? window.AgriAuth : null;
  }

  /* ---------- Chuẩn hoá & nạp dữ liệu ---------- */

  function normalize(raw) {
    var out = {};
    COLLECTIONS.forEach(function (name) {
      out[name] = Array.isArray(raw[name]) ? raw[name] : [];
    });
    out.users.forEach(function (user) { delete user.password; });
    out.meta = raw.meta || { version: 1, seededAt: nowISO() };
    return out;
  }

  var CURRICULUM_REV = 2;
  var CURRICULUM_FIELDS = ["order", "sourceId", "relation"];

  function mergeSeed(stored, seed) {
    var merged = normalize(stored);
    COLLECTIONS.forEach(function (name) {
      if (name === "users") return; // tài khoản luôn lấy từ máy chủ
      var existing = merged[name];
      var seedRows = seed[name] || [];
      seedRows.forEach(function (row) {
        var found = existing.some(function (r) { return String(r.id) === String(row.id); });
        if (!found) existing.push(clone(row));
      });
      if (!existing.length) merged[name] = clone(seedRows);
    });
    merged.meta = Object.assign({}, seed.meta || {}, stored.meta || {});

    // Bản lưu cũ chưa có nhóm giáo trình: đồng bộ thứ tự và phân loại bài giảng một lần.
    if (merged.meta.curriculumRev !== CURRICULUM_REV && Array.isArray(seed.lessons)) {
      merged.lessons.forEach(function (lesson) {
        var fresh = seed.lessons.find(function (row) { return String(row.id) === String(lesson.id); });
        if (!fresh) return;
        CURRICULUM_FIELDS.forEach(function (field) {
          if (fresh[field] === undefined) delete lesson[field];
          else lesson[field] = fresh[field];
        });
      });
      merged.meta.curriculumRev = CURRICULUM_REV;
    }
    return merged;
  }

  function readStored() {
    try {
      var raw = localStorage.getItem(DB_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (err) {
      return null;
    }
  }

  function persist() {
    try {
      var payload = Object.assign({}, db);
      payload.users = []; // không lưu danh sách tài khoản trên trình duyệt
      localStorage.setItem(DB_KEY, JSON.stringify(payload));
    } catch (err) {
      console.warn("[AgriAPI] Không ghi được localStorage:", err);
    }
    document.dispatchEvent(new CustomEvent("agri:change"));
  }

  function seedFromGlobal() {
    return window.AGRI_SEED ? normalize(clone(window.AGRI_SEED)) : null;
  }

  function loadLocal() {
    var stored = readStored();
    var seed = seedFromGlobal();
    try {
      localStorage.removeItem(LEGACY_SESSION_KEY);
      localStorage.removeItem(LEGACY_ROLE_KEY);
    } catch (err) { /* bỏ qua */ }

    if (stored) {
      db = (seed ? mergeSeed(stored, seed) : normalize(stored));
      db.users = [];
      persist();
      return Promise.resolve(db);
    }

    if (seed) {
      db = seed;
      db.users = [];
      persist();
      return Promise.resolve(db);
    }

    return fetch(DB_URL, { cache: "no-store" })
      .then(function (res) {
        if (!res.ok) throw new Error("HTTP " + res.status);
        return res.json();
      })
      .then(function (json) {
        db = normalize(json);
        db.users = [];
        persist();
        return db;
      })
      .catch(function (err) {
        console.warn("[AgriAPI] Không tải được db.json:", err && err.message);
        db = normalize({});
        return db;
      });
  }

  function applyLocalUser(user) {
    if (!user || !user.id) return;
    db.users = db.users || [];
    var index = db.users.findIndex(function (row) { return String(row.id) === String(user.id); });
    if (index >= 0) db.users[index] = Object.assign({}, db.users[index], clone(user));
    else db.users.push(clone(user));
  }

  function loadSession() {
    var client = authClient();
    if (!client) {
      authUser = null;
      serverInfo = null;
      return Promise.resolve();
    }
    return client.me()
      .then(function (me) {
        if (!me || !me.user) {
          authUser = null;
          serverInfo = null;
          db.users = [];
          return null;
        }
        authUser = me.user;
        serverInfo = me;
        return client.directory()
          .then(function (users) {
            db.users = Array.isArray(users) ? users.map(clone) : [];
            applyLocalUser(authUser);
          })
          .catch(function () {
            db.users = [];
            applyLocalUser(authUser);
          });
      })
      .catch(function (err) {
        console.warn("[AgriAPI] Không xác thực được phiên đăng nhập:", err && err.message);
        authUser = null;
        serverInfo = null;
        db.users = [];
      });
  }

  function bootstrap() {
    return loadLocal().then(function () {
      return loadSession();
    }).then(function () {
      return db;
    });
  }

  function ready() {
    if (!readyPromise) readyPromise = bootstrap();
    return readyPromise;
  }

  function data() {
    if (!db) throw new Error("AgriAPI chưa sẵn sàng – hãy await API.ready()");
    return db;
  }

  /* ---------- CRUD dữ liệu cục bộ ---------- */

  function list(collection, filter) {
    var rows = data()[collection] || [];
    return (filter ? rows.filter(filter) : rows).map(clone);
  }

  function find(collection, id) {
    var row = (data()[collection] || []).find(function (r) { return String(r.id) === String(id); });
    return row ? clone(row) : null;
  }

  function where(collection, predicate) {
    return (data()[collection] || []).filter(predicate).map(clone);
  }

  function insert(collection, record) {
    if (collection === "users") {
      throw new Error("Tài khoản được tạo qua API quản trị: AgriAuth.adminCreateUser().");
    }
    if (!COLLECTIONS.includes(collection)) throw new Error("Bộ sưu tập không hợp lệ: " + collection);
    var idPrefix = collection === "cropJournals" ? "j" : collection.slice(0, 1);
    var row = Object.assign({}, record);
    row.id = record.id || uid(idPrefix);
    data()[collection].unshift(row);
    persist();
    return clone(row);
  }

  function update(collection, id, patch) {
    if (collection === "users") return updateUser(id, patch);

    var rows = data()[collection] || [];
    var index = rows.findIndex(function (r) { return String(r.id) === String(id); });
    if (index < 0) throw new Error("Không tìm thấy bản ghi " + id + " trong " + collection);
    rows[index] = Object.assign({}, rows[index], clone(patch), { id: rows[index].id });
    persist();
    return clone(rows[index]);
  }

  function remove(collection, id) {
    if (collection === "users") return removeUser(id);

    var rows = data()[collection] || [];
    var index = rows.findIndex(function (r) { return String(r.id) === String(id); });
    if (index < 0) return false;
    rows.splice(index, 1);
    persist();
    return true;
  }

  /* ---------- Tài khoản qua máy chủ trung tâm ---------- */

  function updateUser(id, patch) {
    var client = authClient();
    var previous = find("users", id);

    if (!client || !authUser) {
      return Promise.reject(new Error("Cần đăng nhập và máy chủ trung tâm để cập nhật tài khoản."));
    }

    var call;
    if (String(id) === String(authUser.id)) {
      call = client.updateProfile(patch);
    } else if (authUser.role === "admin") {
      call = client.adminUpdateUser(id, patch);
    } else {
      return Promise.reject(new Error("Bạn không có quyền cập nhật tài khoản khác."));
    }

    // Cập nhật lạc quan để giao diện phản hồi ngay, hoàn tác nếu máy chủ từ chối.
    if (previous) applyLocalUser(Object.assign({}, previous, patch, { id: previous.id }));
    persist();

    var promise = call.then(function (result) {
      var user = result && result.user ? result.user : result;
      if (user) {
        applyLocalUser(user);
        if (String(authUser.id) === String(user.id)) authUser = Object.assign({}, authUser, user);
        persist();
      }
      return clone(user || previous);
    }).catch(function (err) {
      if (previous) {
        applyLocalUser(previous);
        persist();
      }
      if (window.Agri && window.Agri.toast) {
        window.Agri.toast("error", "Không lưu được thay đổi", err.message || "Máy chủ từ chối yêu cầu.");
      }
      throw err;
    });

    // Tránh unhandled rejection khi nơi gọi không cần chờ kết quả.
    promise.catch(function () { /* đã hiển thị toast */ });
    return promise;
  }

  function removeUser(id) {
    var client = authClient();
    if (!client || !authUser || authUser.role !== "admin") {
      return Promise.reject(new Error("Chỉ quản trị viên mới được xóa tài khoản."));
    }
    return client.adminDeleteUser(id).then(function (result) {
      var index = (db.users || []).findIndex(function (row) { return String(row.id) === String(id); });
      if (index >= 0) db.users.splice(index, 1);
      persist();
      return result;
    });
  }

  function updateProfile(patch) {
    var client = authClient();
    if (!client || !authUser) {
      return Promise.reject(new Error("Cần đăng nhập để cập nhật hồ sơ."));
    }
    return client.updateProfile(patch).then(function (result) {
      var user = result.user;
      applyLocalUser(user);
      authUser = Object.assign({}, authUser, user);
      if (serverInfo) serverInfo.user = authUser;
      persist();
      return clone(user);
    });
  }

  function refreshSession() {
    var client = authClient();
    if (!client) return Promise.resolve(null);
    return client.me().then(function (me) {
      if (!me) {
        authUser = null;
        serverInfo = null;
        return null;
      }
      authUser = me.user;
      serverInfo = me;
      applyLocalUser(authUser);
      return clone(me);
    });
  }

  function currentUser() {
    if (!authUser) return null;
    return find("users", authUser.id) || clone(authUser);
  }

  function role() {
    return authUser ? authUser.role : "guest";
  }

  function session() {
    return serverInfo ? clone(serverInfo) : null;
  }

  function loggedIn() {
    return !!authUser;
  }

  function logActivity(text) {
    insert("activities", { text: text, at: nowISO() });
  }

  function reset() {
    localStorage.removeItem(DB_KEY);
    db = null;
    readyPromise = null;
    authUser = null;
    serverInfo = null;
    return ready();
  }

  function notificationsFor(userId, includeGlobal) {
    return where("notifications", function (n) {
      return n.userId === userId || (includeGlobal !== false && n.userId === null);
    }).sort(function (a, b) { return new Date(b.createdAt) - new Date(a.createdAt); });
  }

  window.AgriAPI = {
    ready: ready,
    data: data,
    list: list,
    find: find,
    where: where,
    insert: insert,
    update: update,
    remove: remove,
    updateProfile: updateProfile,
    refreshSession: refreshSession,
    reset: reset,
    role: role,
    currentUser: currentUser,
    session: session,
    loggedIn: loggedIn,
    notificationsFor: notificationsFor,
    logActivity: logActivity,
    uid: uid,
    nowISO: nowISO,
    clone: clone,
    hasServer: function () { return !!authClient(); },
    COLLECTIONS: COLLECTIONS
  };
})();
