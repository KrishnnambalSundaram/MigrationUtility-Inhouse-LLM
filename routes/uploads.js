const express = require('express');
const router = express.Router();
const upload = require('../middleware/multerConfig');
const { handleUpload, serveZipFile } = require('../controllers/uploadController');

// Upload routes only
router.post('/upload', upload.single('zipFile'), handleUpload);
router.get('/download/:filename', serveZipFile);

module.exports = router;
