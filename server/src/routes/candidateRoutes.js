
const express = require("express");
const router = express.Router();

const authenticateAdmin = require("../middleware/authMiddleware");

const {
  getAllCandidates,
  getCandidateById,
  createCandidate,
  updateCandidate,
  updateCandidateStage,
  deleteCandidate,
  addCandidateRemark,
  getCandidateRemarks
} = require("../controllers/candidateController");

// All routes require admin authentication
router.use(authenticateAdmin);

// Get all candidates
router.get("/", getAllCandidates);

// Create candidate
router.post("/", createCandidate);

router.get("/:id/remarks", getCandidateRemarks);
router.post("/:id/remarks", addCandidateRemark);

// Get candidate by ID
router.get("/:id", getCandidateById);

// Update candidate
router.put("/:id", updateCandidate);

// Update candidate stage
router.patch("/:id/stage", updateCandidateStage);

// Soft delete candidate
router.delete("/:id", deleteCandidate);

module.exports = router;
