require('dotenv').config();
const express = require('express');
const cors = require('cors');
const app = express();
const PORT = process.env.PORT || 8000;

// Middleware
app.use(cors());
app.use(express.json());

const uploadRoutes = require('./routes/uploads');

app.use('/api', uploadRoutes);

app.get('/', (req, res) => {
  res.json({ 
    status: 'Migration Tool API Ready',
    endpoints: {
      upload: 'POST /api/upload - Upload ZIP file and get complete migration result',
      test: 'POST /api/test - Test migration using sample zip file (DigitalBankingPortal-MySQL-Migrations.zip)',
      download: 'GET /api/download/:filename - Download generated zip file',
      progress: 'GET /api/progress/:jobId - Get real-time progress status'
    },
    description: 'Endpoints that handle: Upload -> Analyze -> Convert -> Generate Quarkus Project -> Return Result with Progress Tracking'
  });
});

app.listen(PORT, () => console.log(`Server listening on port ${PORT}`));