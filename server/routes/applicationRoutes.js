const express = require("express");
const router = express.Router(); // ✅ THIS WAS MISSING
const multer = require("multer");
const Application = require("../models/Application");

// file upload setup
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  }
});

const upload = multer({ storage });

// APPLY JOB
router.post("/", upload.single("resume"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "Resume is required" });
    }

    const application = new Application({
      jobId: req.body.jobId,
      name: req.body.name,
      email: req.body.email,
      resume: req.file.filename
    });

    await application.save();

    res.json({
      message: "Application submitted ✅",
      application
    });

  } catch (error) {
    console.log("ERROR 👉", error);
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;