import { Request, Response } from 'express';
import { db } from '../database/init';
import { v4 as uuidv4 } from 'uuid';
import { School } from '../models/types';

export const createSchool = (req: Request, res: Response) => {
  const { name, email, phone, address, city, state } = req.body;

  if (!name || !email) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  const id = uuidv4();
  const query = `
    INSERT INTO schools (id, name, email, phone, address, city, state)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `;

  db.run(
    query,
    [id, name, email, phone || null, address || null, city || null, state || null],
    function (err) {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      res.status(201).json({
        id,
        name,
        email,
        phone,
        address,
        city,
        state,
      });
    }
  );
};

export const getSchools = (req: Request, res: Response) => {
  const query = `SELECT * FROM schools ORDER BY name ASC`;

  db.all(query, (err, rows: School[]) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json(rows);
  });
};

export const getSchool = (req: Request, res: Response) => {
  const { schoolId } = req.params;

  const query = `
    SELECT s.*, COUNT(DISTINCT c.id) as class_count
    FROM schools s
    LEFT JOIN classes c ON s.id = c.school_id
    WHERE s.id = ?
    GROUP BY s.id
  `;

  db.get(query, [schoolId], (err, row: any) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    if (!row) {
      return res.status(404).json({ error: 'School not found' });
    }
    res.json(row);
  });
};

export const updateSchool = (req: Request, res: Response) => {
  const { schoolId } = req.params;
  const { name, email, phone, address, city, state } = req.body;

  const query = `
    UPDATE schools
    SET name = ?, email = ?, phone = ?, address = ?, city = ?, state = ?
    WHERE id = ?
  `;

  db.run(
    query,
    [
      name || null,
      email || null,
      phone || null,
      address || null,
      city || null,
      state || null,
      schoolId,
    ],
    function (err) {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      if (this.changes === 0) {
        return res.status(404).json({ error: 'School not found' });
      }
      res.json({ id: schoolId, name, email, phone, address, city, state });
    }
  );
};

export const deleteSchool = (req: Request, res: Response) => {
  const { schoolId } = req.params;

  const query = `DELETE FROM schools WHERE id = ?`;

  db.run(query, [schoolId], function (err) {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    if (this.changes === 0) {
      return res.status(404).json({ error: 'School not found' });
    }
    res.status(204).send();
  });
};
