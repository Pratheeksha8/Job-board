const Job = require('../models/Job');

// POST /api/jobs/post
const createJob = async (req, res) => {
  try {
    console.log('User from middleware:', req.user);
      console.log('req.body:', req.body);     // Add this line
    console.log('req.file:', req.file);
    const { title, description, company, location} = req.body;
 let photoPath = '';
    if (req.file) {
      photoPath = `/uploads/${req.file.filename}`;  // relative path to serve
    }
    const newJob = new Job({
      title,
      description,
      company,
      location,
      createdBy:req.user._id,
      photo:photoPath, 

    });

    await newJob.save();
    res.status(201).json(newJob);
  } catch (err) {
    console.error('Post job error:', err.message);
    res.status(500).json({ message: 'Failed to post job', error: err.message });
  }
};

// GET /api/jobs
const getAllJobs = async (req, res) => {
  try {
    const jobs = await Job.find().populate('createdBy', 'username'); 
    res.status(200).json(jobs);
  } catch (err) {
    console.error('Fetch jobs error:', err.message);
    res.status(500).json({ message: 'Failed to fetch jobs', error: err.message });
  }
};

// GET /api/jobs/user
const getJobsByUser = async (req, res) => {
  try {
    const jobs = await Job.find({ createdBy: req.user.id });
    res.status(200).json(jobs);
  } catch (err) {
    console.error('Fetch user jobs error:', err.message);
    res.status(500).json({ message: 'Failed to fetch user jobs', error: err.message });
  }
};
// GET /api/jobs/:id
const getJobById = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id).populate('createdBy', 'username email');
    if (!job) {
      return res.status(404).json({ message: 'Job not found' });
    }
    res.status(200).json(job);
  } catch (err) {
    console.error('Fetch job by ID error:', err.message);
    res.status(500).json({ message: 'Failed to fetch job', error: err.message });
  }
};
// DELETE /api/jobs/:id
const deleteJob = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);

    if (!job) {
      return res.status(404).json({ message: 'Job not found' });
    }

    // Check if the logged-in user is the creator
    if (job.createdBy.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to delete this job' });
    }

    await job.deleteOne({ _id: req.params.id });
    res.status(200).json({ message: 'Job deleted successfully' });
  } catch (err) {
    console.error('Delete job error:', err.message);
    res.status(500).json({ message: 'Failed to delete job', error: err.message });
  }
};







module.exports = { createJob, getAllJobs, getJobsByUser,getJobById,deleteJob};
