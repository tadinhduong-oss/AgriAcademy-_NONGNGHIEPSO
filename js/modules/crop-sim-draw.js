/* =========================================================
   crop-sim-draw.js – Vẽ cảnh và cây trồng bằng SVG cho trang
   Mô phỏng cây trồng. Mọi hình đều sinh bằng code, có tính
   ngẫu nhiên cố định (seed) để cây giữ dáng giữa các lần vẽ.
   ========================================================= */
(function () {
  "use strict";

  var W = 800, H = 460, BX = 400, BY = 404;

  /* ---------- Tiện ích ---------- */

  function rng(seed) {
    var s = seed >>> 0;
    return function () {
      s = (s + 0x6D2B79F5) >>> 0;
      var t = s;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function clamp(v, a, b) { return Math.max(a == null ? 0 : a, Math.min(b == null ? 1 : b, v)); }
  function lerp(a, b, t) { return a + (b - a) * t; }
  function seg(t, a, b) { return clamp((t - a) / (b - a)); }
  function n1(v) { return Math.round(v * 10) / 10; }
  function hexRgb(h) {
    h = h.replace("#", "");
    return [parseInt(h.substr(0, 2), 16), parseInt(h.substr(2, 2), 16), parseInt(h.substr(4, 2), 16)];
  }
  function mix(a, b, t) {
    var x = hexRgb(a), y = hexRgb(b);
    return "rgb(" + x.map(function (v, i) { return Math.round(lerp(v, y[i], clamp(t))); }).join(",") + ")";
  }
  function el(tag, attrs, inner) {
    var s = "<" + tag;
    Object.keys(attrs).forEach(function (k) {
      var v = attrs[k];
      if (v === null || v === undefined || v === false) return;
      s += " " + k + '="' + (typeof v === "number" ? n1(v) : v) + '"';
    });
    return inner == null ? s + "/>" : s + ">" + inner + "</" + tag + ">";
  }
  function rad(d) { return d * Math.PI / 180; }

  /* Pha chuyển động liên tục giữa các lần vẽ lại */
  function phase(period, offset) {
    var now = (window.performance ? performance.now() : Date.now()) / 1000;
    return -((now + (offset || 0)) % period);
  }
  function swayStyle(x, y, offset) {
    return "transform-origin:" + n1(x) + "px " + n1(y) + "px;animation-delay:" + n1(phase(7, offset)) + "s";
  }

  /* Cành thuôn: hình thang cong từ (x1,y1) tới (x2,y2) */
  function taper(x1, y1, x2, y2, w1, w2, fill) {
    var dx = x2 - x1, dy = y2 - y1, L = Math.sqrt(dx * dx + dy * dy) || 1;
    var nx = -dy / L, ny = dx / L, bend = L * 0.05;
    var mx = (x1 + x2) / 2 + nx * bend, my = (y1 + y2) / 2 + ny * bend, wm = (w1 + w2) / 4;
    var d = "M" + n1(x1 + nx * w1 / 2) + " " + n1(y1 + ny * w1 / 2) +
      " Q" + n1(mx + nx * wm) + " " + n1(my + ny * wm) + " " + n1(x2 + nx * w2 / 2) + " " + n1(y2 + ny * w2 / 2) +
      " L" + n1(x2 - nx * w2 / 2) + " " + n1(y2 - ny * w2 / 2) +
      " Q" + n1(mx - nx * wm) + " " + n1(my - ny * wm) + " " + n1(x1 - nx * w1 / 2) + " " + n1(y1 - ny * w1 / 2) + " Z";
    return el("path", { d: d, fill: fill || "url(#sg-bark)" });
  }

  function leaf(x, y, rx, ry, rot, fill) {
    return el("ellipse", { cx: 0, cy: 0, rx: rx, ry: ry, fill: fill,
      transform: "translate(" + n1(x) + " " + n1(y) + ") rotate(" + n1(rot) + ")" });
  }

  /* ---------- Hình dáng từng loại cây thân gỗ ---------- */

  var PROF = {
    citrus: { trunkH: 118, trunkW: 15, branches: 6, spread: 150, len: 92, sub: 2, leaf: [8, 4.4], cluster: 22, clusterR: 27,
      colors: ["#2d6a2a", "#3d8833", "#55a03d", "#2a5a26", "#47923a"] },
    durian: { trunkH: 172, trunkW: 15, tiers: true, tierAng: 70, branches: 9, len: 112, sub: 2, leaf: [10, 3.6], cluster: 15, clusterR: 21,
      colors: ["#3a6a2c", "#4d7d33", "#6a9440", "#2e5624", "#587f36"] },
    mango: { trunkH: 96, trunkW: 20, branches: 7, spread: 166, len: 112, sub: 2, leaf: [13, 3.4], cluster: 24, clusterR: 29,
      colors: ["#1f5a2a", "#2b7330", "#3a8a37", "#56a246", "#245f2b"] },
    coffee: { trunkH: 165, trunkW: 8, tiers: true, tierAng: 82, branches: 12, len: 92, sub: 1, leaf: [11, 5], cluster: 9, clusterR: 15,
      colors: ["#1f5f2a", "#2d7a31", "#3a8f37", "#256a2c"] },
    tea: { trunkH: 34, trunkW: 9, branches: 10, spread: 168, len: 96, sub: 2, leaf: [5.5, 3.2], cluster: 30, clusterR: 25, flatTop: 150,
      colors: ["#2a6a2c", "#3a8034", "#2f7530", "#4a903b"] }
  };

  /* ---------- Quả ---------- */

  function drawFruit(shape, x, y, r, color, bagged) {
    var s = el("line", { x1: x, y1: y - r, x2: x + 1, y2: y - r - 6, stroke: "#5b4a2e", "stroke-width": 1.1 });
    if (bagged) {
      return s + el("path", { d: "M" + n1(x - r) + " " + n1(y - r * 1.3) + " L" + n1(x + r) + " " + n1(y - r * 1.3) +
        " L" + n1(x + r * 1.25) + " " + n1(y + r * 1.3) + " L" + n1(x - r * 1.25) + " " + n1(y + r * 1.3) + " Z",
        fill: "#f1e6c6", stroke: "#c8b285", "stroke-width": 0.8 }) +
        el("line", { x1: x - r * 0.9, y1: y - r * 1.05, x2: x + r * 0.9, y2: y - r * 1.05, stroke: "#b89a62", "stroke-width": 1 });
    }
    var hi = el("ellipse", { cx: x - r * 0.35, cy: y - r * 0.38, rx: r * 0.34, ry: r * 0.2, fill: "#fff", opacity: 0.38 });
    if (shape === "oval") {
      return s + el("ellipse", { cx: x, cy: y + r * 0.2, rx: r * 0.68, ry: r, fill: color, stroke: "rgba(0,0,0,.12)",
        "stroke-width": 0.6, transform: "rotate(14 " + n1(x) + " " + n1(y) + ")" }) + hi;
    }
    if (shape === "spiky") {
      var sp = "";
      for (var k = 0; k < 16; k++) {
        var a = (k / 16) * Math.PI * 2, ox = Math.cos(a), oy = Math.sin(a);
        sp += el("path", { d: "M" + n1(x + ox * r * 0.78 - oy * 2.4) + " " + n1(y + oy * r * 1.0 + ox * 2.4) +
          " L" + n1(x + ox * r * 1.12) + " " + n1(y + oy * r * 1.3) +
          " L" + n1(x + ox * r * 0.78 + oy * 2.4) + " " + n1(y + oy * r * 1.0 - ox * 2.4) + " Z", fill: color });
      }
      var dots = "";
      for (var q = 0; q < 9; q++) {
        dots += el("circle", { cx: x + Math.cos(q * 2.4) * r * 0.5, cy: y + Math.sin(q * 2.4) * r * 0.65, r: 1.4, fill: "rgba(40,50,20,.35)" });
      }
      return s + sp + el("ellipse", { cx: x, cy: y, rx: r * 0.85, ry: r * 1.08, fill: color }) + dots + hi;
    }
    if (shape === "cherry") {
      var c = "", off = [[0, 0], [-0.9, 0.5], [0.9, 0.45], [-0.4, 1.1], [0.5, 1.15], [0, -0.85]];
      off.forEach(function (o) {
        c += el("circle", { cx: x + o[0] * r * 0.55, cy: y + o[1] * r * 0.55, r: r * 0.42, fill: color, stroke: "rgba(0,0,0,.15)", "stroke-width": 0.5 });
      });
      return c;
    }
    return s + el("circle", { cx: x, cy: y, r: r, fill: color, stroke: "rgba(0,0,0,.14)", "stroke-width": 0.6 }) + hi;
  }

  function flower(x, y, r, petal) {
    var s = "";
    for (var k = 0; k < 5; k++) {
      var a = k / 5 * Math.PI * 2;
      s += el("circle", { cx: x + Math.cos(a) * r, cy: y + Math.sin(a) * r, r: r * 0.85, fill: petal || "#ffffff" });
    }
    return s + el("circle", { cx: x, cy: y, r: r * 0.6, fill: "#f2c94c" });
  }

  /* ---------- Cây thân gỗ ---------- */
  /* o: {x,y,scale,prof,fruit,seed,size,flush,flowers,fruitN,fruitSize,ripe,
         overgrown,layer:{t,cut},bagged,thin} */
  function drawWoody(o) {
    var P = PROF[o.prof], R = rng(o.seed), sc = o.scale, S = sc * (0.28 + 0.72 * o.size);
    var x0 = o.x, y0 = o.y, th = P.trunkH * S, tw = Math.max(2.5, P.trunkW * S);
    var tx = x0 + (R() - 0.5) * 8 * S, ty = y0 - th;
    var topLine = P.flatTop ? y0 - P.flatTop * S : -1e9;
    var wood = "", blobs = "", leaves = "", flowers = "", fruits = "", extra = "";
    var anchors = { base: [x0, y0], union: [x0, y0 - th * (P.tiers ? 0.12 : 0.3)] };

    wood += el("path", { d: "M" + n1(x0 - tw * 1.3) + " " + n1(y0 + 3) + " Q" + n1(x0 - tw * 0.3) + " " + n1(y0 - tw * 0.4) + " " +
      n1(x0 - tw * 0.45) + " " + n1(y0 - tw * 1.6) + " L" + n1(x0 + tw * 0.45) + " " + n1(y0 - tw * 1.6) +
      " Q" + n1(x0 + tw * 0.3) + " " + n1(y0 - tw * 0.4) + " " + n1(x0 + tw * 1.3) + " " + n1(y0 + 3) + " Z", fill: "#4e3421" });
    wood += taper(x0, y0 + 2, tx, ty, tw, tw * 0.55);

    var n = P.branches, br = [];
    for (var i = 0; i < n; i++) {
      var sx, sy, ang, len, w, fr;
      if (P.tiers) {
        fr = 0.3 + 0.66 * (i / (n - 1));
        sx = lerp(x0, tx, fr); sy = lerp(y0, ty, fr);
        ang = -90 + (i % 2 ? 1 : -1) * lerp(P.tierAng, 28, fr * fr) + (R() - 0.5) * 10;
        len = P.len * S * lerp(1, 0.42, fr) * (0.85 + R() * 0.3);
        w = tw * lerp(0.55, 0.28, fr);
      } else {
        sx = tx + (R() - 0.5) * tw * 0.4; sy = ty + R() * th * 0.14;
        ang = -90 + lerp(-P.spread / 2, P.spread / 2, i / (n - 1)) + (R() - 0.5) * 12;
        len = P.len * S * (0.75 + R() * 0.4); w = tw * 0.6;
      }
      var ex = sx + Math.cos(rad(ang)) * len, ey = sy + Math.sin(rad(ang)) * len;
      if (P.flatTop) ey = Math.max(ey, topLine + 6);
      br.push({ sx: sx, sy: sy, ex: ex, ey: ey, ang: ang, len: len, w: w });
    }

    var L = P.tiers ? n - 3 : n - 1;   // cành dùng để chiết
    var lb = br[L];
    anchors.bag = [lerp(lb.sx, lb.ex, 0.42), lerp(lb.sy, lb.ey, 0.42)];
    anchors.prune = [lerp(br[0].sx, br[0].ex, 0.6), lerp(br[0].sy, br[0].ey, 0.6)];

    var tips = [];
    br.forEach(function (b, bi) {
      if (bi === L && o.layer && o.layer.cut) {
        wood += el("circle", { cx: b.sx + Math.cos(rad(b.ang)) * b.len * 0.36, cy: b.sy + Math.sin(rad(b.ang)) * b.len * 0.36, r: Math.max(1.5, b.w * 0.5), fill: "#d8c39a" });
        wood += taper(b.sx, b.sy, b.sx + Math.cos(rad(b.ang)) * b.len * 0.36, b.sy + Math.sin(rad(b.ang)) * b.len * 0.36, b.w, b.w * 0.7);
        return;
      }
      wood += taper(b.sx, b.sy, b.ex, b.ey, b.w, Math.max(0.9, b.w * 0.32));
      b.tips = [[b.ex, b.ey]];
      for (var k = 0; k < P.sub; k++) {
        var t = P.sub === 1 ? 0.55 : 0.42 + 0.26 * k;
        var px = lerp(b.sx, b.ex, t), py = lerp(b.sy, b.ey, t);
        var sa = rad(b.ang + (k % 2 ? 1 : -1) * (26 + R() * 18)), sl = b.len * (0.38 + R() * 0.2);
        var qx = px + Math.cos(sa) * sl, qy = py + Math.sin(sa) * sl;
        if (P.flatTop) qy = Math.max(qy, topLine + 6);
        wood += taper(px, py, qx, qy, Math.max(0.8, b.w * 0.42), 0.7);
        b.tips.push([qx, qy]);
      }
      b.tips.forEach(function (p) { tips.push({ x: p[0], y: p[1], b: bi }); });
    });

    /* Tán lá: khối nền + lá rời có rung nhẹ */
    var cR = P.clusterR * sc * (0.4 + 0.6 * o.size);
    var lw = P.leaf[0] * sc * (0.65 + 0.35 * o.size), lh = P.leaf[1] * sc * (0.65 + 0.35 * o.size);
    var dense = o.overgrown ? 1.35 : 1;
    var minY = y0;
    tips.forEach(function (tp, j) {
      blobs += el("circle", { cx: tp.x, cy: Math.max(tp.y, topLine + cR * 0.6), r: cR * 1.12, fill: "url(#sg-canopy)", opacity: 0.92 });
      var lv = "", cnt = Math.round(P.cluster * dense);
      for (var k = 0; k < cnt; k++) {
        var a = R() * Math.PI * 2, d = Math.sqrt(R()) * cR * 1.05;
        var lx = tp.x + Math.cos(a) * d, ly = tp.y + Math.sin(a) * d * 0.85;
        if (P.flatTop) ly = Math.max(ly, topLine + R() * 4);
        minY = Math.min(minY, ly);
        lv += leaf(lx, ly, lw, lh, R() * 360, P.colors[Math.floor(R() * P.colors.length)]);
      }
      var fc = Math.round(cnt * 0.75 * (o.flush || 0));
      for (var q = 0; q < fc; q++) {
        var a2 = -Math.PI / 2 + (R() - 0.5) * Math.PI * 1.4, d2 = cR * (0.7 + R() * 0.45);
        var fx = tp.x + Math.cos(a2) * d2, fy = tp.y + Math.sin(a2) * d2 * 0.9;
        if (P.flatTop) fy = Math.max(fy - 3, topLine - 5);
        lv += leaf(fx, fy, lw * 0.85, lh * 0.8, R() * 360, ["#a7d94f", "#c2e66a", "#8fcf43"][Math.floor(R() * 3)]);
      }
      leaves += '<g class="sim-rustle" style="animation-delay:' + n1(phase(3.4, j * 0.53)) + 's">' + lv + "</g>";
    });
    anchors.top = [x0, Math.max(30, minY - 8)];

    /* Hoa */
    var nf = Math.round((o.flowers || 0) * tips.length * 2.2);
    for (var fi = 0; fi < nf; fi++) {
      var tf = tips[(fi * 5 + 2) % tips.length], af = R() * Math.PI * 2, df = cR * (0.5 + R() * 0.5);
      flowers += flower(tf.x + Math.cos(af) * df, tf.y + Math.sin(af) * df * 0.8, 1.9 * sc, o.prof === "coffee" ? "#ffffff" : "#fffdf3");
    }

    /* Quả */
    var F = o.fruit;
    if (F && F.count && o.fruitN > 0) {
      var total = Math.max(1, Math.round(o.fruitN * F.count)), color = mix(F.green, F.ripe, o.ripe || 0);
      var fr0 = F.r * sc * (o.fruitSize == null ? 1 : o.fruitSize);
      var bagCount = Math.round(total * (o.bagged || 0));
      for (var k2 = 0; k2 < total; k2++) {
        var px2, py2;
        if (o.prof === "durian" || o.prof === "coffee") {
          var bb = br[(k2 * 3 + 1) % n];
          if (bb.tips === undefined) bb = br[(k2 + 2) % n];
          if (bb.tips === undefined) continue;
          var tt = o.prof === "coffee" ? 0.3 + ((k2 * 0.37) % 0.6) : 0.22 + R() * 0.3;
          px2 = lerp(bb.sx, bb.ex, tt); py2 = lerp(bb.sy, bb.ey, tt) + fr0 * (o.prof === "coffee" ? 0.4 : 1.3);
        } else {
          var tp2 = tips[(k2 * 3 + 1) % tips.length];
          px2 = tp2.x + (R() - 0.5) * cR * 1.3; py2 = tp2.y + R() * cR * 0.6 + fr0 * 0.6;
        }
        if (!anchors.fruit) anchors.fruit = [px2, py2];
        fruits += drawFruit(F.shape, px2, py2, fr0, color, k2 < bagCount);
      }
    }

    /* Cành rậm, cành khô cần tỉa */
    if (o.overgrown) {
      for (var d3 = 0; d3 < 4; d3++) {
        var da = rad(-90 + (d3 % 2 ? 1 : -1) * (20 + R() * 55)), dl = P.len * S * (0.45 + R() * 0.3);
        var dx0 = lerp(x0, tx, 0.75 + R() * 0.25), dy0 = lerp(y0, ty, 0.75 + R() * 0.25);
        var dx1 = dx0 + Math.cos(da) * dl, dy1 = dy0 + Math.sin(da) * dl;
        extra += el("path", { d: "M" + n1(dx0) + " " + n1(dy0) + " L" + n1(dx1) + " " + n1(dy1) +
          " M" + n1(lerp(dx0, dx1, 0.6)) + " " + n1(lerp(dy0, dy1, 0.6)) + " l" + n1(8 * S) + " " + n1(-9 * S),
          stroke: "#7d6a55", "stroke-width": Math.max(1.2, 2.2 * S), fill: "none", "stroke-linecap": "round", class: "sim-dead" });
        if (d3 === 0) anchors.prune = [lerp(dx0, dx1, 0.6), lerp(dy0, dy1, 0.6)];
      }
      for (var w3 = 0; w3 < 3; w3++) {
        var wb = br[(w3 * 2 + 1) % n], wx = lerp(wb.sx, wb.ex, 0.5), wy = lerp(wb.sy, wb.ey, 0.5);
        var shoot = el("path", { d: "M" + n1(wx) + " " + n1(wy) + " q" + n1(4 * S) + " " + n1(-30 * S) + " 0 " + n1(-60 * S),
          stroke: "#7fb342", "stroke-width": 1.6, fill: "none" });
        for (var s3 = 0; s3 < 4; s3++) shoot += leaf(wx + (s3 % 2 ? 5 : -5) * S, wy - (15 + s3 * 12) * S, lw * 0.8, lh * 0.8, s3 % 2 ? 40 : -40, "#a9d65a");
        extra += shoot;
      }
    }

    /* Bầu chiết */
    if (o.layer && !o.layer.cut) extra += layerBag(anchors.bag[0], anchors.bag[1], 8.5 * sc, o.layer.t, o.seed);

    var svg = '<g class="sim-sway" style="' + swayStyle(x0, y0, o.seed * 0.1) + '">' + wood + blobs + leaves + flowers + fruits + extra + "</g>";
    return { svg: svg, anchors: anchors, spread: P.len * S * 1.2 };
  }

  /* Bầu chiết: xơ dừa bọc nilon trong, rễ mọc dần theo t (0..1) */
  function layerBag(bx, by, r, t, seed) {
    var roots = "", nr = Math.round(t * 14), R2 = rng(seed + 99);
    for (var i = 0; i < nr; i++) {
      var ra = R2() * Math.PI * 2, rl = r * (0.45 + R2() * 0.5);
      roots += el("path", { d: "M" + n1(bx) + " " + n1(by) + " q" + n1(Math.cos(ra + 0.5) * rl * 0.5) + " " + n1(Math.sin(ra + 0.5) * rl * 0.5) +
        " " + n1(Math.cos(ra) * rl) + " " + n1(Math.sin(ra) * rl * 1.25), stroke: mix("#fff4de", "#b58a55", seg(t, 0.6, 1)),
        "stroke-width": Math.max(0.9, r * 0.1), fill: "none" });
    }
    return '<g class="sim-bag">' + el("ellipse", { cx: bx, cy: by, rx: r, ry: r * 1.35, fill: "#8b6a45" }) +
      el("ellipse", { cx: bx - r * 0.2, cy: by + r * 0.2, rx: r * 0.55, ry: r * 0.8, fill: "#6e5235" }) + roots +
      el("ellipse", { cx: bx, cy: by, rx: r * 1.05, ry: r * 1.4, fill: "rgba(255,255,255,.16)", stroke: "rgba(255,255,255,.85)", "stroke-width": 1.1 }) +
      el("line", { x1: bx - r * 0.7, y1: by - r * 1.25, x2: bx + r * 0.7, y2: by - r * 1.25, stroke: "#efe7d6", "stroke-width": 1.6 }) +
      el("line", { x1: bx - r * 0.7, y1: by + r * 1.25, x2: bx + r * 0.7, y2: by + r * 1.25, stroke: "#efe7d6", "stroke-width": 1.6 }) + "</g>";
  }

  /* ---------- Cảnh dùng ảnh thật ----------
     Ảnh nền + tán lá lay theo gió (lọc nhiễu động chỉ ở phần tán),
     nắng nhấp nháy, lá rơi, và lớp phủ của kỹ thuật (bầu chiết…). */
  function photoScene(crop, tech, t, op) {
    var ph = crop.photo, a = ph.anchors, s = "";
    var img = function (extra) {
      return '<image href="' + ph.src + '" x="0" y="0" width="' + W + '" height="' + H + '" preserveAspectRatio="xMidYMid slice"' + (extra || "") + "/>";
    };
    s += defs() + "<defs>" +
      '<filter id="sp-wind" x="-2%" y="-2%" width="104%" height="104%">' +
      '<feTurbulence type="fractalNoise" baseFrequency="0.018 0.03" numOctaves="2" seed="' + crop.seed + '" result="n">' +
      '<animate attributeName="baseFrequency" dur="9s" values="0.018 0.03;0.021 0.034;0.018 0.03" repeatCount="indefinite"/></feTurbulence>' +
      '<feDisplacementMap in="SourceGraphic" in2="n" scale="5" xChannelSelector="R" yChannelSelector="G">' +
      '<animate attributeName="scale" dur="4.5s" values="3;7;3" repeatCount="indefinite"/></feDisplacementMap></filter>' +
      '<linearGradient id="sp-canopy-fade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/>' +
      '<stop offset="' + n1(ph.canopyBottom / H * 0.82) + '" stop-color="#fff"/><stop offset="' + n1(ph.canopyBottom / H) + '" stop-color="#000"/></linearGradient>' +
      '<mask id="sp-canopy"><rect width="' + W + '" height="' + H + '" fill="url(#sp-canopy-fade)"/></mask>' +
      '<radialGradient id="sp-sun" cx=".8" cy=".05" r=".6"><stop offset="0" stop-color="#fff6d0" stop-opacity=".55"/><stop offset="1" stop-color="#fff6d0" stop-opacity="0"/></radialGradient>' +
      "</defs>";
    s += '<g class="sim-photo">' + img() + '<g mask="url(#sp-canopy)">' + img(' filter="url(#sp-wind)"') + "</g></g>";
    s += '<rect class="sim-sunflicker" width="' + W + '" height="' + H + '" fill="url(#sp-sun)"/>';

    /* lá rơi */
    var R = rng(crop.seed + 5), lv = "";
    for (var i = 0; i < 6; i++) {
      var lx = 150 + R() * 500, ly = 60 + R() * 120, dur = 7 + R() * 5;
      lv += '<g class="sim-fallleaf" style="--dx:' + Math.round((R() - 0.3) * 120) + "px;--dy:" + Math.round(BY - ly) + "px;animation-duration:" + n1(dur) +
        "s;animation-delay:" + n1(phase(dur, i * 1.7)) + 's">' + leaf(lx, ly, 5, 2.6, R() * 180, i % 2 ? "#7fae3c" : "#a7c94a") + "</g>";
    }
    s += lv;

    var anchors = {};
    Object.keys(a).forEach(function (k) { anchors[k] = a[k].slice(); });
    var fx = tech.fx;
    if (fx === "layering") s += photoLayering(crop, tech, t, op, anchors);
    else if (fx === "prune") s += photoPrune(crop, t, op, anchors);
    else if (fx === "graft") s += photoGraft(crop, tech, t, op, anchors);
    return { svg: s, anchors: anchors };
  }

  /* ---------- Thao tác diễn ra trên ảnh ----------
     op: số giây kể từ lúc bắt đầu thao tác (-1 = không diễn).
     Hoạt cảnh dùng CSS; độ trễ âm theo op để vẽ lại không bị chạy lại từ đầu. */
  var OP_LEN = 3.6;

  function anim(name, delay, dur, op, extra) {
    return 'style="animation:' + name + " " + dur + "s ease-out " + n1(delay - op) + 's both' + (extra ? ";" + extra : "") + '"';
  }

  function focusRing(x, y, r) {
    return el("circle", { class: "sim-opfocus", cx: x, cy: y, r: r, fill: "rgba(255,255,255,.12)", stroke: "#fff", "stroke-width": 2.5, "stroke-dasharray": "7 5" });
  }

  function caption(steps, op) {
    var s = "";
    steps.forEach(function (st, i) {
      var w = st[1].length * 6.6 + 34, x = W / 2 - w / 2;
      s += '<g class="sim-opcap" ' + anim("opCaption", st[0], st[2], op) + ">" +
        el("rect", { x: x, y: 52, width: w, height: 26, rx: 13, fill: "rgba(20,54,31,.86)" }) +
        el("circle", { cx: x + 14, cy: 65, r: 8, fill: "#8fd16a" }) +
        el("text", { x: x + 14, y: 69, "text-anchor": "middle", "font-size": 11, "font-weight": 700, fill: "#14361f" }, String(i + 1)) +
        el("text", { x: x + 28, y: 69.5, "font-size": 12, fill: "#fff" }, st[1]) + "</g>";
    });
    return s;
  }

  function emoji(x, y, ch, size, attrs) {
    return "<text x=\"" + n1(x) + "\" y=\"" + n1(y) + "\" font-size=\"" + size + "\" text-anchor=\"middle\" " + (attrs || "") + ">" + ch + "</text>";
  }

  /* Cành chiết: cụm lá vẽ cùng tông với ảnh */
  function twig(x, y, len, leaves, seed) {
    var R = rng(seed), s = el("path", { d: "M" + n1(x) + " " + n1(y) + " q" + n1(len * 0.4) + " " + n1(-len * 0.5) + " " + n1(len * 0.2) + " " + n1(-len),
      stroke: "#6b4f32", "stroke-width": 3, fill: "none", "stroke-linecap": "round" });
    for (var i = 0; i < leaves; i++) {
      var tt = 0.35 + 0.65 * (i / Math.max(1, leaves - 1)), lx = x + len * 0.25 * tt + (i % 2 ? 9 : -9), ly = y - len * tt;
      s += leaf(lx, ly, 11, 5, (i % 2 ? 30 : -30) + R() * 20 - 10, ["#3f7a2a", "#4f8f32", "#5c9e3a"][i % 3]);
    }
    return s;
  }

  function photoLayering(crop, tech, t, op, anchors) {
    var a = anchors, bx = a.bag[0], by = a.bag[1], cutAt = tech.cutAt || 0.5, s = "";
    var pot0 = [650, 434];
    if (op >= 0 && op < OP_LEN) {
      /* 1) dao khoanh vỏ, 2) bó xơ dừa, 3) bọc nilon và buộc dây */
      s += '<g ' + anim("opFade", 0.2, 0.4, op) + ">" + el("ellipse", { cx: bx, cy: by, rx: 7, ry: 12, fill: "#ead9a8", stroke: "#b99a5e", "stroke-width": 1.4 }) + "</g>";
      s += focusRing(bx, by, 44);
      s += '<g class="sim-opknife" ' + anim("opKnife", 0, 1.2, op) + ">" + emoji(bx + 16, by - 6, "🔪", 38) + "</g>";
      s += '<g class="sim-opgrow" ' + anim("opGrow", 1.2, 0.8, op) + ">" +
        el("ellipse", { cx: bx, cy: by, rx: 22, ry: 30, fill: "#8b6a45" }) + el("ellipse", { cx: bx - 4, cy: by + 5, rx: 12, ry: 17, fill: "#6e5235" }) + "</g>";
      s += '<g ' + anim("opFade", 2.1, 0.6, op) + ">" + layerBag(bx, by, 22, 0, crop.seed) + "</g>";
      s += caption([[0, "Khoanh vỏ 2–3 cm, cạo sạch tượng tầng", 1.3], [1.2, "Bó xơ dừa ẩm quanh vết khoanh", 1.0], [2.1, "Bọc nilon, buộc chặt 2 đầu", 1.5]], op);
      return s;
    }
    if (t < cutAt) return layerBag(bx, by, 22, seg(t, 0, cutAt), crop.seed);

    /* Cắt hạ bầu, đem cành xuống trồng vào bầu đất */
    var mv = seg(t, cutAt, cutAt + 0.1), grow = seg(t, cutAt + 0.1, 1);
    s += el("ellipse", { cx: bx - 10, cy: by, rx: 3.4, ry: 2.6, fill: "#e3cf9f", stroke: "#8a6a3f", "stroke-width": 0.8 });
    if (t < cutAt + 0.03) s += '<g class="sim-opsnip">' + emoji(bx - 18, by - 10, "✂️", 34) + "</g>";
    s += pot(pot0[0], pot0[1], 54);
    var px = lerp(bx, pot0[0], mv), py = lerp(by, pot0[1] - 46, mv) - Math.sin(mv * Math.PI) * 40;
    if (mv < 1) {
      s += twig(px, py + 8, 46, 6, crop.seed) + layerBag(px, py + 12, 19, 1, crop.seed);
    } else {
      s += twig(pot0[0], pot0[1] - 40, 46 + 28 * grow, 6 + Math.round(8 * grow), crop.seed);
      for (var i = 0; i < Math.round(5 * grow); i++) {
        s += leaf(pot0[0] + (i % 2 ? 12 : -10) + i, pot0[1] - 70 - i * 10 * grow, 8, 4, i % 2 ? 35 : -35, "#a6d94f");
      }
    }
    anchors.sapling = [pot0[0], pot0[1] - 40];
    return s;
  }

  /* Điểm ngẫu nhiên (cố định theo seed) trong vùng tán lá của ảnh */
  function canopyPts(ph, n, seed) {
    var c = ph.canopy || [400, 170, 280, 130], R = rng(seed), pts = [];
    while (pts.length < n) {
      var ang = R() * Math.PI * 2, d = Math.sqrt(R()) * 0.92;
      pts.push([c[0] + Math.cos(ang) * c[2] * d, c[1] + Math.sin(ang) * c[3] * d]);
    }
    return pts;
  }

  function photoPrune(crop, t, op, anchors) {
    var ph = crop.photo, s = "", spots = ph.pruneSpots || [[150, 225, -1], [398, 80, 0], [640, 170, 1]];
    var drawSpot = function (sp, i) {
      var x = sp[0], y = sp[1], dir = sp[2];
      if (dir === 0) {   /* cành vượt mọc thẳng */
        var g = el("path", { d: "M" + x + " " + (y + 30) + " q 4 -30 0 -62", stroke: "#86b843", "stroke-width": 3, fill: "none" });
        for (var k = 0; k < 6; k++) g += leaf(x + (k % 2 ? 8 : -8), y + 20 - k * 10, 9, 4.2, k % 2 ? 35 : -35, "#9bcf4f");
        return g;
      }
      return el("path", { d: "M" + x + " " + y + " l" + dir * 48 + " -14 M" + (x + dir * 22) + " " + (y - 6) + " l" + dir * 14 + " -16 M" + (x + dir * 34) + " " + (y - 10) + " l" + dir * 12 + " 10",
        stroke: "#6f5c48", "stroke-width": 4.5, fill: "none", "stroke-linecap": "round", transform: "translate(" + x + " " + y + ") scale(1.35) translate(" + (-x) + " " + (-y) + ")" });
    };
    if (op >= 0 && op < OP_LEN) {
      spots.forEach(function (sp, i) {
        var d0 = 0.3 + i * 0.95;
        s += '<g ' + anim("opFocus", d0, 1.2, op) + ">" + focusRing(sp[0] + sp[2] * 18, sp[1] - 8, 40) + "</g>";
        s += '<g class="sim-opsnip" ' + anim("opSnip", d0, 0.7, op) + ">" + emoji(sp[0] + sp[2] * 8, sp[1] + 10, "✂️", 36) + "</g>";
        s += '<g class="sim-opfall" ' + anim("opBranchFall", d0 + 0.55, 1.1, op) + ">" + drawSpot(sp, i) + "</g>";
      });
      s += caption([[0, "Cắt cành khô, cành sâu bệnh", 1.3], [1.25, "Cắt cành vượt mọc thẳng trong tán", 1.0], [2.2, "Cắt cành tăm, mở tán thông thoáng", 1.4]], op);
      return s;
    }
    if (t < 0.02) {
      spots.forEach(function (sp, i) { s += drawSpot(sp, i); });
      anchors.prune = [spots[0][0] + spots[0][2] * 20, spots[0][1] - 4];
      return s;
    }
    var flush = seg(t, 0.12, 0.4) * (1 - 0.6 * seg(t, 0.45, 0.7)), flw = seg(t, 0.58, 0.72) * (1 - 0.75 * seg(t, 0.86, 0.98)), fr = seg(t, 0.84, 0.97);
    var pts = canopyPts(ph, 44, crop.seed);
    pts.forEach(function (p, i) {
      var rot = i * 47;
      if (flush > 0.02) {
        s += '<g opacity="' + n1(flush) + '">' + leaf(p[0], p[1], 14, 6, rot, "#b9e555") + leaf(p[0] + 8, p[1] - 6, 12, 5.5, rot + 55, "#cdf06c") +
          leaf(p[0] - 7, p[1] - 4, 11, 5, rot - 50, "#a9dc48") + "</g>";
      }
      if (flw > 0.02 && i % 2 === 0) {
        s += '<g opacity="' + n1(flw) + '">' + flower(p[0] + 4, p[1] + 8, 3.6, "#ffffff") + flower(p[0] - 7, p[1] + 13, 3.2, "#fffdf2") +
          flower(p[0] + 10, p[1] + 16, 3, "#ffffff") + "</g>";
      }
      if (fr > 0.02 && i % 3 === 0) {
        s += el("circle", { cx: p[0], cy: p[1] + 12, r: 3 + 5 * fr, fill: "#93c444", stroke: "rgba(0,0,0,.25)", "stroke-width": 0.6 }) +
          el("circle", { cx: p[0] - 1.5, cy: p[1] + 10, r: 1.2 + 1.6 * fr, fill: "#fff", opacity: 0.4 });
      }
    });
    return s;
  }

  /* Ghép: khung phóng to cạnh gốc cây, bên trong là hình vẽ quá trình ghép */
  function photoGraft(crop, tech, t, op, anchors) {
    var c = [140, 330], r = 92, u = anchors.union, s = "";
    s += el("line", { x1: c[0] + r * 0.9, y1: c[1] - r * 0.3, x2: u[0], y2: u[1], stroke: "#fff", "stroke-width": 1.6, "stroke-dasharray": "4 3" });
    s += el("circle", { cx: u[0], cy: u[1], r: 9, fill: "none", stroke: "#fff", "stroke-width": 2 });
    s += '<clipPath id="sp-lens"><circle cx="' + c[0] + '" cy="' + c[1] + '" r="' + r + '"/></clipPath>';
    var inner = drawGraft(crop, t, {});
    s += '<g clip-path="url(#sp-lens)">' + el("rect", { x: c[0] - r, y: c[1] - r, width: r * 2, height: r * 2, fill: "#e7f1dc" }) +
      '<svg x="' + (c[0] - r) + '" y="' + (c[1] - r) + '" width="' + r * 2 + '" height="' + r * 2 + '" viewBox="270 200 260 260" preserveAspectRatio="xMidYMid slice">' +
      el("rect", { x: 0, y: 380, width: W, height: 100, fill: "#a68a5e" }) + inner.svg + "</svg></g>";
    s += el("circle", { cx: c[0], cy: c[1], r: r, fill: "none", stroke: "#fff", "stroke-width": 4 });
    s += '<g>' + el("rect", { x: c[0] - 46, y: c[1] + r - 12, width: 92, height: 22, rx: 11, fill: "rgba(20,54,31,.86)" }) +
      el("text", { x: c[0], y: c[1] + r + 3, "text-anchor": "middle", "font-size": 11, fill: "#fff" }, "Phóng to vết ghép") + "</g>";
    if (op >= 0 && op < OP_LEN) {
      s += '<g class="sim-opknife" ' + anim("opKnife", 0, 1.1, op) + ">" + emoji(c[0] + 26, c[1] - 14, "🔪", 34) + "</g>";
      s += caption([[0, "Rạch vỏ gốc ghép hình chữ T", 1.2], [1.1, "Lấy mắt ghép, đặt vào vết rạch", 1.1], [2.1, "Quấn băng nilon kín vết ghép", 1.4]], op);
    }
    anchors.union = [c[0] + 30, c[1] - 10];
    return s;
  }

  /* ---------- Cà chua ---------- */
  function drawTomato(o) {
    var R = rng(o.seed), sc = o.scale, S = sc * (0.22 + 0.78 * o.size), Hh = 210 * S;
    var nodes = 2 + Math.round(7 * o.size), x = o.x, y = o.y, s = "", fl = "", fr = "";
    var anchors = { base: [x, y], union: [x, y - 30 * sc] };
    if (o.size > 0.3 && !o.noStake) {
      s += el("rect", { x: x + 15 * sc, y: y - 228 * sc, width: 4 * sc, height: 230 * sc, rx: 2, fill: "#c9a66b" });
    }
    var pts = [];
    for (var i = 0; i <= nodes; i++) pts.push([x + (i % 2 ? 4 : -4) * S + (i ? 0 : 0), y - Hh * i / nodes]);
    s += el("polyline", { points: pts.map(function (p) { return n1(p[0]) + "," + n1(p[1]); }).join(" "),
      fill: "none", stroke: "#4e8a35", "stroke-width": Math.max(1.4, 4 * S), "stroke-linejoin": "round", "stroke-linecap": "round" });
    var lv = "";
    for (var k = 1; k <= nodes; k++) {
      var side = k % 2 ? 1 : -1, px = pts[k][0], py = pts[k][1], rl = 36 * S;
      var ex = px + side * rl, ey = py - 8 * S;
      lv += el("path", { d: "M" + n1(px) + " " + n1(py) + " Q" + n1(px + side * rl * 0.5) + " " + n1(py - 12 * S) + " " + n1(ex) + " " + n1(ey),
        stroke: "#4e8a35", "stroke-width": Math.max(0.8, 1.6 * S), fill: "none" });
      for (var j = 0; j < 3; j++) {
        var tt = 0.35 + j * 0.3, lx = lerp(px, ex, tt), ly = lerp(py, ey, tt) - 6 * S * Math.sin(tt * 3);
        lv += leaf(lx, ly - 5 * S, 7 * S + 1, 3.8 * S + 0.6, side * 35 - 70, j % 2 ? "#3f8a34" : "#4f9a3a");
        lv += leaf(lx, ly + 5 * S, 7 * S + 1, 3.8 * S + 0.6, side * -35 + 70, "#3a7f31");
      }
      lv += leaf(ex + side * 5 * S, ey, 8 * S + 1, 4 * S + 0.6, side > 0 ? 0 : 180, "#4f9a3a");
      if (k >= 3 && (o.flowers || 0) > 0 && (k % 2 === 0) && R() < o.flowers + 0.2) {
        for (var f2 = 0; f2 < 3; f2++) fl += flower(px - side * (8 + f2 * 5) * S, py + (4 + f2 * 2) * S, 1.9 * sc, "#f7d43c");
      }
      if (k >= 2 && k < nodes && o.fruitN > 0 && (k - 2) / Math.max(1, nodes - 2) < o.fruitN) {
        var cnt = 3, rr = 7 * sc * (0.45 + 0.55 * (o.fruitSize == null ? 1 : o.fruitSize));
        var col = mix("#8bc34a", "#e53935", clamp((o.ripe || 0) * 1.15 - (k - 2) * 0.06));
        for (var q = 0; q < cnt; q++) {
          var fx = px - side * (10 + q * rr * 1.6) * 0.9, fy = py + 8 * S + (q % 2) * rr * 1.1;
          fr += drawFruit("round", fx, fy, rr, col, false) + el("path", { d: "M" + n1(fx - 3) + " " + n1(fy - rr) + " l3 -2 l3 2", stroke: "#3f7a2c", "stroke-width": 1.2, fill: "none" });
          if (!anchors.fruit) anchors.fruit = [fx, fy];
        }
      }
    }
    anchors.top = [x, y - Hh - 10];
    anchors.prune = [pts[Math.min(2, nodes)][0] + 18 * S, pts[Math.min(2, nodes)][1]];
    var svg = '<g class="sim-sway" style="' + swayStyle(x, y, o.seed * 0.2) + '">' + s +
      '<g class="sim-rustle" style="animation-delay:' + n1(phase(3.4, o.seed)) + 's">' + lv + "</g>" + fl + fr + "</g>";
    return { svg: svg, anchors: anchors, spread: 50 * S };
  }

  /* ---------- Khóm lúa ---------- */
  function drawRice(o) {
    var R = rng(o.seed), sc = o.scale, S = sc * (0.22 + 0.78 * o.size), Hh = 150 * S;
    var n = 5 + Math.round(13 * o.size), x = o.x, y = o.y, s = "", pn = "";
    var green = mix("#4f9a3a", "#c9b14a", (o.ripe || 0) * 0.8), tipsArr = [];
    for (var i = 0; i < n; i++) {
      var a = rad(lerp(-26, 26, n === 1 ? 0.5 : i / (n - 1)) + (R() - 0.5) * 8), len = Hh * (0.7 + R() * 0.35);
      var ex = x + Math.sin(a) * len * 1.25, ey = y - Math.cos(a) * len;
      s += el("path", { d: "M" + n1(x + (R() - 0.5) * 4 * S) + " " + n1(y) + " Q" + n1(x + Math.sin(a) * len * 0.35) + " " + n1(y - len * 0.65) + " " + n1(ex) + " " + n1(ey),
        stroke: i % 3 ? green : mix("#3f8a30", "#b9a23e", (o.ripe || 0) * 0.8), "stroke-width": Math.max(0.9, 2.6 * S), fill: "none", "stroke-linecap": "round" });
      tipsArr.push([x + Math.sin(a) * len * 0.55, y - len * 0.86, a]);
    }
    var np = Math.round(n * 0.55 * (o.panicle || 0));
    var gcol = mix("#a5d06a", "#e2b33c", o.ripe || 0);
    for (var p = 0; p < np; p++) {
      var tp = tipsArr[(p * 2 + 1) % n], dir = tp[2] >= 0 ? 1 : -1;
      var drop = (12 + 16 * (o.ripe || 0)) * S;
      var cx = tp[0] + dir * 10 * S, cy = tp[1] - 8 * S, ex2 = tp[0] + dir * 18 * S, ey2 = tp[1] + drop;
      pn += el("path", { d: "M" + n1(tp[0]) + " " + n1(tp[1]) + " Q" + n1(cx) + " " + n1(cy) + " " + n1(ex2) + " " + n1(ey2), stroke: gcol, "stroke-width": 1.1, fill: "none" });
      for (var g = 0; g < 7; g++) {
        var tg = 0.3 + g * 0.1, gx = lerp(lerp(tp[0], cx, tg), lerp(cx, ex2, tg), tg), gy = lerp(lerp(tp[1], cy, tg), lerp(cy, ey2, tg), tg);
        pn += el("ellipse", { cx: gx + dir * 1.5, cy: gy, rx: 1.3 * sc + 0.4, ry: 2.3 * sc + 0.5, fill: gcol, transform: "rotate(" + (dir * 30) + " " + n1(gx) + " " + n1(gy) + ")" });
      }
    }
    var svg = '<g class="sim-sway" style="' + swayStyle(x, y, o.seed * 0.3) + '"><g class="sim-rustle" style="animation-delay:' +
      n1(phase(3.4, o.seed)) + 's">' + s + "</g>" + pn + "</g>";
    return { svg: svg, anchors: { base: [x, y], top: [x, y - Hh] } };
  }

  /* ---------- Cây con trong bầu ---------- */
  function seedling(x, y, t, sc, R) {
    var s = "";
    if (t < 0.15) {
      return el("ellipse", { cx: x, cy: y + 1, rx: 3.2 * sc, ry: 2.2 * sc, fill: "#d9c08a", stroke: "#a68a55", "stroke-width": 0.6 });
    }
    if (t < 0.35) {
      var g = seg(t, 0.15, 0.35), h = 6 + 12 * g;
      s += el("path", { d: "M" + n1(x) + " " + n1(y) + " q" + n1(-3 * sc) + " " + n1(-h * 0.5 * sc) + " 0 " + n1(-h * sc), stroke: "#7cb342", "stroke-width": 1.6, fill: "none" });
      s += leaf(x - 4 * sc * g, y - h * sc, 4.5 * sc * g + 0.5, 2.4 * sc * g + 0.4, -30, "#8bc34a") + leaf(x + 4 * sc * g, y - h * sc, 4.5 * sc * g + 0.5, 2.4 * sc * g + 0.4, 30, "#8bc34a");
      return s;
    }
    var g2 = seg(t, 0.35, 1), hh = (18 + 38 * g2) * sc, pairs = 1 + Math.round(3 * g2);
    s += el("line", { x1: x, y1: y, x2: x, y2: y - hh, stroke: "#5c9a3a", "stroke-width": 1.8 });
    s += leaf(x - 4 * sc, y - 18 * sc, 4.5 * sc, 2.4 * sc, -30, "#8bc34a") + leaf(x + 4 * sc, y - 18 * sc, 4.5 * sc, 2.4 * sc, 30, "#8bc34a");
    for (var i = 0; i < pairs; i++) {
      var ly = y - hh * (0.45 + 0.55 * (i + 1) / (pairs + 0.5)), sz = (7 + 4 * g2) * sc;
      s += leaf(x - sz * 0.8, ly, sz, sz * 0.48, -25 + R() * 10, "#4f9a3a") + leaf(x + sz * 0.8, ly - 3 * sc, sz, sz * 0.48, 25 - R() * 10, "#3f8a34");
    }
    return s;
  }

  function cutting(x, y, t, sc, R, showRoots) {
    var s = "";
    if (showRoots) {
      var nr = Math.round(seg(t, 0.2, 0.75) * 9);
      for (var i = 0; i < nr; i++) {
        var a = rad(60 + R() * 60), l = (8 + R() * 16) * sc * seg(t, 0.2, 0.9);
        s += el("path", { d: "M" + n1(x) + " " + n1(y + 10 * sc) + " q" + n1(Math.cos(a) * l * 0.3) + " " + n1(l * 0.6) + " " + n1(Math.cos(a) * l) + " " + n1(Math.sin(a) * l),
          stroke: "#f2e3c4", "stroke-width": 1, fill: "none" });
      }
      if (t > 0.12) s += el("ellipse", { cx: x, cy: y + 11 * sc, rx: 2.6 * sc, ry: 1.6 * sc, fill: "#efe2bf" });
    }
    s += el("line", { x1: x, y1: y + 12 * sc, x2: x + 2 * sc, y2: y - 26 * sc, stroke: "#7a5a3a", "stroke-width": 2.6 * sc });
    s += el("path", { d: "M" + n1(x + 2 * sc) + " " + n1(y - 22 * sc) + " q" + n1(12 * sc) + " " + n1(-8 * sc) + " " + n1(18 * sc) + " " + n1(-3 * sc) + " l" + n1(-6 * sc) + " " + n1(6 * sc) + " z", fill: "#3f7f31" });
    var g = seg(t, 0.45, 1), nl = Math.round(4 * g);
    for (var k = 0; k < nl; k++) {
      var sz = (4 + 5 * g) * sc, ly = y - (28 + k * 7) * sc;
      s += leaf(x + (k % 2 ? 6 : -4) * sc, ly, sz, sz * 0.5, k % 2 ? 30 : -30, k === nl - 1 ? "#a6d94f" : "#6db33f");
    }
    return s;
  }

  /* ---------- Cảnh nền ---------- */

  function defs() {
    return "<defs>" +
      '<linearGradient id="sg-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bfe0f4"/><stop offset=".55" stop-color="#e9f5e2"/><stop offset="1" stop-color="#f4efd8"/></linearGradient>' +
      '<radialGradient id="sg-sun" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff7d6" stop-opacity=".95"/><stop offset=".35" stop-color="#ffe9a3" stop-opacity=".55"/><stop offset="1" stop-color="#ffe9a3" stop-opacity="0"/></radialGradient>' +
      '<linearGradient id="sg-ground" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b8a377"/><stop offset=".4" stop-color="#a68a5e"/><stop offset="1" stop-color="#8a6c48"/></linearGradient>' +
      '<linearGradient id="sg-grass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9fc27a"/><stop offset="1" stop-color="#7ea65b"/></linearGradient>' +
      '<linearGradient id="sg-water" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b9d9d6"/><stop offset="1" stop-color="#7fa9a8"/></linearGradient>' +
      '<radialGradient id="sg-canopy" cx=".38" cy=".32" r=".75"><stop offset="0" stop-color="#4f8f3a"/><stop offset=".7" stop-color="#2c5f27"/><stop offset="1" stop-color="#1d461d"/></radialGradient>' +
      '<radialGradient id="sg-shadow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#2a1d10" stop-opacity=".45"/><stop offset="1" stop-color="#2a1d10" stop-opacity="0"/></radialGradient>' +
      '<linearGradient id="sg-bark" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#4a301c"/><stop offset=".45" stop-color="#8a6240"/><stop offset="1" stop-color="#4f3420"/></linearGradient>' +
      '<linearGradient id="sg-ray" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fffbe6" stop-opacity=".5"/><stop offset="1" stop-color="#fffbe6" stop-opacity="0"/></linearGradient>' +
      "</defs>";
  }

  function background(kind, seed) {
    var R = rng(seed || 5), s = el("rect", { x: 0, y: 0, width: W, height: H, fill: "url(#sg-sky)" });
    s += el("circle", { cx: 680, cy: 70, r: 150, fill: "url(#sg-sun)" });
    s += '<g class="sim-rays">' + el("polygon", { points: "640,40 700,40 560,330 380,330", fill: "url(#sg-ray)", opacity: 0.35 }) +
      el("polygon", { points: "690,50 730,50 700,330 590,330", fill: "url(#sg-ray)", opacity: 0.25 }) + "</g>";
    s += '<g class="sim-clouds" style="animation-delay:' + n1(phase(60)) + 's">' +
      el("ellipse", { cx: 160, cy: 70, rx: 60, ry: 16, fill: "#fff", opacity: 0.75 }) + el("ellipse", { cx: 200, cy: 62, rx: 40, ry: 15, fill: "#fff", opacity: 0.8 }) +
      el("ellipse", { cx: 470, cy: 50, rx: 50, ry: 12, fill: "#fff", opacity: 0.6 }) + "</g>";
    var hill = kind === "hill";
    s += el("path", { d: "M0 " + (hill ? 250 : 290) + " Q 140 " + (hill ? 190 : 255) + " 300 " + (hill ? 240 : 285) + " T 560 " + (hill ? 220 : 280) + " T 800 " + (hill ? 240 : 285) + " L800 340 L0 340 Z", fill: "#b8d3a0", opacity: 0.85 });
    s += el("path", { d: "M0 " + (hill ? 285 : 305) + " Q 200 " + (hill ? 250 : 290) + " 420 " + (hill ? 290 : 308) + " T 800 " + (hill ? 280 : 302) + " L800 340 L0 340 Z", fill: "#9ec487", opacity: 0.9 });

    if (kind === "paddy") {
      for (var p = 0; p < 6; p++) s += el("rect", { x: 0, y: 300 + p * 5, width: W, height: 2, fill: "#88b36a", opacity: 0.5 });
      for (var q = 0; q < 6; q++) {
        var px = 40 + q * 150 + R() * 40;
        s += el("line", { x1: px, y1: 300, x2: px + 4, y2: 250, stroke: "#6b5a3e", "stroke-width": 3 }) +
          el("path", { d: "M" + px + " 250 q -18 4 -26 14 M" + px + " 250 q 18 4 26 14 M" + px + " 250 q -10 -10 -22 -8 M" + px + " 250 q 10 -10 22 -8", stroke: "#4f7d3a", "stroke-width": 3, fill: "none" });
      }
      s += el("rect", { x: 0, y: 318, width: W, height: H - 318, fill: "url(#sg-water)" });
      for (var r = 0; r < 14; r++) s += el("line", { x1: R() * W, y1: 330 + r * 9, x2: R() * W + 60, y2: 330 + r * 9, stroke: "#fff", "stroke-width": 1, opacity: 0.35 });
      return s;
    }

    /* hàng cây xa */
    for (var i = 0; i < 16; i++) {
      var tx = i * 54 + R() * 20, ty = (hill ? 286 : 312) - R() * 10, tr = hill ? 10 + R() * 6 : 16 + R() * 10;
      if (hill) {
        s += el("ellipse", { cx: tx, cy: ty + 8, rx: tr * 2.6, ry: tr * 0.7, fill: "#6f9e57", opacity: 0.7 });
      } else {
        s += el("rect", { x: tx - 2, y: ty, width: 4, height: 16, fill: "#6b5a3e", opacity: 0.5 }) +
          el("circle", { cx: tx, cy: ty - tr * 0.4, r: tr, fill: i % 2 ? "#7fae6d" : "#6f9f5f", opacity: 0.75 });
      }
    }
    s += el("rect", { x: 0, y: 322, width: W, height: H - 322, fill: kind === "hill" ? "url(#sg-grass)" : "url(#sg-ground)" });
    for (var g = 0; g < 40; g++) {
      var gx = R() * W, gy = 330 + R() * 125;
      if (Math.abs(gx - BX) < 140 && gy > 380) continue;
      s += el("path", { d: "M" + n1(gx) + " " + n1(gy) + " l-3 -8 M" + n1(gx) + " " + n1(gy) + " l1 -10 M" + n1(gx) + " " + n1(gy) + " l4 -7",
        stroke: "#6f9a4a", "stroke-width": 1.3, fill: "none", opacity: 0.8 });
    }
    return s;
  }

  function mulch(x, y, rx) {
    return el("ellipse", { cx: x, cy: y + 4, rx: rx * 1.25, ry: rx * 0.22, fill: "url(#sg-shadow)" }) +
      el("ellipse", { cx: x, cy: y + 2, rx: rx * 0.62, ry: rx * 0.12, fill: "#6b4a2f", opacity: 0.75 });
  }

  function pot(x, y, w) {
    return el("path", { d: "M" + n1(x - w / 2) + " " + n1(y - w * 0.75) + " L" + n1(x + w / 2) + " " + n1(y - w * 0.75) +
      " L" + n1(x + w * 0.38) + " " + n1(y) + " L" + n1(x - w * 0.38) + " " + n1(y) + " Z", fill: "#262626" }) +
      el("ellipse", { cx: x, cy: y - w * 0.75, rx: w / 2, ry: w * 0.09, fill: "#5b3f28" });
  }

  function shadeHouse() {
    return el("line", { x1: 150, y1: 90, x2: 150, y2: 420, stroke: "#8c7a60", "stroke-width": 4 }) +
      el("line", { x1: 650, y1: 90, x2: 650, y2: 420, stroke: "#8c7a60", "stroke-width": 4 }) +
      el("rect", { x: 140, y: 84, width: 520, height: 14, fill: "#2f5a35", opacity: 0.45 }) +
      el("rect", { x: 140, y: 98, width: 520, height: 170, fill: "#2f5a35", opacity: 0.08 });
  }

  /* ---------- Ghép ---------- */
  function drawGraft(crop, t, o) {
    var s = "", anchors = {};
    var heal = seg(t, 0, 0.2), g = seg(t, 0.15, 1), tapeOff = t > 0.3;
    if (crop.prof === "tomato") {
      s += shadeHouse();
      var xs = [300, 400, 500];
      xs.forEach(function (x, i) {
        var y = BY;
        s += pot(x, y, 46);
        var uy = y - 34 - 34;
        s += el("line", { x1: x, y1: y - 34, x2: x, y2: uy, stroke: "#6d5a8a", "stroke-width": 3.2 });
        s += leaf(x - 9, y - 48, 9, 4.5, -20, "#5b6e3a") + leaf(x + 9, y - 52, 9, 4.5, 20, "#5b6e3a");
        var sc = drawTomato({ x: x, y: uy, scale: 0.42, size: 0.12 + 0.3 * g, seed: crop.seed + i, flowers: 0, fruitN: 0, noStake: true });
        s += sc.svg;
        if (!tapeOff) s += el("rect", { x: x - 4, y: uy - 2, width: 8, height: 8, rx: 2, fill: "#2e9e5b" });
        if (i === 1) anchors.union = [x, uy];
      });
      if (t < 0.34) {
        s += el("path", { d: "M220 " + BY + " Q 400 210 580 " + BY + " Z", fill: "rgba(40,40,60,.28)", stroke: "rgba(255,255,255,.6)", "stroke-width": 1.5 });
      }
      anchors.base = [400, BY];
      anchors.top = [400, BY - 140];
      return { svg: s, anchors: anchors };
    }
    var x = BX, y = BY, ux = x, uy = y - 64, stockW = 12;
    s += mulch(x, y, 70);
    s += taper(x, y + 2, ux, uy - 46, stockW, stockW * 0.85);
    if (t < 0.28) {
      /* ngọn gốc ghép còn nguyên */
      s += taper(ux, uy - 46, ux - 2, uy - 150, stockW * 0.85, 3);
      for (var i = 0; i < 6; i++) s += leaf(ux + (i % 2 ? 14 : -14), uy - 70 - i * 13, 12, 5, i % 2 ? 30 : -30, "#3a6b2e");
    } else {
      s += el("ellipse", { cx: ux, cy: uy - 46, rx: stockW * 0.45, ry: 2.4, fill: "#d8c39a" });
    }
    /* mắt ghép và chồi */
    var bx = ux + stockW * 0.45, by = uy;
    if (g > 0.05) {
      var tree = drawWoody({ x: bx + 2, y: by, scale: 0.6, prof: crop.prof === "tea" ? "citrus" : crop.prof, fruit: null, seed: crop.seed + 7,
        size: 0.05 + 0.5 * g, flush: 0.55, flowers: 0, fruitN: 0 });
      s += tree.svg;
    }
    s += el("ellipse", { cx: bx, cy: by, rx: 3.5, ry: 5, fill: mix("#6b8f3a", "#7cb342", heal) });
    if (!tapeOff) {
      for (var k = 0; k < 5; k++) {
        s += el("path", { d: "M" + (ux - stockW * 0.6) + " " + (uy - 12 + k * 6) + " L" + (ux + stockW * 0.6) + " " + (uy - 16 + k * 6),
          stroke: "rgba(240,248,255,.85)", "stroke-width": 4, class: "sim-tape" });
      }
    }
    anchors.union = [ux, uy];
    anchors.base = [x, y];
    anchors.top = [x, uy - 150];
    return { svg: s, anchors: anchors };
  }

  /* ---------- Vẽ một cảnh hoàn chỉnh ---------- */
  function scene(crop, tech, day, op) {
    if (op == null) op = -1;
    var t = clamp(day / tech.total), fx = tech.fx, body = "", anchors = {}, bgKind = crop.scene;
    if (crop.photo && (!crop.photo.techs || crop.photo.techs.indexOf(tech.key) >= 0)) return photoScene(crop, tech, t, op);
    var base = { x: BX, y: BY, scale: 1.3, prof: crop.prof, fruit: crop.fruit, seed: crop.seed, size: 1,
      flush: 0.12, flowers: 0, fruitN: crop.prof === "tea" ? 0 : 0.55, fruitSize: 1, ripe: 0.3 };
    var r;

    if (fx === "seed" || fx === "cutting" || fx === "ricetray") bgKind = crop.scene === "paddy" ? "paddy" : "orchard";

    if (crop.prof === "tomato" && fx !== "graft" && fx !== "seed") {
      var sz = lerp(0.3, 1, seg(t, 0, 0.55));
      var opt = { scale: 1, size: sz, seed: crop.seed, flowers: seg(t, 0.3, 0.45) * (1 - seg(t, 0.72, 0.85)),
        fruitN: seg(t, 0.5, 0.68), fruitSize: lerp(0.4, 1, seg(t, 0.55, 0.85)), ripe: seg(t, 0.78, 1) };
      body += el("path", { d: "M150 " + (BY + 12) + " L650 " + (BY + 12) + " L610 " + (BY - 14) + " L190 " + (BY - 14) + " Z", fill: "#7a5737" });
      [[250, 0.72, 3], [550, 0.72, 5]].forEach(function (b) {
        body += drawTomato(Object.assign({}, opt, { x: b[0], y: BY - 12, scale: b[1], seed: crop.seed + b[2] })).svg;
      });
      r = drawTomato(Object.assign({}, opt, { x: BX, y: BY - 8 }));
      body += r.svg; anchors = r.anchors;
    } else if (crop.prof === "rice" && (fx === "transplant" || fx === "grow")) {
      var rows = [[336, 0.5, 8], [368, 0.68, 7], [408, 0.92, 6]];
      var rsize = fx === "transplant" ? lerp(0.12, 0.62, t) : lerp(0.5, 1, seg(t, 0, 0.55));
      var pan = fx === "grow" ? seg(t, 0.6, 0.75) : 0, ripe = fx === "grow" ? seg(t, 0.75, 1) : 0;
      rows.forEach(function (row, ri) {
        for (var c = 0; c < row[2]; c++) {
          var cx = lerp(130, 670, row[2] === 1 ? 0.5 : c / (row[2] - 1)) + (ri % 2 ? 20 : 0);
          var rr = drawRice({ x: cx, y: row[0], scale: row[1], size: rsize, seed: crop.seed + ri * 13 + c, panicle: pan, ripe: ripe });
          body += el("ellipse", { cx: cx, cy: row[0], rx: 14 * row[1], ry: 3 * row[1], fill: "#6f9c98", opacity: 0.6 }) + rr.svg;
          if (ri === 2 && c === 3) anchors = rr.anchors;
        }
      });
      anchors.field = [400, 360];
    } else if (fx === "ricetray") {
      var R = rng(crop.seed), g = seg(t, 0.1, 1);
      body += el("rect", { x: 210, y: 360, width: 380, height: 34, rx: 4, fill: "#2b2b2b" }) + el("rect", { x: 216, y: 362, width: 368, height: 10, fill: "#5b3f28" });
      for (var i = 0; i < 90; i++) {
        var sx = 222 + R() * 356, sy = 368 + R() * 4;
        if (t < 0.12) { body += el("ellipse", { cx: sx, cy: sy, rx: 2.2, ry: 1.2, fill: "#d9b860" }); continue; }
        var hh = 6 + 64 * g * (0.75 + R() * 0.35), lean = (R() - 0.5) * 16 * g;
        body += el("path", { d: "M" + n1(sx) + " " + n1(sy) + " q" + n1(lean * 0.3) + " " + n1(-hh * 0.6) + " " + n1(lean) + " " + n1(-hh),
          stroke: i % 3 ? "#5fae45" : "#4f9a3a", "stroke-width": 1.4, fill: "none", "stroke-linecap": "round" });
      }
      anchors = { base: [400, 372], top: [400, 372 - 70 * g - 6], tray: [400, 368] };
    } else if (fx === "seed" || fx === "cutting") {
      var R3 = rng(crop.seed + 4), xs = [250, 325, 400, 475, 550];
      body += shadeHouse();
      xs.forEach(function (x, i) {
        var tt = clamp(t * 1.04 - i * 0.012);
        body += pot(x, BY, 50);
        if (fx === "seed") body += seedling(x, BY - 37, tt, 1.15, R3);
        else body += cutting(x, BY - 37, tt, 1.1, R3, i === 2);
      });
      if (fx === "cutting") {
        body +=el("rect", { x: 377, y: BY - 36, width: 46, height: 32, rx: 3, fill: "rgba(255,255,255,.08)", stroke: "rgba(255,255,255,.55)", "stroke-dasharray": "3 3" });
      }
      anchors = { base: [400, BY - 30], top: [400, BY - 110], tray: [400, BY - 38] };
    } else if (fx === "graft") {
      r = drawGraft(crop, t, base);
      body += r.svg; anchors = r.anchors;
    } else {
      if (fx === "layering") {
        var cutAt = tech.cutAt || 0.5;
        base.layer = { t: seg(t, 0, cutAt), cut: t >= cutAt };
        if (t >= cutAt) {
          var gs = seg(t, cutAt, 1);
          var sap = drawWoody({ x: 640, y: BY + 8, scale: 0.5, prof: crop.prof, fruit: null, seed: crop.seed + 3, size: lerp(0.06, 0.35, gs), flush: 0.6, fruitN: 0 });
          body += pot(640, BY + 8, 44) + sap.svg;
          anchors.sapling = [640, BY - 20];
        }
      } else if (fx === "prune") {
        base.overgrown = t < 0.02;
        base.flush = crop.prof === "tea" ? 0.1 + 0.9 * seg(t, 0.15, 0.8) : seg(t, 0.12, 0.4) * (1 - 0.55 * seg(t, 0.45, 0.7));
        base.flowers = crop.prof === "tea" ? 0 : seg(t, 0.6, 0.72) * (1 - seg(t, 0.85, 0.98) * 0.7);
        base.fruitN = crop.prof === "tea" ? 0 : seg(t, 0.82, 0.95) * 0.6;
        base.fruitSize = 0.45; base.ripe = 0;
        if (crop.prof === "tea") base.size = t < 0.02 ? 1 : lerp(0.8, 1, seg(t, 0, 0.8));
      } else if (fx === "thin") {
        base.fruitN = t < 0.06 ? 1.6 : 0.55; base.fruitSize = lerp(0.35, 1, seg(t, 0.06, 0.85)); base.ripe = seg(t, 0.85, 1);
      } else if (fx === "bagging") {
        base.fruitN = 0.8; base.fruitSize = lerp(0.45, 1, t); base.bagged = seg(t, 0.03, 0.12); base.ripe = seg(t, 0.8, 1);
      } else if (fx === "harvest") {
        base.flush = 0.05 + 0.95 * seg(t, 0.1, 0.88);
      }
      r = drawWoody(base);
      body = mulch(BX, BY, r.spread || 90) + body + r.svg;
      anchors = Object.assign(r.anchors, anchors);
    }

    if (!anchors.base) anchors.base = [BX, BY];
    var svg = defs() + background(bgKind, crop.seed) + body;
    return { svg: svg, anchors: anchors };
  }

  /* ---------- Biểu tượng cây trên thẻ chọn ---------- */
  function icon(key) {
    var s = "";
    switch (key) {
      case "buoi":
        s = el("circle", { cx: 30, cy: 36, r: 20, fill: "#7cb342" }) + el("circle", { cx: 30, cy: 36, r: 20, fill: "url(#ic-shine-" + key + ")" }) +
          el("path", { d: "M30 16 q8 -10 18 -6 q-6 10 -18 6", fill: "#3f8a34" }) + el("circle", { cx: 46, cy: 44, r: 10, fill: "#cfe08a", stroke: "#7cb342", "stroke-width": 2 });
        break;
      case "saurieng":
        for (var k = 0; k < 18; k++) {
          var a = k / 18 * Math.PI * 2;
          s += el("path", { d: "M" + n1(32 + Math.cos(a) * 15) + " " + n1(35 + Math.sin(a) * 19) + " L" + n1(32 + Math.cos(a) * 22) + " " + n1(35 + Math.sin(a) * 26) + " L" + n1(32 + Math.cos(a + 0.2) * 15) + " " + n1(35 + Math.sin(a + 0.2) * 19) + " Z", fill: "#8a9a3a" });
        }
        s += el("ellipse", { cx: 32, cy: 35, rx: 16, ry: 20, fill: "#9aab45" }) + el("rect", { x: 30, y: 8, width: 4, height: 9, fill: "#6b5a3e" });
        break;
      case "caphe":
        s = leaf(20, 22, 13, 6, -30, "#3f8a34") + leaf(44, 20, 13, 6, 30, "#2d7a31");
        [[24, 38], [34, 36], [29, 46], [40, 46], [20, 48], [34, 54]].forEach(function (p) { s += el("circle", { cx: p[0], cy: p[1], r: 6.5, fill: "#c62828" }); });
        break;
      case "xoai":
        s = el("ellipse", { cx: 30, cy: 38, rx: 15, ry: 21, fill: "#f2b51f", transform: "rotate(-25 30 38)" }) + el("ellipse", { cx: 40, cy: 34, rx: 12, ry: 18, fill: "#9ccc65", transform: "rotate(20 40 34)" }) +
          leaf(44, 14, 12, 4, 30, "#3f8a34");
        break;
      case "cam":
        s = el("circle", { cx: 28, cy: 38, r: 18, fill: "#f08a1c" }) + el("circle", { cx: 44, cy: 44, r: 13, fill: "#f6a23a" }) + el("circle", { cx: 44, cy: 44, r: 9, fill: "#ffcf7a" }) +
          leaf(30, 18, 11, 5, -20, "#3f8a34");
        break;
      case "cachua":
        s = el("circle", { cx: 26, cy: 38, r: 17, fill: "#e53935" }) + el("circle", { cx: 44, cy: 42, r: 13, fill: "#d32f2f" }) +
          el("path", { d: "M20 22 l6 4 l6 -4 l-2 6 l6 2 l-10 1 z", fill: "#3f8a34" });
        break;
      case "lua":
        s = el("path", { d: "M18 58 Q 26 30 30 10 M30 58 Q 32 32 40 12 M42 58 Q 40 36 50 20", stroke: "#9a8a3a", "stroke-width": 2, fill: "none" });
        for (var g = 0; g < 9; g++) {
          s += el("ellipse", { cx: 31 + g * 1.2, cy: 12 + g * 4.5, rx: 2.4, ry: 4, fill: "#e2b33c" }) + el("ellipse", { cx: 41 + g * 1.1, cy: 14 + g * 4, rx: 2.4, ry: 4, fill: "#d9a52e" });
        }
        break;
      case "tra":
        s = leaf(32, 28, 9, 20, 0, "#4f9a3a") + leaf(20, 38, 8, 17, -40, "#3f8a34") + leaf(44, 38, 8, 17, 40, "#5fae45") + el("line", { x1: 32, y1: 58, x2: 32, y2: 40, stroke: "#3f7a2c", "stroke-width": 2.5 });
        break;
    }
    return '<svg viewBox="0 0 64 64" aria-hidden="true"><defs><radialGradient id="ic-shine-' + key + '" cx=".35" cy=".3" r=".6"><stop offset="0" stop-color="#fff" stop-opacity=".45"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs>' + s + "</svg>";
  }

  window.CropSimDraw = { scene: scene, icon: icon, W: W, H: H, OP_LEN: OP_LEN };
})();
