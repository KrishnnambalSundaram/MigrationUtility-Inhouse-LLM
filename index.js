require('dotenv').config();
const express = require('express');
const cors = require('cors');
const app = express();
const PORT = process.env.PORT || 8000;

// Middleware
app.use(cors());
app.use(express.json());

const uploadRoutes = require('./routes/uploads');
const conversionRoutes = require('./routes/conversion');

app.use('/api', uploadRoutes);
app.use('/api', conversionRoutes);

app.get('/', (req, res) => {
  res.json({ 
    status: 'Migration Tool API Ready',
    description: 'Organized API endpoints for .NET to Java migration',
    endpoints: {
      // File Upload Routes
      upload: {
        method: 'POST',
        url: '/api/upload',
        description: 'Upload ZIP file (simple file upload only)'
      },
      download: {
        method: 'GET', 
        url: '/api/download/:filename',
        description: 'Download generated zip file'
      },
      // Conversion Routes  
      test: {
        method: 'POST',
        url: '/api/test',
        description: 'Test migration using sample zip file (DigitalBankingPortal-MySQL-Migrations.zip)'
      },
      convert: {
        method: 'POST',
        url: '/api/convert',
        description: 'Convert zip file from provided path',
        body: { zipFilePath: '/path/to/your/file.zip' }
      },
      progress: {
        method: 'GET',
        url: '/api/progress/:jobId',
        description: 'Get real-time progress status',
        note: 'Job ID format: convert_[filename]'
      }
    },
    organization: {
      uploadRoutes: 'Handles file uploads and downloads',
      conversionRoutes: 'Handles .NET to Java conversion with progress tracking'
    }
  });
});

app.listen(PORT, () => console.log(`Server listening on port ${PORT}`));