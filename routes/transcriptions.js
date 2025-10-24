const express = require('express');
const mongoose = require('mongoose');
const fs = require('fs');
const router = express.Router();
const Transcription = require('../models/Transcription');

// Helper: validate MongoDB ID
const isValidId = (id) => mongoose.Types.ObjectId.isValid(id);

// Get all transcriptions (latest 50)
router.get('/', async (req, res) => {
  try {
    const transcriptions = await Transcription.find()
      .sort({ createdAt: -1 })
      .limit(50);
    res.json(transcriptions);
  } catch (error) {
    console.error('Error fetching transcriptions:', error);
    res.status(500).json({ error: 'Failed to fetch transcriptions' });
  }
});

// Get a specific transcription by ID
router.get('/:id', async (req, res) => {
  try {
    if (!isValidId(req.params.id))
      return res.status(400).json({ error: 'Invalid ID' });

    const transcription = await Transcription.findById(req.params.id);
    if (!transcription)
      return res.status(404).json({ error: 'Transcription not found' });

    res.json(transcription);
  } catch (error) {
    console.error('Error fetching transcription:', error);
    res.status(500).json({ error: 'Failed to fetch transcription' });
  }
});

// Delete a transcription
router.delete('/:id', async (req, res) => {
  try {
    if (!isValidId(req.params.id))
      return res.status(400).json({ error: 'Invalid ID' });

    const transcription = await Transcription.findById(req.params.id);
    if (!transcription)
      return res.status(404).json({ error: 'Transcription not found' });

    // Delete the file safely
    if (transcription.filePath && fs.existsSync(transcription.filePath)) {
      try {
        fs.unlinkSync(transcription.filePath);
      } catch (err) {
        console.warn('Failed to delete file:', err.message);
      }
    }

    await Transcription.findByIdAndDelete(req.params.id);
    res.json({ message: 'Transcription deleted successfully' });
  } catch (error) {
    console.error('Error deleting transcription:', error);
    res.status(500).json({ error: 'Failed to delete transcription' });
  }
});

// Update transcription status
router.patch('/:id/status', async (req, res) => {
  try {
    if (!isValidId(req.params.id))
      return res.status(400).json({ error: 'Invalid ID' });

    const { status, error } = req.body;

    const transcription = await Transcription.findByIdAndUpdate(
      req.params.id,
      { status, error },
      { new: true }
    );

    if (!transcription)
      return res.status(404).json({ error: 'Transcription not found' });

    res.json(transcription);
  } catch (error) {
    console.error('Error updating transcription status:', error);
    res.status(500).json({ error: 'Failed to update transcription status' });
  }
});

module.exports = router;
