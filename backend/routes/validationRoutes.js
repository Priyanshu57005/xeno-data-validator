const express = require("express");

const router = express.Router();

const upload = require("../middleware/uploadMiddleware");

const {
  validateCSV,
  downloadCleanedFile,
  downloadErrorFile,
} = require("../controllers/validationController");

router.post(
  "/validate",
  upload.single("file"),
  validateCSV
);

router.get("/download/cleaned", downloadCleanedFile);
router.get("/download/errors", downloadErrorFile);

module.exports = router;