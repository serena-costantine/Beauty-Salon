const express = require('express');
const router = express.Router();
const appointmentController = require('../controllers/appointmentController');
const authMiddleware = require('../middleware/authMiddleware');

// Routes will be under /api/appointments
router.post('/', appointmentController.bookAppointment); // POST /api/appointments
router.get('/', authMiddleware, appointmentController.getAppointments); // GET /api/appointments

module.exports = router;
