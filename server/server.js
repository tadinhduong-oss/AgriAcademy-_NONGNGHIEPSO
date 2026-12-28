/* =========================================================
   server.js – Máy chủ trung tâm AgriAcademy
   REST API xác thực (JWT + session) và phục vụ giao diện tĩnh.
   Chạy: node server/server.js   (Node >= 22.5)
   ========================================================= */
"use strict";

const http = require("node:http");
const fs = require("node:fs");
const fsp = require("node:fs/promises");
const path = require("node:path");
const crypto = require("node:crypto");

const { createStore } = require("./db");
const sec = require("./security");

const ROOT = path.resolve(__dirname, "..");
const DATA_DIR = path.join(__dirname, "data");
const PORT = Number(process.env.PORT || 4000);
const HOST = process.env.HOST || "0.0.0.0";
const IS_PROD = process.env.NODE_ENV === "production";
const COOKIE_NAME = "agri_session";
const BODY_LIMIT = 512 * 1024;

const store = createStore();
const JWT_SECRET = sec.loadJwtSecret(DATA_DIR);

/* =========================================================
   HTTP helpers
   ========================================================= */

class HttpError extends Error {
  constructor(status, code, message, fields) {
    super(message);
    this.status = status;
    this.code = code;
    this.fields = fields || null;
  }
}

function fieldError(field, message) {
  return new HttpError(400, "VALIDATION", message, { [field]: message });
}

function sendJson(res, status, payload, extraHeaders) {
  const body = JSON.stringify(payload);
  res.writeHead(status, Object.assign({
    "Content-Type": "application/json; charset=utf-8",
    "Content-Length": Buffer.byteLength(body),
    "Cache-Control": "no-store"
  }, extraHeaders || {}));
  res.end(body);
}

function sendError(res, err) {
  if (err instanceof HttpError) {
    sendJson(res, err.status, {
      error: { code: err.code, message: err.message, fields: err.fields }
    });
    return;
  }
  console.error("[server]", err);
  sendJson(res, 500, {
    error: { code: "SERVER_ERROR", message: "Máy chủ gặp lỗi. Vui lòng thử lại." }
  });
}

function readJson(req) {
  return new Promise((resolve, reject) => {
    const type = String(req.headers["content-type"] || "");
    if (type && !/^application\/json\b/i.test(type)) {
      reject(new HttpError(415, "UNSUPPORTED_MEDIA_TYPE", "Dữ liệu gửi lên phải là JSON."));
      return;
    }
    const declared = Number(req.headers["content-length"] || 0);
    if (declared > BODY_LIMIT) {
      reject(new HttpError(413, "BODY_TOO_LARGE", "Dữ liệu gửi lên quá lớn."));
      return;
    }
    const chunks = [];
    let size = 0;
    req.on("data", (chunk) => {
      size += chunk.length;
      if (size > BODY_LIMIT) {
        reject(new HttpError(413, "BODY_TOO_LARGE", "Dữ liệu gửi lên quá lớn."));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on("end", () => {
      if (!chunks.length) {
        resolve({});
        return;
      }
      try {
        resolve(JSON.parse(Buffer.concat(chunks).toString("utf8")));
      } catch (err) {
        reject(new HttpError(400, "INVALID_JSON", "Nội dung JSON không hợp lệ."));
      }
    });
    req.on("error", () => reject(new HttpError(400, "BAD_REQUEST", "Không đọc được dữ liệu gửi lên.")));
  });
}

function parseCookies(header) {
  const out = {};
  String(header || "").split(";").forEach((part) => {
    const idx = part.indexOf("=");
    if (idx < 0) return;
    const key = part.slice(0, idx).trim();
    if (!key) return;
    out[key] = decodeURIComponent(part.slice(idx + 1).trim());
  });
  return out;
}

function setSessionCookie(res, token, maxAgeMs) {
  let cookie = COOKIE_NAME + "=" + token + "; Path=/; HttpOnly; SameSite=Lax";
  if (maxAgeMs != null) cookie += "; Max-Age=" + Math.floor(maxAgeMs / 1000);
  if (process.env.COOKIE_SECURE === "1") cookie += "; Secure";
  res.setHeader("Set-Cookie", cookie);
}

function clearSessionCookie(res) {
  res.setHeader("Set-Cookie", COOKIE_NAME + "=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0");
}

function clientIp(req) {
  const forwarded = String(req.headers["x-forwarded-for"] || "").split(",")[0].trim();
  return forwarded || req.socket.remoteAddress || "";
}

function userAgent(req) {
  return String(req.headers["user-agent"] || "");
}

function assertSameOrigin(req) {
  const origin = req.headers.origin;
  if (!origin) return;
  try {
    if (new URL(origin).host !== req.headers.host) {
      throw new HttpError(403, "CSRF_BLOCKED", "Yêu cầu không đến từ cùng tên miền.");
    }
  } catch (err) {
    if (err instanceof HttpError) throw err;
    throw new HttpError(403, "CSRF_BLOCKED", "Origin không hợp lệ.");
  }
}

/* ---------- Rate limit đơn giản (trong bộ nhớ) ---------- */

const buckets = new Map();

function rateLimit(key, max, windowMs) {
  const now = Date.now();
  const hits = (buckets.get(key) || []).filter((t) => now - t < windowMs);
  if (hits.length >= max) {
    const retry = Math.ceil((windowMs - (now - hits[0])) / 1000);
    const err = new HttpError(429, "RATE_LIMITED", "Bạn thử quá nhiều lần. Vui lòng chờ " + retry + " giây rồi thử lại.");
    err.retryAfter = retry;
    throw err;
  }
  hits.push(now);
  buckets.set(key, hits);
  if (buckets.size > 5000) buckets.clear();
}

/* ---------- Auth ---------- */

function readAuth(req) {
  const token = parseCookies(req.headers.cookie)[COOKIE_NAME];
  if (!token) return null;
  const payload = sec.verifyJwt(token, JWT_SECRET);
  if (!payload || !payload.sid || !payload.sub) return null;
  const found = store.getSession(payload.sid);
  if (!found) return null;
  const { session, user } = found;
  if (session.revokedAt) return null;
  if (new Date(session.expiresAt).getTime() <= Date.now()) return null;
  if (String(session.userId) !== String(payload.sub)) return null;
  if (!user || !user.active) {
    store.revokeSession(session.id);
    return null;
  }
  return { user, session, payload };
}

function requireAuth(req) {
  const auth = readAuth(req);
  if (!auth) throw new HttpError(401, "UNAUTHENTICATED", "Phiên đăng nhập không hợp lệ hoặc đã hết hạn.");
  return auth;
}

function requireAdmin(req) {
  const auth = requireAuth(req);
  if (auth.user.role !== "admin") {
    throw new HttpError(403, "FORBIDDEN", "Chỉ quản trị viên mới được thực hiện thao tác này.");
  }
  return auth;
}

function issueSession(res, user, options) {
  const session = store.createSession(user.id, Object.assign({ ip: options.ip, userAgent: options.userAgent }, options));
  const iat = Math.floor(Date.now() / 1000);
  const exp = Math.floor(new Date(session.expiresAt).getTime() / 1000);
  const token = sec.signJwt({ sub: user.id, sid: session.id, role: user.role, iat, exp }, JWT_SECRET);
  setSessionCookie(res, token, session.remember ? store.SESSION_TTL.remember : null);
  return session;
}

function sessionView(session) {
  return {
    id: session.id,
    remember: session.remember,
    createdAt: session.createdAt,
    lastSeenAt: session.lastSeenAt,
    expiresAt: session.expiresAt
  };
}

/* ---------- Validators ---------- */

const ROLES = ["student", "teacher", "admin"];

function cleanText(value, max) {
  return String(value == null ? "" : value).trim().slice(0, max);
}

function readName(value) {
  const name = cleanText(value, 80);
  if (name.length < 3) throw fieldError("name", "Họ tên phải có ít nhất 3 ký tự.");
  return name;
}

function readEmail(value) {
  const email = cleanText(value, 120).toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) throw fieldError("email", "Địa chỉ email không hợp lệ.");
  return email;
}

function readUsername(value) {
  const username = cleanText(value, 32).toLowerCase();
  if (!/^[a-z0-9._-]{2,32}$/.test(username)) {
    throw fieldError("username", "Tên tài khoản gồm 2–32 ký tự: chữ thường, số, dấu chấm, gạch dưới hoặc gạch ngang.");
  }
  return username;
}

function readPassword(value, field) {
  const password = String(value == null ? "" : value);
  if (password.length > 200) throw fieldError(field || "password", "Mật khẩu quá dài.");
  const problems = sec.passwordProblems(password);
  if (problems.length) throw fieldError(field || "password", problems.join(" "));
  return password;
}

function readRole(value, fallback) {
  if (value === undefined || value === null || value === "") {
    if (fallback) return fallback;
    throw fieldError("role", "Vai trò không hợp lệ.");
  }
  const role = String(value);
  if (!ROLES.includes(role)) throw fieldError("role", "Vai trò không hợp lệ.");
  return role;
}

function readCompletedLessons(value) {
  if (!Array.isArray(value)) throw fieldError("completedLessons", "Danh sách bài giảng không hợp lệ.");
  if (value.length > 200) throw fieldError("completedLessons", "Danh sách bài giảng quá dài.");
  return value.map((v) => cleanText(v, 64)).filter(Boolean);
}

function readOptionalText(value, field, max) {
  const text = cleanText(value, max);
  return text;
}

/* ---------- Handlers ---------- */

async function handleRegister(req, res) {
  const ip = clientIp(req);
  rateLimit("register:" + ip, 20, 60 * 60 * 1000);
  const body = await readJson(req);

  const name = readName(body.name);
  const username = readUsername(body.username);
  const email = readEmail(body.email);
  const password = readPassword(body.password);

  if (store.emailExists(email)) throw new HttpError(409, "EMAIL_TAKEN", "Email này đã được dùng cho tài khoản khác.", { email: "Email đã tồn tại." });
  if (store.usernameExists(username)) throw new HttpError(409, "USERNAME_TAKEN", "Tên tài khoản đã tồn tại.", { username: "Tên tài khoản đã tồn tại." });

  const user = store.createUser({
    name, email, username, role: "student",
    passwordHash: sec.hashPassword(password),
    class: "", phone: "", studentCode: "",
    active: true, completedLessons: []
  });

  const session = issueSession(res, user, { remember: false, ip, userAgent: userAgent(req) });
  store.recordLoginEvent({ userId: user.id, identifier: email, ok: true, reason: "register", ip, userAgent: userAgent(req) });

  sendJson(res, 201, { user: store.publicUser(user), session: sessionView(session), lastLoginAt: null });
}

async function handleLogin(req, res) {
  const ip = clientIp(req);
  const body = await readJson(req);
  const identifier = cleanText(body.identifier, 190);
  const password = String(body.password == null ? "" : body.password);
  const remember = !!body.remember;

  if (!identifier) throw fieldError("identifier", "Nhập email hoặc tên tài khoản.");
  if (!password) throw fieldError("password", "Nhập mật khẩu.");

  rateLimit("login-ip:" + ip, 30, 10 * 60 * 1000);
  rateLimit("login-id:" + ip + ":" + identifier.toLowerCase(), 10, 5 * 60 * 1000);

  const user = store.getUserByIdentifier(identifier);
  const hash = user ? store.getPasswordHash(user.id) : null;
  const valid = user ? sec.verifyPassword(password, hash) : sec.verifyPassword(password, "scrypt$16384$8$1$00$00");

  if (!user || !valid) {
    store.recordLoginEvent({
      userId: user ? user.id : null, identifier, ok: false,
      reason: !user ? "unknown-account" : "wrong-password", ip, userAgent: userAgent(req)
    });
    throw new HttpError(401, "INVALID_CREDENTIALS", "Email/tên tài khoản hoặc mật khẩu không đúng.");
  }

  if (!user.active) {
    store.recordLoginEvent({ userId: user.id, identifier, ok: false, reason: "locked", ip, userAgent: userAgent(req) });
    throw new HttpError(403, "ACCOUNT_LOCKED", "Tài khoản đang bị khóa. Liên hệ quản trị viên để mở khóa.");
  }

  const previousLogin = store.lastLoginAt(user.id);
  const session = issueSession(res, user, { remember, ip, userAgent: userAgent(req) });
  store.recordLoginEvent({ userId: user.id, identifier, ok: true, reason: "login", ip, userAgent: userAgent(req) });

  sendJson(res, 200, {
    user: store.publicUser(user),
    session: sessionView(session),
    lastLoginAt: previousLogin
  });
}

async function handleLogout(req, res) {
  const auth = readAuth(req);
  if (auth) store.revokeSession(auth.session.id);
  clearSessionCookie(res);
  sendJson(res, 200, { ok: true });
}

async function handleMe(req, res) {
  const auth = requireAuth(req);
  store.touchSession(auth.session.id);
  sendJson(res, 200, {
    user: store.publicUser(auth.user),
    session: sessionView(auth.session),
    lastLoginAt: store.lastLoginAt(auth.user.id)
  });
}

async function handleDirectory(req, res) {
  requireAuth(req);
  sendJson(res, 200, { users: store.listUsers() });
}

async function handleUpdateProfile(req, res) {
  const auth = requireAuth(req);
  const body = await readJson(req);

  const forbidden = ["role", "active", "email", "username", "password"].filter((key) => body[key] !== undefined);
  if (forbidden.length) {
    throw new HttpError(400, "FIELD_NOT_ALLOWED", "Không thể tự thay đổi trường: " + forbidden.join(", ") + ".");
  }

  const patch = {};
  if (body.name !== undefined) patch.name = readName(body.name);
  if (body.class !== undefined) patch.class = readOptionalText(body.class, "class", 80);
  if (body.phone !== undefined) patch.phone = readOptionalText(body.phone, "phone", 40);
  if (body.studentCode !== undefined) patch.studentCode = readOptionalText(body.studentCode, "studentCode", 40);
  if (body.completedLessons !== undefined) patch.completedLessons = readCompletedLessons(body.completedLessons);

  if (!Object.keys(patch).length) throw new HttpError(400, "NOTHING_TO_UPDATE", "Không có thông tin nào cần cập nhật.");

  const updated = store.updateUser(auth.user.id, patch);
  sendJson(res, 200, { user: store.publicUser(updated) });
}

async function handleChangePassword(req, res) {
  const auth = requireAuth(req);
  const body = await readJson(req);
  const currentPassword = String(body.currentPassword == null ? "" : body.currentPassword);
  const newPassword = readPassword(body.newPassword, "newPassword");

  if (!currentPassword) throw fieldError("currentPassword", "Nhập mật khẩu hiện tại.");
  if (!sec.verifyPassword(currentPassword, store.getPasswordHash(auth.user.id))) {
    throw new HttpError(400, "WRONG_PASSWORD", "Mật khẩu hiện tại không đúng.", { currentPassword: "Mật khẩu hiện tại không đúng." });
  }
  if (currentPassword === newPassword) {
    throw new HttpError(400, "SAME_PASSWORD", "Mật khẩu mới phải khác mật khẩu hiện tại.", { newPassword: "Mật khẩu mới trùng mật khẩu cũ." });
  }

  store.setPassword(auth.user.id, sec.hashPassword(newPassword));
  const revoked = store.revokeUserSessions(auth.user.id, auth.session.id);
  sendJson(res, 200, { ok: true, revokedSessions: revoked });
}

async function handleForgotPassword(req, res) {
  const ip = clientIp(req);
  rateLimit("forgot:" + ip, 8, 15 * 60 * 1000);
  const body = await readJson(req);
  const identifier = cleanText(body.email || body.identifier, 190);
  if (!identifier) throw fieldError("email", "Nhập email đã đăng ký.");

  const user = store.getUserByIdentifier(identifier);
  const generic = "Nếu tài khoản tồn tại, liên kết đặt lại mật khẩu đã được tạo và có hiệu lực trong 30 phút.";
  let reset = null;

  if (user) {
    const token = sec.randomToken(32);
    const record = store.createPasswordReset(user.id, sec.sha256(token));
    const resetUrl = originOf(req) + "/pages/reset-password.html?token=" + encodeURIComponent(token);
    console.log("[password-reset] " + user.email + " -> " + resetUrl);
    reset = { resetToken: token, resetUrl, expiresAt: record.expiresAt };
  }

  const payload = { ok: true, message: generic };
  if (reset && !IS_PROD) {
    payload.devReset = reset;
    payload.message = generic + " (Môi trường phát triển: dùng liên kết bên dưới.)";
  }
  sendJson(res, 200, payload);
}

async function handleResetPassword(req, res) {
  const ip = clientIp(req);
  rateLimit("reset:" + ip, 10, 15 * 60 * 1000);
  const body = await readJson(req);
  const token = cleanText(body.token, 200);
  const password = readPassword(body.password);
  if (!token) throw new HttpError(400, "INVALID_RESET_TOKEN", "Liên kết đặt lại mật khẩu không hợp lệ.");

  const record = store.findPasswordReset(sec.sha256(token));
  if (!record) throw new HttpError(400, "INVALID_RESET_TOKEN", "Liên kết đặt lại mật khẩu không hợp lệ hoặc đã hết hạn.");

  store.setPassword(record.user_id, sec.hashPassword(password));
  store.usePasswordReset(record.id);
  store.revokeUserSessions(record.user_id);
  store.recordLoginEvent({
    userId: record.user_id, identifier: "reset-password", ok: false, reason: "password-reset",
    ip, userAgent: userAgent(req)
  });
  sendJson(res, 200, { ok: true, message: "Mật khẩu đã được đặt lại. Bạn có thể đăng nhập bằng mật khẩu mới." });
}

/* ---------- Admin ---------- */

async function handleAdminListUsers(req, res) {
  requireAdmin(req);
  sendJson(res, 200, { users: store.listUsers() });
}

function validateManagedUser(body, { requirePassword }) {
  const payload = {
    name: readName(body.name),
    email: readEmail(body.email),
    username: readUsername(body.username),
    role: readRole(body.role, "student"),
    class: readOptionalText(body.class, "class", 80),
    phone: readOptionalText(body.phone, "phone", 40),
    studentCode: readOptionalText(body.studentCode, "studentCode", 40),
    active: body.active === undefined ? true : !!body.active
  };
  if (requirePassword || (body.password !== undefined && body.password !== "")) {
    payload.password = readPassword(body.password);
  }
  return payload;
}

async function handleAdminCreateUser(req, res) {
  requireAdmin(req);
  const body = await readJson(req);
  const data = validateManagedUser(body, { requirePassword: true });
  if (store.emailExists(data.email)) throw new HttpError(409, "EMAIL_TAKEN", "Email đã tồn tại.", { email: "Email đã tồn tại." });
  if (store.usernameExists(data.username)) throw new HttpError(409, "USERNAME_TAKEN", "Tên tài khoản đã tồn tại.", { username: "Tên tài khoản đã tồn tại." });

  const user = store.createUser({
    name: data.name, email: data.email, username: data.username,
    passwordHash: sec.hashPassword(data.password),
    role: data.role, class: data.class, phone: data.phone, studentCode: data.studentCode,
    active: data.active, completedLessons: []
  });
  store.recordLoginEvent({
    userId: user.id, identifier: user.email, ok: false, reason: "created-by-admin",
    ip: clientIp(req), userAgent: userAgent(req)
  });
  sendJson(res, 201, { user: store.publicUser(user) });
}

async function handleAdminUpdateUser(req, res, id) {
  const auth = requireAdmin(req);
  const target = store.getUserById(id);
  if (!target) throw new HttpError(404, "USER_NOT_FOUND", "Không tìm thấy tài khoản.");
  const body = await readJson(req);
  const isSelf = target.id === auth.user.id;

  const patch = {};
  if (body.name !== undefined) patch.name = readName(body.name);
  if (body.email !== undefined) patch.email = readEmail(body.email);
  if (body.username !== undefined) patch.username = readUsername(body.username);
  if (body.role !== undefined) patch.role = readRole(body.role);
  if (body.class !== undefined) patch.class = readOptionalText(body.class, "class", 80);
  if (body.phone !== undefined) patch.phone = readOptionalText(body.phone, "phone", 40);
  if (body.studentCode !== undefined) patch.studentCode = readOptionalText(body.studentCode, "studentCode", 40);
  if (body.active !== undefined) patch.active = !!body.active;

  const nextRole = patch.role !== undefined ? patch.role : target.role;
  const nextActive = patch.active !== undefined ? patch.active : target.active;
  if (isSelf && (nextRole !== "admin" || !nextActive)) {
    throw new HttpError(400, "SELF_LOCK", "Không thể tự hạ quyền hoặc khóa tài khoản đang đăng nhập.");
  }
  if (target.role === "admin" && target.active && (nextRole !== "admin" || !nextActive) && store.countActiveAdmins() <= 1) {
    throw new HttpError(400, "LAST_ADMIN", "Hệ thống cần ít nhất một quản trị viên đang hoạt động.");
  }
  if (patch.email && store.emailExists(patch.email, target.id)) {
    throw new HttpError(409, "EMAIL_TAKEN", "Email đã tồn tại.", { email: "Email đã tồn tại." });
  }
  if (patch.username && store.usernameExists(patch.username, target.id)) {
    throw new HttpError(409, "USERNAME_TAKEN", "Tên tài khoản đã tồn tại.", { username: "Tên tài khoản đã tồn tại." });
  }

  let passwordChanged = false;
  if (body.password !== undefined && body.password !== "") {
    const password = readPassword(body.password);
    store.setPassword(target.id, sec.hashPassword(password));
    passwordChanged = true;
  }

  const updated = Object.keys(patch).length ? store.updateUser(target.id, patch) : target;
  const locked = updated.active === false;
  const revokeOthers = locked || passwordChanged || updated.role !== target.role;
  if (revokeOthers) {
    store.revokeUserSessions(target.id, isSelf ? auth.session.id : undefined);
  }

  sendJson(res, 200, {
    user: store.publicUser(updated),
    passwordChanged,
    sessionsRevoked: revokeOthers
  });
}

async function handleAdminDeleteUser(req, res, id) {
  const auth = requireAdmin(req);
  const target = store.getUserById(id);
  if (!target) throw new HttpError(404, "USER_NOT_FOUND", "Không tìm thấy tài khoản.");
  if (target.id === auth.user.id) throw new HttpError(400, "SELF_DELETE", "Không thể xóa tài khoản đang đăng nhập.");
  if (target.role === "admin" && target.active && store.countActiveAdmins() <= 1) {
    throw new HttpError(400, "LAST_ADMIN", "Hệ thống cần ít nhất một quản trị viên đang hoạt động.");
  }
  store.deleteUser(target.id);
  sendJson(res, 200, { ok: true });
}

/* ---------- Quản lý lớp học ---------- */

function requireStaff(req) {
  const auth = requireAuth(req);
  if (auth.user.role !== "teacher" && auth.user.role !== "admin") {
    throw new HttpError(403, "FORBIDDEN", "Chỉ giảng viên và quản trị viên mới được truy cập.");
  }
  return auth;
}

function staffClass(auth, classId) {
  const cls = store.getClass(classId);
  if (!cls) throw new HttpError(404, "CLASS_NOT_FOUND", "Không tìm thấy lớp học.");
  if (auth.user.role !== "admin" && String(cls.teacherId) !== String(auth.user.id)) {
    throw new HttpError(403, "FORBIDDEN", "Bạn không phụ trách lớp học này.");
  }
  return cls;
}

function readClassCode(value) {
  const code = cleanText(value, 24).toUpperCase();
  if (!/^[A-Z0-9._-]{2,24}$/.test(code)) {
    throw fieldError("code", "Mã lớp gồm 2–24 ký tự chữ, số, dấu chấm, gạch dưới hoặc gạch ngang.");
  }
  return code;
}

function readDueDate(value) {
  const text = cleanText(value, 30);
  if (!text) return null;
  if (!/^\d{4}-\d{2}-\d{2}/.test(text)) throw fieldError("dueAt", "Hạn nộp phải có dạng YYYY-MM-DD.");
  const date = new Date(text.slice(0, 10) + "T00:00:00");
  if (isNaN(date.getTime())) throw fieldError("dueAt", "Hạn nộp không hợp lệ.");
  return text.slice(0, 10);
}

function readScore(value, field, max) {
  if (value === null || value === undefined || value === "") return null;
  const score = Number(value);
  if (!Number.isFinite(score) || score < 0 || score > (max || 10)) {
    throw fieldError(field || "score", "Điểm phải nằm trong khoảng 0–" + (max || 10) + ".");
  }
  return Math.round(score * 10) / 10;
}

function readClassData(body, auth) {
  const data = {};
  if (body.code !== undefined) data.code = readClassCode(body.code);
  if (body.name !== undefined) data.name = readName(body.name);
  if (body.subject !== undefined) data.subject = cleanText(body.subject, 100);
  if (body.semester !== undefined) data.semester = cleanText(body.semester, 40);
  if (body.schoolYear !== undefined) data.schoolYear = cleanText(body.schoolYear, 30);
  if (body.description !== undefined) data.description = cleanText(body.description, 600);
  if (body.status !== undefined) {
    const status = String(body.status);
    if (["active", "archived"].indexOf(status) < 0) throw fieldError("status", "Trạng thái lớp không hợp lệ.");
    data.status = status;
  }
  if (body.showLeaderboard !== undefined) data.showLeaderboard = !!body.showLeaderboard;

  if (body.teacherId !== undefined) {
    if (auth.user.role !== "admin") {
      data.teacherId = auth.user.id;
    } else {
      const teacherId = cleanText(body.teacherId, 60);
      if (!teacherId) data.teacherId = null;
      else {
        const teacher = store.getUserById(teacherId);
        if (!teacher || teacher.role !== "teacher") throw fieldError("teacherId", "Giảng viên phụ trách không hợp lệ.");
        data.teacherId = teacher.id;
      }
    }
  }
  return data;
}

async function handleListClasses(req, res) {
  const auth = requireAuth(req);
  sendJson(res, 200, { classes: store.listClasses(auth.user) });
}

async function handleCreateClass(req, res) {
  const auth = requireStaff(req);
  const body = await readJson(req);
  const data = readClassData(body, auth);
  if (!data.code) throw fieldError("code", "Nhập mã lớp.");
  if (!data.name) throw fieldError("name", "Nhập tên lớp.");
  if (store.classCodeExists(data.code)) {
    throw new HttpError(409, "CLASS_CODE_TAKEN", "Mã lớp đã tồn tại.", { code: "Mã lớp đã tồn tại." });
  }
  if (auth.user.role === "teacher") data.teacherId = auth.user.id;
  const cls = store.createClass(data);
  sendJson(res, 201, { class: cls });
}

async function handleGetClass(req, res, id) {
  const auth = requireStaff(req);
  const cls = staffClass(auth, id);
  sendJson(res, 200, { class: cls });
}

async function handleUpdateClass(req, res, id) {
  const auth = requireStaff(req);
  const cls = staffClass(auth, id);
  const body = await readJson(req);
  const data = readClassData(body, auth);
  if (data.code && store.classCodeExists(data.code, cls.id)) {
    throw new HttpError(409, "CLASS_CODE_TAKEN", "Mã lớp đã tồn tại.", { code: "Mã lớp đã tồn tại." });
  }
  if (auth.user.role !== "admin") data.teacherId = cls.teacherId;
  const updated = store.updateClass(cls.id, data);
  sendJson(res, 200, { class: updated });
}

async function handleDeleteClass(req, res, id) {
  requireAdmin(req);
  const cls = store.getClass(id);
  if (!cls) throw new HttpError(404, "CLASS_NOT_FOUND", "Không tìm thấy lớp học.");
  store.deleteClass(cls.id);
  sendJson(res, 200, { ok: true });
}

async function handleClassAnalytics(req, res, id, url) {
  const auth = requireStaff(req);
  const cls = staffClass(auth, id);
  const options = {
    assignmentId: cleanText(url.searchParams.get("assignment"), 60),
    from: cleanText(url.searchParams.get("from"), 30),
    to: cleanText(url.searchParams.get("to"), 30),
    sort: cleanText(url.searchParams.get("sort"), 20)
  };
  const analytics = store.computeClassAnalytics(cls.id, options);
  sendJson(res, 200, { analytics });
}

async function handleClassMembers(req, res, id) {
  const auth = requireStaff(req);
  const cls = staffClass(auth, id);
  const analytics = store.computeClassAnalytics(cls.id, {});
  sendJson(res, 200, { members: analytics ? analytics.students : [] });
}

async function handleAddMember(req, res, id) {
  const auth = requireStaff(req);
  const cls = staffClass(auth, id);
  const body = await readJson(req);
  const payload = {
    userId: cleanText(body.userId, 60),
    studentCode: cleanText(body.studentCode, 40).toUpperCase(),
    name: cleanText(body.name, 80),
    email: cleanText(body.email, 120).toLowerCase(),
    username: cleanText(body.username, 32).toLowerCase(),
    phone: cleanText(body.phone, 40),
    class: cleanText(body.className, 80)
  };
  if (!payload.userId) {
    if (!payload.studentCode) throw fieldError("studentCode", "Nhập mã sinh viên.");
    if (!/^[A-Z0-9._-]{3,20}$/.test(payload.studentCode)) {
      throw fieldError("studentCode", "MSSV gồm 3–20 ký tự chữ, số, dấu chấm, gạch dưới hoặc gạch ngang.");
    }
    if (!payload.name) throw fieldError("name", "Nhập họ tên sinh viên.");
    if (!payload.email) throw fieldError("email", "Nhập email sinh viên.");
  }
  try {
    const member = store.addMember(cls.id, payload);
    sendJson(res, 201, { member });
  } catch (err) {
    if (err && err.code && /^[A-Z_]+$/.test(err.code)) {
      throw new HttpError(400, err.code, err.message);
    }
    throw err;
  }
}

async function handleRemoveMember(req, res, id, userId) {
  const auth = requireStaff(req);
  const cls = staffClass(auth, id);
  if (!store.removeMember(cls.id, userId)) {
    throw new HttpError(404, "MEMBER_NOT_FOUND", "Sinh viên không thuộc lớp này.");
  }
  sendJson(res, 200, { ok: true });
}

async function handleMoveMember(req, res, id, userId) {
  const auth = requireStaff(req);
  const cls = staffClass(auth, id);
  const body = await readJson(req);
  const toClassId = cleanText(body.toClassId, 60);
  if (!toClassId) throw fieldError("toClassId", "Chọn lớp đích.");
  staffClass(auth, toClassId);
  try {
    store.moveMember(cls.id, userId, toClassId);
    sendJson(res, 200, { ok: true });
  } catch (err) {
    if (err && err.code && /^[A-Z_]+$/.test(err.code)) {
      throw new HttpError(400, err.code, err.message);
    }
    throw err;
  }
}

async function handleImportMembers(req, res, id) {
  const auth = requireStaff(req);
  const cls = staffClass(auth, id);
  const body = await readJson(req);
  if (!Array.isArray(body.rows) || !body.rows.length) {
    throw fieldError("rows", "Không có dòng dữ liệu để nhập.");
  }
  if (body.rows.length > 500) throw fieldError("rows", "Mỗi lần chỉ nhập tối đa 500 sinh viên.");
  const summary = store.importMembers(cls.id, body.rows);
  sendJson(res, 200, { summary });
}

async function handleExportMembers(req, res, id) {
  const auth = requireStaff(req);
  const cls = staffClass(auth, id);
  const analytics = store.computeClassAnalytics(cls.id, {});
  const rows = [["MSSV", "Họ tên", "Email", "Tên tài khoản", "Lớp", "Trạng thái", "Ngày tham gia", "Điểm trung bình", "Tỷ lệ hoàn thành (%)"]];
  (analytics ? analytics.students : []).forEach((m) => {
    rows.push([
      m.studentCode, m.name, m.email, "", cls.name,
      m.active ? "Hoạt động" : "Đang khóa",
      String(m.joinedAt || "").slice(0, 10),
      m.avgScore == null ? "" : m.avgScore,
      m.completionRate
    ]);
  });
  sendCsv(res, "class-" + cls.code + "-members.csv", rows);
}

async function handleExportReport(req, res, id) {
  const auth = requireStaff(req);
  const cls = staffClass(auth, id);
  const analytics = store.computeClassAnalytics(cls.id, {});
  const rows = [["MSSV", "Họ tên", "Email", "Điểm trung bình", "Tỷ lệ hoàn thành (%)", "Đã hoàn thành", "Đã chấm", "Chờ chấm", "Chưa nộp", "Nộp trễ"]];
  (analytics ? analytics.students : []).forEach((m) => {
    rows.push([m.studentCode, m.name, m.email, m.avgScore == null ? "" : m.avgScore,
      m.completionRate, m.completedCount, m.gradedCount, m.pendingCount, m.missingCount, m.lateCount]);
  });
  rows.push([]);
  rows.push(["Lớp", cls.name, "Mã lớp", cls.code, "Giảng viên", cls.teacherName]);
  if (analytics) {
    rows.push(["Tổng sinh viên", analytics.stats.totalStudents, "Điểm TB lớp", analytics.stats.avgScore,
      "Hoàn thành TB (%)", analytics.stats.avgCompletion, "Bài tập", analytics.stats.assignmentCount]);
  }
  sendCsv(res, "class-" + cls.code + "-report.csv", rows);
}

async function handleListAssignments(req, res, id) {
  const auth = requireStaff(req);
  const cls = staffClass(auth, id);
  sendJson(res, 200, { assignments: store.assignmentRows(cls.id) });
}

async function handleCreateAssignment(req, res, id) {
  const auth = requireStaff(req);
  const cls = staffClass(auth, id);
  const body = await readJson(req);
  const title = cleanText(body.title, 140);
  if (title.length < 3) throw fieldError("title", "Tên bài tập phải có ít nhất 3 ký tự.");
  const maxScore = body.maxScore === undefined ? 10 : Number(body.maxScore);
  if (!Number.isFinite(maxScore) || maxScore <= 0 || maxScore > 100) {
    throw fieldError("maxScore", "Điểm tối đa phải nằm trong khoảng 0–100.");
  }
  const assignment = store.createAssignment({
    classId: cls.id,
    title,
    description: cleanText(body.description, 1200),
    dueAt: readDueDate(body.dueAt),
    maxScore: Math.round(maxScore * 10) / 10,
    published: body.published !== false,
    createdBy: auth.user.id
  });
  sendJson(res, 201, { assignment });
}

async function handleUpdateAssignment(req, res, id) {
  const auth = requireStaff(req);
  const assignment = store.getAssignment(id);
  if (!assignment) throw new HttpError(404, "ASSIGNMENT_NOT_FOUND", "Không tìm thấy bài tập.");
  staffClass(auth, assignment.classId);
  const body = await readJson(req);
  const patch = {};
  if (body.title !== undefined) {
    const title = cleanText(body.title, 140);
    if (title.length < 3) throw fieldError("title", "Tên bài tập phải có ít nhất 3 ký tự.");
    patch.title = title;
  }
  if (body.description !== undefined) patch.description = cleanText(body.description, 1200);
  if (body.dueAt !== undefined) patch.dueAt = readDueDate(body.dueAt);
  if (body.maxScore !== undefined) {
    const maxScore = Number(body.maxScore);
    if (!Number.isFinite(maxScore) || maxScore <= 0 || maxScore > 100) {
      throw fieldError("maxScore", "Điểm tối đa phải nằm trong khoảng 0–100.");
    }
    patch.maxScore = Math.round(maxScore * 10) / 10;
  }
  if (body.published !== undefined) patch.published = !!body.published;
  sendJson(res, 200, { assignment: store.updateAssignment(assignment.id, patch) });
}

async function handleDeleteAssignment(req, res, id) {
  const auth = requireStaff(req);
  const assignment = store.getAssignment(id);
  if (!assignment) throw new HttpError(404, "ASSIGNMENT_NOT_FOUND", "Không tìm thấy bài tập.");
  staffClass(auth, assignment.classId);
  store.deleteAssignment(assignment.id);
  sendJson(res, 200, { ok: true });
}

async function handleAssignmentSubmissions(req, res, id) {
  const auth = requireStaff(req);
  const assignment = store.getAssignment(id);
  if (!assignment) throw new HttpError(404, "ASSIGNMENT_NOT_FOUND", "Không tìm thấy bài tập.");
  staffClass(auth, assignment.classId);
  const data = store.listAssignmentSubmissions(assignment.id);
  sendJson(res, 200, data);
}

async function handleGradeSubmission(req, res, id) {
  const auth = requireStaff(req);
  const submission = store.getSubmission(id);
  if (!submission) throw new HttpError(404, "SUBMISSION_NOT_FOUND", "Không tìm thấy bài nộp.");
  staffClass(auth, submission.class_id);
  const body = await readJson(req);
  const score = readScore(body.score, "score", Number(submission.max_score || 10));
  const feedback = cleanText(body.feedback, 1000);
  const result = store.gradeSubmission(submission.id, { score, feedback, gradedBy: auth.user.id });
  sendJson(res, 200, { ok: true, classId: result.classId, score });
}

async function handleStudentProfile(req, res, userId, url) {
  const auth = requireAuth(req);
  const classId = cleanText(url.searchParams.get("classId"), 60);
  if (!classId) throw fieldError("classId", "Thiếu lớp học cần xem.");
  let cls;
  if (auth.user.role === "student" && String(auth.user.id) === String(userId)) {
    cls = store.getClass(classId);
    if (!cls) throw new HttpError(404, "CLASS_NOT_FOUND", "Không tìm thấy lớp học.");
  } else {
    cls = staffClass(auth, classId);
  }
  const profile = store.getStudentProfile(cls.id, userId);
  if (!profile) throw new HttpError(404, "STUDENT_NOT_IN_CLASS", "Sinh viên không thuộc lớp này.");
  sendJson(res, 200, { profile });
}

async function handleAddFeedback(req, res, userId) {
  const auth = requireStaff(req);
  const body = await readJson(req);
  const classId = cleanText(body.classId, 60);
  if (!classId) throw fieldError("classId", "Thiếu lớp học.");
  const cls = staffClass(auth, classId);
  const note = cleanText(body.note, 600);
  if (note.length < 3) throw fieldError("note", "Nhận xét phải có ít nhất 3 ký tự.");
  const profile = store.getStudentProfile(cls.id, userId);
  if (!profile) throw new HttpError(404, "STUDENT_NOT_IN_CLASS", "Sinh viên không thuộc lớp này.");
  const feedback = store.addStudentFeedback(cls.id, userId, auth.user.id, note);
  sendJson(res, 201, { feedback });
}

async function handleClassComparison(req, res) {
  const auth = requireStaff(req);
  sendJson(res, 200, { classes: store.classComparison(auth.user) });
}

async function handleTeacherOptions(req, res) {
  requireAdmin(req);
  sendJson(res, 200, { teachers: store.teacherOptions() });
}

async function handleStudentSearch(req, res, url) {
  requireStaff(req);
  const query = cleanText(url.searchParams.get("q"), 80);
  sendJson(res, 200, { students: store.searchStudents(query, 20) });
}

function decodeParam(value) {
  try {
    return decodeURIComponent(value);
  } catch (err) {
    return value;
  }
}

function csvCell(value) {
  const text = String(value == null ? "" : value).replace(/\r?\n/g, " ");
  return /[",]/.test(text) ? '"' + text.replace(/"/g, '""') + '"' : text;
}

function sendCsv(res, filename, rows) {
  const body = "\uFEFF" + rows.map((row) => row.map(csvCell).join(",")).join("\r\n");
  res.writeHead(200, {
    "Content-Type": "text/csv; charset=utf-8",
    "Content-Disposition": 'attachment; filename="' + filename + '"',
    "Content-Length": Buffer.byteLength(body),
    "Cache-Control": "no-store"
  });
  res.end(body);
}

/* ---------- Router ---------- */

async function handleApi(req, res, url) {
  const pathname = url.pathname;
  const method = req.method;

  if (method === "GET" && pathname === "/api/health") {
    sendJson(res, 200, { ok: true, time: new Date().toISOString(), service: "agriacademy-auth" });
    return;
  }
  if (method === "POST" && pathname === "/api/auth/register") return handleRegister(req, res);
  if (method === "POST" && pathname === "/api/auth/login") return handleLogin(req, res);
  if (method === "POST" && pathname === "/api/auth/logout") return handleLogout(req, res);
  if (method === "GET" && pathname === "/api/auth/me") return handleMe(req, res);
  if (method === "POST" && pathname === "/api/auth/forgot-password") return handleForgotPassword(req, res);
  if (method === "POST" && pathname === "/api/auth/reset-password") return handleResetPassword(req, res);

  if (method === "GET" && pathname === "/api/users") return handleDirectory(req, res);

  if (method === "PATCH" && pathname === "/api/users/me") return handleUpdateProfile(req, res);
  if (method === "POST" && pathname === "/api/users/me/password") return handleChangePassword(req, res);

  if (method === "GET" && pathname === "/api/admin/users") return handleAdminListUsers(req, res);
  if (method === "POST" && pathname === "/api/admin/users") return handleAdminCreateUser(req, res);

  const match = pathname.match(/^\/api\/admin\/users\/([^/]+)$/);
  if (match) {
    const id = decodeParam(match[1]);
    if (method === "PATCH") return handleAdminUpdateUser(req, res, id);
    if (method === "DELETE") return handleAdminDeleteUser(req, res, id);
    if (method === "GET") {
      requireAdmin(req);
      const user = store.getUserById(id);
      if (!user) throw new HttpError(404, "USER_NOT_FOUND", "Không tìm thấy tài khoản.");
      sendJson(res, 200, { user: store.publicUser(user) });
      return;
    }
  }

  if (method === "GET" && pathname === "/api/classes") return handleListClasses(req, res);
  if (method === "POST" && pathname === "/api/classes") return handleCreateClass(req, res);

  let m = pathname.match(/^\/api\/classes\/([^/]+)\/analytics$/);
  if (m && method === "GET") return handleClassAnalytics(req, res, decodeParam(m[1]), url);

  m = pathname.match(/^\/api\/classes\/([^/]+)\/members\/export\.csv$/);
  if (m && method === "GET") return handleExportMembers(req, res, decodeParam(m[1]));

  m = pathname.match(/^\/api\/classes\/([^/]+)\/report\.csv$/);
  if (m && method === "GET") return handleExportReport(req, res, decodeParam(m[1]));

  m = pathname.match(/^\/api\/classes\/([^/]+)\/members\/import$/);
  if (m && method === "POST") return handleImportMembers(req, res, decodeParam(m[1]));

  m = pathname.match(/^\/api\/classes\/([^/]+)\/members\/([^/]+)\/move$/);
  if (m && method === "POST") return handleMoveMember(req, res, decodeParam(m[1]), decodeParam(m[2]));

  m = pathname.match(/^\/api\/classes\/([^/]+)\/members\/([^/]+)$/);
  if (m && method === "DELETE") return handleRemoveMember(req, res, decodeParam(m[1]), decodeParam(m[2]));

  m = pathname.match(/^\/api\/classes\/([^/]+)\/members$/);
  if (m) {
    if (method === "GET") return handleClassMembers(req, res, decodeParam(m[1]));
    if (method === "POST") return handleAddMember(req, res, decodeParam(m[1]));
  }

  m = pathname.match(/^\/api\/classes\/([^/]+)\/assignments$/);
  if (m) {
    if (method === "GET") return handleListAssignments(req, res, decodeParam(m[1]));
    if (method === "POST") return handleCreateAssignment(req, res, decodeParam(m[1]));
  }

  m = pathname.match(/^\/api\/classes\/([^/]+)$/);
  if (m) {
    const id = decodeParam(m[1]);
    if (method === "GET") return handleGetClass(req, res, id);
    if (method === "PATCH") return handleUpdateClass(req, res, id);
    if (method === "DELETE") return handleDeleteClass(req, res, id);
  }

  m = pathname.match(/^\/api\/assignments\/([^/]+)\/submissions$/);
  if (m && method === "GET") return handleAssignmentSubmissions(req, res, decodeParam(m[1]));

  m = pathname.match(/^\/api\/assignments\/([^/]+)$/);
  if (m) {
    const id = decodeParam(m[1]);
    if (method === "PATCH") return handleUpdateAssignment(req, res, id);
    if (method === "DELETE") return handleDeleteAssignment(req, res, id);
  }

  m = pathname.match(/^\/api\/submissions\/([^/]+)\/grade$/);
  if (m && method === "PATCH") return handleGradeSubmission(req, res, decodeParam(m[1]));

  m = pathname.match(/^\/api\/students\/([^/]+)\/profile$/);
  if (m && method === "GET") return handleStudentProfile(req, res, decodeParam(m[1]), url);

  m = pathname.match(/^\/api\/students\/([^/]+)\/feedback$/);
  if (m && method === "POST") return handleAddFeedback(req, res, decodeParam(m[1]));

  if (method === "GET" && pathname === "/api/analytics/classes") return handleClassComparison(req, res);
  if (method === "GET" && pathname === "/api/staff/teachers") return handleTeacherOptions(req, res);
  if (method === "GET" && pathname === "/api/staff/students") return handleStudentSearch(req, res, url);

  throw new HttpError(404, "NOT_FOUND", "Không tìm thấy API.");
}

/* =========================================================
   Static files
   ========================================================= */

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".gif": "image/gif",
  ".mp4": "video/mp4",
  ".ico": "image/x-icon",
  ".webp": "image/webp",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
  ".txt": "text/plain; charset=utf-8"
};

function isBlockedPath(rel) {
  const first = rel.split("/")[0];
  if (!rel) return false;
  if (first === "server" || first === ".git" || first === ".vscode") return true;
  if (rel === "db.json" || rel === "package-lock.json") return true;
  if (rel.split("/").some((part) => part.startsWith("."))) return true;
  if (/\.(db|sqlite|sqlite3|key|log)$/i.test(rel)) return true;
  return false;
}

async function serveStatic(req, res, pathname) {
  if (pathname === "/") pathname = "/index.html";
  let decoded;
  try {
    decoded = decodeURIComponent(pathname);
  } catch (err) {
    sendJson(res, 400, { error: { code: "BAD_PATH", message: "Đường dẫn không hợp lệ." } });
    return;
  }
  if (decoded.includes("\0")) {
    sendJson(res, 400, { error: { code: "BAD_PATH", message: "Đường dẫn không hợp lệ." } });
    return;
  }
  const rel = decoded.replace(/^\/+/, "");
  if (isBlockedPath(rel)) {
    sendJson(res, 404, { error: { code: "NOT_FOUND", message: "Không tìm thấy tệp." } });
    return;
  }

  const filePath = path.resolve(ROOT, rel);
  if (filePath !== ROOT && !filePath.startsWith(ROOT + path.sep)) {
    sendJson(res, 403, { error: { code: "FORBIDDEN", message: "Không có quyền truy cập." } });
    return;
  }

  let stat;
  try {
    stat = await fsp.stat(filePath);
  } catch (err) {
    sendJson(res, 404, { error: { code: "NOT_FOUND", message: "Không tìm thấy tệp." } });
    return;
  }

  let finalPath = filePath;
  if (stat.isDirectory()) {
    finalPath = path.join(filePath, "index.html");
    try {
      stat = await fsp.stat(finalPath);
    } catch (err) {
      sendJson(res, 404, { error: { code: "NOT_FOUND", message: "Không tìm thấy tệp." } });
      return;
    }
  }
  if (!stat.isFile()) {
    sendJson(res, 404, { error: { code: "NOT_FOUND", message: "Không tìm thấy tệp." } });
    return;
  }

  const ext = path.extname(finalPath).toLowerCase();
  const type = MIME[ext] || "application/octet-stream";
  const isHtml = ext === ".html";
  res.writeHead(200, {
    "Content-Type": type,
    "Content-Length": stat.size,
    "Cache-Control": isHtml ? "no-store" : "no-cache",
    "X-Content-Type-Options": "nosniff"
  });
  if (req.method === "HEAD") {
    res.end();
    return;
  }
  fs.createReadStream(finalPath).pipe(res);
}

/* =========================================================
   HTTP server
   ========================================================= */

const server = http.createServer(async (req, res) => {
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("X-Frame-Options", "DENY");
  res.setHeader("Referrer-Policy", "same-origin");

  try {
    const url = new URL(req.url || "/", "http://" + (req.headers.host || "localhost"));

    if (url.pathname.startsWith("/api/")) {
      if (req.method !== "GET" && req.method !== "HEAD") assertSameOrigin(req);
      await handleApi(req, res, url);
      return;
    }

    if (req.method === "GET" || req.method === "HEAD") {
      await serveStatic(req, res, url.pathname);
      return;
    }

    res.setHeader("Allow", "GET, HEAD");
    sendJson(res, 405, { error: { code: "METHOD_NOT_ALLOWED", message: "Phương thức không được hỗ trợ." } });
  } catch (err) {
    if (err && err.retryAfter) res.setHeader("Retry-After", String(err.retryAfter));
    sendError(res, err);
  }
});

function originOf(req) {
  const proto = String(req.headers["x-forwarded-proto"] || "http").split(",")[0].trim();
  return proto + "://" + (req.headers.host || "localhost:" + PORT);
}

server.on("error", (err) => {
  if (err.code === "EADDRINUSE") {
    console.error("[server] Cổng " + PORT + " đang được dùng. Đặt biến môi trường PORT để chọn cổng khác.");
  } else {
    console.error("[server]", err);
  }
  process.exitCode = 1;
});

store.cleanupSessions();
const cleanupTimer = setInterval(() => {
  try {
    store.cleanupSessions();
  } catch (err) {
    console.error("[cleanup]", err);
  }
}, 60 * 60 * 1000);
cleanupTimer.unref();

server.listen(PORT, HOST, () => {
  console.log("");
  console.log("  AgriAcademy server đang chạy");
  console.log("  → http://localhost:" + PORT);
  console.log("  Cơ sở dữ liệu: " + path.relative(ROOT, path.join(DATA_DIR, "app.db")));
  console.log("  Tài khoản mẫu (mật khẩu: " + (process.env.SEED_PASSWORD || "Agri@123") + "):");
  console.log("     admin@agri.vn · gv@agri.vn · sv@agri.vn");
  console.log("");
});

function shutdown() {
  server.close(() => {
    try { store.close(); } catch (err) { /* bỏ qua */ }
    process.exit(0);
  });
  setTimeout(() => process.exit(0), 3000).unref();
}

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);

module.exports = { server, store };
