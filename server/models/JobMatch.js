const mongoose = require('mongoose');

/**
 * JobMatch Model Schema
 * Stores job matching results and skill gap analysis
 */
const jobMatchSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  resumeId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Resume',
    required: true
  },
  jobTitle: {
    type: String,
    default: ''
  },
  jobDescription: {
    type: String,
    required: true
  },
  matchScore: {
    type: Number,
    default: 0,
    min: 0,
    max: 100
  },
  matchedSkills: [{ type: String }],
  missingSkills: [{ type: String }],
  suggestions: [{ type: String }],
  keywordAnalysis: {
    found: [{ type: String }],
    missing: [{ type: String }],
    density: { type: Number, default: 0 }
  }
}, {
  timestamps: true
});

jobMatchSchema.index({ userId: 1, resumeId: 1 });

module.exports = mongoose.model('JobMatch', jobMatchSchema);
