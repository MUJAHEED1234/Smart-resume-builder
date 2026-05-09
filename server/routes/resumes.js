const express = require('express');
const router = express.Router();
const { getResumes, getResume, createResume, updateResume, deleteResume } = require('../controllers/resumeController');
const auth = require('../middleware/auth');

// All resume routes are protected
router.use(auth);

router.route('/')
  .get(getResumes)
  .post(createResume);

router.route('/:id')
  .get(getResume)
  .put(updateResume)
  .delete(deleteResume);

module.exports = router;
