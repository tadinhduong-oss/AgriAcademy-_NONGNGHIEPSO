/* =========================================================
   auth.js – Client gọi API xác thực trung tâm
   Không lưu mật khẩu/token trong localStorage.
   ========================================================= */
(function () {
  "use strict";

  var BASE = "/api";
  var TIMEOUT = 15000;

  function ApiError(status, code, message, fields) {
    var err = new Error(message || "Đã xảy ra lỗi.");
    err.name = "ApiError";
    err.status = status;
    err.code = code || "ERROR";
    err.fields = fields || null;
    return err;
  }

  function request(method, path, body, options) {
    var opts = options || {};
    var controller = typeof AbortController !== "undefined" ? new AbortController() : null;
    var timer = controller ? setTimeout(function () { controller.abort(); }, TIMEOUT) : null;

    var init = {
      method: method,
      credentials: "same-origin",
      headers: { "Accept": "application/json" },
      cache: "no-store"
    };
    if (controller) init.signal = controller.signal;
    if (body !== undefined && body !== null) {
      init.headers["Content-Type"] = "application/json";
      init.body = JSON.stringify(body);
    }

    return fetch(BASE + path, init)
      .then(function (res) {
        return res.text().then(function (text) {
          var data = null;
          if (text) {
            try { data = JSON.parse(text); } catch (err) { data = null; }
          }
          if (!res.ok) {
            var info = data && data.error ? data.error : {};
            throw ApiError(res.status, info.code, info.message || "Yêu cầu không thành công (" + res.status + ").", info.fields);
          }
          return data;
        });
      })
      .catch(function (err) {
        if (err && err.name === "ApiError") throw err;
        if (err && err.name === "AbortError") {
          throw ApiError(0, "TIMEOUT", "Máy chủ phản hồi quá lâu. Kiểm tra kết nối và thử lại.");
        }
        throw ApiError(0, "NETWORK", "Không kết nối được máy chủ trung tâm. Hãy chắc chắn máy chủ đang chạy.");
      })
      .finally(function () {
        if (timer) clearTimeout(timer);
      });
  }

  var AgriAuth = {
    ApiError: ApiError,

    request: request,

    me: function () {
      return request("GET", "/auth/me").catch(function (err) {
        if (err.status === 401) return null;
        throw err;
      });
    },

    login: function (payload) {
      return request("POST", "/auth/login", payload);
    },

    register: function (payload) {
      return request("POST", "/auth/register", payload);
    },

    logout: function () {
      return request("POST", "/auth/logout", {});
    },

    forgotPassword: function (email) {
      return request("POST", "/auth/forgot-password", { email: email });
    },

    resetPassword: function (token, password) {
      return request("POST", "/auth/reset-password", { token: token, password: password });
    },

    changePassword: function (currentPassword, newPassword) {
      return request("POST", "/users/me/password", {
        currentPassword: currentPassword,
        newPassword: newPassword
      });
    },

    updateProfile: function (patch) {
      return request("PATCH", "/users/me", patch);
    },

    directory: function () {
      return request("GET", "/users").then(function (data) { return data.users || []; });
    },

    adminUsers: function () {
      return request("GET", "/admin/users").then(function (data) { return data.users || []; });
    },

    adminCreateUser: function (payload) {
      return request("POST", "/admin/users", payload).then(function (data) { return data.user; });
    },

    adminUpdateUser: function (id, patch) {
      return request("PATCH", "/admin/users/" + encodeURIComponent(id), patch).then(function (data) { return data; });
    },

    adminDeleteUser: function (id) {
      return request("DELETE", "/admin/users/" + encodeURIComponent(id));
    },

    hasServer: function () {
      return location.protocol !== "file:";
    }
  };

  /* ---------- Tiện ích giao diện dùng chung ---------- */

  function bindPasswordToggles(root) {
    var scope = root || document;
    var buttons = scope.querySelectorAll("[data-toggle-password]");
    Array.prototype.forEach.call(buttons, function (btn) {
      if (btn.dataset.bound === "1") return;
      btn.dataset.bound = "1";
      btn.addEventListener("click", function () {
        var input = document.getElementById(btn.dataset.togglePassword);
        if (!input) return;
        var show = input.type === "password";
        input.type = show ? "text" : "password";
        btn.textContent = show ? "Ẩn" : "Hiện";
        btn.setAttribute("aria-pressed", String(show));
        btn.setAttribute("aria-label", show ? "Ẩn mật khẩu" : "Hiện mật khẩu");
        input.focus({ preventScroll: true });
      });
    });
  }

  function strengthScore(password) {
    var value = String(password || "");
    if (!value) return 0;
    var score = 0;
    if (value.length >= 8) score += 1;
    if (value.length >= 12) score += 1;
    if (/[a-z]/.test(value) && /[A-Z]/.test(value) && /\d/.test(value)) score += 1;
    else if (/\d/.test(value) && /[^\d]/.test(value)) score += 1;
    if (/[^A-Za-z0-9]/.test(value)) score += 1;
    return Math.min(score, 4);
  }

  function bindStrength(inputId, meterId) {
    var input = document.getElementById(inputId);
    var meter = document.getElementById(meterId);
    if (!input || !meter || input.dataset.strengthBound === "1") return;
    input.dataset.strengthBound = "1";
    var label = meter.querySelector(".auth-strength__label");
    var LABELS = ["Chưa nhập", "Yếu", "Trung bình", "Khá", "Mạnh"];
    var update = function () {
      var score = strengthScore(input.value);
      meter.dataset.score = String(score);
      if (label) label.textContent = "Độ mạnh: " + LABELS[score];
    };
    input.addEventListener("input", update);
    update();
  }

  AgriAuth.bindPasswordToggles = bindPasswordToggles;
  AgriAuth.bindStrength = bindStrength;

  document.addEventListener("DOMContentLoaded", function () {
    bindPasswordToggles(document);
  });

  window.AgriAuth = AgriAuth;
})();
