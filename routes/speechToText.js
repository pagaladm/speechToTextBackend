const express = require('express');
const mongoose = require('mongoose');
const router = express.Router();
const Transcription = require('../models/Transcription');
const speechToTextService = require('../services/speechToTextService');

// Process audio file and convert to text
router.post('/', async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No audio file provided' });
    }

    const { language = 'en-US' } = req.body;

    // Create transcription record in database
    const transcription = new Transcription({
      filename: req.file.filename,
      originalName: req.file.originalname,
      filePath: req.file.path,
      fileSize: req.file.size,
      language: language,
      status: 'processing'
    });

    await transcription.save();

    console.log('Created transcription ID:', transcription._id);

    // Process the audio file asynchronously
    processAudioFile(transcription._id, req.file.path, language);

    res.json({
      message: 'Audio file uploaded successfully',
      transcriptionId: transcription._id,
      status: 'processing'
    });

  } catch (error) {
    console.error('Error processing audio file:', error);
    res.status(500).json({ error: 'Failed to process audio file' });
  }
});

// Get transcription status
router.get('/status/:id', async (req, res) => {
  const { id } = req.params;

  // Validate ObjectId
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ error: 'Invalid transcription ID' });
  }

  console.log('Getting transcription status for ID:', id);

  try {
    const transcription = await Transcription.findById(id);

    if (!transcription) {
      return res.status(404).json({ error: 'Transcription not found' });
    }

    res.json({
      id: transcription._id,
      status: transcription.status,
      transcription: transcription.transcription,
      confidence: transcription.confidence,
      error: transcription.error
    });
  } catch (error) {
    console.error('Error fetching transcription status:', error);
    res.status(500).json({ error: 'Failed to fetch transcription status' });
  }
});

// Process audio file function
async function processAudioFile(transcriptionId, filePath, language) {
  if (!mongoose.Types.ObjectId.isValid(transcriptionId)) {
    console.error('Invalid transcriptionId in processAudioFile:', transcriptionId);
    return;
  }

  try {
    // Update status to processing
    await Transcription.findByIdAndUpdate(transcriptionId, { status: 'processing' });

    // Convert speech to text
    const result = await speechToTextService.convertSpeechToText(filePath, language);

    // Update transcription with results
    await Transcription.findByIdAndUpdate(transcriptionId, {
      transcription: result.text,
      confidence: result.confidence,
      duration: result.duration,
      status: 'completed'
    });

    console.log(`Transcription completed for ID: ${transcriptionId}`);

  } catch (error) {
    console.error(`Error processing transcription ${transcriptionId}:`, error);

    // Update transcription with error
    await Transcription.findByIdAndUpdate(transcriptionId, {
      status: 'failed',
      error: error.message
    });
  }
}

module.exports = router;
