
const express = require("express");
const router = express.Router();

const authenticateAdmin = require("../middleware/authMiddleware");

const {
  getAllStaff,
  getStaffById,
  createStaff,
  updateStaff,
  updateStaffStatus,
  deleteStaff
} = require("../controllers/staffController");

router.use(authenticateAdmin);

router.get("/", getAllStaff);
router.post("/", createStaff);
router.get("/:id", getStaffById);
router.put("/:id", updateStaff);
router.patch("/:id/status", updateStaffStatus);
router.delete("/:id", deleteStaff);

module.exports = router;
