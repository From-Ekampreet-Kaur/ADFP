const express = require('express');
const { getPreferences, updatePreferences } = require('../controllers/authController');
const protect = require('../middleware/auth');

const router = express.Router();

router.get('/me/preferences', protect, getPreferences);
router.put('/me/preferences', protect, updatePreferences);

module.exports = router;
