const express = require('express');
const Notification = require('../models/Notification');
const authMiddleware = require('../middlewares/authMiddleware');

const router = express.Router();

router.post('/scheduleReminder', authMiddleware, async (req, res) => {
  try {
    const { plantId, type, scheduledTime } = req.body;
    
    const notification = new Notification({
      userId: req.user.id,
      plantId,
      type,
      scheduledTime
    });

    await notification.save();
    res.status(201).json(notification);
  } catch (error) {
    res.status(500).json({ message: 'Error scheduling notification', error });
  }
});

module.exports = router;
