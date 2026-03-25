const express = require('express');
const router = express.Router();
const Job = require('../models/Job');
const { protect, authorize } = require('../middleware/authMiddleware');


// POST a job
// POST a job (only employer can post)
router.post('/', protect, authorize('employer'), async (req, res) => {
  try {
    const job = new Job(req.body);
    await job.save();
    res.status(201).json({
      message: 'Job created successfully',
      job
    });
  } catch (error) {
    res.status(500).json({
      message: 'Error creating job',
      error
    });
  }
});

// GET all jobs
// GET all jobs + SEARCH
router.get('/', async (req, res) => {
  try {
    const { keyword, location } = req.query;

    const query = {};

    // keyword search (title, company, description)
    if (keyword) {
      query.$or = [
        { title: { $regex: keyword, $options: 'i' } },
        { company: { $regex: keyword, $options: 'i' } },
        { description: { $regex: keyword, $options: 'i' } }
      ];
    }

    // location search
    if (location) {
      query.location = { $regex: location, $options: 'i' };
    }

    const jobs = await Job.find(query).sort({ createdAt: -1 });

    res.status(200).json(jobs);

  } catch (error) {
    res.status(500).json({
      message: 'Error fetching jobs',
      error
    });
  }
});
// GET single job by ID
router.get('/:id', async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);

    if (!job) {
      return res.status(404).json({ message: 'Job not found' });
    }

    res.status(200).json(job);
  } catch (error) {
    res.status(500).json({
      message: 'Error fetching job',
      error
    });
  }
});
// SEARCH JOBS
router.get('/', async (req, res) => {
  try {
    const { keyword, location } = req.query;

    // Build search query
    const query = {};

    if (keyword) {
      query.$or = [
        { title: { $regex: keyword, $options: 'i' } },
        { company: { $regex: keyword, $options: 'i' } },
        { description: { $regex: keyword, $options: 'i' } }
      ];
    }

    if (location) {
      query.location = { $regex: location, $options: 'i' };
    }

    const jobs = await Job.find(query).sort({ createdAt: -1 });
    res.status(200).json(jobs);

  } catch (error) {
    res.status(500).json({ message: 'Error searching jobs', error });
  }
});
// GET all jobs with optional search
// GET all jobs with optional search
router.get('/', async (req, res) => {
  try {
    const { keyword, location } = req.query; // get query params

    // Build search query
    const query = {};

    if (keyword) {
      query.title = { $regex: keyword, $options: 'i' }; // case-insensitive search
    }
    if (location) {
      query.location = { $regex: location, $options: 'i' };
    }

    const jobs = await Job.find(query).sort({ createdAt: -1 }); // latest jobs first
    res.json(jobs);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching jobs', error });
  }
});




module.exports = router;

