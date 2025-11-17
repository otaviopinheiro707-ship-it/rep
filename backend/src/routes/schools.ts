import { Router } from 'express';
import {
  createSchool,
  getSchools,
  getSchool,
  updateSchool,
  deleteSchool,
} from '../controllers/schoolsController';

const router = Router();

// Create school
router.post('/', createSchool);

// Get all schools
router.get('/', getSchools);

// Get school details
router.get('/:schoolId', getSchool);

// Update school
router.put('/:schoolId', updateSchool);

// Delete school
router.delete('/:schoolId', deleteSchool);

export default router;
