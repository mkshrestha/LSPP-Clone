import express from 'express';
import {
  getResources,
  getResourceById,
  createResource,
  updateResource,
  deleteResource,
} from '../controllers/resourceController.js';
import protect from '../middleware/auth.js';
import upload from '../middleware/upload.js';

const router = express.Router();

router.get('/', getResources);
router.get('/:id', getResourceById);

router.post('/', protect, upload.single('image'), createResource);
router.put('/:id', protect, upload.single('image'), updateResource);
router.delete('/:id', protect, deleteResource);

export default router;
