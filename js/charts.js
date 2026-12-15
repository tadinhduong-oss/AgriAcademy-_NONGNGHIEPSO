/* =========================================================
   charts.js – Biểu đồ SVG nhẹ, không phụ thuộc thư viện ngoài
   Dùng dữ liệu thật từ API phân tích học tập.
   ========================================================= */
(function () {
  "use strict";

  var NS = "http://www.w3.org/2000/svg";

  function esc(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  function round(v) { return Math.round(v * 10) / 10; }

  function empty(container, text) {
    container.innerHTML = '<div class="chart-empty">' + esc(text || "Chưa có dữ liệu để hiển thị.") + "</div>";
  }

  /* ---------- Tooltip dùng chung ---------- */

  var tip = null;

  function tipNode() {
    if (tip && document.body.contains(tip)) return tip;
    tip = document.createElement("div");
    tip.className = "chart-tip";
    tip.hidden = true;
    document.body.appendChild(tip);
    return tip;
  }

  function showTip(event, text) {
    var node = tipNode();
    node.textContent = text;
    node.hidden = false;
    var pad = 14;
    var rect = node.getBoundingClientRect();
    var x = event.clientX + pad;
    var y = event.clientY + pad;
    if (x + rect.width > window.innerWidth - 8) x = event.clientX - rect.width - pad;
    if (y + rect.height > window.innerHeight - 8) y = event.clientY - rect.height - pad;
    node.style.left = Math.max(8, x) + "px";
    node.style.top = Math.max(8, y) + "px";
  }

  function hideTip() {
    if (tip) tip.hidden = true;
  }

  function bindTips(container) {
    Array.prototype.forEach.call(container.querySelectorAll("[data-tip]"), function (node) {
      node.addEventListener("mouseenter", function (event) { showTip(event, node.getAttribute("data-tip")); });
      node.addEventListener("mousemove", function (event) { showTip(event, node.getAttribute("data-tip")); });
      node.addEventListener("mouseleave", hideTip);
      node.addEventListener("focus", function (event) {
        var box = node.getBoundingClientRect();
        showTip({ clientX: box.left + box.width / 2, clientY: box.top }, node.getAttribute("data-tip"));
      });
      node.addEventListener("blur", hideTip);
    });
    Array.prototype.forEach.call(container.querySelectorAll("[data-click]"), function (node) {
      node.addEventListener("click", function () {
        var handler = container.__chartClick;
        if (handler) handler(Number(node.getAttribute("data-click")));
      });
      node.addEventListener("keydown", function (event) {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          node.dispatchEvent(new Event("click"));
        }
      });
    });
  }

  function svgOpen(width, height, label) {
    return '<svg class="chart-svg" viewBox="0 0 ' + width + " " + height + '" role="img" aria-label="' +
      esc(label || "Biểu đồ") + '" preserveAspectRatio="xMidYMid meet">';
  }

  function gridLines(x1, x2, y1, y2, ticks) {
    var out = "";
    for (var i = 0; i <= ticks; i += 1) {
      var y = y2 - ((y2 - y1) * i) / ticks;
      out += '<line class="chart-grid-line" x1="' + x1 + '" x2="' + x2 + '" y1="' + y + '" y2="' + y + '"></line>';
    }
    return out;
  }

  function yLabels(x, y1, y2, ticks, max, format) {
    var out = "";
    for (var i = 0; i <= ticks; i += 1) {
      var y = y2 - ((y2 - y1) * i) / ticks;
      var value = (max * i) / ticks;
      out += '<text class="chart-axis-text" x="' + (x - 6) + '" y="' + (y + 3.5) + '" text-anchor="end">' +
        esc(format ? format(value) : round(value)) + "</text>";
    }
    return out;
  }

  /* ---------- Biểu đồ cột dọc ---------- */

  function renderBar(container, items, opts) {
    var options = opts || {};
    var data = (items || []).filter(function (d) { return d; });
    if (!data.length) { empty(container, options.emptyText); return; }
    container.__chartClick = options.onClick || null;

    var width = 680;
    var height = options.height || 300;
    var pad = { top: 18, right: 18, bottom: 62, left: 44 };
    var plotW = width - pad.left - pad.right;
    var plotH = height - pad.top - pad.bottom;
    var max = options.max || 10;
    var ticks = options.ticks || 5;
    var slot = plotW / data.length;
    var barW = Math.max(10, Math.min(38, slot * 0.58));
    var rotateLabels = data.length > 7;

    var svg = svgOpen(width, height, options.title || "Biểu đồ cột");
    svg += gridLines(pad.left, width - pad.right, pad.top, pad.top + plotH, ticks);
    svg += yLabels(pad.left, pad.top, pad.top + plotH, ticks, max, options.axisFormat);
    svg += '<line class="chart-axis-line" x1="' + pad.left + '" x2="' + pad.left + '" y1="' + pad.top + '" y2="' + (pad.top + plotH) + '"></line>';
    svg += '<line class="chart-axis-line" x1="' + pad.left + '" x2="' + (width - pad.right) + '" y1="' + (pad.top + plotH) + '" y2="' + (pad.top + plotH) + '"></line>';

    data.forEach(function (item, index) {
      var value = item.value == null ? null : Number(item.value);
      var h = value == null ? 0 : Math.max(2, (Math.min(value, max) / max) * plotH);
      var x = pad.left + slot * index + (slot - barW) / 2;
      var y = pad.top + plotH - h;
      var tipText = (item.name || item.label || "") +
        (item.code && item.code !== item.name ? "\n" + item.code : "") +
        "\n" + (options.valueLabel || "Giá trị") + ": " + (value == null ? "Chưa có" : (options.format ? options.format(value) : value));
      var cls = "chart-bar" + (options.onClick ? " is-clickable" : "") + (value == null ? " is-empty" : "");

      if (value == null) {
        svg += '<g class="' + cls + '" data-tip="' + esc(tipText) + '" data-click="' + index + '" tabindex="0">' +
          '<rect x="' + x + '" y="' + (pad.top + plotH - 3) + '" width="' + barW + '" height="3" rx="1.5"></rect></g>';
      } else {
        var color = options.color ? options.color(item, value) : null;
        svg += '<g class="' + cls + '" data-tip="' + esc(tipText) + '" data-click="' + index + '" tabindex="0"' +
          (color ? ' style="--bar-fill:' + esc(color) + '"' : "") + ">" +
          '<rect x="' + x + '" y="' + y + '" width="' + barW + '" height="' + h + '" rx="3"></rect>' +
          (data.length <= 14 ? '<text class="chart-value-text" x="' + (x + barW / 2) + '" y="' + (y - 5) + '" text-anchor="middle">' +
            esc(options.format ? options.format(value) : value) + "</text>" : "") +
          "</g>";
      }

      var label = item.label || item.code || item.name || "";
      if (rotateLabels) {
        svg += '<text class="chart-axis-text chart-x-label" transform="translate(' + (x + barW / 2) + "," + (pad.top + plotH + 14) + ') rotate(-32)" text-anchor="end">' +
          esc(String(label).slice(0, 14)) + "</text>";
      } else {
        svg += '<text class="chart-axis-text chart-x-label" x="' + (x + barW / 2) + '" y="' + (pad.top + plotH + 16) + '" text-anchor="middle">' +
          esc(String(label).slice(0, 12)) + "</text>";
      }
    });

    svg += "</svg>";
    container.innerHTML = svg;
    bindTips(container);
  }

  /* ---------- Biểu đồ thanh ngang ---------- */

  function renderHBar(container, items, opts) {
    var options = opts || {};
    var data = items || [];
    if (!data.length) { empty(container, options.emptyText); return; }
    container.__chartClick = options.onClick || null;

    var width = 680;
    var rowH = 32;
    var height = Math.max(80, data.length * rowH + 34);
    var pad = { left: 118, right: 62, top: 10, bottom: 12 };
    var plotW = width - pad.left - pad.right;
    var max = options.max || 100;

    var svg = svgOpen(width, height, options.title || "Biểu đồ thanh ngang");
    data.forEach(function (item, index) {
      var value = item.value == null ? 0 : Number(item.value);
      var y = pad.top + index * rowH;
      var w = Math.max(2, (value / max) * plotW);
      var tipText = (item.name || item.label || "") +
        (item.code && item.code !== item.name ? "\n" + item.code : "") +
        "\n" + (options.valueLabel || "Giá trị") + ": " + (options.format ? options.format(value) : value);
      var color = options.color ? options.color(item, value) : null;

      svg += '<text class="chart-axis-text" x="' + (pad.left - 8) + '" y="' + (y + 15) + '" text-anchor="end">' +
        esc(String(item.label || item.code || item.name || "").slice(0, 18)) + "</text>";
      svg += '<rect class="chart-track" x="' + pad.left + '" y="' + (y + 5) + '" width="' + plotW + '" height="14" rx="7"></rect>';
      svg += '<g class="chart-bar' + (options.onClick ? " is-clickable" : "") + '" data-tip="' + esc(tipText) + '" data-click="' + index + '" tabindex="0"' +
        (color ? ' style="--bar-fill:' + esc(color) + '"' : "") + ">" +
        '<rect x="' + pad.left + '" y="' + (y + 5) + '" width="' + w + '" height="14" rx="7"></rect></g>';
      svg += '<text class="chart-value-text" x="' + (pad.left + plotW + 8) + '" y="' + (y + 16) + '">' +
        esc(options.format ? options.format(value) : value) + "</text>";
    });
    svg += "</svg>";
    container.innerHTML = svg;
    bindTips(container);
  }

  /* ---------- Biểu đồ điểm rải (điểm TB × tiến độ) ---------- */

  function renderScatter(container, points, opts) {
    var options = opts || {};
    var data = (points || []).filter(function (p) { return p; });
    if (!data.length) { empty(container, options.emptyText); return; }
    container.__chartClick = options.onClick || null;

    var width = 680;
    var height = 320;
    var pad = { top: 18, right: 20, bottom: 38, left: 44 };
    var plotW = width - pad.left - pad.right;
    var plotH = height - pad.top - pad.bottom;
    var maxScore = 10;

    function px(v) { return pad.left + (Math.max(0, Math.min(100, v)) / 100) * plotW; }
    function py(v) { return pad.top + plotH - (Math.max(0, Math.min(maxScore, v == null ? 0 : v)) / maxScore) * plotH; }

    var svg = svgOpen(width, height, options.title || "Biểu đồ điểm và tiến độ");
    for (var i = 0; i <= 4; i += 1) {
      var gy = pad.top + (plotH * i) / 4;
      var gx = pad.left + (plotW * i) / 4;
      svg += '<line class="chart-grid-line" x1="' + pad.left + '" x2="' + (pad.left + plotW) + '" y1="' + gy + '" y2="' + gy + '"></line>';
      svg += '<line class="chart-grid-line" x1="' + gx + '" x2="' + gx + '" y1="' + pad.top + '" y2="' + (pad.top + plotH) + '"></line>';
    }
    var xMid = options.xMid == null ? 75 : options.xMid;
    var yMid = options.yMid == null ? 5 : options.yMid;
    svg += '<line class="chart-quadrant" x1="' + px(xMid) + '" x2="' + px(xMid) + '" y1="' + pad.top + '" y2="' + (pad.top + plotH) + '"></line>';
    svg += '<line class="chart-quadrant" x1="' + pad.left + '" x2="' + (pad.left + plotW) + '" y1="' + py(yMid) + '" y2="' + py(yMid) + '"></line>';
    svg += '<text class="chart-axis-text chart-quadrant-label" x="' + (pad.left + 6) + '" y="' + (pad.top + 12) + '">Điểm cao · hoàn thành thấp</text>';
    svg += '<text class="chart-axis-text chart-quadrant-label" x="' + (pad.left + plotW - 6) + '" y="' + (pad.top + 12) + '" text-anchor="end">Điểm cao · hoàn thành tốt</text>';
    svg += '<text class="chart-axis-text chart-axis-title" x="' + (pad.left + plotW / 2) + '" y="' + (height - 6) + '" text-anchor="middle">Tỷ lệ hoàn thành (%)</text>';
    svg += '<text class="chart-axis-text chart-axis-title" transform="translate(12,' + (pad.top + plotH / 2) + ') rotate(-90)" text-anchor="middle">Điểm trung bình</text>';

    [0, 2.5, 5, 7.5, 10].forEach(function (v) {
      svg += '<text class="chart-axis-text" x="' + (pad.left - 6) + '" y="' + (py(v) + 3.5) + '" text-anchor="end">' + v + "</text>";
    });
    [0, 25, 50, 75, 100].forEach(function (v) {
      svg += '<text class="chart-axis-text" x="' + px(v) + '" y="' + (pad.top + plotH + 16) + '" text-anchor="middle">' + v + "</text>";
    });

    data.forEach(function (point, index) {
      var x = px(point.x);
      var y = py(point.y == null ? 0 : point.y);
      var tipText = (point.name || "") + (point.code ? "\n" + point.code : "") +
        "\nĐiểm TB: " + (point.y == null ? "chưa chấm" : point.y) +
        "\nHoàn thành: " + point.x + "%";
      var missing = point.y == null;
      svg += '<g class="chart-point' + (missing ? " is-muted" : "") + (options.onClick ? " is-clickable" : "") + '"' +
        ' data-tip="' + esc(tipText) + '" data-click="' + index + '" tabindex="0">' +
        '<circle cx="' + x + '" cy="' + y + '" r="5.5"></circle>' +
        '<circle class="chart-point-hit" cx="' + x + '" cy="' + y + '" r="12"></circle></g>';
    });

    svg += "</svg>";
    container.innerHTML = svg;
    bindTips(container);
  }

  /* ---------- Biểu đồ đường ---------- */

  function renderLine(container, points, opts) {
    var options = opts || {};
    var data = points || [];
    if (!data.length) { empty(container, options.emptyText); return; }

    var width = 680;
    var height = 280;
    var pad = { top: 20, right: 24, bottom: 56, left: 42 };
    var plotW = width - pad.left - pad.right;
    var plotH = height - pad.top - pad.bottom;
    var max = options.max || 10;
    var ticks = options.ticks || 5;
    var step = data.length > 1 ? plotW / (data.length - 1) : plotW;

    function px(i) { return pad.left + (data.length > 1 ? step * i : plotW / 2); }
    function py(v) { return pad.top + plotH - (Math.max(0, Math.min(max, v)) / max) * plotH; }

    var svg = svgOpen(width, height, options.title || "Biểu đồ đường");
    svg += gridLines(pad.left, pad.left + plotW, pad.top, pad.top + plotH, ticks);
    svg += yLabels(pad.left, pad.top, pad.top + plotH, ticks, max, options.axisFormat);

    var segments = [];
    var current = [];
    data.forEach(function (point, index) {
      if (point.value == null) {
        if (current.length > 1) segments.push(current);
        current = [];
        return;
      }
      current.push([px(index), py(point.value)]);
    });
    if (current.length > 1) segments.push(current);

    segments.forEach(function (segment, si) {
      var line = segment.map(function (p) { return p[0] + "," + p[1]; }).join(" ");
      if (si === 0 && options.area !== false) {
        svg += '<polygon class="chart-area" points="' + line + " " +
          segment[segment.length - 1][0] + "," + (pad.top + plotH) + " " +
          segment[0][0] + "," + (pad.top + plotH) + '"></polygon>';
      }
      svg += '<polyline class="chart-line" points="' + line + '"></polyline>';
    });

    data.forEach(function (point, index) {
      var x = px(index);
      var label = point.label || "";
      var tipText = label + "\n" + (options.valueLabel || "Giá trị") + ": " +
        (point.value == null ? "chưa có" : (options.format ? options.format(point.value) : point.value));
      if (point.value != null) {
        svg += '<g class="chart-point" data-tip="' + esc(tipText) + '" tabindex="0">' +
          '<circle cx="' + x + '" cy="' + py(point.value) + '" r="4.5"></circle></g>';
      }
      if (data.length <= 12) {
        svg += '<text class="chart-axis-text chart-x-label" transform="translate(' + x + "," + (pad.top + plotH + 14) +
          ') rotate(-30)" text-anchor="end">' + esc(String(label).slice(0, 16)) + "</text>";
      }
    });

    svg += "</svg>";
    container.innerHTML = svg;
    bindTips(container);
  }

  function legend(items) {
    return '<div class="chart-legend">' + (items || []).map(function (item) {
      return '<span class="chart-legend__item"><i style="background:' + esc(item.color) + '"></i>' +
        esc(item.label) + "</span>";
    }).join("") + "</div>";
  }

  window.AgriCharts = {
    bar: renderBar,
    hbar: renderHBar,
    scatter: renderScatter,
    line: renderLine,
    legend: legend,
    hideTip: hideTip
  };
})();
