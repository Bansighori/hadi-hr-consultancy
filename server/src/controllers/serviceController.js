
const pool = require("../config/database");

const allowedStatuses = ["Published", "Hidden"];

const allowedCategories = [
  "services-recruitment",
  "services-uae-visa",
  "services-international",
  "services-additional"
];

// Validate positive integer ID
const isValidId = (id) => {
  return (
    typeof id === "string" &&
    /^\d+$/.test(id) &&
    Number.isSafeInteger(Number(id)) &&
    Number(id) > 0
  );
};

// Validate display order
const isValidDisplayOrder = (value) => {
  return (
    Number.isInteger(Number(value)) &&
    Number(value) >= 0
  );
};

// Get all services for admin (Published + Hidden)
const getAllServices = async (req, res) => {
  try {
    const [services] = await pool.query(`
      SELECT *
      FROM services
      ORDER BY display_order ASC, id DESC
    `);

    res.json({
      success: true,
      total: services.length,
      data: services
    });
  } catch (error) {
    console.error("Get services error:", error.message);

    res.status(500).json({
      success: false,
      message: "Failed to fetch services."
    });
  }
};

// Get published services for public website
const getPublishedServices = async (req, res) => {
  try {
    const [services] = await pool.query(`
      SELECT
        id,
        title,
        category,
        description,
        image_path,
        display_order
      FROM services
      WHERE status = 'Published'
      ORDER BY display_order ASC, id DESC
    `);

    res.json({
      success: true,
      total: services.length,
      data: services
    });
  } catch (error) {
    console.error("Get published services error:", error.message);

    res.status(500).json({
      success: false,
      message: "Failed to fetch published services."
    });
  }
};

// Get service by ID
const getServiceById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!isValidId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid service ID."
      });
    }

    const [services] = await pool.query(
      "SELECT * FROM services WHERE id = ?",
      [id]
    );

    if (services.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Service not found."
      });
    }

    res.json({
      success: true,
      data: services[0]
    });
  } catch (error) {
    console.error("Get service error:", error.message);

    res.status(500).json({
      success: false,
      message: "Failed to fetch service."
    });
  }
};

// Create service
const createService = async (req, res) => {
  try {
    const {
      title,
      category,
      description = null,
      image_path = null,
      status = "Published",
      display_order = 0
    } = req.body;

    if (typeof title !== "string" || !title.trim()) {
      return res.status(400).json({
        success: false,
        message: "Service title is required."
      });
    }

    if (!allowedCategories.includes(category)) {
      return res.status(400).json({
        success: false,
        message: "Please select a valid job category."
      });
    }

    if (
      description !== null &&
      typeof description !== "string"
    ) {
      return res.status(400).json({
        success: false,
        message: "Description must be text."
      });
    }

    if (
      image_path !== null &&
      typeof image_path !== "string"
    ) {
      return res.status(400).json({
        success: false,
        message: "Image path must be text."
      });
    }

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Status must be Published or Hidden."
      });
    }

    if (!isValidDisplayOrder(display_order)) {
      return res.status(400).json({
        success: false,
        message: "Display order must be a non-negative integer."
      });
    }

    const [result] = await pool.query(
      `INSERT INTO services
       (title, category, description, image_path, status, display_order)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [
        title.trim(),
        category,
        description,
        image_path,
        status,
        Number(display_order)
      ]
    );

    res.status(201).json({
      success: true,
      message: "Service created successfully.",
      serviceId: result.insertId
    });
  } catch (error) {
    console.error("Create service error:", error.message);

    res.status(500).json({
      success: false,
      message: "Failed to create service."
    });
  }
};

// Update service
const updateService = async (req, res) => {
  try {
    const { id } = req.params;

    if (!isValidId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid service ID."
      });
    }

    const allowedFields = [
      "title",
      "category",
      "description",
      "image_path",
      "status",
      "display_order"
    ];

    const fields = allowedFields.filter(
      (field) => req.body[field] !== undefined
    );

    if (fields.length === 0) {
      return res.status(400).json({
        success: false,
        message: "No fields provided for update."
      });
    }

    const {
      title,
      category,
      description,
      image_path,
      status,
      display_order
    } = req.body;

    if (
      title !== undefined &&
      (typeof title !== "string" || !title.trim())
    ) {
      return res.status(400).json({
        success: false,
        message: "Service title cannot be empty."
      });
    }

    if (
      category !== undefined &&
      !allowedCategories.includes(category)
    ) {
      return res.status(400).json({
        success: false,
        message: "Please select a valid job category."
      });
    }

    if (
      description !== undefined &&
      description !== null &&
      typeof description !== "string"
    ) {
      return res.status(400).json({
        success: false,
        message: "Description must be text."
      });
    }

    if (
      image_path !== undefined &&
      image_path !== null &&
      typeof image_path !== "string"
    ) {
      return res.status(400).json({
        success: false,
        message: "Image path must be text."
      });
    }

    if (
      status !== undefined &&
      !allowedStatuses.includes(status)
    ) {
      return res.status(400).json({
        success: false,
        message: "Status must be Published or Hidden."
      });
    }

    if (
      display_order !== undefined &&
      !isValidDisplayOrder(display_order)
    ) {
      return res.status(400).json({
        success: false,
        message: "Display order must be a non-negative integer."
      });
    }

    const [existing] = await pool.query(
      "SELECT id FROM services WHERE id = ?",
      [id]
    );

    if (existing.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Service not found."
      });
    }

    const values = fields.map((field) => {
      if (field === "title") return title.trim();
      if (field === "display_order") return Number(display_order);

      return req.body[field];
    });

    const setClause = fields
      .map((field) => `\`${field}\` = ?`)
      .join(", ");

    await pool.query(
      `UPDATE services
       SET ${setClause}
       WHERE id = ?`,
      [...values, id]
    );

    res.json({
      success: true,
      message: "Service updated successfully."
    });
  } catch (error) {
    console.error("Update service error:", error.message);

    res.status(500).json({
      success: false,
      message: "Failed to update service."
    });
  }
};

// Update service status
const updateServiceStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!isValidId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid service ID."
      });
    }

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Status must be Published or Hidden."
      });
    }

    const [result] = await pool.query(
      "UPDATE services SET status = ? WHERE id = ?",
      [status, id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: "Service not found."
      });
    }

    res.json({
      success: true,
      message: "Service status updated successfully."
    });
  } catch (error) {
    console.error("Service status error:", error.message);

    res.status(500).json({
      success: false,
      message: "Failed to update service status."
    });
  }
};

// Delete service by hiding it
const deleteService = async (req, res) => {
  try {
    const { id } = req.params;

    if (!isValidId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid service ID."
      });
    }

    const [result] = await pool.query(
      `UPDATE services
       SET status = 'Hidden'
       WHERE id = ? AND status = 'Published'`,
      [id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: "Published service not found."
      });
    }

    res.json({
      success: true,
      message: "Service hidden successfully."
    });
  } catch (error) {
    console.error("Delete service error:", error.message);

    res.status(500).json({
      success: false,
      message: "Failed to hide service."
    });
  }
};


module.exports = {
  getAllServices,
  getPublishedServices,
  getServiceById,
  createService,
  updateService,
  updateServiceStatus,
  deleteService
};

