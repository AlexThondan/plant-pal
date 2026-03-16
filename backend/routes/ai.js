const express = require('express');
const multer = require('multer');
const authMiddleware = require('../middlewares/authMiddleware');
const axios = require('axios');

const router = express.Router();

// Setup multer for memory storage
const upload = multer({ storage: multer.memoryStorage() });

router.post('/identifyPlant', authMiddleware, upload.single('image'), async (req, res) => {
  try {
    // Mocking an AI identification process
    // In a real app, you would send `req.file.buffer` to a Plant ID API (e.g., Plant.id)
    console.log('Identifying plant...');
    
    // Mock response
    const mockResponse = {
      species: 'Monstera Deliciosa',
      careInstructions: 'Keep soil slightly moist, wipe leaves with damp cloth periodically.',
      waterNeeds: 'Every 1-2 weeks, allowing soil to dry out between waterings.',
      sunlightRequirements: 'Bright, indirect sunlight.'
    };

    setTimeout(() => {
      res.json(mockResponse);
    }, 1500);

  } catch (error) {
    res.status(500).json({ message: 'Error identifying plant', error });
  }
});

router.post('/detectDisease', authMiddleware, upload.single('image'), async (req, res) => {
  try {
    // Mock disease detection process
    console.log('Detecting disease...');
    
    // Mock response
    const mockResponse = {
      disease: 'Yellow Leaves (Chlorosis)',
      treatment: 'Adjust watering schedule. Allow top soil to dry. Check for root rot if soil remains soggy. Move to a spot with brighter indirect light.'
    };

    setTimeout(() => {
      res.json(mockResponse);
    }, 1500);

  } catch (error) {
    res.status(500).json({ message: 'Error detecting disease', error });
  }
});

module.exports = router;
