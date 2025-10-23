const OpenAI = require('openai');
const fs = require('fs-extra');
const path = require('path');
const axios = require("axios");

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

  async convertCSharpToJava(csharpCode, fileName, targetFolder, existingClasses = []) {
    // {/*   
       try {
          if (!this.apiKey || !this.openai) {
            throw new Error('OpenAI API key not configured');
          }

          // Create a list of existing classes to avoid duplicates
          const existingClassesList = existingClasses.length > 0
            ? `\n\nEXISTING CLASSES (do not recreate these):\n${existingClasses.map(cls => `- ${cls}`).join('\n')}`
            : '';

          const prompt = `Convert the following ASP.NET Core C# file into equivalent Java code using Quarkus.

    CRITICAL REQUIREMENTS:
    1. Generate ONLY ONE Java class per file
    2. Do NOT include multiple classes in the same file
    3. Do NOT include configuration properties in Java files
    4. For DTO files: Convert ALL classes in the file (including nested classes, multiple DTOs, etc.)
    5. For Controller files: Convert the main controller class only
    6. For Model/Entity files: Convert the main entity class only
    7. For Service files: Convert the main service class only
    8. Do NOT recreate classes that already exist (see existing classes list)
    9. Use imports to reference existing classes instead of recreating them
    10. Output ONLY the converted Java code - no explanations, no additional classes
    11. Maintain the same structure, routes, and logic
    12. If there's no direct equivalent in Quarkus, implement the closest possible Java alternative

    Target Folder: ${targetFolder}
    Original File: ${fileName}${existingClassesList}

    C# Code:
    ${csharpCode}`;

          const response = await this.openai.chat.completions.create({
            model: 'gpt-4o-mini',
            messages: [
              {
                role: 'system',
                content: `You are a Java developer. Convert C# code to executable Java source code using Quarkus.

    CRITICAL INSTRUCTIONS:
    - Convert this file to executable Java source code
    - For DTO files: Convert ALL classes in the file (including multiple DTOs, nested classes, etc.)
    - For other files: Generate ONLY ONE Java class per file
    - Do NOT include multiple classes in the same file (except for DTO files)
    - Output ONLY executable Java code - nothing else
    - NO explanations, NO descriptions, NO introductory text
    - NO "Here is the converted Java code:" or similar text
    - NO "This Java code is compatible with Quarkus" or similar descriptions
    - NO "The class is annotated" or similar explanations
    - NO educational text or documentation
    - Start directly with package declaration or imports
    - Generate working, compilable Java code only
    - Do not explain anything about the code`
              },
              {
                role: 'user',
                content: prompt
              }
            ],
            max_tokens: 4000,
            temperature: 0.1
          });

          const javaCode = response.choices[0].message.content;

          // Clean up the response (remove markdown formatting if present)
          const cleanedJavaCode = this.cleanJavaCode(javaCode, fileName, targetFolder);

          return cleanedJavaCode;
        } catch (error) {
          console.error('Error converting C# to Java:', error);
          throw error;
        } 
          // */}

        /*
    try {
      // Check for existing Ollama setup

      // Prepare existing class list to avoid duplication
      const existingClassesList = existingClasses.length > 0
        ? `\n\nEXISTING CLASSES (do not recreate these):\n${existingClasses.map(cls => `- ${cls}`).join('\n')}`
        : "";

      // Construct the full prompt
      const prompt = `
        Convert the following ASP.NET Core C# file into equivalent Java code using Quarkus.
        
        CRITICAL REQUIREMENTS:
        1. Generate ONLY ONE Java class per file
        2. Do NOT include multiple classes in the same file
        3. Do NOT include configuration properties in Java files
        4. For DTO files: Convert ALL classes in the file (including nested classes, multiple DTOs, etc.)
        5. For Controller files: Convert the main controller class only
        6. For Model/Entity files: Convert the main entity class only
        7. For Service files: Convert the main service class only
        8. Do NOT recreate classes that already exist (see existing classes list)
        9. Use imports to reference existing classes instead of recreating them
        10. Output ONLY the converted Java code - no explanations, no additional classes
        11. Maintain the same structure, routes, and logic
        12. If there's no direct equivalent in Quarkus, implement the closest possible Java alternative
        
        Target Folder: ${targetFolder}
        Original File: ${fileName}${existingClassesList}
        
        C# Code:
        ${csharpCode}
        `;

      const response = await fetch('http://localhost:11434/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: 'llama3.2:3b',
          prompt: prompt,
          stream: false
        })
      });

      const data = await response.json();
      const javaCode = data.response;


      // Optional cleanup (remove unwanted markdown etc.)
      const cleanedJavaCode = this.cleanJavaCode(javaCode, fileName, targetFolder);

      return cleanedJavaCode;
    } catch (error) {
      console.error("Error converting C# to Java via Ollama:", error.message);
      throw error;
    }
    */

  }

  cleanJavaCode(javaCode, fileName = '', targetFolder = '') {
    let cleaned = javaCode;

    // Remove markdown code blocks if present
    cleaned = cleaned.replace(/```java\n?/g, '').replace(/```\n?/g, '');

    // Remove common explanatory text patterns
    cleaned = cleaned.replace(/^Here is the converted Java code:\s*\n/gm, '');
    cleaned = cleaned.replace(/^This Java code is compatible with Quarkus.*?\n/gm, '');
    cleaned = cleaned.replace(/^The class is annotated.*?\n/gm, '');
    cleaned = cleaned.replace(/^The fields are annotated.*?\n/gm, '');
    cleaned = cleaned.replace(/^The C# properties are converted.*?\n/gm, '');
    cleaned = cleaned.replace(/^This code follows.*?\n/gm, '');
    cleaned = cleaned.replace(/^The code uses.*?\n/gm, '');
    cleaned = cleaned.replace(/^It uses Java's.*?\n/gm, '');
    cleaned = cleaned.replace(/^Imports:\s*\n/gm, '');
    cleaned = cleaned.replace(/^These are the necessary imports.*?\n/gm, '');
    cleaned = cleaned.replace(/^Please note that.*?\n/gm, '');
    cleaned = cleaned.replace(/^If not, you will need to create these classes\.\s*\n/gm, '');

    // Remove lines that start with explanatory text
    cleaned = cleaned.replace(/^.*?(?:imports|necessary|note|assumed|defined|packages|classes|compatible|follows|uses|annotated|converted|properties).*?\n/gm, '');

    // Remove lines that are just explanatory text
    cleaned = cleaned.replace(/^.*?(?:Java code|Quarkus|annotations|database|columns|getters|setters|requirements|mentioned).*?\n/gm, '');

    // Remove any remaining explanatory sentences
    cleaned = cleaned.replace(/^.*?(?:This|The|It|Here|Please|Note|Imports|These|If|When|Where|How|What|Why).*?(?:code|class|method|field|property|annotation|import|package|database|table|column|getter|setter|converted|compatible|follows|uses|annotated|mapped|converted|properties|requirements|mentioned|assumed|defined|packages|classes).*?\n/gm, '');

    // CRITICAL FIX: Handle multiple classes in one file
    // For DTO files, we want ALL classes, not just the first one
    const isDtoFile = fileName.toLowerCase().includes('dto') || targetFolder === 'dto';
    let validJavaCode = '';

    if (isDtoFile) {
      // For DTO files, keep all classes
      validJavaCode = cleaned;
    } else {
      // For other files, keep only the first class
      // Split by package declarations to separate different classes
      const packageSections = cleaned.split(/(?=^package\s+)/m);

      // Find the first valid Java class (usually the main one)
      for (const section of packageSections) {
        if (section.trim()) {
          const lines = section.split('\n');
          let javaLines = [];
          let inJavaCode = false;
          let braceCount = 0;
          let foundClass = false;

          for (const line of lines) {
            const trimmedLine = line.trim();

            // Start of Java code
            if (trimmedLine.startsWith('package ') ||
              trimmedLine.startsWith('import ') ||
              trimmedLine.startsWith('@') ||
              trimmedLine.startsWith('public ') ||
              trimmedLine.startsWith('private ') ||
              trimmedLine.startsWith('protected ') ||
              trimmedLine.startsWith('class ') ||
              trimmedLine.startsWith('interface ') ||
              trimmedLine.startsWith('enum ') ||
              trimmedLine.startsWith('{') ||
              trimmedLine.startsWith('}') ||
              trimmedLine.startsWith('//') ||
              trimmedLine === '') {
              inJavaCode = true;
              javaLines.push(line);

              // Count braces to detect class boundaries
              if (trimmedLine.includes('{')) braceCount++;
              if (trimmedLine.includes('}')) braceCount--;

              // Check if we found a class declaration
              if (trimmedLine.startsWith('public class ') ||
                trimmedLine.startsWith('class ') ||
                trimmedLine.startsWith('public interface ') ||
                trimmedLine.startsWith('interface ')) {
                foundClass = true;
              }
            } else if (inJavaCode) {
              // Continue with Java code
              javaLines.push(line);
              if (trimmedLine.includes('{')) braceCount++;
              if (trimmedLine.includes('}')) braceCount--;
            }

            // Stop at the end of the first complete class
            if (foundClass && braceCount === 0 && trimmedLine === '}') {
              break;
            }
          }

          // If we found valid Java code, use it
          if (javaLines.length > 0 && foundClass) {
            validJavaCode = javaLines.join('\n');
            break;
          }
        }
      }
    }

    // If no valid class found, fall back to original logic
    if (!validJavaCode) {
      const lines = cleaned.split('\n');
      const javaLines = [];
      let inJavaCode = false;

      for (const line of lines) {
        const trimmedLine = line.trim();

        // Start of Java code
        if (trimmedLine.startsWith('package ') ||
          trimmedLine.startsWith('import ') ||
          trimmedLine.startsWith('@') ||
          trimmedLine.startsWith('public ') ||
          trimmedLine.startsWith('private ') ||
          trimmedLine.startsWith('protected ') ||
          trimmedLine.startsWith('class ') ||
          trimmedLine.startsWith('interface ') ||
          trimmedLine.startsWith('enum ') ||
          trimmedLine.startsWith('{') ||
          trimmedLine.startsWith('}') ||
          trimmedLine.startsWith('//') ||
          trimmedLine === '') {
          inJavaCode = true;
          javaLines.push(line);
        } else if (inJavaCode) {
          // Continue with Java code
          javaLines.push(line);
        }
      }

      validJavaCode = javaLines.join('\n');
    }

    // Remove configuration properties that shouldn't be in Java files
    validJavaCode = validJavaCode.replace(/^[a-zA-Z0-9._-]+=.*$/gm, '');

    // Remove multiple consecutive empty lines
    validJavaCode = validJavaCode.replace(/\n\s*\n\s*\n/g, '\n\n');

    // Remove any leading/trailing whitespace
    validJavaCode = validJavaCode.trim();

    return validJavaCode;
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

          console.log(`💾 Created file: ${javaFilePath}`);
          console.log(`📁 File exists: ${await fs.pathExists(javaFilePath)}`);
          console.log(`📁 Java filename: ${javaFileName}`);
          console.log(`📁 Target folder: ${targetFolder}`);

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

    // Keep the original name - no configuration needed
    const javaFileName = baseName + '.java';

    // Map C# folder structure to Quarkus structure dynamically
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

    return {
      javaFileName: javaFileName,
      targetFolder: targetFolder
    };
  }
}

module.exports = new GPTConversionService();
