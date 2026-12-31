
const express = require("express");
const router = express.Router();

const authenticateAdmin = require("../middleware/authMiddleware");
const uploadResume = require("../middleware/resumeUpload");

const {
  getAllEnquiries,
  createEnquiry,
  createAdminEnquiry,
  getEnquiryById,
  updateEnquiry,
  deleteEnquiry
} = require("../controllers/employeeEnquiryController");

// Public website enquiry with optional resume
router.post("/", uploadResume, createEnquiry);

// Admin: add enquiry with optional resume
router.post("/admin", authenticateAdmin, uploadResume, createAdminEnquiry);

// Admin: list enquiries
router.get("/", authenticateAdmin, getAllEnquiries);

// Admin: view one enquiry
router.get("/:id", authenticateAdmin, getEnquiryById);

// Admin: update enquiry with optional resume
router.put("/:id", authenticateAdmin, uploadResume, updateEnquiry);

// Admin: delete enquiry
router.delete("/:id", authenticateAdmin, deleteEnquiry);

module.exports = router;
