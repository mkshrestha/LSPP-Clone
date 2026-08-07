import express from 'express';
import {
  getHighlights,
  getHighlightById,
  createHighlight,
  updateHighlight,
  deleteHighlight,
} from '../controllers/highlightController.js';
import protect from '../middleware/auth.js';
import upload from '../middleware/upload.js';

const router = express.Router();

router.get('/', getHighlights);
router.get('/:id', getHighlightById);

router.post('/', protect, upload.single('src'), createHighlight);
router.put('/:id', protect, upload.single('src'), updateHighlight);
router.delete('/:id', protect, deleteHighlight);

export default router;
