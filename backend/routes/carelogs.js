const express = require('express');
const CareLog = require('../models/CareLog');
const authMiddleware = require('../middlewares/authMiddleware');

const router = express.Router();

router.post('/', authMiddleware, async (req, res) => {
  try {
    const newLog = new CareLog(req.body);
    const savedLog = await newLog.save();
    res.status(201).json(savedLog);
  } catch (error) {
    res.status(500).json({ message: 'Error adding care log', error });
  }
});

router.get('/:plantId', authMiddleware, async (req, res) => {
  try {
    const logs = await CareLog.find({ plantId: req.params.plantId }).sort({ date: -1 });
    res.json(logs);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching care logs', error });
  }
});

module.exports = router;
