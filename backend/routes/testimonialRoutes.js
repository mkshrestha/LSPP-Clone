import express from 'express';
import {
  getTestimonials,
  getTestimonialById,
  createTestimonial,
  updateTestimonial,
  deleteTestimonial,
} from '../controllers/testimonialController.js';
import protect from '../middleware/auth.js';
import upload from '../middleware/upload.js';

const router = express.Router();

router.get('/', getTestimonials);
router.get('/:id', getTestimonialById);

router.post('/', protect, upload.single('avatar'), createTestimonial);
router.put('/:id', protect, upload.single('avatar'), updateTestimonial);
router.delete('/:id', protect, deleteTestimonial);

export default router;
