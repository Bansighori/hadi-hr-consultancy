
const pool = require("../config/database");

const allowedLocales = ["en", "ar"];

// Validate locale
const isValidLocale = (locale) => {
  return allowedLocales.includes(locale);
};

// Validate content key
const isValidKey = (key) => {
  return (
    typeof key === "string" &&
    key.trim().length > 0 &&
    key.trim().length <= 255
  );
};

// Get all website content by language
const getContentByLocale = async (req, res) => {
  try {
    const { locale } = req.params;

    if (!isValidLocale(locale)) {
      return res.status(400).json({
        success: false,
        message: "Locale must be en or ar."
      });
    }

    const [content] = await pool.query(
      `SELECT id, locale, \`key\`, body, created_at, updated_at
       FROM site_contents
       WHERE locale = ?
       ORDER BY \`key\` ASC`,
      [locale]
    );

    res.json({
      success: true,
      locale,
      total: content.length,
      data: content
    });

  } catch (error) {
    console.error("Get content error:", error.message);

    res.status(500).json({
      success: false,
      message: "Failed to fetch website content."
    });
  }
};

// Get one content item by language and key
const getContentByKey = async (req, res) => {
  try {
    const { locale, key } = req.params;

    if (!isValidLocale(locale)) {
      return res.status(400).json({
        success: false,
        message: "Locale must be en or ar."
      });
    }

    if (!isValidKey(key)) {
      return res.status(400).json({
        success: false,
        message: "Invalid content key."
      });
    }

    const [content] = await pool.query(
      `SELECT *
       FROM site_contents
       WHERE locale = ? AND \`key\` = ?`,
      [locale, key.trim()]
    );

    if (content.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Content not found."
      });
    }

    res.json({
      success: true,
      data: content[0]
    });

  } catch (error) {
    console.error("Get content by key error:", error.message);

    res.status(500).json({
      success: false,
      message: "Failed to fetch content."
    });
  }
};

// Create website content
const createContent = async (req, res) => {
  try {
    const { locale, key, body } = req.body;

    if (!isValidLocale(locale)) {
      return res.status(400).json({
        success: false,
        message: "Locale must be en or ar."
      });
    }

    if (!isValidKey(key)) {
      return res.status(400).json({
        success: false,
        message: "A valid content key is required."
      });
    }

    if (typeof body !== "string") {
      return res.status(400).json({
        success: false,
        message: "Content body must be a string."
      });
    }

    const [result] = await pool.query(
      `INSERT INTO site_contents
       (locale, \`key\`, body)
       VALUES (?, ?, ?)`,
      [locale, key.trim(), body]
    );

    res.status(201).json({
      success: true,
      message: "Website content created successfully.",
      contentId: result.insertId
    });

  } catch (error) {
    console.error("Create content error:", error.message);

    if (error.code === "ER_DUP_ENTRY") {
      return res.status(409).json({
        success: false,
        message: "Content already exists for this language and key."
      });
    }

    res.status(500).json({
      success: false,
      message: "Failed to create website content."
    });
  }
};

// Update website content
const updateContent = async (req, res) => {
  try {
    const { locale, key } = req.params;
    const { body } = req.body;

    if (!isValidLocale(locale)) {
      return res.status(400).json({
        success: false,
        message: "Locale must be en or ar."
      });
    }

    if (!isValidKey(key)) {
      return res.status(400).json({
        success: false,
        message: "Invalid content key."
      });
    }

    if (typeof body !== "string") {
      return res.status(400).json({
        success: false,
        message: "Content body must be a string."
      });
    }

    const [existing] = await pool.query(
      `SELECT id
       FROM site_contents
       WHERE locale = ? AND \`key\` = ?`,
      [locale, key.trim()]
    );

    if (existing.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Content not found."
      });
    }

    await pool.query(
      `UPDATE site_contents
       SET body = ?
       WHERE locale = ? AND \`key\` = ?`,
      [body, locale, key.trim()]
    );

    res.json({
      success: true,
      message: "Website content updated successfully."
    });

  } catch (error) {
    console.error("Update content error:", error.message);

    res.status(500).json({
      success: false,
      message: "Failed to update website content."
    });
  }
};

module.exports = {
  getContentByLocale,
  getContentByKey,
  createContent,
  updateContent
};

//What this controller supports:
//- Retrieve all English content (en).
//- Retrieve all Arabic content (ar).
//- Retrieve individual content using its key.
//- Create new website content.
//- Update existing website content.
//It uses your existing site_contents table and its locale, key, and body columns.