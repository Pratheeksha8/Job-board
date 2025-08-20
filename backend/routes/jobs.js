const express = require('express');
const router = express.Router();
const { createJob, getAllJobs, getJobsByUser,getJobById,deleteJob} = require('../controllers/jobController');
const { verifyToken } = require('../middleware/authMiddleware');
 const upload = require('../middleware/upload');
// POST a job

router.post('/post', verifyToken, upload.single('photo'), createJob);
// GET all jobs
router.get('/get', getAllJobs);

// GET jobs created by specific user
router.get('/user', verifyToken, getJobsByUser);
// GET single job by ID
router.get('/:id', getJobById);
router.delete('/:id', verifyToken, deleteJob);
module.exports = router;
