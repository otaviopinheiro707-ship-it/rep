import { Request, Response } from 'express';
import { db } from '../database/init';
import { v4 as uuidv4 } from 'uuid';
import { Subject } from '../models/types';

export const createSubject = (req: Request, res: Response) => {
  const { class_id, name, teacher_id } = req.body;

  if (!class_id || !name) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  const id = uuidv4();
  const query = `
    INSERT INTO subjects (id, class_id, name, teacher_id)
    VALUES (?, ?, ?, ?)
  `;

  db.run(
    query,
    [id, class_id, name, teacher_id || null],
    function (err) {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      res.status(201).json({
        id,
        class_id,
        name,
        teacher_id,
      });
    }
  );
};

export const getSubjectsByClass = (req: Request, res: Response) => {
  const { classId } = req.params;

  const query = `
    SELECT * FROM subjects WHERE class_id = ? ORDER BY name ASC
  `;

  db.all(query, [classId], (err, rows: Subject[]) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json(rows);
  });
};

export const getSubject = (req: Request, res: Response) => {
  const { subjectId } = req.params;

  const query = `SELECT * FROM subjects WHERE id = ?`;

  db.get(query, [subjectId], (err, row: Subject) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    if (!row) {
      return res.status(404).json({ error: 'Subject not found' });
    }
    res.json(row);
  });
};

export const updateSubject = (req: Request, res: Response) => {
  const { subjectId } = req.params;
  const { name, teacher_id } = req.body;

  const query = `
    UPDATE subjects
    SET name = ?, teacher_id = ?
    WHERE id = ?
  `;

  db.run(
    query,
    [name || null, teacher_id || null, subjectId],
    function (err) {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      if (this.changes === 0) {
        return res.status(404).json({ error: 'Subject not found' });
      }
      res.json({ id: subjectId, name, teacher_id });
    }
  );
};

export const deleteSubject = (req: Request, res: Response) => {
  const { subjectId } = req.params;

  const query = `DELETE FROM subjects WHERE id = ?`;

  db.run(query, [subjectId], function (err) {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    if (this.changes === 0) {
      return res.status(404).json({ error: 'Subject not found' });
    }
    res.status(204).send();
  });
};
