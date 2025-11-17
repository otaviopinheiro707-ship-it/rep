import { Router } from 'express';
import {
  createStudent,
  getStudentsByClass,
  getStudent,
  updateStudent,
  deleteStudent,
  bulkImportStudents,
} from '../controllers/studentsController';

const router = Router();

// Create student
router.post('/', createStudent);

// Get students by class
router.get('/class/:classId', getStudentsByClass);

// Bulk import students
router.post('/import', bulkImportStudents);

// Get student
router.get('/:studentId', getStudent);

// Update student
router.put('/:studentId', updateStudent);

// Delete student
router.delete('/:studentId', deleteStudent);

export default router;
