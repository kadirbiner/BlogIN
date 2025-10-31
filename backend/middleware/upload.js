// middleware/upload.js
const multer = require("multer");
const path = require("path");

// Dosyalar uploads klasörüne kaydedilecek
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/"); // backend/uploads klasörü
  },
  filename: function (req, file, cb) {
    // Dosya ismini timestamp + orijinal uzantı yap
    cb(null, Date.now() + path.extname(file.originalname));
  },
});

const upload = multer({ storage });

module.exports = upload;
