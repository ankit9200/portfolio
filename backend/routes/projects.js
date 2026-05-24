const express = require('express');
const router = express.Router();
const {
  getAllProjects,
  getProject,
  createProject,
  updateProject,
  deleteProject
} = require('../controllers/projectController');

// Public routes
router.get('/', getAllProjects);
router.get('/:id', getProject);

// Admin routes (in production, add authentication middleware)
router.post('/admin/create', createProject);
router.put('/admin/:id', updateProject);
router.delete('/admin/:id', deleteProject);

module.exports = router;
