const express = require('express');
const Plant = require('../models/Plant');
const authMiddleware = require('../middlewares/authMiddleware');

const router = express.Router();

router.post('/', authMiddleware, async (req, res) => {
  try {
    const newPlant = new Plant({
      ...req.body,
      userId: req.user.id
    });
    const savedPlant = await newPlant.save();
    res.status(201).json(savedPlant);
  } catch (error) {
    res.status(500).json({ message: 'Error adding plant', error });
  }
});

router.get('/', authMiddleware, async (req, res) => {
  try {
    const plants = await Plant.find({ userId: req.user.id });
    res.json(plants);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching plants', error });
  }
});

router.put('/:id', authMiddleware, async (req, res) => {
  try {
    const updatedPlant = await Plant.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updatedPlant);
  } catch (error) {
    res.status(500).json({ message: 'Error updating plant', error });
  }
});

router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    await Plant.findByIdAndDelete(req.params.id);
    res.json({ message: 'Plant deleted' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting plant', error });
  }
});

module.exports = router;
