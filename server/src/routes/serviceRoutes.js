
const express = require("express");
const router = express.Router();

const authenticateAdmin = require("../middleware/authMiddleware");
const uploadServiceImage = require("../middleware/serviceUpload");

const {
  getAllServices,
  getServiceById,
  getPublishedServices,
  createService,
  updateService,
  updateServiceStatus,
  deleteService
} = require("../controllers/serviceController");

// PUBLIC ROUTE
router.get("/public", getPublishedServices);

// ADMIN ROUTES
router.use(authenticateAdmin);

router.get("/", getAllServices);

router.post("/", uploadServiceImage, createService);

router.get("/:id", getServiceById);

router.put("/:id", uploadServiceImage, updateService);

router.patch("/:id/status", updateServiceStatus);

router.delete("/:id", deleteService);

module.exports = router;
