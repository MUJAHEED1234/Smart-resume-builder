const Resume = require('../models/Resume');
const { calculateATSScore } = require('../utils/nlpEngine');

/**
 * @desc    Get all resumes for current user
 * @route   GET /api/resumes
 */
exports.getResumes = async (req, res) => {
  try {
    const resumes = await Resume.find({ userId: req.user.id })
      .sort({ updatedAt: -1 })
      .select('title template atsScore createdAt updatedAt');
    res.json(resumes);
  } catch (error) {
    console.error('Get resumes error:', error);
    res.status(500).json({ message: 'Error fetching resumes' });
  }
};

/**
 * @desc    Get single resume
 * @route   GET /api/resumes/:id
 */
exports.getResume = async (req, res) => {
  try {
    const resume = await Resume.findOne({ _id: req.params.id, userId: req.user.id });
    if (!resume) {
      return res.status(404).json({ message: 'Resume not found' });
    }
    res.json(resume);
  } catch (error) {
    console.error('Get resume error:', error);
    res.status(500).json({ message: 'Error fetching resume' });
  }
};

/**
 * @desc    Create a new resume
 * @route   POST /api/resumes
 */
exports.createResume = async (req, res) => {
  try {
    const resumeData = {
      ...req.body,
      userId: req.user.id
    };

    // Calculate ATS score
    resumeData.atsScore = calculateATSScore(resumeData);

    const resume = await Resume.create(resumeData);
    res.status(201).json(resume);
  } catch (error) {
    console.error('Create resume error:', error);
    res.status(500).json({ message: 'Error creating resume' });
  }
};

/**
 * @desc    Update a resume (used by auto-save)
 * @route   PUT /api/resumes/:id
 */
exports.updateResume = async (req, res) => {
  try {
    let resume = await Resume.findOne({ _id: req.params.id, userId: req.user.id });
    if (!resume) {
      return res.status(404).json({ message: 'Resume not found' });
    }

    // Calculate ATS score with updated data
    const updateData = { ...req.body };
    updateData.atsScore = calculateATSScore({ ...resume.toObject(), ...updateData });

    resume = await Resume.findByIdAndUpdate(req.params.id, updateData, {
      new: true,
      runValidators: true
    });

    res.json(resume);
  } catch (error) {
    console.error('Update resume error:', error);
    res.status(500).json({ message: 'Error updating resume' });
  }
};

/**
 * @desc    Delete a resume
 * @route   DELETE /api/resumes/:id
 */
exports.deleteResume = async (req, res) => {
  try {
    const resume = await Resume.findOne({ _id: req.params.id, userId: req.user.id });
    if (!resume) {
      return res.status(404).json({ message: 'Resume not found' });
    }

    await Resume.findByIdAndDelete(req.params.id);
    res.json({ message: 'Resume deleted successfully' });
  } catch (error) {
    console.error('Delete resume error:', error);
    res.status(500).json({ message: 'Error deleting resume' });
  }
};
