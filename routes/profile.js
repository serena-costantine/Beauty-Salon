const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/authMiddleware');
const profileController = require('../controllers/profileController');

router.use(authMiddleware); // Protect all profile routes

router.get('/', profileController.getProfile);
router.put('/', profileController.updateProfile);

module.exports = router;
