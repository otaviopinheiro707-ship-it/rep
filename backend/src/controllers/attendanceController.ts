import { Request, Response } from 'express';
import { db } from '../database/init';
import { v4 as uuidv4 } from 'uuid';
import { Attendance, AttendanceSummary } from '../models/types';

export const createAttendance = (req: Request, res: Response) => {
  const { student_id, class_id, date, status, notes } = req.body;

  if (!student_id || !class_id || !date || !status) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  const id = uuidv4();
  const query = `
    INSERT INTO attendance (id, student_id, class_id, date, status, notes)
    VALUES (?, ?, ?, ?, ?, ?)
  `;

  db.run(query, [id, student_id, class_id, date, status, notes || null], function (err) {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.status(201).json({ id, student_id, class_id, date, status, notes });
  });
};

export const getAttendanceByClass = (req: Request, res: Response) => {
  const { classId } = req.params;
  const { date } = req.query;

  let query = `
    SELECT a.*, s.name as student_name
    FROM attendance a
    JOIN students s ON a.student_id = s.id
    WHERE a.class_id = ?
  `;
  const params: any[] = [classId];

  if (date) {
    query += ` AND a.date = ?`;
    params.push(date);
  }

  query += ` ORDER BY a.date DESC, s.name ASC`;

  db.all(query, params, (err, rows: Attendance[]) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json(rows);
  });
};

export const getAttendanceByStudent = (req: Request, res: Response) => {
  const { studentId } = req.params;
  const { startDate, endDate } = req.query;

  let query = `
    SELECT a.*, s.name as student_name
    FROM attendance a
    JOIN students s ON a.student_id = s.id
    WHERE a.student_id = ?
  `;
  const params: any[] = [studentId];

  if (startDate) {
    query += ` AND a.date >= ?`;
    params.push(startDate);
  }

  if (endDate) {
    query += ` AND a.date <= ?`;
    params.push(endDate);
  }

  query += ` ORDER BY a.date DESC`;

  db.all(query, params, (err, rows: Attendance[]) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json(rows);
  });
};

export const updateAttendance = (req: Request, res: Response) => {
  const { id } = req.params;
  const { status, notes } = req.body;

  if (!status) {
    return res.status(400).json({ error: 'Status is required' });
  }

  const query = `
    UPDATE attendance
    SET status = ?, notes = ?
    WHERE id = ?
  `;

  db.run(query, [status, notes || null, id], function (err) {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    if (this.changes === 0) {
      return res.status(404).json({ error: 'Attendance record not found' });
    }
    res.json({ id, status, notes });
  });
};

export const deleteAttendance = (req: Request, res: Response) => {
  const { id } = req.params;

  const query = `DELETE FROM attendance WHERE id = ?`;

  db.run(query, [id], function (err) {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    if (this.changes === 0) {
      return res.status(404).json({ error: 'Attendance record not found' });
    }
    res.status(204).send();
  });
};

export const getAttendanceSummary = (req: Request, res: Response) => {
  const { classId } = req.params;
  const { startDate, endDate } = req.query;

  let query = `
    SELECT
      s.id as student_id,
      s.name as student_name,
      COUNT(a.id) as total_days,
      SUM(CASE WHEN a.status = 'present' THEN 1 ELSE 0 END) as present_days,
      SUM(CASE WHEN a.status = 'absent' THEN 1 ELSE 0 END) as absent_days,
      SUM(CASE WHEN a.status = 'justified_absence' THEN 1 ELSE 0 END) as justified_absences,
      ROUND(SUM(CASE WHEN a.status = 'present' THEN 1 ELSE 0 END) * 100.0 /
            COUNT(a.id), 2) as attendance_percentage
    FROM students s
    LEFT JOIN attendance a ON s.id = a.student_id
    WHERE s.class_id = ?
  `;
  const params: any[] = [classId];

  if (startDate) {
    query += ` AND (a.date >= ? OR a.date IS NULL)`;
    params.push(startDate);
  }

  if (endDate) {
    query += ` AND (a.date <= ? OR a.date IS NULL)`;
    params.push(endDate);
  }

  query += ` GROUP BY s.id, s.name ORDER BY s.name`;

  db.all(query, params, (err, rows: AttendanceSummary[]) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json(rows);
  });
};

export const markMultipleAttendance = (req: Request, res: Response) => {
  const { classId, date, attendance_list } = req.body;

  if (!classId || !date || !Array.isArray(attendance_list)) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  const stmt = db.prepare(`
    INSERT OR REPLACE INTO attendance (id, student_id, class_id, date, status, notes)
    VALUES (?, ?, ?, ?, ?, ?)
  `);

  db.serialize(() => {
    db.run('BEGIN TRANSACTION');

    attendance_list.forEach((item: any) => {
      const id = uuidv4();
      stmt.run([id, item.student_id, classId, date, item.status, item.notes || null]);
    });

    stmt.finalize((err) => {
      if (err) {
        db.run('ROLLBACK');
        return res.status(500).json({ error: err.message });
      }
      db.run('COMMIT', (err) => {
        if (err) {
          return res.status(500).json({ error: err.message });
        }
        res.status(201).json({ message: 'Attendance marked successfully' });
      });
    });
  });
};
