
const express = require("express");
const router = express.Router();

const authenticateAdmin = require("../middleware/authMiddleware");

const {
  getContentByLocale,
  getContentByKey,
  createContent,
  updateContent
} = require("../controllers/contentController");

router.use(authenticateAdmin);

router.get("/:locale", getContentByLocale);
router.get("/:locale/:key", getContentByKey);
router.post("/", createContent);
router.put("/:locale/:key", updateContent);

module.exports = router;
