/* =========================================================
   db.js – SQLite store cho hệ thống tài khoản tập trung
   Dùng node:sqlite (Node >= 22.5, không cần thư viện ngoài)
   ========================================================= */
"use strict";

const path = require("node:path");
const fs = require("node:fs");
const { DatabaseSync } = require("node:sqlite");
const { hashPassword } = require("./security");

const ROOT = path.resolve(__dirname, "..");
const DATA_DIR = path.join(__dirname, "data");

const SESSION_TTL = {
  remember: 30 * 24 * 60 * 60 * 1000,
  session: 12 * 60 * 60 * 1000
};
const ONLINE_WINDOW = 15 * 60 * 1000;
const RESET_TTL = 30 * 60 * 1000;

function nowISO() {
  return new Date().toISOString();
}

function randomId(bytes) {
  return require("node:crypto").randomBytes(bytes).toString("hex");
}

function mapUser(row) {
  if (!row) return null;
  let completed = [];
  try {
    completed = JSON.parse(row.completed_lessons || "[]");
  } catch (err) {
    completed = [];
  }
  return {
    id: row.id,
    name: row.name,
    email: row.email,
    username: row.username,
    role: row.role,
    class: row.class_name || "",
    phone: row.phone || "",
    studentCode: row.student_code || "",
    active: Number(row.active) === 1,
    completedLessons: Array.isArray(completed) ? completed : [],
    createdAt: row.created_at,
    updatedAt: row.updated_at || null
  };
}

function deriveUsername(email, used) {
  let base = String(email || "").split("@")[0].toLowerCase().replace(/[^a-z0-9._-]/g, "");
  if (base.length < 2) base = "user" + (base || "01");
  let candidate = base;
  let i = 1;
  while (used.has(candidate)) {
    i += 1;
    candidate = base + i;
  }
  used.add(candidate);
  return candidate;
}

function createStore(dbPath) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  const db = new DatabaseSync(dbPath || process.env.AGRI_DB || path.join(DATA_DIR, "app.db"));

  db.exec(`
    PRAGMA journal_mode = WAL;
    PRAGMA foreign_keys = ON;
    PRAGMA busy_timeout = 5000;

    CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE COLLATE NOCASE,
      username TEXT NOT NULL UNIQUE COLLATE NOCASE,
      password_hash TEXT NOT NULL,
      role TEXT NOT NULL CHECK (role IN ('student', 'teacher', 'admin')),
      class_name TEXT NOT NULL DEFAULT '',
      phone TEXT NOT NULL DEFAULT '',
      student_code TEXT NOT NULL DEFAULT '',
      active INTEGER NOT NULL DEFAULT 1,
      completed_lessons TEXT NOT NULL DEFAULT '[]',
      created_at TEXT NOT NULL,
      updated_at TEXT
    );

    CREATE TABLE IF NOT EXISTS sessions (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      remember INTEGER NOT NULL DEFAULT 0,
      ip TEXT NOT NULL DEFAULT '',
      user_agent TEXT NOT NULL DEFAULT '',
      created_at TEXT NOT NULL,
      last_seen_at TEXT NOT NULL,
      expires_at TEXT NOT NULL,
      revoked_at TEXT
    );
    CREATE INDEX IF NOT EXISTS idx_sessions_user ON sessions(user_id);
    CREATE INDEX IF NOT EXISTS idx_sessions_expiry ON sessions(expires_at);

    CREATE TABLE IF NOT EXISTS password_resets (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      token_hash TEXT NOT NULL,
      created_at TEXT NOT NULL,
      expires_at TEXT NOT NULL,
      used_at TEXT
    );
    CREATE INDEX IF NOT EXISTS idx_resets_user ON password_resets(user_id);

    CREATE TABLE IF NOT EXISTS login_events (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id TEXT,
      identifier TEXT NOT NULL DEFAULT '',
      ok INTEGER NOT NULL,
      reason TEXT NOT NULL DEFAULT '',
      ip TEXT NOT NULL DEFAULT '',
      user_agent TEXT NOT NULL DEFAULT '',
      created_at TEXT NOT NULL
    );
    CREATE INDEX IF NOT EXISTS idx_login_events_user ON login_events(user_id);

    /* ---------- Quản lý lớp học ---------- */
    CREATE TABLE IF NOT EXISTS classes (
      id TEXT PRIMARY KEY,
      code TEXT NOT NULL COLLATE NOCASE,
      name TEXT NOT NULL,
      subject TEXT NOT NULL DEFAULT '',
      teacher_id TEXT REFERENCES users(id) ON DELETE SET NULL,
      semester TEXT NOT NULL DEFAULT '',
      school_year TEXT NOT NULL DEFAULT '',
      description TEXT NOT NULL DEFAULT '',
      status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'archived')),
      show_leaderboard INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL,
      updated_at TEXT
    );
    CREATE UNIQUE INDEX IF NOT EXISTS idx_classes_code ON classes(code COLLATE NOCASE);

    CREATE TABLE IF NOT EXISTS class_members (
      class_id TEXT NOT NULL REFERENCES classes(id) ON DELETE CASCADE,
      user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      joined_at TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'inactive')),
      PRIMARY KEY (class_id, user_id)
    );
    CREATE INDEX IF NOT EXISTS idx_class_members_user ON class_members(user_id);

    CREATE TABLE IF NOT EXISTS assignments (
      id TEXT PRIMARY KEY,
      class_id TEXT NOT NULL REFERENCES classes(id) ON DELETE CASCADE,
      title TEXT NOT NULL,
      description TEXT NOT NULL DEFAULT '',
      due_at TEXT,
      max_score REAL NOT NULL DEFAULT 10,
      published INTEGER NOT NULL DEFAULT 1,
      created_by TEXT REFERENCES users(id) ON DELETE SET NULL,
      created_at TEXT NOT NULL,
      updated_at TEXT
    );
    CREATE INDEX IF NOT EXISTS idx_assignments_class ON assignments(class_id);

    CREATE TABLE IF NOT EXISTS submissions (
      id TEXT PRIMARY KEY,
      assignment_id TEXT NOT NULL REFERENCES assignments(id) ON DELETE CASCADE,
      user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      submitted_at TEXT,
      status TEXT NOT NULL DEFAULT 'submitted' CHECK (status IN ('submitted', 'graded')),
      is_late INTEGER NOT NULL DEFAULT 0,
      score REAL,
      feedback TEXT NOT NULL DEFAULT '',
      graded_at TEXT,
      graded_by TEXT REFERENCES users(id) ON DELETE SET NULL,
      UNIQUE (assignment_id, user_id)
    );
    CREATE INDEX IF NOT EXISTS idx_submissions_assignment ON submissions(assignment_id);
    CREATE INDEX IF NOT EXISTS idx_submissions_user ON submissions(user_id);

    CREATE TABLE IF NOT EXISTS student_feedback (
      id TEXT PRIMARY KEY,
      class_id TEXT NOT NULL REFERENCES classes(id) ON DELETE CASCADE,
      user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      author_id TEXT REFERENCES users(id) ON DELETE SET NULL,
      note TEXT NOT NULL,
      created_at TEXT NOT NULL
    );
    CREATE INDEX IF NOT EXISTS idx_student_feedback_user ON student_feedback(class_id, user_id);

    /* MSSV là định danh duy nhất; tài khoản giáo viên/admin để trống nên dùng unique index có điều kiện. */
    CREATE UNIQUE INDEX IF NOT EXISTS idx_users_student_code
      ON users(student_code) WHERE student_code <> '';
  `);

  /* ---------- Seed từ db.json (tài khoản mẫu) ---------- */

  function seed() {
    const existing = db.prepare("SELECT COUNT(*) AS n FROM users").get().n;
    if (Number(existing) > 0) return;

    let seedUsers = [];
    try {
      const json = JSON.parse(fs.readFileSync(path.join(ROOT, "db.json"), "utf8"));
      seedUsers = Array.isArray(json.users) ? json.users : [];
    } catch (err) {
      seedUsers = [];
    }

    if (!seedUsers.length) {
      seedUsers = [{
        id: "u_admin",
        name: "Quản trị viên",
        email: "admin@agri.vn",
        role: "admin",
        active: true,
        createdAt: nowISO()
      }];
    }

    const password = process.env.SEED_PASSWORD || "Agri@123";
    const hash = hashPassword(password);
    const used = new Set();
    const insert = db.prepare(`
      INSERT INTO users (id, name, email, username, password_hash, role, class_name, phone, student_code, active, completed_lessons, created_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    db.exec("BEGIN");
    try {
      seedUsers.forEach((u) => {
        const username = deriveUsername(u.email, used);
        insert.run(
          u.id,
          u.name || "Người dùng",
          String(u.email || "").toLowerCase(),
          username,
          hash,
          ["student", "teacher", "admin"].includes(u.role) ? u.role : "student",
          u.class || "",
          u.phone || "",
          u.studentCode || "",
          u.active === false ? 0 : 1,
          JSON.stringify(Array.isArray(u.completedLessons) ? u.completedLessons : []),
          u.createdAt || nowISO()
        );
      });
      db.exec("COMMIT");
    } catch (err) {
      db.exec("ROLLBACK");
      throw err;
    }
  }

  seed();
  seedClasses();

  /* ---------- Seed lớp học mẫu ---------- */

  function seedClasses() {
    const hasClasses = Number(db.prepare("SELECT COUNT(*) AS n FROM classes").get().n) > 0;
    if (hasClasses) return;

    const password = process.env.SEED_PASSWORD || "Agri@123";
    const hash = hashPassword(password);
    const insertUser = db.prepare(`
      INSERT OR IGNORE INTO users
        (id, name, email, username, password_hash, role, class_name, phone, student_code, active, completed_lessons, created_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, '[]', ?)
    `);

    const extraUsers = [
      ["u7", "Nguyễn Thị Hạnh", "sv5@agri.vn", "sv5", "student", "Nông nghiệp K67A", "67AG005", 1, "2026-01-08T08:30:00+07:00"],
      ["u8", "Phạm Gia Khánh", "sv6@agri.vn", "sv6", "student", "Nông nghiệp K67A", "67AG006", 1, "2026-01-08T08:40:00+07:00"],
      ["u9", "Đỗ Khánh Linh", "sv7@agri.vn", "sv7", "student", "Nông nghiệp K67A", "67AG007", 1, "2026-01-08T08:50:00+07:00"],
      ["u10", "Bùi Quang Minh", "sv8@agri.vn", "sv8", "student", "Nông nghiệp K67B", "67AG008", 1, "2026-01-10T09:00:00+07:00"],
      ["u11", "Ngô Thanh Nga", "sv9@agri.vn", "sv9", "student", "Nông nghiệp K67B", "67AG009", 1, "2026-01-10T09:10:00+07:00"],
      ["u12", "Võ Hoàng Phong", "sv10@agri.vn", "sv10", "student", "Nông nghiệp K67B", "67AG010", 1, "2026-01-10T09:20:00+07:00"],
      ["u13", "Vũ Hoàng Nam", "sv11@agri.vn", "sv11", "student", "Nông nghiệp K68A", "68AG002", 1, "2026-02-02T08:00:00+07:00"],
      ["u14", "Lý Thu Trang", "sv12@agri.vn", "sv12", "student", "Nông nghiệp K68A", "68AG003", 1, "2026-02-02T08:10:00+07:00"],
      ["u15", "TS. Nguyễn Hải Yến", "gv2@agri.vn", "gv2", "teacher", "Nông nghiệp K68A", "", 1, "2026-01-03T07:30:00+07:00"]
    ];

    const classSeeds = [
      {
        id: "cls_67a", code: "NN-K67A", name: "Nông nghiệp K67A", subject: "Nông nghiệp đại cương",
        teacherId: "u4", semester: "Học kỳ 2", schoolYear: "2025–2026",
        description: "Lớp nền tảng về cây trồng, mùa vụ và phòng trừ sâu bệnh.",
        createdAt: "2026-08-15T08:00:00+07:00",
        members: ["u1", "u2", "u3", "u7", "u8", "u9"],
        assignments: [
          ["Khảo sát đất và chọn giống lúa", "2026-09-20", "Phân tích mẫu đất, chọn giống phù hợp với điều kiện địa phương."],
          ["Lập lịch chăm sóc lúa vụ đông xuân", "2026-10-04", "Xây dựng lịch tưới, bón phân và kiểm tra sâu bệnh."],
          ["Phân tích triệu chứng vàng lá trên lúa", "2026-10-18", "Đối chiếu triệu chứng với thư viện sâu bệnh và đề xuất hướng xử lý."],
          ["Thiết kế lịch bón phân cho cà chua", "2026-11-02", "Tính liều lượng và thời điểm bón theo từng giai đoạn sinh trưởng."],
          ["Phòng trừ sâu bệnh tổng hợp", "2026-11-16", "Xây dựng quy trình IPM cho một vụ rau màu."],
          ["Báo cáo nhật ký cây trồng", "2026-11-29", "Tổng hợp nhật ký chăm sóc và rút ra bài học thực tiễn."]
        ]
      },
      {
        id: "cls_67b", code: "NN-K67B", name: "Nông nghiệp K67B", subject: "Kỹ thuật canh tác",
        teacherId: "u4", semester: "Học kỳ 2", schoolYear: "2025–2026",
        description: "Lớp thực hành kỹ thuật canh tác rau màu và cây lương thực.",
        createdAt: "2026-08-15T08:30:00+07:00",
        members: ["u6", "u10", "u11", "u12"],
        assignments: [
          ["Nhận diện sâu hại trên rau màu", "2026-09-26", "Phân loại sâu hại theo hình thái và mức độ gây hại."],
          ["Xây dựng lịch mùa vụ cho cải bắp", "2026-10-10", "Sắp xếp giai đoạn gieo trồng và thu hoạch trên lịch 12 tháng."],
          ["Đánh giá độ phì nhiêu của đất", "2026-10-24", "So sánh các chỉ tiêu đất và đề xuất biện pháp cải tạo."],
          ["Bài tập xử lý dịch bệnh", "2026-11-07", "Xử lý tình huống dịch bệnh lây lan trong vườn."],
          ["Tổng hợp kiến thức chăm sóc cây", "2026-11-21", "Hệ thống hoá quy trình chăm sóc theo từng giai đoạn."]
        ]
      },
      {
        id: "cls_68a", code: "NN-K68A", name: "Nông nghiệp K68A", subject: "Cây ăn quả và vườn ươm",
        teacherId: "u15", semester: "Học kỳ 1", schoolYear: "2026–2027",
        description: "Lớp chuyên sâu về cây ăn quả, vườn ươm và quản lý dịch bệnh.",
        createdAt: "2026-09-02T08:00:00+07:00",
        members: ["u1", "u7", "u10", "u13", "u14"],
        assignments: [
          ["Quan sát và ghi nhật ký vườn ươm", "2026-10-08", "Theo dõi sinh trưởng của cây con trong 2 tuần."],
          ["Lập kế hoạch tưới tiêu", "2026-10-22", "Tính nhu cầu nước theo loại cây và điều kiện thời tiết."],
          ["Chẩn đoán bệnh trên cây ăn quả", "2026-11-12", "Phân tích triệu chứng và đề xuất phác đồ xử lý."],
          ["Báo cáo thực hành mùa vụ", "2026-11-26", "Tổng hợp kết quả thực hành và so sánh với lý thuyết."]
        ]
      }
    ];

    const insertClass = db.prepare(`
      INSERT INTO classes (id, code, name, subject, teacher_id, semester, school_year, description, status, show_leaderboard, created_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'active', 0, ?)
    `);
    const insertMember = db.prepare(
      "INSERT OR IGNORE INTO class_members (class_id, user_id, joined_at, status) VALUES (?, ?, ?, 'active')"
    );
    const insertAssignment = db.prepare(`
      INSERT INTO assignments (id, class_id, title, description, due_at, max_score, published, created_by, created_at)
      VALUES (?, ?, ?, ?, ?, 10, 1, ?, ?)
    `);
    const insertSubmission = db.prepare(`
      INSERT INTO submissions (id, assignment_id, user_id, submitted_at, status, is_late, score, feedback, graded_at, graded_by)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    function addDays(dateStr, days, hour) {
      const hh = String(hour == null ? 10 : hour).padStart(2, "0");
      const d = new Date(dateStr + "T" + hh + ":00:00+07:00");
      d.setDate(d.getDate() + days);
      return d.toISOString();
    }

    db.exec("BEGIN");
    try {
      extraUsers.forEach((u) => {
        insertUser.run(u[0], u[1], u[2], u[3], hash, u[4], u[5], "", u[6], u[7], u[8]);
      });

      classSeeds.forEach((cls, ci) => {
        insertClass.run(cls.id, cls.code, cls.name, cls.subject, cls.teacherId,
          cls.semester, cls.schoolYear, cls.description, cls.createdAt);

        cls.members.forEach((userId, mi) => {
          insertMember.run(cls.id, userId, addDays(cls.createdAt.slice(0, 10), mi + 1, 8));
        });

        cls.assignments.forEach((asg, k) => {
          const asgId = "asg_" + cls.id.replace("cls_", "") + "_" + (k + 1);
          insertAssignment.run(asgId, cls.id, asg[0], asg[2], asg[1], cls.teacherId,
            addDays(asg[1], -14, 9));

          const submitThreshold = ci === 0 ? 8 : (ci === 1 ? 6 : 9);
          cls.members.forEach((userId, mi) => {
            if (((mi * 3 + k * 2 + ci) % 10) >= submitThreshold) return;

            const late = ((mi * 2 + k + ci) % 6) === 0;
            const submittedAt = addDays(asg[1], late ? (1 + ((mi + k) % 3)) : -(1 + ((mi + k) % 4)), 9 + ((mi + k) % 9));
            const pending = (k === cls.assignments.length - 1) && ((mi + ci) % 2 === 0);
            const score = pending ? null : Math.round((4 + ((mi * 7 + k * 5 + ci * 3) % 61) / 10) * 10) / 10;
            const feedback = score == null ? "" : (
              score >= 8 ? "Phân tích tốt, lập luận rõ ràng." :
              score >= 6.5 ? "Đạt yêu cầu, cần bổ sung dẫn chứng thực tiễn." :
              "Cần ôn lại kiến thức nền và bổ sung bước kiểm tra."
            );
            insertSubmission.run(
              "sub_" + asgId + "_" + userId,
              asgId,
              userId,
              submittedAt,
              pending ? "submitted" : "graded",
              late ? 1 : 0,
              score,
              feedback,
              pending ? null : addDays(asg[1], late ? 4 : 2, 8),
              pending ? null : cls.teacherId
            );
          });
        });
      });

      db.exec("COMMIT");
    } catch (err) {
      db.exec("ROLLBACK");
      console.error("[seed] Không tạo được dữ liệu lớp mẫu:", err.message);
    }
  }

  /* ---------- Users ---------- */

  function getUserById(id) {
    return mapUser(db.prepare("SELECT * FROM users WHERE id = ?").get(String(id)));
  }

  function getUserByIdentifier(identifier) {
    const key = String(identifier || "").trim().toLowerCase();
    if (!key) return null;
    return mapUser(db.prepare(
      "SELECT * FROM users WHERE lower(email) = ? OR lower(username) = ? LIMIT 1"
    ).get(key, key));
  }

  function getPasswordHash(id) {
    const row = db.prepare("SELECT password_hash FROM users WHERE id = ?").get(String(id));
    return row ? row.password_hash : null;
  }

  function publicUser(user) {
    if (!user) return null;
    return {
      id: user.id,
      name: user.name,
      email: user.email,
      username: user.username,
      role: user.role,
      class: user.class,
      phone: user.phone,
      studentCode: user.studentCode,
      active: user.active,
      completedLessons: user.completedLessons,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt
    };
  }

  function listUsers() {
    const cutoff = new Date(Date.now() - ONLINE_WINDOW).toISOString();
    const now = nowISO();
    const rows = db.prepare(`
      SELECT u.*,
        (SELECT MAX(created_at) FROM login_events le WHERE le.user_id = u.id AND le.ok = 1) AS last_login_at,
        (SELECT COUNT(*) FROM sessions s
           WHERE s.user_id = u.id AND s.revoked_at IS NULL AND s.expires_at > ?) AS active_sessions,
        (SELECT COUNT(*) FROM sessions s
           WHERE s.user_id = u.id AND s.revoked_at IS NULL AND s.expires_at > ? AND s.last_seen_at >= ?) AS online_sessions
      FROM users u
      ORDER BY CASE u.role WHEN 'admin' THEN 0 WHEN 'teacher' THEN 1 ELSE 2 END, u.name COLLATE NOCASE
    `).all(now, now, cutoff);

    return rows.map((row) => Object.assign(publicUser(mapUser(row)), {
      lastLoginAt: row.last_login_at || null,
      activeSessions: Number(row.active_sessions || 0),
      online: Number(row.online_sessions || 0) > 0
    }));
  }

  function emailExists(email, excludeId) {
    const row = db.prepare(
      "SELECT id FROM users WHERE lower(email) = lower(?) AND id <> ? LIMIT 1"
    ).get(String(email), String(excludeId || ""));
    return !!row;
  }

  function usernameExists(username, excludeId) {
    const row = db.prepare(
      "SELECT id FROM users WHERE lower(username) = lower(?) AND id <> ? LIMIT 1"
    ).get(String(username), String(excludeId || ""));
    return !!row;
  }

  function createUser(payload) {
    const id = payload.id || "u_" + randomId(6);
    const now = nowISO();
    db.prepare(`
      INSERT INTO users (id, name, email, username, password_hash, role, class_name, phone, student_code, active, completed_lessons, created_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run(
      id,
      payload.name,
      payload.email,
      payload.username,
      payload.passwordHash,
      payload.role,
      payload.class || "",
      payload.phone || "",
      payload.studentCode || "",
      payload.active === false ? 0 : 1,
      JSON.stringify(payload.completedLessons || []),
      now
    );
    return getUserById(id);
  }

  function updateUser(id, patch) {
    const current = db.prepare("SELECT * FROM users WHERE id = ?").get(String(id));
    if (!current) return null;
    const next = {
      name: patch.name !== undefined ? patch.name : current.name,
      email: patch.email !== undefined ? patch.email : current.email,
      username: patch.username !== undefined ? patch.username : current.username,
      role: patch.role !== undefined ? patch.role : current.role,
      class_name: patch.class !== undefined ? patch.class : current.class_name,
      phone: patch.phone !== undefined ? patch.phone : current.phone,
      student_code: patch.studentCode !== undefined ? patch.studentCode : current.student_code,
      active: patch.active !== undefined ? (patch.active ? 1 : 0) : current.active,
      completed_lessons: patch.completedLessons !== undefined
        ? JSON.stringify(patch.completedLessons)
        : current.completed_lessons
    };
    db.prepare(`
      UPDATE users SET name = ?, email = ?, username = ?, role = ?, class_name = ?, phone = ?,
        student_code = ?, active = ?, completed_lessons = ?, updated_at = ?
      WHERE id = ?
    `).run(
      next.name, next.email, next.username, next.role, next.class_name,
      next.phone, next.student_code, next.active, next.completed_lessons, nowISO(), String(id)
    );
    return getUserById(id);
  }

  function setPassword(id, passwordHash) {
    db.prepare("UPDATE users SET password_hash = ?, updated_at = ? WHERE id = ?")
      .run(passwordHash, nowISO(), String(id));
  }

  function deleteUser(id) {
    return db.prepare("DELETE FROM users WHERE id = ?").run(String(id)).changes > 0;
  }

  function countActiveAdmins() {
    return Number(db.prepare("SELECT COUNT(*) AS n FROM users WHERE role = 'admin' AND active = 1").get().n);
  }

  /* ---------- Sessions ---------- */

  function createSession(userId, options) {
    const remember = !!options.remember;
    const ttl = remember ? SESSION_TTL.remember : SESSION_TTL.session;
    const id = randomId(18);
    const now = new Date();
    const expires = new Date(now.getTime() + ttl);
    db.prepare(`
      INSERT INTO sessions (id, user_id, remember, ip, user_agent, created_at, last_seen_at, expires_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `).run(
      id, String(userId), remember ? 1 : 0,
      String(options.ip || "").slice(0, 120),
      String(options.userAgent || "").slice(0, 300),
      now.toISOString(), now.toISOString(), expires.toISOString()
    );
    return {
      id,
      userId: String(userId),
      remember,
      createdAt: now.toISOString(),
      expiresAt: expires.toISOString(),
      ttl
    };
  }

  function getSession(sid) {
    const row = db.prepare(`
      SELECT s.*, u.id AS u_id, u.name AS u_name, u.email AS u_email, u.username AS u_username,
        u.password_hash AS u_password_hash, u.role AS u_role, u.class_name AS u_class, u.phone AS u_phone,
        u.student_code AS u_student_code, u.active AS u_active, u.completed_lessons AS u_completed_lessons,
        u.created_at AS u_created_at, u.updated_at AS u_updated_at
      FROM sessions s JOIN users u ON u.id = s.user_id
      WHERE s.id = ?
    `).get(String(sid));
    if (!row) return null;
    return {
      session: {
        id: row.id,
        userId: row.user_id,
        remember: Number(row.remember) === 1,
        ip: row.ip,
        userAgent: row.user_agent,
        createdAt: row.created_at,
        lastSeenAt: row.last_seen_at,
        expiresAt: row.expires_at,
        revokedAt: row.revoked_at
      },
      user: mapUser({
        id: row.u_id,
        name: row.u_name,
        email: row.u_email,
        username: row.u_username,
        role: row.u_role,
        class_name: row.u_class,
        phone: row.u_phone,
        student_code: row.u_student_code,
        active: row.u_active,
        completed_lessons: row.u_completed_lessons,
        created_at: row.u_created_at,
        updated_at: row.u_updated_at
      })
    };
  }

  function touchSession(sid) {
    db.prepare("UPDATE sessions SET last_seen_at = ? WHERE id = ? AND revoked_at IS NULL")
      .run(nowISO(), String(sid));
  }

  function revokeSession(sid) {
    return db.prepare("UPDATE sessions SET revoked_at = ? WHERE id = ? AND revoked_at IS NULL")
      .run(nowISO(), String(sid)).changes > 0;
  }

  function revokeUserSessions(userId, keepSid) {
    if (keepSid) {
      return db.prepare(
        "UPDATE sessions SET revoked_at = ? WHERE user_id = ? AND id <> ? AND revoked_at IS NULL"
      ).run(nowISO(), String(userId), String(keepSid)).changes;
    }
    return db.prepare(
      "UPDATE sessions SET revoked_at = ? WHERE user_id = ? AND revoked_at IS NULL"
    ).run(nowISO(), String(userId)).changes;
  }

  function cleanupSessions() {
    const cutoff = nowISO();
    db.prepare("DELETE FROM sessions WHERE expires_at < ? OR revoked_at IS NOT NULL").run(cutoff);
  }

  /* ---------- Password resets ---------- */

  function createPasswordReset(userId, tokenHash) {
    db.prepare(
      "UPDATE password_resets SET used_at = ? WHERE user_id = ? AND used_at IS NULL"
    ).run(nowISO(), String(userId));
    const id = "pr_" + randomId(6);
    const created = new Date();
    const expires = new Date(created.getTime() + RESET_TTL);
    db.prepare(`
      INSERT INTO password_resets (id, user_id, token_hash, created_at, expires_at)
      VALUES (?, ?, ?, ?, ?)
    `).run(id, String(userId), tokenHash, created.toISOString(), expires.toISOString());
    return { id, expiresAt: expires.toISOString() };
  }

  function findPasswordReset(tokenHash) {
    return db.prepare(`
      SELECT * FROM password_resets
      WHERE token_hash = ? AND used_at IS NULL AND expires_at > ?
      ORDER BY created_at DESC LIMIT 1
    `).get(String(tokenHash), nowISO()) || null;
  }

  function usePasswordReset(id) {
    db.prepare("UPDATE password_resets SET used_at = ? WHERE id = ?").run(nowISO(), String(id));
  }

  /* ---------- Login events ---------- */

  function recordLoginEvent(event) {
    db.prepare(`
      INSERT INTO login_events (user_id, identifier, ok, reason, ip, user_agent, created_at)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `).run(
      event.userId ? String(event.userId) : null,
      String(event.identifier || "").slice(0, 190),
      event.ok ? 1 : 0,
      String(event.reason || "").slice(0, 120),
      String(event.ip || "").slice(0, 120),
      String(event.userAgent || "").slice(0, 300),
      nowISO()
    );
  }

  function lastLoginAt(userId) {
    const row = db.prepare(
      "SELECT MAX(created_at) AS last FROM login_events WHERE user_id = ? AND ok = 1"
    ).get(String(userId));
    return row ? row.last || null : null;
  }

  /* ---------- Lớp học ---------- */

  function round1(value) {
    return value == null ? null : Math.round(Number(value) * 10) / 10;
  }

  const CLASS_SELECT = `
    SELECT c.*, u.name AS teacher_name, u.email AS teacher_email,
      (SELECT COUNT(*) FROM class_members m WHERE m.class_id = c.id AND m.status = 'active') AS member_count,
      (SELECT COUNT(*) FROM assignments a WHERE a.class_id = c.id AND a.published = 1) AS assignment_count
    FROM classes c LEFT JOIN users u ON u.id = c.teacher_id`;

  function decorateClass(row) {
    if (!row) return null;
    const memberCount = Number(row.member_count || 0);
    const assignmentCount = Number(row.assignment_count || 0);
    const avgRow = db.prepare(`
      SELECT AVG(s.score) AS avg FROM submissions s
      JOIN assignments a ON a.id = s.assignment_id
      WHERE a.class_id = ? AND a.published = 1 AND s.status = 'graded' AND s.score IS NOT NULL
    `).get(row.id);
    const doneRow = db.prepare(`
      SELECT COUNT(*) AS n FROM submissions s
      JOIN assignments a ON a.id = s.assignment_id
      JOIN class_members m ON m.class_id = a.class_id AND m.user_id = s.user_id AND m.status = 'active'
      WHERE a.class_id = ? AND a.published = 1 AND s.status IN ('submitted', 'graded')
    `).get(row.id);
    const total = memberCount * assignmentCount;
    return {
      id: row.id,
      code: row.code,
      name: row.name,
      subject: row.subject,
      teacherId: row.teacher_id || null,
      teacherName: row.teacher_name || "",
      teacherEmail: row.teacher_email || "",
      semester: row.semester,
      schoolYear: row.school_year,
      description: row.description,
      status: row.status,
      showLeaderboard: Number(row.show_leaderboard) === 1,
      createdAt: row.created_at,
      updatedAt: row.updated_at || null,
      memberCount,
      assignmentCount,
      avgScore: round1(avgRow ? avgRow.avg : null),
      completionRate: total ? Math.round((Number(doneRow.n) / total) * 1000) / 10 : 0
    };
  }

  function listClasses(user) {
    let rows;
    if (user.role === "admin") {
      rows = db.prepare(CLASS_SELECT + " ORDER BY CASE c.status WHEN 'active' THEN 0 ELSE 1 END, c.created_at DESC").all();
    } else if (user.role === "teacher") {
      rows = db.prepare(CLASS_SELECT + " WHERE c.teacher_id = ? ORDER BY CASE c.status WHEN 'active' THEN 0 ELSE 1 END, c.created_at DESC")
        .all(String(user.id));
    } else {
      rows = db.prepare(CLASS_SELECT + ` JOIN class_members cm ON cm.class_id = c.id AND cm.user_id = ? AND cm.status = 'active'
        ORDER BY c.name COLLATE NOCASE`).all(String(user.id));
    }
    return rows.map(decorateClass);
  }

  function getClass(id) {
    return decorateClass(db.prepare(CLASS_SELECT + " WHERE c.id = ?").get(String(id)));
  }

  function classCodeExists(code, excludeId) {
    return !!db.prepare("SELECT id FROM classes WHERE lower(code) = lower(?) AND id <> ? LIMIT 1")
      .get(String(code), String(excludeId || ""));
  }

  function createClass(payload) {
    const id = "cls_" + randomId(5);
    db.prepare(`
      INSERT INTO classes (id, code, name, subject, teacher_id, semester, school_year, description, status, show_leaderboard, created_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run(
      id, payload.code, payload.name, payload.subject || "",
      payload.teacherId || null, payload.semester || "", payload.schoolYear || "",
      payload.description || "", payload.status === "archived" ? "archived" : "active",
      payload.showLeaderboard ? 1 : 0, nowISO()
    );
    return getClass(id);
  }

  function updateClass(id, patch) {
    const current = db.prepare("SELECT * FROM classes WHERE id = ?").get(String(id));
    if (!current) return null;
    const next = {
      code: patch.code !== undefined ? patch.code : current.code,
      name: patch.name !== undefined ? patch.name : current.name,
      subject: patch.subject !== undefined ? patch.subject : current.subject,
      teacherId: patch.teacherId !== undefined ? (patch.teacherId || null) : current.teacher_id,
      semester: patch.semester !== undefined ? patch.semester : current.semester,
      schoolYear: patch.schoolYear !== undefined ? patch.schoolYear : current.school_year,
      description: patch.description !== undefined ? patch.description : current.description,
      status: patch.status !== undefined ? patch.status : current.status,
      showLeaderboard: patch.showLeaderboard !== undefined ? (patch.showLeaderboard ? 1 : 0) : current.show_leaderboard
    };
    db.prepare(`
      UPDATE classes SET code = ?, name = ?, subject = ?, teacher_id = ?, semester = ?, school_year = ?,
        description = ?, status = ?, show_leaderboard = ?, updated_at = ?
      WHERE id = ?
    `).run(next.code, next.name, next.subject, next.teacherId, next.semester, next.schoolYear,
      next.description, next.status, next.showLeaderboard, nowISO(), String(id));
    return getClass(id);
  }

  function deleteClass(id) {
    return db.prepare("DELETE FROM classes WHERE id = ?").run(String(id)).changes > 0;
  }

  function memberRows(classId) {
    return db.prepare(`
      SELECT m.joined_at, m.status AS membership_status, u.id, u.name, u.email, u.username,
        u.student_code, u.role, u.active
      FROM class_members m JOIN users u ON u.id = m.user_id
      WHERE m.class_id = ? AND m.status = 'active'
      ORDER BY u.name COLLATE NOCASE
    `).all(String(classId)).map((row) => ({
      userId: row.id,
      name: row.name,
      email: row.email,
      username: row.username,
      studentCode: row.student_code || "",
      active: Number(row.active) === 1,
      joinedAt: row.joined_at,
      role: row.role
    }));
  }

  function assignmentRows(classId, filters) {
    const f = filters || {};
    let sql = `
      SELECT a.*,
        (SELECT COUNT(*) FROM submissions s WHERE s.assignment_id = a.id) AS submitted_count,
        (SELECT COUNT(*) FROM submissions s WHERE s.assignment_id = a.id AND s.status = 'graded') AS graded_count,
        (SELECT COUNT(*) FROM submissions s WHERE s.assignment_id = a.id AND s.status = 'submitted') AS pending_count,
        (SELECT AVG(s.score) FROM submissions s WHERE s.assignment_id = a.id AND s.status = 'graded' AND s.score IS NOT NULL) AS avg_score
      FROM assignments a WHERE a.class_id = ? AND a.published = 1`;
    const params = [String(classId)];
    if (f.assignmentId) {
      sql += " AND a.id = ?";
      params.push(String(f.assignmentId));
    }
    if (f.from) {
      sql += " AND a.due_at >= ?";
      params.push(String(f.from));
    }
    if (f.to) {
      sql += " AND a.due_at <= ?";
      params.push(String(f.to));
    }
    sql += " ORDER BY a.due_at ASC, a.created_at ASC";
    return db.prepare(sql).all(...params).map((row) => ({
      id: row.id,
      classId: row.class_id,
      title: row.title,
      description: row.description,
      dueAt: row.due_at,
      maxScore: Number(row.max_score),
      published: Number(row.published) === 1,
      createdBy: row.created_by,
      createdAt: row.created_at,
      updatedAt: row.updated_at || null,
      submittedCount: Number(row.submitted_count || 0),
      gradedCount: Number(row.graded_count || 0),
      pendingCount: Number(row.pending_count || 0),
      avgScore: round1(row.avg_score)
    }));
  }

  function getAssignment(id) {
    const row = db.prepare(`
      SELECT a.*, c.name AS class_name, c.code AS class_code, c.teacher_id
      FROM assignments a JOIN classes c ON c.id = a.class_id WHERE a.id = ?
    `).get(String(id));
    if (!row) return null;
    return {
      id: row.id,
      classId: row.class_id,
      classCode: row.class_code,
      className: row.class_name,
      classTeacherId: row.teacher_id,
      title: row.title,
      description: row.description,
      dueAt: row.due_at,
      maxScore: Number(row.max_score),
      published: Number(row.published) === 1,
      createdBy: row.created_by,
      createdAt: row.created_at,
      updatedAt: row.updated_at || null
    };
  }

  function createAssignment(payload) {
    const id = "asg_" + randomId(6);
    db.prepare(`
      INSERT INTO assignments (id, class_id, title, description, due_at, max_score, published, created_by, created_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run(
      id, payload.classId, payload.title, payload.description || "", payload.dueAt || null,
      payload.maxScore || 10, payload.published === false ? 0 : 1, payload.createdBy || null, nowISO()
    );
    return getAssignment(id);
  }

  function updateAssignment(id, patch) {
    const current = db.prepare("SELECT * FROM assignments WHERE id = ?").get(String(id));
    if (!current) return null;
    const next = {
      title: patch.title !== undefined ? patch.title : current.title,
      description: patch.description !== undefined ? patch.description : current.description,
      dueAt: patch.dueAt !== undefined ? (patch.dueAt || null) : current.due_at,
      maxScore: patch.maxScore !== undefined ? patch.maxScore : current.max_score,
      published: patch.published !== undefined ? (patch.published ? 1 : 0) : current.published
    };
    db.prepare(`
      UPDATE assignments SET title = ?, description = ?, due_at = ?, max_score = ?, published = ?, updated_at = ?
      WHERE id = ?
    `).run(next.title, next.description, next.dueAt, next.maxScore, next.published, nowISO(), String(id));
    return getAssignment(id);
  }

  function deleteAssignment(id) {
    return db.prepare("DELETE FROM assignments WHERE id = ?").run(String(id)).changes > 0;
  }

  function submissionsForClass(classId, filters) {
    const f = filters || {};
    let sql = `
      SELECT s.*, a.title AS assignment_title, a.due_at, a.max_score, a.class_id,
        u.name AS student_name, u.student_code
      FROM submissions s
      JOIN assignments a ON a.id = s.assignment_id AND a.published = 1
      JOIN users u ON u.id = s.user_id
      WHERE a.class_id = ?`;
    const params = [String(classId)];
    if (f.assignmentId) {
      sql += " AND a.id = ?";
      params.push(String(f.assignmentId));
    }
    if (f.from) {
      sql += " AND a.due_at >= ?";
      params.push(String(f.from));
    }
    if (f.to) {
      sql += " AND a.due_at <= ?";
      params.push(String(f.to));
    }
    return db.prepare(sql).all(...params).map((row) => ({
      id: row.id,
      assignmentId: row.assignment_id,
      assignmentTitle: row.assignment_title,
      userId: row.user_id,
      studentName: row.student_name,
      studentCode: row.student_code,
      dueAt: row.due_at,
      maxScore: Number(row.max_score),
      submittedAt: row.submitted_at,
      status: row.status,
      late: Number(row.is_late) === 1,
      score: row.score == null ? null : Number(row.score),
      feedback: row.feedback,
      gradedAt: row.graded_at,
      gradedBy: row.graded_by
    }));
  }

  function listAssignmentSubmissions(assignmentId) {
    const asg = getAssignment(assignmentId);
    if (!asg) return null;
    const rows = db.prepare(`
      SELECT m.user_id, u.name, u.student_code, u.email, u.active,
        s.id AS submission_id, s.submitted_at, s.status AS submission_status, s.is_late,
        s.score, s.feedback, s.graded_at
      FROM class_members m
      JOIN users u ON u.id = m.user_id
      LEFT JOIN submissions s ON s.assignment_id = ? AND s.user_id = m.user_id
      WHERE m.class_id = ? AND m.status = 'active'
      ORDER BY u.name COLLATE NOCASE
    `).all(String(assignmentId), String(asg.classId));
    return {
      assignment: asg,
      rows: rows.map((row) => ({
        userId: row.user_id,
        name: row.name,
        studentCode: row.student_code || "",
        email: row.email,
        active: Number(row.active) === 1,
        submissionId: row.submission_id || null,
        submittedAt: row.submitted_at || null,
        status: row.submission_status || "not_submitted",
        late: Number(row.is_late) === 1,
        score: row.score == null ? null : Number(row.score),
        feedback: row.feedback || "",
        gradedAt: row.graded_at || null
      }))
    };
  }

  function getSubmission(id) {
    return db.prepare(`
      SELECT s.*, a.class_id, a.title AS assignment_title, a.due_at, a.max_score
      FROM submissions s JOIN assignments a ON a.id = s.assignment_id WHERE s.id = ?
    `).get(String(id)) || null;
  }

  function gradeSubmission(id, patch) {
    const current = getSubmission(id);
    if (!current) return null;
    const score = patch.score == null ? null : Number(patch.score);
    db.prepare(`
      UPDATE submissions SET score = ?, feedback = ?, status = ?, graded_at = ?, graded_by = ?
      WHERE id = ?
    `).run(
      score,
      String(patch.feedback || ""),
      score == null ? "submitted" : "graded",
      score == null ? null : nowISO(),
      score == null ? null : (patch.gradedBy || null),
      String(id)
    );
    return { classId: current.class_id, assignmentId: current.assignment_id, userId: current.user_id };
  }

  function listStudentFeedback(classId, userId) {
    return db.prepare(`
      SELECT f.*, u.name AS author_name
      FROM student_feedback f LEFT JOIN users u ON u.id = f.author_id
      WHERE f.class_id = ? AND f.user_id = ?
      ORDER BY f.created_at DESC
    `).all(String(classId), String(userId)).map((row) => ({
      id: row.id,
      classId: row.class_id,
      userId: row.user_id,
      authorId: row.author_id,
      authorName: row.author_name || "Giảng viên",
      note: row.note,
      createdAt: row.created_at
    }));
  }

  function addStudentFeedback(classId, userId, authorId, note) {
    const id = "fb_" + randomId(6);
    db.prepare(`
      INSERT INTO student_feedback (id, class_id, user_id, author_id, note, created_at)
      VALUES (?, ?, ?, ?, ?, ?)
    `).run(id, String(classId), String(userId), String(authorId), String(note), nowISO());
    return listStudentFeedback(classId, userId)[0];
  }

  /* ---------- Thành viên ---------- */

  function getStudentCodeOwner(code, excludeId) {
    const value = String(code || "").trim();
    if (!value) return null;
    return db.prepare("SELECT * FROM users WHERE lower(student_code) = lower(?) AND id <> ? LIMIT 1")
      .get(value, String(excludeId || ""));
  }

  function findStudent(code, email) {
    let row = null;
    if (code) {
      row = db.prepare("SELECT * FROM users WHERE lower(student_code) = lower(?) LIMIT 1").get(String(code).trim());
    }
    if (!row && email) {
      row = db.prepare("SELECT * FROM users WHERE lower(email) = lower(?) LIMIT 1").get(String(email).trim());
    }
    return row ? mapUser(row) : null;
  }

  function uniqueUsername(email) {
    let base = String(email || "student").split("@")[0].toLowerCase().replace(/[^a-z0-9._-]/g, "");
    if (base.length < 2) base = "student" + base;
    let candidate = base;
    let i = 1;
    while (db.prepare("SELECT id FROM users WHERE lower(username) = lower(?) LIMIT 1").get(candidate)) {
      i += 1;
      candidate = base + i;
    }
    return candidate;
  }

  function addMember(classId, payload, options) {
    const opts = options || {};
    let user;
    if (payload.userId) {
      user = getUserById(payload.userId);
    } else {
      user = findStudent(payload.studentCode, payload.email);
      if (user && user.role !== "student") {
        const err = new Error("Tài khoản này không phải sinh viên.");
        err.code = "NOT_STUDENT";
        throw err;
      }
      if (user && payload.studentCode && user.studentCode && String(user.studentCode).toLowerCase() !== String(payload.studentCode).toLowerCase()) {
        const err = new Error("MSSV không khớp với tài khoản có email này.");
        err.code = "CODE_MISMATCH";
        throw err;
      }
      if (!user) {
        if (payload.studentCode) {
          const owner = getStudentCodeOwner(payload.studentCode);
          if (owner) {
            const err = new Error("MSSV đã thuộc về một sinh viên khác.");
            err.code = "STUDENT_CODE_TAKEN";
            throw err;
          }
        }
        const email = String(payload.email || "").toLowerCase();
        if (!email) {
          const err = new Error("Cần email để tạo tài khoản sinh viên mới.");
          err.code = "EMAIL_REQUIRED";
          throw err;
        }
        if (emailExists(email)) {
          const err = new Error("Email đã thuộc về một tài khoản khác.");
          err.code = "EMAIL_TAKEN";
          throw err;
        }
        user = createUser({
          name: payload.name || "Sinh viên",
          email,
          username: payload.username ? String(payload.username).toLowerCase() : uniqueUsername(email),
          passwordHash: opts.passwordHash || hashPassword(process.env.SEED_PASSWORD || "Agri@123"),
          role: "student",
          class: payload.class || "",
          phone: payload.phone || "",
          studentCode: payload.studentCode || "",
          active: true,
          completedLessons: []
        });
      } else {
        if (payload.studentCode && !user.studentCode) {
          const owner = getStudentCodeOwner(payload.studentCode, user.id);
          if (owner) {
            const err = new Error("MSSV đã thuộc về một sinh viên khác.");
            err.code = "STUDENT_CODE_TAKEN";
            throw err;
          }
          user = updateUser(user.id, { studentCode: payload.studentCode });
        }
      }
    }
    if (!user || user.role !== "student") {
      const err = new Error("Không tìm thấy sinh viên phù hợp.");
      err.code = "STUDENT_NOT_FOUND";
      throw err;
    }
    if (payload.studentCode && !user.studentCode) {
      const owner = getStudentCodeOwner(payload.studentCode, user.id);
      if (owner) {
        const err = new Error("MSSV đã thuộc về một sinh viên khác.");
        err.code = "STUDENT_CODE_TAKEN";
        throw err;
      }
      user = updateUser(user.id, { studentCode: payload.studentCode });
    }
    const existing = db.prepare("SELECT 1 FROM class_members WHERE class_id = ? AND user_id = ?")
      .get(String(classId), String(user.id));
    if (existing) {
      const err = new Error("Sinh viên đã là thành viên của lớp.");
      err.code = "ALREADY_MEMBER";
      throw err;
    }
    db.prepare("INSERT INTO class_members (class_id, user_id, joined_at, status) VALUES (?, ?, ?, 'active')")
      .run(String(classId), String(user.id), nowISO());
    return { userId: user.id, name: user.name, studentCode: user.studentCode };
  }

  function removeMember(classId, userId) {
    return db.prepare("DELETE FROM class_members WHERE class_id = ? AND user_id = ?")
      .run(String(classId), String(userId)).changes > 0;
  }

  function moveMember(classId, userId, toClassId) {
    const from = db.prepare("SELECT 1 FROM class_members WHERE class_id = ? AND user_id = ?")
      .get(String(classId), String(userId));
    if (!from) {
      const err = new Error("Sinh viên không thuộc lớp hiện tại.");
      err.code = "NOT_MEMBER";
      throw err;
    }
    const target = getClass(toClassId);
    if (!target) {
      const err = new Error("Không tìm thấy lớp đích.");
      err.code = "CLASS_NOT_FOUND";
      throw err;
    }
    const exists = db.prepare("SELECT 1 FROM class_members WHERE class_id = ? AND user_id = ?")
      .get(String(toClassId), String(userId));
    if (exists) {
      const err = new Error("Sinh viên đã thuộc lớp đích.");
      err.code = "ALREADY_MEMBER";
      throw err;
    }
    db.prepare("DELETE FROM class_members WHERE class_id = ? AND user_id = ?").run(String(classId), String(userId));
    db.prepare("INSERT INTO class_members (class_id, user_id, joined_at, status) VALUES (?, ?, ?, 'active')")
      .run(String(toClassId), String(userId), nowISO());
    return true;
  }

  function importMembers(classId, rows) {
    const hash = hashPassword(process.env.SEED_PASSWORD || "Agri@123");
    const summary = { added: 0, linked: 0, skipped: 0, errors: [] };
    db.exec("BEGIN");
    try {
      rows.forEach((row, index) => {
        try {
          const code = String(row.studentCode || "").trim();
          const email = String(row.email || "").trim().toLowerCase();
          if (!code || !/^[A-Za-z0-9._-]{3,20}$/.test(code)) {
            summary.errors.push({ row: index + 2, studentCode: code, message: "MSSV không hợp lệ (3–20 ký tự chữ, số, ., _, -)." });
            return;
          }
          if (!row.name || String(row.name).trim().length < 3) {
            summary.errors.push({ row: index + 2, studentCode: code, message: "Họ tên phải có ít nhất 3 ký tự." });
            return;
          }
          const before = findStudent(code, email);
          addMember(classId, {
            studentCode: code,
            email,
            name: String(row.name).trim(),
            username: row.username ? String(row.username).trim().toLowerCase() : "",
            class: row.className || ""
          }, { passwordHash: hash });
          if (before) summary.linked += 1;
          else summary.added += 1;
        } catch (err) {
          if (err.code === "ALREADY_MEMBER") summary.skipped += 1;
          else summary.errors.push({ row: index + 2, studentCode: String(row.studentCode || ""), message: err.message });
        }
      });
      db.exec("COMMIT");
    } catch (err) {
      db.exec("ROLLBACK");
      throw err;
    }
    return summary;
  }

  function teacherOptions() {
    return db.prepare("SELECT id, name, email FROM users WHERE role = 'teacher' ORDER BY name COLLATE NOCASE")
      .all().map((row) => ({ id: row.id, name: row.name, email: row.email }));
  }

  function searchStudents(query, limit) {
    const q = "%" + String(query || "").trim().toLowerCase() + "%";
    const rows = db.prepare(`
      SELECT id, name, email, username, student_code, active, class_name
      FROM users WHERE role = 'student'
        AND (lower(name) LIKE ? OR lower(email) LIKE ? OR lower(username) LIKE ? OR lower(student_code) LIKE ?)
      ORDER BY name COLLATE NOCASE LIMIT ?
    `).all(q, q, q, q, Number(limit || 20));
    return rows.map((row) => ({
      id: row.id,
      name: row.name,
      email: row.email,
      username: row.username,
      studentCode: row.student_code || "",
      active: Number(row.active) === 1,
      class: row.class_name || ""
    }));
  }

  /* ---------- Phân tích học tập ---------- */

  function computeClassAnalytics(classId, options) {
    const opts = options || {};
    const cls = getClass(classId);
    if (!cls) return null;

    const members = memberRows(classId);
    const assignments = assignmentRows(classId, {
      assignmentId: opts.assignmentId,
      from: opts.from,
      to: opts.to
    });
    const assignmentIds = new Set(assignments.map((a) => a.id));
    const submissions = submissionsForClass(classId, opts).filter((s) => assignmentIds.has(s.assignmentId));
    const subMap = new Map();
    submissions.forEach((s) => subMap.set(s.assignmentId + ":" + s.userId, s));

    const rows = members.map((member) => {
      let gradedCount = 0;
      let submittedCount = 0;
      let completedCount = 0;
      let lateCount = 0;
      let scoreSum = 0;
      let onTimeCount = 0;

      assignments.forEach((asg) => {
        const sub = subMap.get(asg.id + ":" + member.userId);
        if (!sub) return;
        completedCount += 1;
        if (sub.status === "graded") {
          gradedCount += 1;
          if (sub.score != null) scoreSum += sub.score;
        } else {
          submittedCount += 1;
        }
        if (sub.late) lateCount += 1;
        if (!sub.late) onTimeCount += 1;
      });

      const total = assignments.length;
      const avgScore = gradedCount ? scoreSum / gradedCount : null;
      return {
        userId: member.userId,
        name: member.name,
        email: member.email,
        studentCode: member.studentCode,
        active: member.active,
        joinedAt: member.joinedAt,
        totalAssignments: total,
        completedCount,
        gradedCount,
        pendingCount: submittedCount,
        missingCount: Math.max(0, total - completedCount),
        lateCount,
        onTimeCount,
        avgScore: round1(avgScore),
        completionRate: total ? Math.round((completedCount / total) * 1000) / 10 : 0
      };
    });

    const allGradedScores = submissions.filter((s) => s.status === "graded" && s.score != null).map((s) => s.score);
    const completionValues = rows.map((r) => r.completionRate);
    const classStats = {
      totalStudents: rows.length,
      avgScore: allGradedScores.length
        ? round1(allGradedScores.reduce((sum, v) => sum + v, 0) / allGradedScores.length)
        : null,
      avgCompletion: completionValues.length
        ? round1(completionValues.reduce((sum, v) => sum + v, 0) / completionValues.length)
        : 0,
      incompleteStudents: rows.filter((r) => r.completionRate < 100).length,
      belowAverage: rows.filter((r) => r.avgScore != null && r.avgScore < 5).length,
      assignmentCount: assignments.length,
      pendingCount: submissions.filter((s) => s.status === "submitted").length,
      lateCount: rows.reduce((sum, r) => sum + r.lateCount, 0)
    };

    const bands = [
      { key: "excellent", label: "Xuất sắc (90–100%)", min: 90, max: 101, count: 0 },
      { key: "good", label: "Tốt (75–89%)", min: 75, max: 90, count: 0 },
      { key: "average", label: "Trung bình (50–74%)", min: 50, max: 75, count: 0 },
      { key: "improve", label: "Cần cải thiện (<50%)", min: -1, max: 50, count: 0 }
    ];
    rows.forEach((r) => {
      const band = bands.find((b) => r.completionRate >= b.min && r.completionRate < b.max);
      if (band) band.count += 1;
    });

    const buckets = [
      { label: "0–3.9", min: 0, max: 4, count: 0 },
      { label: "4.0–5.4", min: 4, max: 5.5, count: 0 },
      { label: "5.5–6.9", min: 5.5, max: 7, count: 0 },
      { label: "7.0–8.4", min: 7, max: 8.5, count: 0 },
      { label: "8.5–10", min: 8.5, max: 10.01, count: 0 }
    ];
    rows.forEach((r) => {
      if (r.avgScore == null) return;
      const bucket = buckets.find((b) => r.avgScore >= b.min && r.avgScore < b.max);
      if (bucket) bucket.count += 1;
    });

    const sort = opts.sort || "score";
    const ranked = rows.slice().sort((a, b) => {
      if (sort === "completion") return b.completionRate - a.completionRate || (b.avgScore || 0) - (a.avgScore || 0);
      if (sort === "composite") {
        const av = (a.avgScore || 0) * 0.7 + (a.completionRate / 10) * 0.3;
        const bv = (b.avgScore || 0) * 0.7 + (b.completionRate / 10) * 0.3;
        return bv - av;
      }
      return (b.avgScore == null ? -1 : b.avgScore) - (a.avgScore == null ? -1 : a.avgScore);
    }).map((row, index) => Object.assign({}, row, { rank: index + 1 }));

    const attention = rows.filter((r) =>
      (r.avgScore != null && r.avgScore < 5) || r.completionRate < 50 || r.lateCount >= 2 || r.missingCount >= 2
    ).map((r) => {
      const reasons = [];
      if (r.avgScore != null && r.avgScore < 5) reasons.push("Điểm trung bình dưới 5");
      if (r.completionRate < 50) reasons.push("Hoàn thành dưới 50% bài tập");
      if (r.lateCount >= 2) reasons.push(r.lateCount + " lần nộp trễ");
      if (r.missingCount >= 2) reasons.push(r.missingCount + " bài chưa nộp");
      return Object.assign({}, r, {
        reasons,
        severity: (r.avgScore != null && r.avgScore < 5) || r.completionRate < 50 ? "high" : "medium"
      });
    }).sort((a, b) => (a.severity === b.severity ? (a.avgScore || 0) - (b.avgScore || 0) : a.severity === "high" ? -1 : 1));

    const activity = [];
    submissions.forEach((s) => {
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
    activity.sort((a, b) => new Date(b.at) - new Date(a.at));

    return {
      class: cls,
      members: rows.length,
      stats: classStats,
      students: rows,
      scoreChart: rows.slice().sort((a, b) => (b.avgScore == null ? -1 : b.avgScore) - (a.avgScore == null ? -1 : a.avgScore))
        .map((r) => ({ label: r.studentCode || r.name, name: r.name, code: r.studentCode, value: r.avgScore })),
      completionChart: rows.slice().sort((a, b) => b.completionRate - a.completionRate)
        .map((r) => ({ label: r.studentCode || r.name, name: r.name, code: r.studentCode, value: r.completionRate })),
      bands,
      buckets,
      scatter: rows.map((r) => ({
        x: r.completionRate,
        y: r.avgScore,
        name: r.name,
        code: r.studentCode,
        gradedCount: r.gradedCount
      })),
      ranking: ranked,
      attention,
      activity: activity.slice(0, 12),
      assignments: assignments.map((a) => ({ id: a.id, title: a.title, dueAt: a.dueAt })),
      sort
    };
  }

  function getStudentProfile(classId, userId) {
    const cls = getClass(classId);
    if (!cls) return null;
    const member = memberRows(classId).find((m) => m.userId === String(userId));
    if (!member) return null;

    const assignments = assignmentRows(classId);
    const submissions = submissionsForClass(classId).filter((s) => s.userId === String(userId));
    const subMap = new Map(submissions.map((s) => [s.assignmentId, s]));

    const history = assignments.map((asg) => {
      const sub = subMap.get(asg.id);
      let status = "missing";
      if (sub) status = sub.status === "graded" ? "graded" : "submitted";
      return {
        assignmentId: asg.id,
        title: asg.title,
        assignedAt: asg.createdAt,
        dueAt: asg.dueAt,
        submittedAt: sub ? sub.submittedAt : null,
        status,
        late: sub ? sub.late : false,
        score: sub ? sub.score : null,
        feedback: sub ? sub.feedback : "",
        gradedAt: sub ? sub.gradedAt : null
      };
    });

    const graded = history.filter((h) => h.status === "graded" && h.score != null);
    const scores = graded.map((h) => h.score);
    const completionSeries = [];
    let done = 0;
    history.forEach((h, index) => {
      if (h.status !== "missing") done += 1;
      completionSeries.push({
        label: h.title,
        date: h.dueAt,
        value: Math.round((done / (index + 1)) * 1000) / 10
      });
    });

    return {
      class: cls,
      student: member,
      stats: {
        avgScore: scores.length ? round1(scores.reduce((sum, v) => sum + v, 0) / scores.length) : null,
        maxScore: scores.length ? Math.max.apply(null, scores) : null,
        minScore: scores.length ? Math.min.apply(null, scores) : null,
        lateCount: history.filter((h) => h.late).length,
        missingCount: history.filter((h) => h.status === "missing").length,
        completedCount: history.filter((h) => h.status !== "missing").length,
        gradedCount: graded.length,
        completionRate: history.length
          ? Math.round((history.filter((h) => h.status !== "missing").length / history.length) * 1000) / 10
          : 0
      },
      history,
      scoreSeries: history.map((h) => ({
        label: h.title,
        date: h.dueAt,
        value: h.status === "graded" ? h.score : null
      })),
      completionSeries,
      feedback: listStudentFeedback(classId, userId)
    };
  }

  function classComparison(user) {
    return listClasses(user).map((c) => ({
      id: c.id,
      code: c.code,
      name: c.name,
      teacherName: c.teacherName,
      status: c.status,
      memberCount: c.memberCount,
      assignmentCount: c.assignmentCount,
      avgScore: c.avgScore,
      completionRate: c.completionRate
    }));
  }

  return {
    raw: db,
    SESSION_TTL,
    RESET_TTL,
    getUserById,
    getUserByIdentifier,
    getPasswordHash,
    publicUser,
    listUsers,
    emailExists,
    usernameExists,
    createUser,
    updateUser,
    setPassword,
    deleteUser,
    countActiveAdmins,
    createSession,
    getSession,
    touchSession,
    revokeSession,
    revokeUserSessions,
    cleanupSessions,
    createPasswordReset,
    findPasswordReset,
    usePasswordReset,
    recordLoginEvent,
    lastLoginAt,
    listClasses,
    getClass,
    classCodeExists,
    createClass,
    updateClass,
    deleteClass,
    memberRows,
    addMember,
    removeMember,
    moveMember,
    importMembers,
    teacherOptions,
    searchStudents,
    getStudentCodeOwner,
    assignmentRows,
    getAssignment,
    createAssignment,
    updateAssignment,
    deleteAssignment,
    submissionsForClass,
    listAssignmentSubmissions,
    getSubmission,
    gradeSubmission,
    listStudentFeedback,
    addStudentFeedback,
    computeClassAnalytics,
    getStudentProfile,
    classComparison,
    close: () => db.close()
  };
}

module.exports = { createStore, mapUser, SESSION_TTL, RESET_TTL };
