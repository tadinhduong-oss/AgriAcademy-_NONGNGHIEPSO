/* =========================================================
   security.js – Băm mật khẩu, JWT HS256, token ngẫu nhiên
   ========================================================= */
"use strict";

const crypto = require("node:crypto");
const path = require("node:path");
const fs = require("node:fs");

const SCRYPT = { N: 16384, r: 8, p: 1, keylen: 64 };

function hashPassword(password) {
  const salt = crypto.randomBytes(16);
  const key = crypto.scryptSync(String(password), salt, SCRYPT.keylen, {
    N: SCRYPT.N, r: SCRYPT.r, p: SCRYPT.p
  });
  return ["scrypt", SCRYPT.N, SCRYPT.r, SCRYPT.p, salt.toString("hex"), key.toString("hex")].join("$");
}

function verifyPassword(password, stored) {
  try {
    const parts = String(stored || "").split("$");
    if (parts.length !== 6 || parts[0] !== "scrypt") return false;
    const [, N, r, p, saltHex, hashHex] = parts;
    const expected = Buffer.from(hashHex, "hex");
    const actual = crypto.scryptSync(String(password), Buffer.from(saltHex, "hex"), expected.length, {
      N: Number(N), r: Number(r), p: Number(p)
    });
    return expected.length === actual.length && crypto.timingSafeEqual(expected, actual);
  } catch (err) {
    return false;
  }
}

function passwordProblems(password) {
  const value = String(password || "");
  const problems = [];
  if (value.length < 8) problems.push("Mật khẩu phải có ít nhất 8 ký tự.");
  if (!/[A-Za-zÀ-ỹ]/.test(value)) problems.push("Mật khẩu cần ít nhất một chữ cái.");
  if (!/\d/.test(value)) problems.push("Mật khẩu cần ít nhất một chữ số.");
  return problems;
}

function randomToken(bytes) {
  return crypto.randomBytes(bytes || 32).toString("hex");
}

function sha256(value) {
  return crypto.createHash("sha256").update(String(value)).digest("hex");
}

function b64url(value) {
  return Buffer.from(value).toString("base64url");
}

function loadJwtSecret(dataDir) {
  if (process.env.JWT_SECRET) return Buffer.from(process.env.JWT_SECRET);
  fs.mkdirSync(dataDir, { recursive: true });
  const file = path.join(dataDir, "jwt.key");
  try {
    const existing = fs.readFileSync(file, "utf8").trim();
    if (existing.length >= 32) return Buffer.from(existing);
  } catch (err) {
    /* tạo mới bên dưới */
  }
  const secret = crypto.randomBytes(48).toString("hex");
  fs.writeFileSync(file, secret, { mode: 0o600 });
  return Buffer.from(secret);
}

function signJwt(payload, secret) {
  const header = { alg: "HS256", typ: "JWT" };
  const body = b64url(JSON.stringify(header)) + "." + b64url(JSON.stringify(payload));
  const signature = crypto.createHmac("sha256", secret).update(body).digest("base64url");
  return body + "." + signature;
}

function verifyJwt(token, secret) {
  try {
    const parts = String(token || "").split(".");
    if (parts.length !== 3) return null;
    const body = parts[0] + "." + parts[1];
    const expected = crypto.createHmac("sha256", secret).update(body).digest();
    const actual = Buffer.from(parts[2], "base64url");
    if (expected.length !== actual.length || !crypto.timingSafeEqual(expected, actual)) return null;
    const payload = JSON.parse(Buffer.from(parts[1], "base64url").toString("utf8"));
    if (!payload || typeof payload.exp !== "number" || payload.exp * 1000 <= Date.now()) return null;
    return payload;
  } catch (err) {
    return null;
  }
}

module.exports = {
  hashPassword,
  verifyPassword,
  passwordProblems,
  randomToken,
  sha256,
  loadJwtSecret,
  signJwt,
  verifyJwt
};
