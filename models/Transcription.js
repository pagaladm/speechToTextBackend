const mongoose = require('mongoose');

const transcriptionSchema = new mongoose.Schema({
  filename: {
    type: String,
    required: true
  },
  originalName: {
    type: String,
    required: true
  },
  filePath: {
    type: String,
    required: true
  },
  transcription: {
    type: String,
    required: false
  },
  confidence: {
    type: Number,
    default: 0
  },
  language: {
    type: String,
    default: 'en-US'
  },
  duration: {
    type: Number,
    default: 0
  },
  fileSize: {
    type: Number,
    required: true
  },
  status: {
    type: String,
    enum: ['processing', 'completed', 'failed'],
    default: 'processing'
  },
  error: {
    type: String,
    default: null
  }
}, {
  timestamps: true
});

// Index for better query performance
transcriptionSchema.index({ createdAt: -1 });
transcriptionSchema.index({ status: 1 });

module.exports = mongoose.model('Transcription', transcriptionSchema);
