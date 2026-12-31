
// Load environment variables first
require("dotenv").config();

const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const pool = require("./src/config/database");
const path = require("path");
const fs = require("fs");
const app = express();
// Create job image upload directory if it doesn't exist
const jobUploadDir = path.join(__dirname, "uploads", "jobs");

if (!fs.existsSync(jobUploadDir)) {
  fs.mkdirSync(jobUploadDir, { recursive: true });
}

// Serve uploaded images
app.use("/uploads", express.static(path.join(__dirname, "uploads")));
// Security middleware
app.use(helmet());

// CORS configuration
const allowedOrigins = process.env.CLIENT_URL
  ? process.env.CLIENT_URL.split(",").map(origin => origin.trim())
  : [
      "http://localhost:3000",
      "http://localhost:5173"
    ];

app.use(cors({
  origin: (origin, callback) => {
    // Allow requests without an Origin header (e.g. Postman)
    if (!origin || allowedOrigins.includes(origin)) {
      return callback(null, true);
    }

    return callback(null, false);
  },
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
  allowedHeaders: ["Content-Type", "Authorization"]
}));

// Parse JSON requests
app.use(express.json({ limit: "1mb" }));

// Import routes
const authRoutes = require("./src/routes/authRoutes");
const employeeEnquiryRoutes = require("./src/routes/employeeEnquiryRoutes");
const employerEnquiryRoutes = require("./src/routes/employerEnquiryRoutes");
const jobRoutes = require("./src/routes/jobRoutes");
const candidateRoutes = require("./src/routes/candidateRoutes");
const jobApplicationRoutes = require("./src/routes/jobApplicationRoutes");
const staffRoutes = require("./src/routes/staffRoutes");
const serviceRoutes = require("./src/routes/serviceRoutes");
const contentRoutes = require("./src/routes/contentRoutes");
const dashboardRoutes = require("./src/routes/dashboardRoutes");
const reportRoutes = require("./src/routes/reportRoutes");
const companySettingsRoutes = require("./src/routes/companySettingsRoutes");

// Register API routes
app.use("/api/auth", authRoutes);
app.use("/api/employee-enquiries", employeeEnquiryRoutes);
app.use("/api/employer-enquiries", employerEnquiryRoutes);
app.use("/api/jobs", jobRoutes);
app.use("/api/candidates", candidateRoutes);
app.use("/api/job-applications", jobApplicationRoutes);
app.use("/api/staff", staffRoutes);
app.use("/api/services", serviceRoutes);
app.use("/api/content", contentRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/reports", reportRoutes);
app.use("/api/company-settings", companySettingsRoutes);

// API home
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "HADI HR CONSULTANCY API is running!"
  });
});

// Health check
app.get("/api/health", async (req, res) => {
  try {
    await pool.query("SELECT 1");

    res.json({
      success: true,
      message: "Backend and MySQL connected successfully!"
    });

  } catch (error) {
    console.error("Health check database error:", error.message);

    res.status(503).json({
      success: false,
      message: "Database connection is unavailable."
    });
  }
});

// Handle unknown routes
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "API route not found."
  });
});

// Central error handler
app.use((error, req, res, next) => {
  console.error("Server error:", error.message);

  if (res.headersSent) {
    return next(error);
  }

  if (error instanceof SyntaxError && error.status === 400 && "body" in error) {
    return res.status(400).json({
      success: false,
      message: "Invalid JSON request body."
    });
  }

  res.status(500).json({
    success: false,
    message: "Internal server error."
  });
});

// Start server
const PORT = process.env.PORT || 5000;

app.listen(PORT, "0.0.0.0", () => {
  console.log(`HADI HR CONSULTANCY API running on port ${PORT}`);
});
