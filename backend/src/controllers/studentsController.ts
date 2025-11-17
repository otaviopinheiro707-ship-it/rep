import { Request, Response } from 'express';
import { db } from '../database/init';
import { v4 as uuidv4 } from 'uuid';
import { Student } from '../models/types';

export const createStudent = (req: Request, res: Response) => {
  const {
    class_id,
    name,
    email,
    registration_number,
    date_of_birth,
    parent_name,
    parent_phone,
  } = req.body;

  if (!class_id || !name || !registration_number) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  const id = uuidv4();
  const query = `
    INSERT INTO students (id, class_id, name, email, registration_number, date_of_birth, parent_name, parent_phone)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `;

  db.run(
    query,
    [
      id,
      class_id,
      name,
      email || null,
      registration_number,
      date_of_birth || null,
      parent_name || null,
      parent_phone || null,
    ],
    function (err) {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      res.status(201).json({
        id,
        class_id,
        name,
        email,
        registration_number,
        date_of_birth,
        parent_name,
        parent_phone,
      });
    }
  );
};

export const getStudentsByClass = (req: Request, res: Response) => {
  const { classId } = req.params;

  const query = `
    SELECT * FROM students WHERE class_id = ? ORDER BY name ASC
  `;

  db.all(query, [classId], (err, rows: Student[]) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json(rows);
  });
};

export const getStudent = (req: Request, res: Response) => {
  const { studentId } = req.params;

  const query = `SELECT * FROM students WHERE id = ?`;

  db.get(query, [studentId], (err, row: Student) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    if (!row) {
      return res.status(404).json({ error: 'Student not found' });
    }
    res.json(row);
  });
};

export const updateStudent = (req: Request, res: Response) => {
  const { studentId } = req.params;
  const {
    name,
    email,
    registration_number,
    date_of_birth,
    parent_name,
    parent_phone,
  } = req.body;

  const query = `
    UPDATE students
    SET name = ?, email = ?, registration_number = ?, date_of_birth = ?, parent_name = ?, parent_phone = ?
    WHERE id = ?
  `;

  db.run(
    query,
    [
      name || null,
      email || null,
      registration_number || null,
      date_of_birth || null,
      parent_name || null,
      parent_phone || null,
      studentId,
    ],
    function (err) {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      if (this.changes === 0) {
        return res.status(404).json({ error: 'Student not found' });
      }
      res.json({
        id: studentId,
        name,
        email,
        registration_number,
        date_of_birth,
        parent_name,
        parent_phone,
      });
    }
  );
};

export const deleteStudent = (req: Request, res: Response) => {
  const { studentId } = req.params;

  const query = `DELETE FROM students WHERE id = ?`;

  db.run(query, [studentId], function (err) {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    if (this.changes === 0) {
      return res.status(404).json({ error: 'Student not found' });
    }
    res.status(204).send();
  });
};

export const bulkImportStudents = (req: Request, res: Response) => {
  const { classId, students } = req.body;

  if (!classId || !Array.isArray(students)) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  const stmt = db.prepare(`
    INSERT INTO students (id, class_id, name, email, registration_number, date_of_birth, parent_name, parent_phone)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `);

  db.serialize(() => {
    db.run('BEGIN TRANSACTION');

    students.forEach((student: any) => {
      const id = uuidv4();
      stmt.run([
        id,
        classId,
        student.name,
        student.email || null,
        student.registration_number,
        student.date_of_birth || null,
        student.parent_name || null,
        student.parent_phone || null,
      ]);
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
        res.status(201).json({ message: 'Students imported successfully', count: students.length });
      });
    });
  });
};
