const express = require('express');
const router = express.Router();
const {
  sendMessage,
  getAllMessages,
  getMessage,
  deleteMessage,
  getStats
} = require('../controllers/contactController');

// Public routes
router.post('/send', sendMessage);

// Admin routes (in production, add authentication middleware)
router.get('/admin/all', getAllMessages);
router.get('/admin/:id', getMessage);
router.delete('/admin/:id', deleteMessage);
router.get('/admin/stats/overview', getStats);

module.exports = router;
