require('dotenv').config();
const express = require('express');
const cors = require('cors');
const bodyParser = require("body-parser");
const app = express();
const connectDB = require('./config/db');


const PORT = process.env.PORT || 8000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(bodyParser.json());

// Routes
const uploadRoutes = require('./routes/uploads');
const conversionRoutes = require('./routes/conversion');
const signupRoute = require('./routes/signupRoute');
const loginRoute = require('./routes/loginRoute');


// API End Points
app.use('/api', uploadRoutes);
app.use('/api', conversionRoutes);
app.use('/api/register', signupRoute);
app.use('/api/auth', loginRoute);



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
        method: 'POST', 
        url: '/api/download',
        description: 'Download converted zip file (requires JWT token)',
        headers: {
          'Authorization': 'Bearer <your-jwt-token>',
          'Content-Type': 'application/json'
        },
        body: {
          filename: 'converted_test_DigitalBankingPortal_2024-01-15T10-30-45-123Z.zip'
        }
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

const start = async()=>{
  try {
    await connectDB()
    app.listen(PORT, () => console.log(`Server listening on port ${PORT}`));
  } catch (error) {
    console.log(error);  
  }
}

start()