const fileAnalysisService = require('../services/fileAnalysisService');
const gptConversionService = require('../services/gptConversionService');
const quarkusGeneratorService = require('../services/quarkusGeneratorService');
const progressService = require('../services/progressService');
const fs = require('fs-extra');
const path = require('path');
const unzipper = require('unzipper');

const handleUpload = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No ZIP file uploaded' });
    }

    console.log(`📁 Processing uploaded file: ${req.file.filename}`);
    
    // Step 1: Analyze the project
    console.log('🔍 Analyzing .NET project...');
    const analysis = await fileAnalysisService.analyzeDotNetProject(req.file.path);
    console.log(`✅ Analysis complete: ${analysis.csharpFiles} C# files found`);
    
    // Step 2: Convert C# to Java
    console.log('🔄 Starting C# to Java conversion...');
    const conversionResult = await convertProjectFiles(req.file.path, analysis);
    console.log(`✅ Conversion complete: ${conversionResult.totalConverted}/${conversionResult.totalFiles} files converted`);
    
    // Step 3: Generate Quarkus project
    console.log('🏗️ Generating Quarkus project...');
    const projectPath = await quarkusGeneratorService.generateQuarkusProject(
      conversionResult.convertedFiles, 
      analysis
    );
    console.log('✅ Quarkus project generated');
    
    // Step 4: Create final ZIP
    console.log('📦 Creating final package...');
    const zipsPath = process.env.ZIPS_PATH || './zips';
    await fs.ensureDir(zipsPath);
    
    const zipFileName = `${analysis.solutionName.replace('.sln', '')}_migrated_${Date.now()}.zip`;
    const zipPath = path.join(zipsPath, zipFileName);
    
    await quarkusGeneratorService.createZipFile(projectPath, zipPath);
    
    // Clean up temporary files
    await fs.remove(projectPath);
    
    console.log(`🎉 Migration completed successfully: ${zipFileName}`);
    
    // Return the result with download link
    res.status(200).json({
      success: true,
      message: 'Migration completed successfully',
      analysis: {
        totalFiles: analysis.totalFiles,
        csharpFiles: analysis.csharpFiles,
        solutionName: analysis.solutionName,
        linesOfCode: analysis.linesOfCode,
        fileSize: fileAnalysisService.formatFileSize(analysis.fileSize),
        namespaces: analysis.namespaces,
        classes: analysis.classes.length,
        dependencies: analysis.dependencies
      },
      conversion: {
        totalConverted: conversionResult.totalConverted,
        totalFiles: conversionResult.totalFiles,
        successRate: Math.round((conversionResult.totalConverted / conversionResult.totalFiles) * 100)
      },
      download: {
        filename: zipFileName,
        path: zipPath,
        size: await getFileSize(zipPath),
        url: `/api/download/${zipFileName}`
      }
    });
    
  } catch (error) {
    console.error('❌ Migration failed:', error);
    res.status(500).json({ 
      error: 'Migration failed', 
      details: error.message 
    });
  }
};

// Helper function to get file size
async function getFileSize(filePath) {
  try {
    const stats = await fs.stat(filePath);
    return fileAnalysisService.formatFileSize(stats.size);
  } catch (error) {
    return 'Unknown';
  }
}

// Custom conversion function for the single API flow
async function convertProjectFiles(projectPath, analysis) {
  const convertedFiles = [];
  const javaFiles = [];
  
  // Find all C# files
  const csharpFiles = await gptConversionService.findCSharpFiles(projectPath);
  const totalFiles = csharpFiles.length;
  
  console.log(`Found ${totalFiles} C# files to convert`);
  
  // Process files one by one
  for (let i = 0; i < csharpFiles.length; i++) {
    const currentFilePath = csharpFiles[i];
    try {
      console.log(`Processing file ${i + 1}/${totalFiles}: ${path.basename(currentFilePath)}`);
      console.log(`  Full path: ${currentFilePath}`);
      
      const csharpCode = await fs.readFile(currentFilePath, 'utf8');
      const relativePath = path.relative(projectPath, currentFilePath);
      const { javaFileName, targetFolder } = gptConversionService.getJavaFileName(relativePath, csharpCode);
      
      console.log(`Converting: ${path.basename(currentFilePath)} -> ${targetFolder}/${path.basename(javaFileName)}`);
      
      // Convert C# to Java with proper folder context
      const javaCode = await gptConversionService.convertCSharpToJava(csharpCode, javaFileName, targetFolder);
      
      // Create the converted directory structure
      const javaFilePath = path.join(process.env.CONVERTED_PATH || './converted', javaFileName);
      await fs.ensureDir(path.dirname(javaFilePath));
      await fs.writeFile(javaFilePath, javaCode, 'utf8');
      
      convertedFiles.push({
        original: relativePath,
        converted: javaFileName,
        path: javaFilePath,
        targetFolder: targetFolder
      });
      
      javaFiles.push({
        name: javaFileName,
        content: javaCode,
        path: javaFilePath,
        targetFolder: targetFolder
      });
      
      console.log(`✅ Converted: ${path.basename(currentFilePath)} -> ${targetFolder}/${path.basename(javaFileName)}`);
      
    } catch (error) {
      console.error(`❌ Error converting file ${currentFilePath}:`, error);
      console.error(`  Error details: ${error.message}`);
      // Continue with next file instead of failing completely
    }
  }
  
  console.log(`Conversion completed: ${convertedFiles.length}/${totalFiles} files converted successfully`);
  
  return {
    convertedFiles,
    javaFiles,
    totalConverted: convertedFiles.length,
    totalFiles: totalFiles
  };
}

// Test function that uses the sample zip file directly
const handleTestConversion = async (req, res) => {
  let extractedPath = null;
  const jobId = `test_${Date.now()}`;
  
  try {
    // Create progress tracking job
    const job = progressService.createJob(jobId);
    console.log(`🚀 Starting test migration job: ${jobId}`);
    
    const sampleZipPath = path.join(__dirname, '..', 'dotnet_zip', 'DigitalBankingPortal-MySQL-Migrations.zip');
    
    // Check if sample file exists
    if (!await fs.pathExists(sampleZipPath)) {
      progressService.failJob(jobId, 'Sample zip file not found');
      return res.status(404).json({ 
        error: 'Sample zip file not found',
        expectedPath: sampleZipPath
      });
    }

    console.log(`📁 Processing sample file: ${sampleZipPath}`);
    
    // Extract the zip file first
    console.log('📦 Extracting zip file...');
    progressService.updateProgress(jobId, 0, 10, 'Extracting zip file...');
    const uploadPath = process.env.UPLOAD_PATH || './uploads';
    extractedPath = path.join(uploadPath, 'temp', Date.now().toString());
    await fs.ensureDir(extractedPath);
    
    await fs.createReadStream(sampleZipPath)
      .pipe(unzipper.Extract({ path: extractedPath }))
      .promise();
    
    console.log(`✅ Zip file extracted to: ${extractedPath}`);
    
    // Step 1: Analyze the project
    console.log('🔍 Analyzing .NET project...');
    progressService.updateProgress(jobId, 0, 50, 'Analyzing .NET project...');
    const analysis = await fileAnalysisService.analyzeDotNetProjectFromDirectory(extractedPath);
    progressService.updateProgress(jobId, 0, 100, 'Analysis complete');
    console.log(`✅ Analysis complete: ${analysis.csharpFiles} C# files found`);
    
    // Step 2: Convert C# to Java
    console.log('🔄 Starting C# to Java conversion...');
    progressService.updateProgress(jobId, 1, 10, 'Starting C# to Java conversion...');
    
    // Debug: List all C# files found
    const csharpFiles = await gptConversionService.findCSharpFiles(extractedPath);
    console.log(`🔍 Found ${csharpFiles.length} C# files:`);
    csharpFiles.forEach((file, index) => {
      console.log(`  ${index + 1}. ${path.relative(extractedPath, file)}`);
    });
    
    const conversionResult = await convertProjectFilesWithProgress(extractedPath, analysis, jobId);
    progressService.updateProgress(jobId, 1, 100, 'Conversion complete');
    console.log(`✅ Conversion complete: ${conversionResult.totalConverted}/${conversionResult.totalFiles} files converted`);
    
    // Step 3: Generate Quarkus project
    console.log('🏗️ Generating Quarkus project...');
    progressService.updateProgress(jobId, 2, 10, 'Generating Quarkus project...');
    const projectPath = await quarkusGeneratorService.generateQuarkusProject(
      conversionResult.convertedFiles, 
      analysis
    );
    progressService.updateProgress(jobId, 2, 100, 'Quarkus project generated');
    console.log('✅ Quarkus project generated');
    
    // Step 4: Create final ZIP
    console.log('📦 Creating final package...');
    progressService.updateProgress(jobId, 3, 10, 'Creating final package...');
    const zipsPath = process.env.ZIPS_PATH || './zips';
    await fs.ensureDir(zipsPath);
    
    const zipFileName = `${analysis.solutionName.replace('.sln', '')}_migrated_${Date.now()}.zip`;
    const zipPath = path.join(zipsPath, zipFileName);
    
    await quarkusGeneratorService.createZipFile(projectPath, zipPath);
    progressService.updateProgress(jobId, 3, 100, 'Final package created');
    
    // Clean up temporary files
    await fs.remove(projectPath);
    
    console.log(`🎉 Test migration completed successfully: ${zipFileName}`);
    
    // Complete the job
    const result = {
      analysis: {
        totalFiles: analysis.totalFiles,
        csharpFiles: analysis.csharpFiles,
        solutionName: analysis.solutionName,
        linesOfCode: analysis.linesOfCode,
        fileSize: fileAnalysisService.formatFileSize(analysis.fileSize),
        namespaces: analysis.namespaces,
        classes: analysis.classes.length,
        dependencies: analysis.dependencies
      },
      conversion: {
        totalConverted: conversionResult.totalConverted,
        totalFiles: conversionResult.totalFiles,
        successRate: Math.round((conversionResult.totalConverted / conversionResult.totalFiles) * 100)
      },
      download: {
        filename: zipFileName,
        path: zipPath,
        size: await getFileSize(zipPath),
        url: `/api/download/${zipFileName}`
      }
    };
    
    progressService.completeJob(jobId, result);
    
    // Return the result with download link
    res.status(200).json({
      success: true,
      message: 'Test migration completed successfully',
      source: 'Sample zip file (DigitalBankingPortal-MySQL-Migrations.zip)',
      jobId: jobId,
      ...result
    });
    
  } catch (error) {
    console.error('❌ Test migration failed:', error);
    progressService.failJob(jobId, error.message);
    res.status(500).json({ 
      error: 'Test migration failed', 
      details: error.message,
      jobId: jobId
    });
  } finally {
    // Clean up extracted directory
    if (extractedPath && await fs.pathExists(extractedPath)) {
      await fs.remove(extractedPath);
      console.log('🧹 Cleaned up extracted directory');
    }
  }
};

// Custom conversion function with progress tracking
async function convertProjectFilesWithProgress(projectPath, analysis, jobId) {
  const convertedFiles = [];
  const javaFiles = [];
  
  // Find all C# files
  const csharpFiles = await gptConversionService.findCSharpFiles(projectPath);
  const totalFiles = csharpFiles.length;
  
  console.log(`Found ${totalFiles} C# files to convert`);
  
  // Process files one by one with progress updates
  for (let i = 0; i < csharpFiles.length; i++) {
    const currentFilePath = csharpFiles[i];
    try {
      console.log(`Processing file ${i + 1}/${totalFiles}: ${path.basename(currentFilePath)}`);
      console.log(`  Full path: ${currentFilePath}`);
      
      // Update progress for this step
      const stepProgress = Math.round(((i + 1) / totalFiles) * 90); // 90% of step 1
      progressService.updateProgress(jobId, 1, stepProgress, `Converting file ${i + 1}/${totalFiles}: ${path.basename(currentFilePath)}`);
      
      const csharpCode = await fs.readFile(currentFilePath, 'utf8');
      const relativePath = path.relative(projectPath, currentFilePath);
      const { javaFileName, targetFolder } = gptConversionService.getJavaFileName(relativePath, csharpCode);
      
      console.log(`Converting: ${path.basename(currentFilePath)} -> ${targetFolder}/${path.basename(javaFileName)}`);
      
      // Convert C# to Java with proper folder context
      const javaCode = await gptConversionService.convertCSharpToJava(csharpCode, javaFileName, targetFolder);
      
      // Create the converted directory structure
      const javaFilePath = path.join(process.env.CONVERTED_PATH || './converted', javaFileName);
      await fs.ensureDir(path.dirname(javaFilePath));
      await fs.writeFile(javaFilePath, javaCode, 'utf8');
      
      convertedFiles.push({
        original: relativePath,
        converted: javaFileName,
        path: javaFilePath,
        targetFolder: targetFolder
      });
      
      javaFiles.push({
        name: javaFileName,
        content: javaCode,
        path: javaFilePath,
        targetFolder: targetFolder
      });
      
      console.log(`✅ Converted: ${path.basename(currentFilePath)} -> ${targetFolder}/${path.basename(javaFileName)}`);
      
    } catch (error) {
      console.error(`❌ Error converting file ${currentFilePath}:`, error);
      console.error(`  Error details: ${error.message}`);
      // Continue with next file instead of failing completely
    }
  }
  
  console.log(`Conversion completed: ${convertedFiles.length}/${totalFiles} files converted successfully`);
  
  return {
    convertedFiles,
    javaFiles,
    totalConverted: convertedFiles.length,
    totalFiles: totalFiles
  };
}

// Function to serve the generated zip file
const serveZipFile = async (req, res) => {
  try {
    const filename = req.params.filename;
    const zipsPath = process.env.ZIPS_PATH || './zips';
    const zipPath = path.join(zipsPath, filename);
    
    // Check if file exists
    if (!await fs.pathExists(zipPath)) {
      return res.status(404).json({ 
        error: 'Zip file not found',
        filename: filename
      });
    }
    
    // Set appropriate headers for file download
    res.setHeader('Content-Type', 'application/zip');
    res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);
    
    // Stream the file to the client
    const fileStream = fs.createReadStream(zipPath);
    fileStream.pipe(res);
    
    fileStream.on('error', (error) => {
      console.error('Error streaming zip file:', error);
      if (!res.headersSent) {
        res.status(500).json({ error: 'Error streaming file' });
      }
    });
    
  } catch (error) {
    console.error('Error serving zip file:', error);
    res.status(500).json({ 
      error: 'Error serving zip file', 
      details: error.message 
    });
  }
};

// Function to get progress status
const getProgress = async (req, res) => {
  try {
    const jobId = req.params.jobId;
    const job = progressService.getJob(jobId);
    
    if (!job) {
      return res.status(404).json({ 
        error: 'Job not found',
        jobId: jobId
      });
    }
    
    res.status(200).json({
      success: true,
      job: job
    });
    
  } catch (error) {
    console.error('Error getting progress:', error);
    res.status(500).json({ 
      error: 'Error getting progress', 
      details: error.message 
    });
  }
};

module.exports = { 
  handleUpload,
  handleTestConversion,
  serveZipFile,
  getProgress
};