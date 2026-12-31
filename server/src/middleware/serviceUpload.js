const multer = require("multer");
const cloudinary = require("../config/cloudinary");

const storage = multer.memoryStorage();

const fileFilter = (req, file, cb) => {
  const allowedTypes = [
    "image/jpeg",
    "image/png",
    "image/webp"
  ];

  if (allowedTypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error("Only JPG, PNG and WEBP images are allowed."));
  }
};

const upload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 4 * 1024 * 1024
  }
}).single("service_image");

const uploadServiceImage = (req, res, next) => {
  upload(req, res, async (error) => {
    if (error) {
      return res.status(400).json({
        success: false,
        message:
          error.code === "LIMIT_FILE_SIZE"
            ? "Image size must not exceed 4 MB."
            : error.message
      });
    }

    if (!req.file) {
      return next();
    }

    try {
      const result = await new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
          {
            folder: "hadi-hr/services",
            resource_type: "image"
          },
          (err, uploadedImage) => {
            if (err) return reject(err);
            resolve(uploadedImage);
          }
        );

        stream.end(req.file.buffer);
      });

      req.body.image_path = result.secure_url;

      next();
    } catch (err) {
      console.error("Cloudinary service upload error:", err);

      return res.status(500).json({
        success: false,
        message: "Failed to upload service image."
      });
    }
  });
};

module.exports = uploadServiceImage;