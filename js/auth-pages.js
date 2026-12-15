/* =========================================================
   auth-pages.js – Luồng đăng nhập, đăng ký, quên / đặt lại mật khẩu
   ========================================================= */
(function () {
  "use strict";

  var Auth = window.AgriAuth;
  if (!Auth) return;

  var HOME = {
    student: "student-dashboard.html",
    teacher: "teacher-dashboard.html",
    admin: "admin-dashboard.html"
  };
  var ALERT_ICON = { error: "!", success: "✓", info: "i" };

  function $(id) { return document.getElementById(id); }

  function setAlert(type, message, link) {
    var box = $("auth-alert");
    if (!box) return;
    box.className = "auth-alert auth-alert--" + type;
    var ico = $("auth-alert-ico");
    if (ico) ico.textContent = ALERT_ICON[type] || "i";
    var text = $("auth-alert-text");
    if (text) {
      text.textContent = message;
      if (link) {
        text.appendChild(document.createTextNode(" "));
        var a = document.createElement("a");
        a.href = link.href;
        a.textContent = link.text;
        text.appendChild(a);
      }
    }
    box.hidden = false;
  }

  function clearAlert() {
    var box = $("auth-alert");
    if (box) box.hidden = true;
  }

  function setLoading(btn, loading) {
    if (!btn) return;
    if (loading) {
      btn.dataset.label = btn.textContent;
      btn.classList.add("is-loading");
      btn.disabled = true;
    } else {
      btn.classList.remove("is-loading");
      btn.disabled = false;
      if (btn.dataset.label) btn.textContent = btn.dataset.label;
    }
  }

  function fieldOf(input) {
    return input ? input.closest(".field") : null;
  }

  function setFieldError(input, message) {
    var field = fieldOf(input);
    if (!field) return;
    field.classList.toggle("has-error", !!message);
    var hint = field.querySelector(".field__error");
    if (hint) hint.textContent = message || "";
  }

  function clearErrors(form) {
    Array.prototype.forEach.call(form.querySelectorAll(".field.has-error"), function (field) {
      field.classList.remove("has-error");
      var hint = field.querySelector(".field__error");
      if (hint) hint.textContent = "";
    });
  }

  function showFieldErrors(map) {
    var first = null;
    Object.keys(map).forEach(function (key) {
      var input = $(map[key].input);
      if (!input) return;
      setFieldError(input, map[key].message);
      if (!first) first = input;
    });
    if (first) first.focus({ preventScroll: false });
  }

  function passwordProblems(password) {
    var value = String(password || "");
    var problems = [];
    if (value.length < 8) problems.push("ít nhất 8 ký tự");
    if (!/[A-Za-zÀ-ỹ]/.test(value)) problems.push("một chữ cái");
    if (!/\d/.test(value)) problems.push("một chữ số");
    return problems;
  }

  function mapServerFields(err, mapping) {
    var map = {};
    var fields = err.fields || {};
    var alias = {
      identifier: "login-identifier",
      password: "login-password",
      name: "register-name",
      username: "register-username",
      email: "register-email"
    };
    Object.keys(fields).forEach(function (key) {
      var inputId = mapping[key] || alias[key];
      if (inputId) map[key] = { input: inputId, message: fields[key] };
    });
    return map;
  }

  function handleError(err, mapping) {
    if (!err) return;
    if (err.status === 429) {
      setAlert("error", err.message);
    } else if (err.status === 0) {
      setAlert("error", err.message);
    } else {
      var map = mapServerFields(err, mapping || {});
      if (Object.keys(map).length) showFieldErrors(map);
      setAlert("error", err.message);
    }
  }

  function safeNext(value) {
    if (!value) return null;
    var decoded = value;
    try { decoded = decodeURIComponent(value); } catch (err) { return null; }
    if (!/^[a-z0-9-]+\.html(?:\?[^#]*)?$/i.test(decoded)) return null;
    if (/^(login|register|forgot-password|reset-password)\.html/i.test(decoded)) return null;
    return decoded;
  }

  function homeFor(role) {
    return HOME[role] || "student-dashboard.html";
  }

  function getParam(name) {
    try {
      return new URLSearchParams(location.search).get(name);
    } catch (err) {
      return null;
    }
  }

  function redirectAfterAuth(role) {
    var next = safeNext(getParam("next"));
    location.replace(next || homeFor(role));
  }

  /* ================= LOGIN ================= */

  function initLogin() {
    var form = $("login-form");
    if (!form) return;
    var submit = $("login-submit");
    var identifier = $("login-identifier");
    var password = $("login-password");
    var remember = $("login-remember");

    try {
      remember.checked = localStorage.getItem("agriacademy.remember") === "1";
    } catch (err) { /* bỏ qua */ }

    if (getParam("expired")) {
      setAlert("info", "Phiên đăng nhập đã hết hạn hoặc bị thu hồi. Vui lòng đăng nhập lại.");
    } else if (getParam("reset")) {
      setAlert("success", "Mật khẩu đã được đặt lại thành công. Hãy đăng nhập bằng mật khẩu mới.");
    } else if (getParam("logout")) {
      setAlert("success", "Bạn đã đăng xuất khỏi AgriAcademy.");
    }

    if (!Auth.hasServer()) {
      setAlert("error", "Trang đăng nhập cần máy chủ trung tâm. Hãy chạy server/server.js rồi mở http://localhost:4000.");
      submit.disabled = true;
      return;
    }

    Auth.me().then(function (me) {
      if (me && me.user) redirectAfterAuth(me.user.role);
    }).catch(function () { /* máy chủ lỗi sẽ hiện khi submit */ });

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      clearErrors(form);
      clearAlert();

      var idValue = identifier.value.trim();
      var pwValue = password.value;
      var ok = true;
      if (!idValue) {
        setFieldError(identifier, "Nhập email hoặc tên tài khoản.");
        ok = false;
      }
      if (!pwValue) {
        setFieldError(password, "Nhập mật khẩu.");
        ok = false;
      }
      if (!ok) return;

      setLoading(submit, true);
      Auth.login({ identifier: idValue, password: pwValue, remember: remember.checked })
        .then(function (res) {
          try {
            if (remember.checked) localStorage.setItem("agriacademy.remember", "1");
            else localStorage.removeItem("agriacademy.remember");
          } catch (err) { /* bỏ qua */ }
          redirectAfterAuth(res.user.role);
        })
        .catch(function (err) {
          setLoading(submit, false);
          if (err.code === "ACCOUNT_LOCKED") {
            setAlert("error", err.message);
            return;
          }
          if (err.status === 401) {
            setFieldError(password, "Email/tên tài khoản hoặc mật khẩu không đúng.");
            setAlert("error", err.message);
            password.focus();
            password.select();
            return;
          }
          handleError(err);
        });
    });
  }

  /* ================= REGISTER ================= */

  function initRegister() {
    var form = $("register-form");
    if (!form) return;
    var submit = $("register-submit");
    var name = $("register-name");
    var username = $("register-username");
    var email = $("register-email");
    var password = $("register-password");
    var confirm = $("register-confirm");
    var terms = $("register-terms");

    Auth.bindStrength("register-password", "register-strength");

    if (!Auth.hasServer()) {
      setAlert("error", "Trang đăng ký cần máy chủ trung tâm. Hãy chạy server/server.js rồi mở http://localhost:4000.");
      submit.disabled = true;
      return;
    }

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      clearErrors(form);
      clearAlert();

      var ok = true;
      if (name.value.trim().length < 3) {
        setFieldError(name, "Họ tên phải có ít nhất 3 ký tự.");
        ok = false;
      }
      if (!/^[a-z0-9._-]{2,32}$/i.test(username.value.trim())) {
        setFieldError(username, "Tên tài khoản gồm 2–32 ký tự: chữ, số, dấu chấm, gạch dưới hoặc gạch ngang.");
        ok = false;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.value.trim())) {
        setFieldError(email, "Địa chỉ email không hợp lệ.");
        ok = false;
      }
      var problems = passwordProblems(password.value);
      if (problems.length) {
        setFieldError(password, "Mật khẩu cần " + problems.join(", ") + ".");
        ok = false;
      }
      if (confirm.value !== password.value || !confirm.value) {
        setFieldError(confirm, "Mật khẩu nhập lại không khớp.");
        ok = false;
      }
      if (!terms.checked) {
        setFieldError(terms, "Bạn cần đồng ý với quy định sử dụng.");
        ok = false;
      }
      if (!ok) return;

      setLoading(submit, true);
      Auth.register({
        name: name.value.trim(),
        username: username.value.trim().toLowerCase(),
        email: email.value.trim().toLowerCase(),
        password: password.value
      })
        .then(function (res) {
          redirectAfterAuth(res.user.role);
        })
        .catch(function (err) {
          setLoading(submit, false);
          handleError(err, {
            name: "register-name",
            username: "register-username",
            email: "register-email",
            password: "register-password"
          });
        });
    });
  }

  /* ================= FORGOT ================= */

  function initForgot() {
    var form = $("forgot-form");
    if (!form) return;
    var submit = $("forgot-submit");
    var email = $("forgot-email");
    var result = $("forgot-result");

    if (!Auth.hasServer()) {
      setAlert("error", "Chức năng khôi phục mật khẩu cần máy chủ trung tâm đang chạy.");
      submit.disabled = true;
      return;
    }

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      clearErrors(form);
      clearAlert();
      if (result) result.hidden = true;

      var value = email.value.trim();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) {
        setFieldError(email, "Nhập địa chỉ email đã đăng ký.");
        return;
      }

      setLoading(submit, true);
      Auth.forgotPassword(value)
        .then(function (res) {
          setLoading(submit, false);
          setAlert("success", res.message);
          if (result && res.devReset) {
            result.innerHTML = "";
            var box = document.createElement("div");
            box.className = "auth-reset-link";
            var note = document.createElement("div");
            note.textContent = "Môi trường phát triển chưa cấu hình email. Dùng liên kết đặt lại mật khẩu bên dưới (hết hạn sau 30 phút):";
            box.appendChild(note);
            var link = document.createElement("a");
            link.href = res.devReset.resetUrl;
            link.textContent = "Mở trang đặt lại mật khẩu →";
            box.appendChild(link);
            result.appendChild(box);
            result.hidden = false;
          }
        })
        .catch(function (err) {
          setLoading(submit, false);
          handleError(err, { email: "forgot-email" });
        });
    });
  }

  /* ================= RESET ================= */

  function initReset() {
    var form = $("reset-form");
    if (!form) return;
    var submit = $("reset-submit");
    var password = $("reset-password");
    var confirm = $("reset-confirm");
    var success = $("reset-success");
    var token = getParam("token");

    Auth.bindStrength("reset-password", "reset-strength");

    if (!Auth.hasServer()) {
      setAlert("error", "Chức năng đặt lại mật khẩu cần máy chủ trung tâm đang chạy.");
      submit.disabled = true;
      return;
    }

    if (!token) {
      setAlert("error", "Liên kết đặt lại mật khẩu không hợp lệ hoặc đã hết hạn.", {
        href: "forgot-password.html",
        text: "Yêu cầu liên kết mới."
      });
      form.hidden = true;
      return;
    }

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      clearErrors(form);
      clearAlert();

      var ok = true;
      var problems = passwordProblems(password.value);
      if (problems.length) {
        setFieldError(password, "Mật khẩu cần " + problems.join(", ") + ".");
        ok = false;
      }
      if (confirm.value !== password.value || !confirm.value) {
        setFieldError(confirm, "Mật khẩu nhập lại không khớp.");
        ok = false;
      }
      if (!ok) return;

      setLoading(submit, true);
      Auth.resetPassword(token, password.value)
        .then(function () {
          setLoading(submit, false);
          setAlert("success", "Mật khẩu đã được cập nhật. Bạn có thể đăng nhập bằng mật khẩu mới.");
          form.hidden = true;
          if (success) success.hidden = false;
          setTimeout(function () {
            location.replace("login.html?reset=1");
          }, 2200);
        })
        .catch(function (err) {
          setLoading(submit, false);
          if (err.code === "INVALID_RESET_TOKEN") {
            setAlert("error", err.message, { href: "forgot-password.html", text: "Yêu cầu liên kết mới." });
            form.hidden = true;
            return;
          }
          handleError(err, { password: "reset-password" });
        });
    });
  }

  var page = document.body.dataset.page;
  if (page === "login") initLogin();
  else if (page === "register") initRegister();
  else if (page === "forgot-password") initForgot();
  else if (page === "reset-password") initReset();
})();
