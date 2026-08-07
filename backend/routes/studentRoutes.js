import express from 'express';
import {
  getStudents,
  getStudentById,
  createStudent,
  updateStudent,
  deleteStudent,
} from '../controllers/studentController.js';
import protect from '../middleware/auth.js';
import upload from '../middleware/upload.js';

const router = express.Router();

router.get('/', getStudents);
router.get('/:id', getStudentById);

router.post('/', protect, upload.single('photo'), createStudent);
router.put('/:id', protect, upload.single('photo'), updateStudent);
router.delete('/:id', protect, deleteStudent);

export default router;
