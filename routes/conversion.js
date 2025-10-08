const express = require('express');
const router = express.Router();
const { handleTestConversion, handleConvert, getProgress } = require('../controllers/conversionController');
const authMiddleware = require('../middleware/authMiddleware');


// Conversion routes
router.post('/test', handleTestConversion);
router.post('/convert', authMiddleware.authenticateToken, handleConvert);
router.get('/progress/:jobId', getProgress);

module.exports = router;
