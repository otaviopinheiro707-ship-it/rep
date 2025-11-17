import { Router } from 'express';
import {
  createClass,
  getClassesBySchool,
  getClass,
  updateClass,
  deleteClass,
} from '../controllers/classesController';

const router = Router();

// Create class
router.post('/', createClass);

// Get classes by school
router.get('/school/:schoolId', getClassesBySchool);

// Get class details
router.get('/:classId', getClass);

// Update class
router.put('/:classId', updateClass);

// Delete class
router.delete('/:classId', deleteClass);

export default router;
