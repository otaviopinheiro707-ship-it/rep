import { Router } from 'express';
import {
  createAttendance,
  getAttendanceByClass,
  getAttendanceByStudent,
  updateAttendance,
  deleteAttendance,
  getAttendanceSummary,
  markMultipleAttendance,
} from '../controllers/attendanceController';

const router = Router();

// Create attendance record
router.post('/', createAttendance);

// Get attendance by class
router.get('/class/:classId', getAttendanceByClass);

// Get attendance by student
router.get('/student/:studentId', getAttendanceByStudent);

// Get attendance summary for class
router.get('/summary/:classId', getAttendanceSummary);

// Mark multiple attendance records
router.post('/batch/mark', markMultipleAttendance);

// Update attendance record
router.put('/:id', updateAttendance);

// Delete attendance record
router.delete('/:id', deleteAttendance);

export default router;
