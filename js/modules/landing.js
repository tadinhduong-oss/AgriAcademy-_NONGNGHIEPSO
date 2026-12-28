/* =========================================================
   landing.js – Trang giới thiệu (index.html)
   ========================================================= */
(function () {
  "use strict";

  var API = window.AgriAPI;
  var A = window.Agri;

  /* Cây bưởi vẽ động trong thẻ giới thiệu mô phỏng */
  function drawPreview() {
    var svg = A.$("#landing-sim"), D = window.CropSimData, G = window.CropSimDraw;
    if (!svg || !D || !G) return;
    var crop = D.crops[0], tech = crop.techs[0];
    svg.innerHTML = G.scene(crop, tech, tech.total * 0.3).svg;
  }

  /* Menu trên màn hẹp */
  function initMenu() {
    var toggle = A.$("#landing-menu"), links = A.$("#landing-links");
    if (!toggle || !links) return;
    var setOpen = function (open) {
      links.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Đóng menu" : "Mở menu");
      toggle.textContent = open ? "✕" : "☰";
    };
    toggle.addEventListener("click", function () { setOpen(!links.classList.contains("is-open")); });
    links.addEventListener("click", function (e) { if (e.target.closest("a")) setOpen(false); });
    document.addEventListener("click", function (e) { if (!e.target.closest(".landing-nav")) setOpen(false); });
    document.addEventListener("keydown", function (e) {
      if (e.key !== "Escape" || !links.classList.contains("is-open")) return;
      setOpen(false);
      toggle.focus();
    });
  }
  function boot() {
    var year = A.$("#landing-year");
    if (year) year.textContent = new Date().getFullYear();

    var user = API.currentUser();
    var primary = A.$("#landing-primary-cta");
    var secondary = A.$("#landing-secondary-cta");
    var heroPrimary = A.$("#landing-hero-primary");
    if (user) {
      var home = "pages/" + A.homeFor(user.role);
      if (primary) {
        primary.textContent = "Vào lớp học";
        primary.href = home;
      }
      if (secondary) {
        secondary.textContent = "Hồ sơ cá nhân";
        secondary.href = "pages/profile.html";
      }
      if (heroPrimary) {
        heroPrimary.textContent = "Vào lớp học";
        heroPrimary.href = home;
      }
    } else {
      if (primary) {
        primary.textContent = "Đăng ký";
        primary.href = "pages/register.html";
      }
      if (secondary) {
        secondary.textContent = "Đăng nhập";
        secondary.href = "pages/login.html";
      }
      if (heroPrimary) {
        heroPrimary.textContent = "Bắt đầu học ngay";
        heroPrimary.href = "pages/register.html";
      }
    }

    var lessons = API.where("lessons", function (l) { return l.status === "published"; }).length;
    var crops = API.list("crops").length;
    var pests = API.where("pests", function (p) { return p.status === "approved"; }).length;
    var setCount = function (key, value) {
      A.$$('[data-landing-count="' + key + '"]').forEach(function (node) { node.textContent = value; });
    };
    setCount("lessons", lessons);
    setCount("crops", crops);
    setCount("pests", pests);

    var months = A.$("#landing-cal-months");
    if (months) {
      months.innerHTML = ["T2", "T3", "T4", "T5", "T6", "T7", "CN"].map(function (d) {
        return "<span>" + d + "</span>";
      }).join("") + Array.apply(null, Array(28)).map(function (_, i) {
        var cls = "";
        if (i >= 4 && i <= 9) cls = "p";
        if (i >= 12 && i <= 15) cls = "b";
        if (i >= 20 && i <= 24) cls = "h";
        return '<i class="' + cls + '">' + (i + 1) + "</i>";
      }).join("");
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    API.ready().then(boot);
    document.querySelector(".landing-nav__links").id = "landing-links";
    initMenu();
    drawPreview();
  });
})();
