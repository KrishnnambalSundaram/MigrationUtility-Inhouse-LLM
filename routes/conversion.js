const express = require('express');
const router = express.Router();
const { handleTestConversion, handleConvert, getProgress, serveZipFile } = require('../controllers/conversionController');
const authMiddleware = require('../middleware/authMiddleware');

// Conversion routes
router.post('/test', handleTestConversion);
// router.post('/convert', authMiddleware.authenticateToken, handleConvert);
router.post('/convert',  handleConvert);
router.get('/progress/:jobId', getProgress);
router.post('/download', authMiddleware.authenticateToken, serveZipFile);

module.exports = router;
