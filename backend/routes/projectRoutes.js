import express from 'express';
import { protect } from '../middleware/authMiddleware.js';
import { createProject, getProjects } from '../controllers/ProjectController.js';

const router = express.Router();

router.post('/', protect, createProject);

// Route GET /api/projects pour recuperer les projets
router.get('/', protect, getProjects);

export default router;
