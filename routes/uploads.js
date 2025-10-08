const express = require('express');
const router = express.Router();
const upload = require('../middleware/multerConfig');
const authMiddleware = require('../middleware/authMiddleware');
const { handleUpload } = require('../controllers/uploadController');

router.post('/zip', authMiddleware.authenticateToken, upload.single('zipFile'), handleUpload);

module.exports = router;