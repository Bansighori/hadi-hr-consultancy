
const express = require("express");
const router = express.Router();

const authenticateAdmin = require("../middleware/authMiddleware");

const {
  getJobReport,
  getCandidateReport,
  getApplicationReport,
  getEmployeeEnquiryReport,
  getEmployerEnquiryReport,
  getStaffReport
} = require("../controllers/reportController");

router.use(authenticateAdmin);

router.get("/jobs", getJobReport);
router.get("/candidates", getCandidateReport);
router.get("/applications", getApplicationReport);
router.get("/employee-enquiries", getEmployeeEnquiryReport);
router.get("/employer-enquiries", getEmployerEnquiryReport);
router.get("/staff", getStaffReport);

module.exports = router;
