const OpenAI = require('openai');
const fs = require('fs-extra');
const path = require('path');

class GPTConversionService {
  constructor() {
    this.apiKey = process.env.OPENAI_API_KEY;
    this.convertedPath = process.env.CONVERTED_PATH || './converted';
    
    if (this.apiKey) {
      this.openai = new OpenAI({
        apiKey: this.apiKey
      });
    }
  }

  async convertCSharpToJava(csharpCode, fileName, targetFolder) {
    try {
      if (!this.apiKey || !this.openai) {
        throw new Error('OpenAI API key not configured');
      }

      const prompt = `Convert the following C# code to Java (Quarkus-compatible). 
      
      CRITICAL REQUIREMENTS:
      1. Generate COMPLETE, WORKING Java code - NO placeholder comments like "// TODO" or "// API implementation here"
      2. Use proper Quarkus annotations based on the target folder:
         - If target folder is 'resource': Use @Path, @GET, @POST, @PUT, @DELETE, @Produces, @Consumes
         - If target folder is 'entity': Use @Entity, @Table, @Id, @GeneratedValue, @Column
         - If target folder is 'repository': Use @ApplicationScoped, @Transactional, PanacheRepository
         - If target folder is 'service': Use @ApplicationScoped, @Inject
         - If target folder is 'dto': Use proper Java classes with getters/setters
         - If target folder is 'exception': Use custom exception classes
         - If target folder is 'config': Use @ConfigMapping, @ApplicationScoped
      3. Convert C# properties to Java getters/setters
      4. Use proper Java naming conventions (camelCase for methods, PascalCase for classes)
      5. Add ALL necessary imports
      6. Handle async operations with CompletableFuture or reactive streams
      7. Make it production-ready with proper error handling
      8. Ensure the code compiles and runs without modifications
      
      Target Folder: ${targetFolder}
      Original File: ${fileName}
      
      C# Code:
      ${csharpCode}`;

      const response = await this.openai.chat.completions.create({
        model: 'gpt-4',
        messages: [
          {
            role: 'system',
            content: `You are an expert Java developer specializing in Quarkus framework. Convert C# code to clean, production-ready Java code. 
            
            IMPORTANT: Generate complete, working code. Do NOT include any placeholder comments, TODO items, or incomplete implementations. 
            The code must be ready to compile and run immediately.`
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        max_tokens: 4000,
        temperature: 0.2
      });

      const javaCode = response.choices[0].message.content;
      
      // Clean up the response (remove markdown formatting if present)
      const cleanedJavaCode = this.cleanJavaCode(javaCode);
      
      return cleanedJavaCode;
    } catch (error) {
      console.error('Error converting C# to Java:', error);
      throw error;
    }
  }

  cleanJavaCode(javaCode) {
    // Remove markdown code blocks if present
    let cleaned = javaCode.replace(/```java\n?/g, '').replace(/```\n?/g, '');
    
    // Remove any leading/trailing whitespace
    cleaned = cleaned.trim();
    
    return cleaned;
  }

  async convertProjectFiles(projectPath, analysis) {
    try {
      const convertedFiles = [];
      const javaFiles = [];

      // Recursively process all C# files
      const csharpFiles = await this.findCSharpFiles(projectPath);
      
      console.log(`Found ${csharpFiles.length} C# files to convert`);
      
      // Process files one by one to maintain order and proper error handling
      for (let i = 0; i < csharpFiles.length; i++) {
        const filePath = csharpFiles[i];
        try {
          console.log(`Processing file ${i + 1}/${csharpFiles.length}: ${path.basename(filePath)}`);
          
          const csharpCode = await fs.readFile(filePath, 'utf8');
          const relativePath = path.relative(projectPath, filePath);
          const { javaFileName, targetFolder } = this.getJavaFileName(relativePath, csharpCode);
          
          console.log(`Converting: ${relativePath} -> ${javaFileName} (target: ${targetFolder})`);
          
          // Convert C# to Java with proper folder context
          const javaCode = await this.convertCSharpToJava(csharpCode, javaFileName, targetFolder);
          
          // Create the converted directory structure
          const javaFilePath = path.join(this.convertedPath, javaFileName);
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
          
          console.log(`✅ Converted: ${path.basename(filePath)} -> ${targetFolder}/${path.basename(javaFileName)}`);
          
        } catch (error) {
          console.error(`❌ Error converting file ${filePath}:`, error);
          // Continue with next file instead of failing completely
        }
      }

      console.log(`Conversion completed: ${convertedFiles.length}/${csharpFiles.length} files converted successfully`);

      return {
        convertedFiles,
        javaFiles,
        totalConverted: convertedFiles.length,
        totalFiles: csharpFiles.length
      };
    } catch (error) {
      console.error('Error converting project files:', error);
      throw error;
    }
  }

  async findCSharpFiles(dirPath) {
    const csharpFiles = [];
    
    const scanDirectory = async (currentPath) => {
      try {
        const items = await fs.readdir(currentPath);
        
        for (const item of items) {
          // Skip hidden files and common non-source directories
          if (item.startsWith('.')) continue;
          if (item === 'node_modules' || item === 'bin' || item === 'obj' || item === 'packages') continue;
          
          const itemPath = path.join(currentPath, item);
          const stats = await fs.stat(itemPath);
          
          if (stats.isDirectory()) {
            await scanDirectory(itemPath);
          } else if (path.extname(item).toLowerCase() === '.cs') {
            console.log(`🔍 Found C# file: ${path.relative(dirPath, itemPath)}`);
            csharpFiles.push(itemPath);
          }
        }
      } catch (error) {
        console.error(`Error scanning directory ${currentPath}:`, error.message);
        // Continue scanning other directories even if one fails
      }
    };
    
    await scanDirectory(dirPath);
    console.log(`📊 Total C# files found: ${csharpFiles.length}`);
    return csharpFiles;
  }

  getJavaFileName(csharpPath, csharpCode = '') {
    const ext = path.extname(csharpPath);
    const baseName = path.basename(csharpPath, ext);
    const dirName = path.dirname(csharpPath).toLowerCase();
    
    // Convert to Java naming convention
    const javaFileName = baseName + '.java';
    
    // Map C# folder structure to Quarkus structure
    let targetFolder = 'service'; // Default folder
    
    // Analyze folder names first
    if (dirName.includes('controller') || dirName.includes('api') || dirName.includes('endpoint')) {
      targetFolder = 'resource';
    } else if (dirName.includes('model') || dirName.includes('entity') || dirName.includes('domain')) {
      targetFolder = 'entity';
    } else if (dirName.includes('repository') || dirName.includes('data') || dirName.includes('dal')) {
      targetFolder = 'repository';
    } else if (dirName.includes('dto') || dirName.includes('request') || dirName.includes('response')) {
      targetFolder = 'dto';
    } else if (dirName.includes('exception') || dirName.includes('error')) {
      targetFolder = 'exception';
    } else if (dirName.includes('config') || dirName.includes('configuration')) {
      targetFolder = 'config';
    } else if (dirName.includes('service') || dirName.includes('business') || dirName.includes('logic')) {
      targetFolder = 'service';
    } else {
      // Analyze file content to determine folder
      const code = csharpCode.toLowerCase();
      
      if (code.includes('controller') || code.includes('[route]') || code.includes('[httpget]') || 
          code.includes('[httppost]') || code.includes('api') || code.includes('endpoint')) {
        targetFolder = 'resource';
      } else if (code.includes('class') && (code.includes('entity') || code.includes('model') || 
                 code.includes('table') || code.includes('dbcontext'))) {
        targetFolder = 'entity';
      } else if (code.includes('repository') || code.includes('data') || code.includes('dbcontext') ||
                 code.includes('query') || code.includes('select') || code.includes('insert')) {
        targetFolder = 'repository';
      } else if (code.includes('dto') || code.includes('request') || code.includes('response') ||
                 code.includes('viewmodel') || code.includes('model')) {
        targetFolder = 'dto';
      } else if (code.includes('exception') || code.includes('error') || code.includes('throw')) {
        targetFolder = 'exception';
      } else if (code.includes('configuration') || code.includes('config') || code.includes('setup') ||
                 code.includes('jwt') || code.includes('authentication')) {
        targetFolder = 'config';
      } else if (code.includes('service') || code.includes('business') || code.includes('logic') ||
                 code.includes('manager') || code.includes('handler')) {
        targetFolder = 'service';
      }
    }
    
    // Create proper Quarkus package structure
    const javaFilePath = path.join('src/main/java/com/example/digitalbanking', targetFolder, javaFileName);
    
    return {
      javaFileName: javaFilePath,
      targetFolder: targetFolder
    };
  }
}

module.exports = new GPTConversionService();
