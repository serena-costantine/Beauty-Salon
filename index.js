const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
dotenv.config();

const appointmentRoutes = require('./routes/appointments');
const authRoutes = require('./routes/auth');
const slotRoutes = require('./routes/slots');
const profileRoutes = require('./routes/profile');

const app = express();

app.use(cors());
app.use(express.json());

// Corrected mount points
app.use('/api/appointments', appointmentRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/slots', slotRoutes);
app.use('/api/profile', profileRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
