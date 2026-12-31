
const express = require("express");
const router = express.Router();

const authenticateAdmin = require("../middleware/authMiddleware");

const {
  getCompanyDetails,
  updateCompanyDetails,
  getWhatsAppNumbers,
  addWhatsAppNumber,
  updateWhatsAppNumber,
  deleteWhatsAppNumber
} = require("../controllers/companySettingsController");

// PUBLIC ROUTES
router.get("/public", getCompanyDetails);
router.get("/whatsapp-numbers/public", getWhatsAppNumbers);

// ADMIN AUTHENTICATION
router.use(authenticateAdmin);

// COMPANY DETAILS
router.get("/details", getCompanyDetails);
router.put("/details", updateCompanyDetails);

// WHATSAPP NUMBERS
router.get("/whatsapp-numbers", getWhatsAppNumbers);
router.post("/whatsapp-numbers", addWhatsAppNumber);
router.put("/whatsapp-numbers/:id", updateWhatsAppNumber);
router.delete("/whatsapp-numbers/:id", deleteWhatsAppNumber);

module.exports = router;
