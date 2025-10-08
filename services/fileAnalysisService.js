const fs = require('fs-extra');
const path = require('path');
const unzipper = require('unzipper');
const { exec } = require('child_process');
const { promisify } = require('util');
const execAsync = promisify(exec);

class FileAnalysisService {
  constructor() {
    this.uploadPath = process.env.UPLOAD_PATH || './uploads';
    this.convertedPath = process.env.CONVERTED_PATH || './converted';
  }

  async analyzeDotNetProject(zipFilePath) {
    try {
      const analysis = {
        totalFiles: 0,
        csharpFiles: 0,
        solutionName: '',
        linesOfCode: 0,
        fileSize: 0,
        namespaces: [],
        classes: [],
        dependencies: []
      };

      // Extract zip file using system unzip command for better reliability
      const extractPath = path.join(this.uploadPath, 'temp', Date.now().toString());
      await fs.ensureDir(extractPath);
      
      try {
        // Use system unzip command which is more reliable than the unzipper library
        await execAsync(`unzip -q "${zipFilePath}" -d "${extractPath}"`);
        console.log('✅ Zip file extracted using system unzip');
      } catch (error) {
        console.warn('⚠️ System unzip failed, falling back to unzipper library:', error.message);
        
        // Fallback to unzipper library if system unzip fails
        await new Promise((resolve, reject) => {
          const extract = unzipper.Extract({ path: extractPath });
          extract.on('error', reject);
          extract.on('close', () => {
            setTimeout(resolve, 100);
          });
          
          fs.createReadStream(zipFilePath)
            .pipe(extract);
        });
      }

      // Analyze extracted files
      await this.analyzeDirectory(extractPath, analysis);

      // Clean up temp directory
      await fs.remove(extractPath);

      return analysis;
    } catch (error) {
      console.error('Error analyzing .NET project:', error);
      throw error;
    }
  }

  async analyzeDotNetProjectFromDirectory(dirPath) {
    try {
      const analysis = {
        totalFiles: 0,
        csharpFiles: 0,
        solutionName: '',
        linesOfCode: 0,
        fileSize: 0,
        namespaces: [],
        classes: [],
        dependencies: []
      };

      // Analyze directory directly (no extraction needed)
      await this.analyzeDirectory(dirPath, analysis);

      return analysis;
    } catch (error) {
      console.error('Error analyzing .NET project from directory:', error);
      throw error;
    }
  }

  async analyzeDirectory(dirPath, analysis) {
    try {
      const items = await fs.readdir(dirPath);
      
      for (const item of items) {
        // Skip hidden files and common non-source directories
        if (item.startsWith('.')) continue;
        if (item === 'node_modules' || item === 'bin' || item === 'obj' || item === 'packages') continue;
        
        const itemPath = path.join(dirPath, item);
        const stats = await fs.stat(itemPath);
        
        if (stats.isDirectory()) {
          await this.analyzeDirectory(itemPath, analysis);
        } else {
          analysis.totalFiles++;
          analysis.fileSize += stats.size;
          
          const ext = path.extname(item).toLowerCase();
          
          if (ext === '.cs') {
            analysis.csharpFiles++;
            console.log(`📄 Found C# file: ${path.relative(process.cwd(), itemPath)}`);
            await this.analyzeCSharpFile(itemPath, analysis);
          }
          
          if (item.endsWith('.sln')) {
            analysis.solutionName = item;
          }
        }
      }
    } catch (error) {
      console.error(`Error analyzing directory ${dirPath}:`, error.message);
      // Continue with other directories even if one fails
    }
  }

  async analyzeCSharpFile(filePath, analysis) {
    try {
      const content = await fs.readFile(filePath, 'utf8');
      const lines = content.split('\n');
      analysis.linesOfCode += lines.length;

      // Extract namespaces
      const namespaceRegex = /namespace\s+([A-Za-z0-9_.]+)/g;
      let match;
      while ((match = namespaceRegex.exec(content)) !== null) {
        if (!analysis.namespaces.includes(match[1])) {
          analysis.namespaces.push(match[1]);
        }
      }

      // Extract classes
      const classRegex = /class\s+([A-Za-z0-9_]+)/g;
      while ((match = classRegex.exec(content)) !== null) {
        analysis.classes.push(match[1]);
      }

      // Extract dependencies (using statements)
      const usingRegex = /using\s+([A-Za-z0-9_.]+);/g;
      while ((match = usingRegex.exec(content)) !== null) {
        if (!analysis.dependencies.includes(match[1])) {
          analysis.dependencies.push(match[1]);
        }
      }
    } catch (error) {
      console.error(`Error analyzing C# file ${filePath}:`, error);
    }
  }

  formatFileSize(bytes) {
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    if (bytes === 0) return '0 Bytes';
    const i = Math.floor(Math.log(bytes) / Math.log(1024));
    return Math.round(bytes / Math.pow(1024, i) * 100) / 100 + ' ' + sizes[i];
  }
}

module.exports = new FileAnalysisService();
