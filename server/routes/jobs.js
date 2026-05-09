const express = require('express');
const router = express.Router();
const { matchJob, suggestJobs, skillGap, getHistory } = require('../controllers/jobController');
const auth = require('../middleware/auth');

// All job routes are protected
router.use(auth);

router.post('/match', matchJob);
router.post('/suggest', suggestJobs);
router.post('/skill-gap', skillGap);
router.get('/history', getHistory);

module.exports = router;
