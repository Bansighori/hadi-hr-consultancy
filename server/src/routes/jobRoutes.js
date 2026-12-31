
const express = require("express");
const router = express.Router();

const authenticateAdmin = require("../middleware/authMiddleware");
const uploadJobImage = require("../middleware/jobUpload");

const {
  getAllJobs,
  getJobById,
  getPublishedJobs,
  getPublishedJobById,
  createJob,
  updateJob,
  deleteJob
} = require("../controllers/jobController");

// =========================================
// PUBLIC WEBSITE ROUTES
// =========================================

// Get all published jobs
router.get("/public", getPublishedJobs);

// Get one published job
router.get("/public/:id", getPublishedJobById);


// =========================================
// ADMIN PANEL ROUTES
// =========================================

// Get all jobs
router.get("/", authenticateAdmin, getAllJobs);

// Create job
router.post("/", authenticateAdmin, uploadJobImage, createJob);

// Get one job
router.get("/:id", authenticateAdmin, getJobById);

// Update job
router.put("/:id", authenticateAdmin, uploadJobImage, updateJob);

// Delete job
router.delete("/:id", authenticateAdmin, deleteJob);

module.exports = router;
