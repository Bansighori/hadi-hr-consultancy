
const express = require("express");
const router = express.Router();

const authenticateAdmin = require("../middleware/authMiddleware");

const {
  getDashboardStats
} = require("../controllers/dashboardController");

router.use(authenticateAdmin);

router.get("/stats", getDashboardStats);

module.exports = router;
