const express = require('express');
const router = express.Router();
const upload = require('../middleware/multerConfig');
const { handleUpload, handleTestConversion, serveZipFile, getProgress } = require('../controllers/uploadController');
const path = require('path');

router.post('/upload', upload.single('zipFile'), handleUpload);
router.post('/test', handleTestConversion);
router.get('/download/:filename', serveZipFile);
router.get('/progress/:jobId', getProgress);

module.exports = router;