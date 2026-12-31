
const express = require("express");
const router = express.Router();

const authenticateAdmin = require("../middleware/authMiddleware");
const uploadResume = require("../middleware/resumeUpload");

const {
  getAllApplications,
  getApplicationById,
  createApplication,
  createPublicApplication,
  updateApplication,
  deleteApplication
} = require("../controllers/jobApplicationController");

// =========================================
// PUBLIC WEBSITE ROUTE
// =========================================

// Submit a job application without admin login
router.post("/public", uploadResume, createPublicApplication);


// =========================================
// ADMIN PANEL ROUTES
// =========================================

// All remaining routes require admin authentication
router.use(authenticateAdmin);

router.get("/", getAllApplications);
router.post("/", createApplication);
router.put("/:id", updateApplication);
router.delete("/:id", deleteApplication);
router.get("/:id", getApplicationById);

module.exports = router;
