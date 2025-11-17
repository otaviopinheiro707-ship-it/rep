import { Request, Response } from 'express';
import { db } from '../database/init';
import { v4 as uuidv4 } from 'uuid';
import { Grade, GradeSummary } from '../models/types';

export const createGrade = (req: Request, res: Response) => {
  const { student_id, subject_id, grade, assignment_name, assignment_date, weight } = req.body;

  if (!student_id || !subject_id || grade === undefined || !assignment_name || !assignment_date) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  const id = uuidv4();
  const query = `
    INSERT INTO grades (id, student_id, subject_id, grade, assignment_name, assignment_date, weight)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `;

  db.run(
    query,
    [id, student_id, subject_id, grade, assignment_name, assignment_date, weight || 1.0],
    function (err) {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      res.status(201).json({
        id,
        student_id,
        subject_id,
        grade,
        assignment_name,
        assignment_date,
        weight: weight || 1.0,
      });
    }
  );
};

export const getGradesByStudent = (req: Request, res: Response) => {
  const { studentId } = req.params;
  const { subjectId } = req.query;

  let query = `
    SELECT g.*, subj.name as subject_name
    FROM grades g
    JOIN subjects subj ON g.subject_id = subj.id
    WHERE g.student_id = ?
  `;
  const params: any[] = [studentId];

  if (subjectId) {
    query += ` AND g.subject_id = ?`;
    params.push(subjectId);
  }

  query += ` ORDER BY g.assignment_date DESC`;

  db.all(query, params, (err, rows: Grade[]) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json(rows);
  });
};

export const getGradesByClass = (req: Request, res: Response) => {
  const { classId } = req.params;
  const { subjectId } = req.query;

  let query = `
    SELECT g.*, subj.name as subject_name, s.name as student_name
    FROM grades g
    JOIN subjects subj ON g.subject_id = subj.id
    JOIN students s ON g.student_id = s.id
    WHERE subj.class_id = ?
  `;
  const params: any[] = [classId];

  if (subjectId) {
    query += ` AND g.subject_id = ?`;
    params.push(subjectId);
  }

  query += ` ORDER BY g.assignment_date DESC, s.name ASC`;

  db.all(query, params, (err, rows) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json(rows);
  });
};

export const updateGrade = (req: Request, res: Response) => {
  const { id } = req.params;
  const { grade, assignment_name, assignment_date, weight } = req.body;

  if (grade === undefined) {
    return res.status(400).json({ error: 'Grade is required' });
  }

  const query = `
    UPDATE grades
    SET grade = ?, assignment_name = ?, assignment_date = ?, weight = ?
    WHERE id = ?
  `;

  db.run(
    query,
    [grade, assignment_name || null, assignment_date || null, weight || 1.0, id],
    function (err) {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      if (this.changes === 0) {
        return res.status(404).json({ error: 'Grade record not found' });
      }
      res.json({ id, grade, assignment_name, assignment_date, weight: weight || 1.0 });
    }
  );
};

export const deleteGrade = (req: Request, res: Response) => {
  const { id } = req.params;

  const query = `DELETE FROM grades WHERE id = ?`;

  db.run(query, [id], function (err) {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    if (this.changes === 0) {
      return res.status(404).json({ error: 'Grade record not found' });
    }
    res.status(204).send();
  });
};

export const getGradeSummary = (req: Request, res: Response) => {
  const { classId } = req.params;

  const query = `
    SELECT
      s.id as student_id,
      s.name as student_name,
      subj.id as subject_id,
      subj.name as subject_name,
      GROUP_CONCAT(g.grade) as grades,
      ROUND(AVG(g.grade), 2) as average,
      ROUND(AVG(g.grade), 2) as final_grade
    FROM students s
    JOIN subjects subj ON s.class_id = subj.class_id
    LEFT JOIN grades g ON s.id = g.student_id AND subj.id = g.subject_id
    WHERE s.class_id = ?
    GROUP BY s.id, subj.id
    ORDER BY s.name ASC, subj.name ASC
  `;

  db.all(query, [classId], (err, rows: any[]) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }

    const formattedRows = rows.map((row) => ({
      student_id: row.student_id,
      student_name: row.student_name,
      subject_id: row.subject_id,
      subject_name: row.subject_name,
      grades: row.grades ? row.grades.split(',').map(Number) : [],
      average: row.average || 0,
      final_grade: row.final_grade || 0,
    }));

    res.json(formattedRows);
  });
};

export const getStudentFinalGrades = (req: Request, res: Response) => {
  const { studentId } = req.params;

  const query = `
    SELECT
      s.id as student_id,
      s.name as student_name,
      subj.id as subject_id,
      subj.name as subject_name,
      ROUND(AVG(g.grade), 2) as final_grade,
      COUNT(g.id) as total_grades
    FROM students s
    JOIN subjects subj ON s.class_id = subj.class_id
    LEFT JOIN grades g ON s.id = g.student_id AND subj.id = g.subject_id
    WHERE s.id = ?
    GROUP BY subj.id
    ORDER BY subj.name ASC
  `;

  db.all(query, [studentId], (err, rows: any[]) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json(rows);
  });
};
