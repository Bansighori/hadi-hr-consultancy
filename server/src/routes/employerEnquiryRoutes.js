
const express = require("express");
const router = express.Router();

const {
  createEmployerEnquiry,
  createAdminEmployerEnquiry,
  getAllEmployerEnquiries,
  getEmployerEnquiryById,
  updateEmployerEnquiry,
  deleteEmployerEnquiry,
} = require("../controllers/employerEnquiryController");

// Correct middleware import
const authenticateAdmin = require("../middleware/authMiddleware");

// Public website form
router.post("/", createEmployerEnquiry);

// Admin: view all employer enquiries
router.get("/", authenticateAdmin, getAllEmployerEnquiries);

// Admin: create employer enquiry manually
router.post("/admin", authenticateAdmin, createAdminEmployerEnquiry);

// Admin: view one employer enquiry
router.get("/:id", authenticateAdmin, getEmployerEnquiryById);

// Admin: update enquiry
router.put("/:id", authenticateAdmin, updateEmployerEnquiry);

// Admin: delete enquiry
router.delete("/:id", authenticateAdmin, deleteEmployerEnquiry);

module.exports = router;
