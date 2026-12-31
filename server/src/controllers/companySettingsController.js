
const pool = require("../config/database");

// ==========================================
// COMPANY DETAILS
// ==========================================

// Get company details
// Used by Admin Settings and public website.
const getCompanyDetails = async (req, res) => {
  try {
    const [rows] = await pool.query(
      `SELECT
        id,
        company_name,
        email,
        google_maps_url,
        address_en,
        address_ar,
        updated_at
      FROM company_details
      WHERE id = 1
      LIMIT 1`
    );

    if (!rows.length) {
      return res.status(404).json({
        success: false,
        message: "Company details not found."
      });
    }

    res.json({
      success: true,
      data: rows[0]
    });
  } catch (error) {
    console.error("Get company details error:", error.message);

    res.status(500).json({
      success: false,
      message: "Unable to fetch company details."
    });
  }
};

// Update company details (admin only)
const updateCompanyDetails = async (req, res) => {
  try {
    // Company name is intentionally not editable.
    const allowedFields = [
      "email",
      "google_maps_url",
      "address_en",
      "address_ar"
    ];

    const lengthLimits = {
      email: 255,
      google_maps_url: 1000
    };

    const updates = [];
    const values = [];

    for (const field of allowedFields) {
      if (Object.prototype.hasOwnProperty.call(req.body, field)) {
        const value = req.body[field];

        if (value !== null && typeof value !== "string") {
          return res.status(400).json({
            success: false,
            message: `${field} must be a string or null.`
          });
        }

        if (
          typeof value === "string" &&
          lengthLimits[field] &&
          value.length > lengthLimits[field]
        ) {
          return res.status(400).json({
            success: false,
            message: `${field} is too long.`
          });
        }

        const cleanValue =
          typeof value === "string" ? value.trim() : value;

        // Validate email if provided.
        if (
          field === "email" &&
          cleanValue &&
          !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanValue)
        ) {
          return res.status(400).json({
            success: false,
            message: "Please enter a valid company email."
          });
        }

        // Validate Google Maps URL if provided.
        if (field === "google_maps_url" && cleanValue) {
          try {
            const parsedUrl = new URL(cleanValue);

            if (
              !["http:", "https:"].includes(parsedUrl.protocol)
            ) {
              throw new Error("Invalid URL");
            }
          } catch {
            return res.status(400).json({
              success: false,
              message: "Please enter a valid Google Maps URL."
            });
          }
        }

        updates.push(`${field} = ?`);
        values.push(cleanValue);
      }
    }

    if (updates.length === 0) {
      return res.status(400).json({
        success: false,
        message: "No editable company details provided."
      });
    }

    const [result] = await pool.query(
      `UPDATE company_details
       SET ${updates.join(", ")}
       WHERE id = 1`,
      values
    );

    if (result.affectedRows === 0) {
      const [rows] = await pool.query(
        "SELECT id FROM company_details WHERE id = 1 LIMIT 1"
      );

      if (!rows.length) {
        return res.status(404).json({
          success: false,
          message: "Company details record not found."
        });
      }
    }

    res.json({
      success: true,
      message: "Company details updated successfully."
    });
  } catch (error) {
    console.error("Update company details error:", error.message);

    res.status(500).json({
      success: false,
      message: "Unable to update company details."
    });
  }
};

// ==========================================
// WHATSAPP NUMBERS
// ==========================================

// Get all active WhatsApp numbers
const getWhatsAppNumbers = async (req, res) => {
  try {
    const [numbers] = await pool.query(
      `SELECT id, country, phone_number, display_order, is_active
       FROM company_whatsapp_numbers
       WHERE is_active = 1
       ORDER BY display_order ASC, id ASC`
    );

    res.json({
      success: true,
      data: numbers
    });
  } catch (error) {
    console.error("Get WhatsApp numbers error:", error.message);

    res.status(500).json({
      success: false,
      message: "Unable to fetch WhatsApp numbers."
    });
  }
};

// Add a WhatsApp number
const addWhatsAppNumber = async (req, res) => {
  try {
    const { country, phone_number, display_order } = req.body;

    if (
      typeof country !== "string" ||
      !country.trim() ||
      typeof phone_number !== "string" ||
      !phone_number.trim()
    ) {
      return res.status(400).json({
        success: false,
        message: "Country and phone number are required."
      });
    }

    if (
      country.trim().length > 100 ||
      phone_number.trim().length > 30
    ) {
      return res.status(400).json({
        success: false,
        message: "Country or phone number is too long."
      });
    }

    const order = Number(display_order ?? 0);

    if (!Number.isInteger(order) || order < 0) {
      return res.status(400).json({
        success: false,
        message: "Display order must be a non-negative integer."
      });
    }

    const [result] = await pool.query(
      `INSERT INTO company_whatsapp_numbers
       (country, phone_number, display_order, is_active)
       VALUES (?, ?, ?, 1)`,
      [country.trim(), phone_number.trim(), order]
    );

    res.status(201).json({
      success: true,
      message: "WhatsApp number added successfully.",
      id: result.insertId
    });
  } catch (error) {
    console.error("Add WhatsApp number error:", error.message);

    res.status(500).json({
      success: false,
      message: "Unable to add WhatsApp number."
    });
  }
};

// Update a WhatsApp number
const updateWhatsAppNumber = async (req, res) => {
  try {
    const id = Number(req.params.id);
    const { country, phone_number, display_order } = req.body;

    if (!Number.isSafeInteger(id) || id <= 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid WhatsApp number ID."
      });
    }

    if (
      typeof country !== "string" ||
      !country.trim() ||
      typeof phone_number !== "string" ||
      !phone_number.trim()
    ) {
      return res.status(400).json({
        success: false,
        message: "Country and phone number are required."
      });
    }

    if (
      country.trim().length > 100 ||
      phone_number.trim().length > 30
    ) {
      return res.status(400).json({
        success: false,
        message: "Country or phone number is too long."
      });
    }

    const order = Number(display_order ?? 0);

    if (!Number.isInteger(order) || order < 0) {
      return res.status(400).json({
        success: false,
        message: "Display order must be a non-negative integer."
      });
    }

    const [result] = await pool.query(
      `UPDATE company_whatsapp_numbers
       SET country = ?, phone_number = ?, display_order = ?
       WHERE id = ? AND is_active = 1`,
      [country.trim(), phone_number.trim(), order, id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: "Active WhatsApp number not found."
      });
    }

    res.json({
      success: true,
      message: "WhatsApp number updated successfully."
    });
  } catch (error) {
    console.error("Update WhatsApp number error:", error.message);

    res.status(500).json({
      success: false,
      message: "Unable to update WhatsApp number."
    });
  }
};

// Delete a WhatsApp number (soft delete)
const deleteWhatsAppNumber = async (req, res) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isSafeInteger(id) || id <= 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid WhatsApp number ID."
      });
    }

    const [result] = await pool.query(
      `UPDATE company_whatsapp_numbers
       SET is_active = 0
       WHERE id = ? AND is_active = 1`,
      [id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: "Active WhatsApp number not found."
      });
    }

    res.json({
      success: true,
      message: "WhatsApp number deleted successfully."
    });
  } catch (error) {
    console.error("Delete WhatsApp number error:", error.message);

    res.status(500).json({
      success: false,
      message: "Unable to delete WhatsApp number."
    });
  }
};

module.exports = {
  getCompanyDetails,
  updateCompanyDetails,
  getWhatsAppNumbers,
  addWhatsAppNumber,
  updateWhatsAppNumber,
  deleteWhatsAppNumber
};
