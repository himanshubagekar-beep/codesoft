require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5000;

// ✅ Middleware
app.use(cors());
app.use(express.json());

// 🔹 MongoDB connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected ✅"))
  .catch(err => console.error("MongoDB Error ❌", err));

// 🔹 Models
const User = require('./models/User');
const Job = require('./models/Job');

// 🔹 Test route
app.get("/", (req, res) => {
  res.send("Job Board Backend Running!");
});

// 🔹 Create test user
app.get('/test-user', async (req, res) => {
  try {
    const user = await User.create({
      name: 'Test User',
      email: 'testuser@email.com',
      password: '123456',
      role: 'candidate'
    });

    res.json(user);
  } catch (error) {
    res.status(500).json({ message: "Error creating user", error });
  }
});

// 🔹 Create Frontend Developer job
app.get('/test-job1', async (req, res) => {
  try {
    const job = await Job.create({
      title: 'Frontend Developer',
      company: 'Tech Company',
      location: 'Remote',
      description: 'React developer needed',
      salary: '₹40,000'
    });

    res.json(job);
  } catch (error) {
    res.status(500).json({ message: "Error creating job", error });
  }
});

// 🔹 Create Interior Designer job
app.get('/test-job2', async (req, res) => {
  try {
    const job = await Job.create({
      title: 'Interior Designer',
      company: 'Design Studio',
      location: 'Mumbai',
      description: 'Looking for interior designer',
      salary: '₹50,000'
    });

    res.json(job);
  } catch (error) {
    res.status(500).json({ message: "Error creating job", error });
  }
});

// 🔹 ROUTES
const jobRoutes = require('./routes/jobRoutes');
app.use('/api/jobs', jobRoutes);

const authRoutes = require('./routes/authRoutes');
app.use('/api/auth', authRoutes);

const applicationRoutes = require('./routes/applicationRoutes');
app.use('/api/applications', applicationRoutes);

// 🔹 Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});