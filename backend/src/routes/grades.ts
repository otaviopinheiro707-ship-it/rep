import { Router } from 'express';
import {
  createGrade,
  getGradesByStudent,
  getGradesByClass,
  updateGrade,
  deleteGrade,
  getGradeSummary,
  getStudentFinalGrades,
} from '../controllers/gradesController';

const router = Router();

// Create grade
router.post('/', createGrade);

// Get grades by student
router.get('/student/:studentId', getGradesByStudent);

// Get grades by class
router.get('/class/:classId', getGradesByClass);

// Get grade summary for class
router.get('/summary/:classId', getGradeSummary);

// Get student final grades
router.get('/final/:studentId', getStudentFinalGrades);

// Update grade
router.put('/:id', updateGrade);

// Delete grade
router.delete('/:id', deleteGrade);

export default router;
