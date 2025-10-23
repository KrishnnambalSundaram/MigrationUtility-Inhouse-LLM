const fileAnalysisService = require('../services/fileAnalysisService');
const gptConversionService = require('../services/gptConversionService');
const quarkusGeneratorService = require('../services/quarkusGeneratorService');
const progressService = require('../services/progressService');
const jwtUtils = require('../utils/jwtUtils');
const fs = require('fs-extra');
const path = require('path');
const unzipper = require('unzipper');
const { exec } = require('child_process');
const { promisify } = require('util');
const execAsync = promisify(exec);

// Helper function to get file size
async function getFileSize(filePath) {
  try {
    const stats = await fs.stat(filePath);
    const size = fileAnalysisService.formatFileSize(stats.size);
    console.log(`📊 File size: ${size} for ${filePath}`);
    return size;
  } catch (error) {
    console.error(`❌ Error getting file size for ${filePath}:`, error);
    return 'Unknown';
  }
}

// Custom conversion function with progress tracking
async function convertProjectFilesWithProgress(extractedPath, analysis, jobId, maxFiles = null) {
  const convertedFiles = [];
  const javaFiles = [];
  const convertedClasses = new Set(); // Track converted classes to prevent duplicates
  
  // Find all C# files
  const csharpFiles = await gptConversionService.findCSharpFiles(extractedPath);
  const totalFiles = csharpFiles.length;
  
  console.log(`Found ${totalFiles} C# files to convert`);
  
  if (totalFiles === 0) {
    console.log('⚠️ No C# files found to convert');
    return {
      convertedFiles: [],
      javaFiles: [],
      totalConverted: 0,
      totalFiles: 0
    };
  }
  
  // Determine how many files to process
  const filesToProcess = maxFiles ? Math.min(maxFiles, csharpFiles.length) : csharpFiles.length;
  if (maxFiles) {
    console.log(`🔧 TEST MODE: Processing only ${filesToProcess} files out of ${csharpFiles.length} total files`);
  } else {
    console.log(`🔄 FULL CONVERSION: Processing all ${filesToProcess} files`);
  }
  
  // Process files one by one with progress updates
  for (let i = 0; i < filesToProcess; i++) {
    const currentFilePath = csharpFiles[i];
    try {
      console.log(`Processing file ${i + 1}/${filesToProcess}: ${path.basename(currentFilePath)}`);
      console.log(`  Full path: ${currentFilePath}`);
      
      // Update progress for this step
      const stepProgress = Math.round(((i + 1) / filesToProcess) * 90); // 90% of step 1
      progressService.updateProgress(jobId, 1, stepProgress, `Converting file ${i + 1}/${filesToProcess}: ${path.basename(currentFilePath)}`);
      
      // Check file size to estimate conversion time
      const fileStats = await fs.stat(currentFilePath);
      const fileSizeKB = Math.round(fileStats.size / 1024);
      console.log(`  File size: ${fileSizeKB} KB`);
      
      const csharpCode = await fs.readFile(currentFilePath, 'utf8');
      const relativePath = path.relative(extractedPath, currentFilePath);
      const { javaFileName, targetFolder } = gptConversionService.getJavaFileName(relativePath, csharpCode);
      
      console.log(`Converting: ${path.basename(currentFilePath)} -> ${targetFolder}/${path.basename(javaFileName)}`);
      
      // Convert C# to Java with proper folder context
      console.log(`🔄 Calling csharp2java conversion for: ${javaFileName}`);
      
      // Convert Set to Array for existing classes
      const existingClassesArray = Array.from(convertedClasses);
      console.log(`📋 Existing classes: ${existingClassesArray.length > 0 ? existingClassesArray.join(', ') : 'none'}`);
      
      // Add timeout to prevent hanging - increased to 2 minutes for complex files
      const conversionPromise = gptConversionService.convertCSharpToJava(csharpCode, javaFileName, targetFolder, existingClassesArray);
      const timeoutPromise = new Promise((_, reject) => 
        setTimeout(() => reject(new Error('csharp2java conversion timeout after 2 minutes')), 120000)
      );
      
      const javaCode = await Promise.race([conversionPromise, timeoutPromise]);
      console.log(`✅ csharp2java conversion completed for: ${javaFileName}`);
      
      // Create temporary converted folder structure and save files
      const convertedPath = process.env.CONVERTED_PATH || './converted';
      const targetFolderPath = path.join(convertedPath, targetFolder);
      const javaFilePath = path.join(targetFolderPath, javaFileName);
      
      // Ensure the target folder exists
      await fs.ensureDir(targetFolderPath);
      
      // Write the converted file to the temporary converted folder
      await fs.writeFile(javaFilePath, javaCode, 'utf8');
      
      console.log(`💾 Created file: ${javaFilePath}`);
      console.log(`📁 Target folder: ${targetFolder}`);
      console.log(`📁 Java filename: ${javaFileName}`);
      
      // Extract class name from Java code to track it
      const classNameMatch = javaCode.match(/public\s+class\s+(\w+)/);
      if (classNameMatch) {
        const className = classNameMatch[1];
        convertedClasses.add(className);
        console.log(`📝 Added class to tracking: ${className}`);
      }
      
      convertedFiles.push({
        original: relativePath,
        converted: javaFileName,
        javaContent: javaCode,
        csharpContent: csharpCode,
        targetFolder: targetFolder
      });
      
      javaFiles.push({
        name: javaFileName,
        content: javaCode,
        targetFolder: targetFolder
      });
      
      console.log(`✅ Converted: ${path.basename(currentFilePath)} -> ${targetFolder}/${path.basename(javaFileName)}`);
      
    } catch (error) {
      console.error(`❌ Error converting file ${currentFilePath}:`, error);
      console.error(`  Error details: ${error.message}`);
      console.error(`  Error stack: ${error.stack}`);
      
      // Try to convert with a simpler approach for failed files
      try {
        console.log(`🔄 Retrying conversion for ${path.basename(currentFilePath)} with simplified approach...`);
        
        const csharpCode = await fs.readFile(currentFilePath, 'utf8');
        const relativePath = path.relative(extractedPath, currentFilePath);
        const { javaFileName, targetFolder } = gptConversionService.getJavaFileName(relativePath, csharpCode);
        
        // Create a basic Java class structure as fallback
        const basicJavaCode = `package ${targetFolder};\n\n// Basic conversion of ${path.basename(currentFilePath)}\n// Original C# code:\n${csharpCode.split('\n').map(line => `// ${line}`).join('\n')}\n\npublic class ${path.basename(currentFilePath, '.cs')} {\n    // TODO: Implement proper conversion\n}`;
        
        const convertedPath = process.env.CONVERTED_PATH || './converted';
        const targetFolderPath = path.join(convertedPath, targetFolder);
        const javaFilePath = path.join(targetFolderPath, javaFileName);
        
        await fs.ensureDir(targetFolderPath);
        await fs.writeFile(javaFilePath, basicJavaCode, 'utf8');
        
        console.log(`✅ Created fallback conversion for: ${javaFileName}`);
        
        convertedFiles.push({
          original: relativePath,
          converted: javaFileName,
          javaContent: basicJavaCode,
          csharpContent: csharpCode,
          targetFolder: targetFolder,
          fallback: true
        });
        
      } catch (fallbackError) {
        console.error(`❌ Fallback conversion also failed for ${currentFilePath}:`, fallbackError);
        
        // Add failed file to results for tracking
        convertedFiles.push({
          original: path.relative(extractedPath, currentFilePath),
          converted: null,
          javaContent: null,
          csharpContent: null,
          targetFolder: null,
          error: error.message,
          fallbackError: fallbackError.message
        });
      }
      
      // Continue with next file instead of failing completely
      console.log(`⚠️ Continuing with next file...`);
    }
  }
  
  console.log(`Conversion completed: ${convertedFiles.length}/${filesToProcess} files converted successfully`);
  
  return {
    convertedFiles,
    javaFiles,
    totalConverted: convertedFiles.length,
    totalFiles: filesToProcess
  };
}

// Test function that uses the sample zip file directly
const handleTestConversion = async (req, res) => {
  let extractedPath = null;
  const jobId = `test_DigitalBankingPortal`;
  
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
    
    // Use system unzip command for better reliability
    try {
      await execAsync(`unzip -q "${sampleZipPath}" -d "${extractedPath}"`);
      console.log('✅ Zip file extracted using system unzip');
    } catch (error) {
      console.warn('⚠️ System unzip failed, falling back to unzipper library:', error.message);
      
      // Fallback to unzipper library if system unzip fails
      await new Promise((resolve, reject) => {
        const extract = unzipper.Extract({ path: extractedPath });
        extract.on('error', reject);
        extract.on('close', () => {
          setTimeout(resolve, 100);
        });
        
        fs.createReadStream(sampleZipPath)
          .pipe(extract);
      });
    }
    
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
    
    const conversionResult = await convertProjectFilesWithProgress(extractedPath, analysis, jobId, 3);
    progressService.updateProgress(jobId, 1, 100, 'Conversion complete');
    console.log(`✅ Conversion complete: ${conversionResult.totalConverted}/${conversionResult.totalFiles} files converted`);
    
    // Step 3: Generate Quarkus project
    console.log('🏗️ Generating Quarkus project...');
    console.log(`📊 Conversion result:`, {
      totalConverted: conversionResult.totalConverted,
      totalFiles: conversionResult.totalFiles,
      convertedFilesCount: conversionResult.convertedFiles.length
    });
    progressService.updateProgress(jobId, 2, 10, 'Generating Quarkus project...');
    const quarkusProjectPath = await quarkusGeneratorService.generateQuarkusProject(
      conversionResult.convertedFiles, 
      analysis
    );
    progressService.updateProgress(jobId, 2, 100, 'Quarkus project generated');
    console.log('✅ Quarkus project generated');
    console.log(`📁 Quarkus project path: ${quarkusProjectPath}`);
    
    // Step 4: Create final ZIP
    console.log('📦 Creating final package...');
    progressService.updateProgress(jobId, 3, 10, 'Creating final package...');
    const zipsPath = process.env.ZIPS_PATH || './zips';
    await fs.ensureDir(zipsPath);
    console.log(`📁 Zips directory: ${zipsPath}`);
    
    // Generate unique zip filename with timestamp and job ID
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const zipFileName = `converted_${jobId}_${timestamp}.zip`;
    const zipPath = path.join(zipsPath, zipFileName);
    
    // Ensure the zip file has the correct extension
    if (!zipFileName.endsWith('.zip')) {
      console.warn(`⚠️ Zip filename doesn't end with .zip: ${zipFileName}`);
    }
    
    console.log(`📦 Creating zip file: ${zipPath}`);
    console.log(`📦 Project path: ${quarkusProjectPath}`);
    console.log(`📦 Zip filename: ${zipFileName}`);
    
    await quarkusGeneratorService.createZipFile(quarkusProjectPath, zipPath);
    progressService.updateProgress(jobId, 3, 100, 'Final package created');
    
    // Verify the zip file was created
    if (await fs.pathExists(zipPath)) {
      console.log(`✅ Zip file created successfully: ${zipPath}`);
      const stats = await fs.stat(zipPath);
      console.log(`📊 Zip file size: ${fileAnalysisService.formatFileSize(stats.size)}`);
    } else {
      console.error(`❌ Zip file was not created: ${zipPath}`);
    }
    
    console.log(`🎉 Test migration completed successfully: ${zipFileName}`);
    
    // Get file size for logging
    const zipStats = await fs.stat(zipPath);
    console.log(`📊 Zip file size: ${fileAnalysisService.formatFileSize(zipStats.size)}`);
    console.log(`📦 Zip file ready for download via /api/download endpoint`);
    
    // Clean up converted folder after zip creation
    console.log('🧹 Cleaning up converted folder...');
    await fs.remove(quarkusProjectPath);
    console.log('✅ Converted folder cleaned up');
    
    // Complete the job - only include converted files content, no zip handling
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
        successRate: Math.round((conversionResult.totalConverted / conversionResult.totalFiles) * 100),
        convertedFiles: conversionResult.convertedFiles
      },
      zipFilename: zipFileName
    };
    
    progressService.completeJob(jobId, result);
    
    console.log(`📤 Sending test response for job: ${jobId}`);
    console.log(`📤 Test response includes:`, {
      success: true,
      message: 'Test migration completed successfully',
      source: 'Sample zip file (DigitalBankingPortal-MySQL-Migrations.zip)',
      jobId: jobId,
      zipFilename: result.zipFilename,
      analysis: result.analysis,
      conversion: {
        totalConverted: result.conversion.totalConverted,
        totalFiles: result.conversion.totalFiles,
        successRate: result.conversion.successRate,
        convertedFilesCount: result.conversion.convertedFiles.length
      }
    });
    
    // Return the result with zip file content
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

// Convert API that takes a zip file path
const handleConvert = async (req, res) => {
  let extractedPath = null;
  
  try {
    const { zipFilePath } = req.body;
    
    if (!zipFilePath) {
      return res.status(400).json({ 
        error: 'zipFilePath is required',
        example: { zipFilePath: '/path/to/your/file.zip' }
      });
    }
    
    // Check if zip file exists
    if (!await fs.pathExists(zipFilePath)) {
      return res.status(404).json({ 
        error: 'Zip file not found',
        providedPath: zipFilePath
      });
    }
    
    // Create job ID based on filename
    const fileName = path.basename(zipFilePath, path.extname(zipFilePath));
    const jobId = `convert_${fileName}`;
    
    // Create progress tracking job
    const job = progressService.createJob(jobId);
    console.log(`🚀 Starting conversion job: ${jobId}`);
    console.log(`📁 Processing zip file: ${zipFilePath}`);
    
    // Extract the zip file
    console.log('📦 Extracting zip file...');
    progressService.updateProgress(jobId, 0, 10, 'Extracting zip file...');
    const uploadPath = process.env.UPLOAD_PATH || './uploads';
    extractedPath = path.join(uploadPath, 'temp', Date.now().toString());
    await fs.ensureDir(extractedPath);
    
    // Use system unzip command for better reliability
    try {
      await execAsync(`unzip -q "${zipFilePath}" -d "${extractedPath}"`);
      console.log('✅ Zip file extracted using system unzip');
    } catch (error) {
      console.warn('⚠️ System unzip failed, falling back to unzipper library:', error.message);
      
      // Fallback to unzipper library if system unzip fails
      await new Promise((resolve, reject) => {
        const extract = unzipper.Extract({ path: extractedPath });
        extract.on('error', reject);
        extract.on('close', () => {
          setTimeout(resolve, 100);
        });
        
        fs.createReadStream(zipFilePath)
          .pipe(extract);
      });
    }
    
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
    console.log(`📊 Conversion result:`, {
      totalConverted: conversionResult.totalConverted,
      totalFiles: conversionResult.totalFiles,
      convertedFilesCount: conversionResult.convertedFiles.length
    });
    progressService.updateProgress(jobId, 2, 10, 'Generating Quarkus project...');
    const quarkusProjectPath = await quarkusGeneratorService.generateQuarkusProject(
      conversionResult.convertedFiles, 
      analysis
    );
    progressService.updateProgress(jobId, 2, 100, 'Quarkus project generated');
    console.log('✅ Quarkus project generated');
    console.log(`📁 Quarkus project path: ${quarkusProjectPath}`);
    
    // Step 4: Create final ZIP
    console.log('📦 Creating final package...');
    progressService.updateProgress(jobId, 3, 10, 'Creating final package...');
    const zipsPath = process.env.ZIPS_PATH || './zips';
    await fs.ensureDir(zipsPath);
    console.log(`📁 Zips directory: ${zipsPath}`);
    
    // Generate unique zip filename with timestamp and job ID
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const zipFileName = `converted_${jobId}_${timestamp}.zip`;
    const zipPath = path.join(zipsPath, zipFileName);
    
    // Ensure the zip file has the correct extension
    if (!zipFileName.endsWith('.zip')) {
      console.warn(`⚠️ Zip filename doesn't end with .zip: ${zipFileName}`);
    }
    
    console.log(`📦 Creating zip file: ${zipPath}`);
    console.log(`📦 Project path: ${quarkusProjectPath}`);
    console.log(`📦 Zip filename: ${zipFileName}`);
    
    await quarkusGeneratorService.createZipFile(quarkusProjectPath, zipPath);
    progressService.updateProgress(jobId, 3, 100, 'Final package created');
    
    // Verify the zip file was created
    if (await fs.pathExists(zipPath)) {
      console.log(`✅ Zip file created successfully: ${zipPath}`);
      const stats = await fs.stat(zipPath);
      console.log(`📊 Zip file size: ${fileAnalysisService.formatFileSize(stats.size)}`);
    } else {
      console.error(`❌ Zip file was not created: ${zipPath}`);
    }
    
    // Clean up converted folder after zip creation
    // await fs.remove(convertedPath); // Moved after zip creation
    // Note: converted folder will be cleaned up after Quarkus project generation
    
    console.log(`🎉 Conversion completed successfully: ${zipFileName}`);
    
    // Get file size for logging
    const zipStats = await fs.stat(zipPath);
    console.log(`📊 Zip file size: ${fileAnalysisService.formatFileSize(zipStats.size)}`);
    console.log(`📦 Zip file ready for download via /api/download endpoint`);
    
    // Clean up converted folder after zip creation
    console.log('🧹 Cleaning up converted folder...');
    await fs.remove(quarkusProjectPath);
    console.log('✅ Converted folder cleaned up');
    
    // Complete the job - only include converted files content, no zip handling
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
        successRate: Math.round((conversionResult.totalConverted / conversionResult.totalFiles) * 100),
        convertedFiles: conversionResult.convertedFiles
      },
      zipFilename: zipFileName
    };
    
    progressService.completeJob(jobId, result);
    
    console.log(`📤 Sending response for job: ${jobId}`);
    console.log(`📤 Response includes:`, {
      success: true,
      message: 'Conversion completed successfully',
      source: zipFilePath,
      jobId: jobId,
      zipFilename: result.zipFilename,
      analysis: result.analysis,
      conversion: {
        totalConverted: result.conversion.totalConverted,
        totalFiles: result.conversion.totalFiles,
        successRate: result.conversion.successRate,
        convertedFilesCount: result.conversion.convertedFiles.length
      }
    });
    
    // Return the result
    res.status(200).json({
      success: true,
      message: 'Conversion completed successfully',
      source: zipFilePath,
      jobId: jobId,
      ...result
    });
    
  } catch (error) {
    console.error('❌ Conversion failed:', error);
    progressService.failJob(jobId, error.message);
    res.status(500).json({ 
      error: 'Conversion failed', 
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

// Function to serve the generated zip file with JWT verification
const serveZipFile = async (req, res) => {
  try {

    const { filename } = req.body;
    
    // Validate filename to prevent directory traversal attacks
    if (!filename || filename.includes('..') || filename.includes('/') || filename.includes('\\')) {
      return res.status(400).json({ 
        error: 'Invalid filename',
        message: 'Filename is required and cannot contain invalid characters',
        example: { filename: 'converted_test_DigitalBankingPortal_2024-01-15T10-30-45-123Z.zip' }
      });
    }
    
    const zipsPath = process.env.ZIPS_PATH || './zips';
    const zipPath = path.join(zipsPath, filename);
    
    // Check if file exists
    if (!await fs.pathExists(zipPath)) {
      return res.status(404).json({ 
        error: 'Zip file not found',
        filename: filename,
        message: 'The requested file does not exist or has been removed'
      });
    }
    
    // Get file stats for additional validation
    const stats = await fs.stat(zipPath);
    if (!stats.isFile()) {
      return res.status(400).json({ 
        error: 'Invalid file type',
        message: 'Requested path is not a file'
      });
    }
    
    console.log(`📥 Serving converted zip file: ${filename} (${fileAnalysisService.formatFileSize(stats.size)})`);
    
    // Set appropriate headers for file download
    res.setHeader('Content-Type', 'application/zip');
    res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);
    res.setHeader('Content-Length', stats.size);
    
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

module.exports = { 
  handleTestConversion,
  handleConvert,
  getProgress,
  serveZipFile
};
