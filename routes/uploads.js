const express = require('express');
const router = express.Router();
const upload = require('../middleware/multerConfig');
const { handleUpload } = require('../controllers/uploadController');
const authMiddleware = require('../middleware/authMiddleware');

// Upload routes only
router.post('/upload', upload.single('zipFile'), handleUpload);
// router.post('/zip', authMiddleware.authenticateToken, upload.single('zipFile'), handleUpload);

module.exports = router;
