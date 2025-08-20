const express = require('express');
const router = express.Router();
const { verifyToken } = require('../middleware/authMiddleware');

// GET /api/users/me - Get current logged-in user
router.get('/me', verifyToken, (req, res) => {
  res.json(req.user);
});

module.exports = router;
