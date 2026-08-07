import express from 'express';
import {
  getMentors,
  getMentorById,
  createMentor,
  updateMentor,
  deleteMentor,
} from '../controllers/mentorController.js';
import protect from '../middleware/auth.js';
import upload from '../middleware/upload.js';

const router = express.Router();

router.get('/', getMentors);
router.get('/:id', getMentorById);

router.post('/', protect, upload.single('photo'), createMentor);
router.put('/:id', protect, upload.single('photo'), updateMentor);
router.delete('/:id', protect, deleteMentor);

export default router;
