const express = require('express');
const router = express.Router();
const { handleTestConversion, handleConvert, getProgress } = require('../controllers/conversionController');

// Conversion routes
router.post('/test', handleTestConversion);
router.post('/convert', handleConvert);
router.get('/progress/:jobId', getProgress);

module.exports = router;
