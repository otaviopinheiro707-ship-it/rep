import sqlite3 from 'sqlite3';
import path from 'path';

const dbPath = path.join(__dirname, '../../data.db');
export const db = new sqlite3.Database(dbPath);

export function initializeDatabase(): Promise<void> {
  return new Promise((resolve, reject) => {
    db.serialize(() => {
      // Tabela de Escolas
      db.run(`
        CREATE TABLE IF NOT EXISTS schools (
          id TEXT PRIMARY KEY,
          name TEXT NOT NULL,
          email TEXT NOT NULL UNIQUE,
          phone TEXT,
          address TEXT,
          city TEXT,
          state TEXT,
          created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        )
      `);

      // Tabela de Turmas
      db.run(`
        CREATE TABLE IF NOT EXISTS classes (
          id TEXT PRIMARY KEY,
          school_id TEXT NOT NULL,
          name TEXT NOT NULL,
          grade TEXT NOT NULL,
          teacher_id TEXT,
          academic_year INTEGER,
          created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
          FOREIGN KEY (school_id) REFERENCES schools(id)
        )
      `);

      // Tabela de Alunos
      db.run(`
        CREATE TABLE IF NOT EXISTS students (
          id TEXT PRIMARY KEY,
          class_id TEXT NOT NULL,
          name TEXT NOT NULL,
          email TEXT UNIQUE,
          registration_number TEXT UNIQUE,
          date_of_birth TEXT,
          parent_name TEXT,
          parent_phone TEXT,
          created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
          FOREIGN KEY (class_id) REFERENCES classes(id)
        )
      `);

      // Tabela de Presenças
      db.run(`
        CREATE TABLE IF NOT EXISTS attendance (
          id TEXT PRIMARY KEY,
          student_id TEXT NOT NULL,
          class_id TEXT NOT NULL,
          date TEXT NOT NULL,
          status TEXT CHECK(status IN ('present', 'absent', 'justified_absence')) DEFAULT 'present',
          notes TEXT,
          created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
          FOREIGN KEY (student_id) REFERENCES students(id),
          FOREIGN KEY (class_id) REFERENCES classes(id),
          UNIQUE(student_id, class_id, date)
        )
      `);

      // Tabela de Disciplinas
      db.run(`
        CREATE TABLE IF NOT EXISTS subjects (
          id TEXT PRIMARY KEY,
          class_id TEXT NOT NULL,
          name TEXT NOT NULL,
          teacher_id TEXT,
          created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
          FOREIGN KEY (class_id) REFERENCES classes(id)
        )
      `);

      // Tabela de Notas
      db.run(`
        CREATE TABLE IF NOT EXISTS grades (
          id TEXT PRIMARY KEY,
          student_id TEXT NOT NULL,
          subject_id TEXT NOT NULL,
          grade REAL,
          assignment_name TEXT,
          assignment_date TEXT,
          weight REAL DEFAULT 1.0,
          created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
          FOREIGN KEY (student_id) REFERENCES students(id),
          FOREIGN KEY (subject_id) REFERENCES subjects(id)
        )
      `);

      // Tabela de Usuários
      db.run(`
        CREATE TABLE IF NOT EXISTS users (
          id TEXT PRIMARY KEY,
          school_id TEXT NOT NULL,
          name TEXT NOT NULL,
          email TEXT NOT NULL UNIQUE,
          password TEXT NOT NULL,
          role TEXT CHECK(role IN ('admin', 'teacher', 'student', 'parent')) DEFAULT 'teacher',
          created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
          FOREIGN KEY (school_id) REFERENCES schools(id)
        )
      `);

      // Tabelas do Slack Hub
      db.run(`
        CREATE TABLE IF NOT EXISTS slack_workspace (
          id TEXT PRIMARY KEY,
          team_id TEXT UNIQUE NOT NULL,
          team_name TEXT NOT NULL,
          bot_token TEXT NOT NULL,
          bot_user_id TEXT DEFAULT '',
          created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        )
      `);

      db.run(`
        CREATE TABLE IF NOT EXISTS slack_message_queue (
          id TEXT PRIMARY KEY,
          workspace_id TEXT NOT NULL,
          channel_id TEXT NOT NULL,
          channel_name TEXT DEFAULT '',
          thread_ts TEXT,
          user_id TEXT NOT NULL,
          user_name TEXT DEFAULT '',
          original_message TEXT NOT NULL,
          suggested_reply TEXT DEFAULT '',
          edited_reply TEXT,
          status TEXT CHECK(status IN ('pending','approved','rejected','sent')) DEFAULT 'pending',
          created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
          updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
        )
      `);

      db.run(`
        CREATE TABLE IF NOT EXISTS slack_broadcast_lists (
          id TEXT PRIMARY KEY,
          workspace_id TEXT NOT NULL,
          name TEXT NOT NULL,
          channel_ids TEXT NOT NULL DEFAULT '[]',
          created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        )
      `, (err) => {
        if (err) reject(err);
        else resolve();
      });
    });
  });
}
