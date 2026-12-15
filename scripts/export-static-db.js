/* Xuất snapshot SQLite cho bản demo tĩnh trên GitHub Pages */
"use strict";

const path = require("node:path");
const fs = require("node:fs");
const { DatabaseSync } = require("node:sqlite");

const ROOT = path.resolve(__dirname, "..");
const DB_PATH = process.env.AGRI_DB || path.join(ROOT, "server", "data", "app.db");
const OUT_PATH = path.join(ROOT, "js", "data", "static-db.js");

if (!fs.existsSync(DB_PATH)) {
  console.error("Không tìm thấy", DB_PATH, "- hãy chạy server một lần để seed dữ liệu.");
  process.exit(1);
}

const db = new DatabaseSync(DB_PATH, { readOnly: true });

const users = db.prepare(`
  SELECT id, name, email, username, role, class_name, phone, student_code,
    active, completed_lessons, created_at, updated_at
  FROM users ORDER BY created_at ASC
`).all().map((row) => ({
  id: row.id,
  name: row.name,
  email: row.email,
  username: row.username,
  role: row.role,
  class: row.class_name || "",
  phone: row.phone || "",
  studentCode: row.student_code || "",
  active: Number(row.active) === 1,
  completedLessons: (() => {
    try { return JSON.parse(row.completed_lessons || "[]"); } catch (err) { return []; }
  })(),
  createdAt: row.created_at,
  updatedAt: row.updated_at || null
}));

const classes = db.prepare(`
  SELECT id, code, name, subject, teacher_id, semester, school_year, description,
    status, show_leaderboard, created_at, updated_at
  FROM classes ORDER BY created_at ASC
`).all().map((row) => ({
  id: row.id,
  code: row.code,
  name: row.name,
  subject: row.subject || "",
  teacherId: row.teacher_id || null,
  semester: row.semester || "",
  schoolYear: row.school_year || "",
  description: row.description || "",
  status: row.status,
  showLeaderboard: Number(row.show_leaderboard) === 1,
  createdAt: row.created_at,
  updatedAt: row.updated_at || null
}));

const members = db.prepare(`
  SELECT class_id, user_id, joined_at, status FROM class_members
`).all().map((row) => ({
  classId: row.class_id,
  userId: row.user_id,
  joinedAt: row.joined_at,
  status: row.status
}));

const assignments = db.prepare(`
  SELECT id, class_id, title, description, due_at, max_score, published,
    created_by, created_at, updated_at
  FROM assignments ORDER BY due_at ASC, created_at ASC
`).all().map((row) => ({
  id: row.id,
  classId: row.class_id,
  title: row.title,
  description: row.description || "",
  dueAt: row.due_at || null,
  maxScore: Number(row.max_score),
  published: Number(row.published) === 1,
  createdBy: row.created_by || null,
  createdAt: row.created_at,
  updatedAt: row.updated_at || null
}));

const submissions = db.prepare(`
  SELECT id, assignment_id, user_id, submitted_at, status, is_late, score,
    feedback, graded_at, graded_by
  FROM submissions ORDER BY submitted_at ASC
`).all().map((row) => ({
  id: row.id,
  assignmentId: row.assignment_id,
  userId: row.user_id,
  submittedAt: row.submitted_at,
  status: row.status,
  late: Number(row.is_late) === 1,
  score: row.score == null ? null : Number(row.score),
  feedback: row.feedback || "",
  gradedAt: row.graded_at || null,
  gradedBy: row.graded_by || null
}));

const feedback = db.prepare(`
  SELECT id, class_id, user_id, author_id, note, created_at
  FROM student_feedback ORDER BY created_at DESC
`).all().map((row) => ({
  id: row.id,
  classId: row.class_id,
  userId: row.user_id,
  authorId: row.author_id || null,
  note: row.note,
  createdAt: row.created_at
}));

const snapshot = {
  version: 1,
  exportedAt: new Date().toISOString(),
  users,
  classes,
  members,
  assignments,
  submissions,
  feedback
};

const output = "/* Tự sinh bởi scripts/export-static-db.js - không sửa tay. */\n" +
  "window.AGRI_STATIC_DB = " + JSON.stringify(snapshot) + ";\n";

fs.mkdirSync(path.dirname(OUT_PATH), { recursive: true });
fs.writeFileSync(OUT_PATH, output, "utf8");
db.close();

console.log("Đã xuất", OUT_PATH);
console.log("users=%d classes=%d members=%d assignments=%d submissions=%d feedback=%d",
  users.length, classes.length, members.length, assignments.length, submissions.length, feedback.length);
