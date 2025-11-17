import { Router } from 'express';
import {
  createSubject,
  getSubjectsByClass,
  getSubject,
  updateSubject,
  deleteSubject,
} from '../controllers/subjectsController';

const router = Router();

// Create subject
router.post('/', createSubject);

// Get subjects by class
router.get('/class/:classId', getSubjectsByClass);

// Get subject details
router.get('/:subjectId', getSubject);

// Update subject
router.put('/:subjectId', updateSubject);

// Delete subject
router.delete('/:subjectId', deleteSubject);

export default router;
