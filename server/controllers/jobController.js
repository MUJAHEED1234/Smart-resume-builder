const { matchResumeToJob, suggestJobRoles, analyzeSkillGap } = require('../utils/skillMatcher');
const JobMatch = require('../models/JobMatch');
const Resume = require('../models/Resume');

/**
 * @desc    Match resume against a job description
 * @route   POST /api/jobs/match
 */
exports.matchJob = async (req, res) => {
  try {
    const { resumeId, jobDescription, jobTitle } = req.body;

    if (!resumeId || !jobDescription) {
      return res.status(400).json({ message: 'Resume ID and job description are required' });
    }

    // Get resume data
    const resume = await Resume.findOne({ _id: resumeId, userId: req.user.id });
    if (!resume) {
      return res.status(404).json({ message: 'Resume not found' });
    }

    // Perform matching analysis
    const matchResult = matchResumeToJob(resume, jobDescription);

    // Save match result
    const jobMatch = await JobMatch.create({
      userId: req.user.id,
      resumeId,
      jobTitle: jobTitle || 'Untitled Position',
      jobDescription,
      ...matchResult
    });

    res.json(jobMatch);
  } catch (error) {
    console.error('Job match error:', error);
    res.status(500).json({ message: 'Error matching job' });
  }
};

/**
 * @desc    Suggest job roles based on skills
 * @route   POST /api/jobs/suggest
 */
exports.suggestJobs = async (req, res) => {
  try {
    const { skills, experience } = req.body;

    if (!skills || skills.length === 0) {
      return res.status(400).json({ message: 'Skills are required for job suggestions' });
    }

    const suggestions = suggestJobRoles(skills, experience || []);
    res.json(suggestions);
  } catch (error) {
    console.error('Job suggest error:', error);
    res.status(500).json({ message: 'Error suggesting jobs' });
  }
};

/**
 * @desc    Analyze skill gap for a target role
 * @route   POST /api/jobs/skill-gap
 */
exports.skillGap = async (req, res) => {
  try {
    const { skills, targetRole } = req.body;

    if (!skills || !targetRole) {
      return res.status(400).json({ message: 'Skills and target role are required' });
    }

    const analysis = analyzeSkillGap(skills, targetRole);
    res.json(analysis);
  } catch (error) {
    console.error('Skill gap error:', error);
    res.status(500).json({ message: 'Error analyzing skill gap' });
  }
};

/**
 * @desc    Get match history for user
 * @route   GET /api/jobs/history
 */
exports.getHistory = async (req, res) => {
  try {
    const matches = await JobMatch.find({ userId: req.user.id })
      .sort({ createdAt: -1 })
      .limit(20);
    res.json(matches);
  } catch (error) {
    console.error('History error:', error);
    res.status(500).json({ message: 'Error fetching history' });
  }
};
