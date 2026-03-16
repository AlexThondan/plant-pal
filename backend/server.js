require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

// Import routes
const authRoutes = require('./routes/auth');
const plantRoutes = require('./routes/plants');
const careLogRoutes = require('./routes/carelogs');
const aiRoutes = require('./routes/ai');
const notificationRoutes = require('./routes/notifications');

// Cron jobs
require('./services/cronJobs');

const app = express();
app.use(cors());
app.use(express.json());

// Routes
app.use('/auth', authRoutes);
app.use('/plants', plantRoutes);
app.use('/carelog', careLogRoutes);
app.use('/ai', aiRoutes);
app.use('/notifications', notificationRoutes);

const PORT = process.env.PORT || 5000;

mongoose.connect(process.env.MONGODB_URI)
.then(() => {
  console.log('Connected to MongoDB');
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
})
.catch((err) => console.error('MongoDB connection error:', err));
