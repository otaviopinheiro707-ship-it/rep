import { Request, Response } from 'express';
import { db } from '../database/init';
import { v4 as uuidv4 } from 'uuid';
import { Class } from '../models/types';

export const createClass = (req: Request, res: Response) => {
  const { school_id, name, grade, teacher_id, academic_year } = req.body;

  if (!school_id || !name || !grade) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  const id = uuidv4();
  const query = `
    INSERT INTO classes (id, school_id, name, grade, teacher_id, academic_year)
    VALUES (?, ?, ?, ?, ?, ?)
  `;

  db.run(
    query,
    [id, school_id, name, grade, teacher_id || null, academic_year || new Date().getFullYear()],
    function (err) {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      res.status(201).json({
        id,
        school_id,
        name,
        grade,
        teacher_id,
        academic_year: academic_year || new Date().getFullYear(),
      });
    }
  );
};

export const getClassesBySchool = (req: Request, res: Response) => {
  const { schoolId } = req.params;

  const query = `
    SELECT * FROM classes WHERE school_id = ? ORDER BY name ASC
  `;

  db.all(query, [schoolId], (err, rows: Class[]) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json(rows);
  });
};

export const getClass = (req: Request, res: Response) => {
  const { classId } = req.params;

  const query = `
    SELECT c.*, COUNT(s.id) as student_count
    FROM classes c
    LEFT JOIN students s ON c.id = s.class_id
    WHERE c.id = ?
    GROUP BY c.id
  `;

  db.get(query, [classId], (err, row: any) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    if (!row) {
      return res.status(404).json({ error: 'Class not found' });
    }
    res.json(row);
  });
};

export const updateClass = (req: Request, res: Response) => {
  const { classId } = req.params;
  const { name, grade, teacher_id, academic_year } = req.body;

  const query = `
    UPDATE classes
    SET name = ?, grade = ?, teacher_id = ?, academic_year = ?
    WHERE id = ?
  `;

  db.run(
    query,
    [name || null, grade || null, teacher_id || null, academic_year || null, classId],
    function (err) {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      if (this.changes === 0) {
        return res.status(404).json({ error: 'Class not found' });
      }
      res.json({ id: classId, name, grade, teacher_id, academic_year });
    }
  );
};

export const deleteClass = (req: Request, res: Response) => {
  const { classId } = req.params;

  const query = `DELETE FROM classes WHERE id = ?`;

  db.run(query, [classId], function (err) {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    if (this.changes === 0) {
      return res.status(404).json({ error: 'Class not found' });
    }
    res.status(204).send();
  });
};
