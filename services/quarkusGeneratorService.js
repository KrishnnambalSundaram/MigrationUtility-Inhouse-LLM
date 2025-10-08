const fs = require('fs-extra');
const path = require('path');
const archiver = require('archiver');

/**
 * QuarkusGeneratorService - Generates fully runnable Java projects
 * 
 * This service creates complete, production-ready Quarkus projects that can be:
 * - Opened directly in any IDE (IntelliJ IDEA, Eclipse, VS Code)
 * - Run immediately without additional configuration
 * - Deployed using Docker
 * - Built with Maven (includes Maven wrapper)
 * 
 * Features included:
 * - Complete Maven project structure
 * - All necessary dependencies and configurations
 * - IDE configuration files (.vscode, .idea, .project)
 * - Docker support (Dockerfile, docker-compose.yml)
 * - Maven wrapper for easy building
 * - Health checks, metrics, and monitoring
 * - Development and production profiles
 * - Database configuration (H2 for dev, PostgreSQL for prod)
 */
class QuarkusGeneratorService {
  constructor() {
    this.convertedPath = process.env.CONVERTED_PATH || './converted';
    this.zipsPath = process.env.ZIPS_PATH || './zips';
  }

  /**
   * Generates a complete, runnable Quarkus project
   * 
   * This method creates a full Java project that can be:
   * 1. Extracted and opened in any IDE
   * 2. Run immediately with ./mvnw quarkus:dev
   * 3. Built and deployed with Docker
   * 
   * @param {Array} convertedFiles - Array of converted Java files with proper structure
   * @param {Object} analysis - Analysis data from the original .NET project
   * @returns {string} Path to the generated project directory
   */
  async generateQuarkusProject(convertedFiles, analysis) {
    try {
      const projectName = analysis.solutionName.replace('.sln', '') || 'migrated-project';
      const projectPath = path.join(this.convertedPath, projectName);
      
      await fs.ensureDir(projectPath);
      
      // Create standard Maven/Quarkus project structure
      await this.createQuarkusStructure(projectPath);
      
      // Copy converted Java files to proper package structure
      await this.copyConvertedFiles(convertedFiles, projectPath);
      
      // Generate Maven configuration with all necessary dependencies
      await this.generatePomXml(projectPath, projectName);
      
      // Generate application properties for different environments
      await this.generateApplicationProperties(projectPath);
      
      // Generate project documentation
      await this.generateReadme(projectPath, analysis);
      
      // Generate main application class for Quarkus
      await this.generateMainApplication(projectPath, projectName);
      
      // Generate additional configuration files (logback, profiles)
      await this.generateAdditionalConfigs(projectPath, projectName);
      
      // Generate Docker files for containerized deployment
      await this.generateDockerFiles(projectPath);
      
      // Generate comprehensive run instructions
      await this.generateRunInstructions(projectPath, projectName);
      
      // Generate Maven wrapper (mvnw/mvnw.cmd) for easy building
      await this.generateMavenWrapper(projectPath);
      
      // Generate IDE configuration files for VS Code, IntelliJ, Eclipse
      await this.generateIDEConfigs(projectPath);
      
      return projectPath;
    } catch (error) {
      console.error('Error generating Quarkus project:', error);
      throw error;
    }
  }

  async createQuarkusStructure(projectPath) {
    const structure = [
      'src/main/java/com/example/digitalbanking',
      'src/main/java/com/example/digitalbanking/resource',    // Controllers (JAX-RS endpoints)
      'src/main/java/com/example/digitalbanking/service',      // Business logic
      'src/main/java/com/example/digitalbanking/repository',   // Panache repositories
      'src/main/java/com/example/digitalbanking/entity',       // JPA entities
      'src/main/java/com/example/digitalbanking/dto',          // Request/Response models
      'src/main/java/com/example/digitalbanking/exception',    // Custom exceptions + mappers
      'src/main/java/com/example/digitalbanking/config',       // JWT + DB setup
      'src/main/resources',
      'src/main/resources/META-INF',
      'src/test/java/com/example/digitalbanking',
      'src/test/resources'
    ];

    for (const dir of structure) {
      await fs.ensureDir(path.join(projectPath, dir));
    }
  }

  /**
   * Copies converted Java files to proper Maven package structure
   * 
   * Creates the correct folder hierarchy:
   * src/main/java/com/example/digitalbanking/
   * ├── dto/           (Data Transfer Objects)
   * ├── entity/       (JPA Entities)
   * ├── service/      (Business Logic)
   * ├── resource/     (REST Controllers)
   * ├── repository/   (Data Access)
   * ├── config/       (Configuration)
   * └── exception/    (Exception Handling)
   * 
   * @param {Array} convertedFiles - Array of converted files with targetFolder mapping
   * @param {string} projectPath - Path to the Quarkus project directory
   */
  async copyConvertedFiles(convertedFiles, projectPath) {
    console.log(`📁 Copying ${convertedFiles.length} converted files...`);
    console.log(`📁 Converted path: ${this.convertedPath}`);
    
    // Check if converted folder exists
    if (!await fs.pathExists(this.convertedPath)) {
      console.error(`❌ Converted folder does not exist: ${this.convertedPath}`);
      return;
    }
    
    // Debug: List all files in converted folder
    try {
      const convertedFilesList = await fs.readdir(this.convertedPath);
      console.log(`📁 Files in converted folder (${this.convertedPath}):`, convertedFilesList);
    } catch (error) {
      console.error(`❌ Error reading converted folder:`, error);
    }
    
    for (const file of convertedFiles) {
      console.log(`📄 Processing file:`, JSON.stringify(file, null, 2));
      
      // Validate file properties
      if (!file || !file.converted || !file.targetFolder) {
        console.warn(`⚠️ Skipping file with missing properties:`, file);
        continue;
      }
      
      // Extract just the filename from file.converted (in case it contains a path)
      const fileName = path.basename(file.converted);
      
      // Try multiple possible source paths
      const possibleSourcePaths = [
        path.join(this.convertedPath, file.targetFolder, fileName), // In target folder (correct path)
        path.join(this.convertedPath, fileName), // Direct in converted folder
        path.join(this.convertedPath, 'src/main/java/com/example/digitalbanking', file.targetFolder, fileName) // Full path
      ];
      
      let sourcePath = null;
      for (const possiblePath of possibleSourcePaths) {
        if (await fs.pathExists(possiblePath)) {
          sourcePath = possiblePath;
          console.log(`✅ Found source file: ${sourcePath}`);
          break;
        }
      }
      
      if (!sourcePath) {
        console.warn(`⚠️ Source file not found in any expected location for: ${fileName}`);
        console.log(`🔍 Searched paths:`, possibleSourcePaths);
        continue;
      }
      
      // Create the proper Java package structure dynamically
      // Use a proper package structure based on the project name
      const basePackage = 'com.example.digitalbanking'; // Proper package name
      const packagePath = basePackage.replace(/\./g, '/');
      const javaPackagePath = path.join(projectPath, 'src/main/java', packagePath, file.targetFolder);
      const destPath = path.join(javaPackagePath, fileName);
      
      // Ensure no nested paths - validate the target path
      const expectedBasePath = path.join(projectPath, 'src/main/java', packagePath);
      if (!destPath.startsWith(expectedBasePath)) {
        console.error(`❌ Invalid target path detected: ${destPath}`);
        console.error(`❌ Expected to start with: ${expectedBasePath}`);
        continue;
      }
      
      console.log(`📁 Target: ${destPath}`);
      console.log(`📁 Target folder: ${file.targetFolder}`);
      console.log(`📁 Converted file: ${file.converted}`);
      console.log(`📁 Extracted filename: ${fileName}`);
      await fs.ensureDir(path.dirname(destPath));
      
      console.log(`📋 Copying: ${sourcePath} -> ${destPath}`);
      
      // Copy the file
      await fs.copy(sourcePath, destPath);
      console.log(`✅ Copied: ${fileName}`);
    }
    
    // Final verification: List all copied files
    console.log(`📁 Final verification - checking copied files:`);
    const basePackage = 'com.example.digitalbanking';
    const packagePath = basePackage.replace(/\./g, '/');
    const finalJavaPath = path.join(projectPath, 'src/main/java', packagePath);
    if (await fs.pathExists(finalJavaPath)) {
      const finalFiles = await fs.readdir(finalJavaPath, { recursive: true });
      console.log(`📁 Files in final Java structure:`, finalFiles);
    }
  }

  async generatePomXml(projectPath, projectName) {
    // Generate dynamic project name from the zip file name
    const cleanProjectName = projectName.replace(/[^a-zA-Z0-9]/g, '-').toLowerCase();
    const pomContent = `<?xml version="1.0"?>
<project xsi:schemaLocation="http://maven.apache.org/POM/4.0.0 https://maven.apache.org/xsd/maven-4.0.0.xsd" xmlns="http://maven.apache.org/POM/4.0.0"
    xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">
  <modelVersion>4.0.0</modelVersion>
  <groupId>com.example.digitalbanking</groupId>
  <artifactId>${cleanProjectName}-quarkus</artifactId>
  <version>1.0.0-SNAPSHOT</version>
  <properties>
    <compiler-plugin.version>3.11.0</compiler-plugin.version>
    <maven.compiler.release>17</maven.compiler.release>
    <project.build.sourceEncoding>UTF-8</project.build.sourceEncoding>
    <project.reporting.outputEncoding>UTF-8</project.reporting.outputEncoding>
    <quarkus.platform.artifact-id>quarkus-bom</quarkus.platform.artifact-id>
    <quarkus.platform.group-id>io.quarkus.platform</quarkus.platform.group-id>
    <quarkus.platform.version>3.6.0</quarkus.platform.version>
    <skipITs>true</skipITs>
    <surefire-plugin.version>3.0.0</surefire-plugin.version>
  </properties>
  <dependencyManagement>
    <dependencies>
      <dependency>
        <groupId>\${quarkus.platform.group-id}</groupId>
        <artifactId>\${quarkus.platform.artifact-id}</artifactId>
        <version>\${quarkus.platform.version}</version>
        <type>pom</type>
        <scope>import</scope>
      </dependency>
    </dependencies>
  </dependencyManagement>
  <dependencies>
    <dependency>
      <groupId>io.quarkus</groupId>
      <artifactId>quarkus-arc</artifactId>
    </dependency>
    <dependency>
      <groupId>io.quarkus</groupId>
      <artifactId>quarkus-resteasy-reactive</artifactId>
    </dependency>
    <dependency>
      <groupId>io.quarkus</groupId>
      <artifactId>quarkus-resteasy-reactive-jackson</artifactId>
    </dependency>
    <dependency>
      <groupId>io.quarkus</groupId>
      <artifactId>quarkus-hibernate-orm-panache</artifactId>
    </dependency>
    <dependency>
      <groupId>io.quarkus</groupId>
      <artifactId>quarkus-jdbc-h2</artifactId>
    </dependency>
    <dependency>
      <groupId>io.quarkus</groupId>
      <artifactId>quarkus-smallrye-openapi</artifactId>
    </dependency>
    <dependency>
      <groupId>io.quarkus</groupId>
      <artifactId>quarkus-smallrye-health</artifactId>
    </dependency>
    <dependency>
      <groupId>io.quarkus</groupId>
      <artifactId>quarkus-smallrye-metrics</artifactId>
    </dependency>
    <dependency>
      <groupId>io.quarkus</groupId>
      <artifactId>quarkus-security-jpa</artifactId>
    </dependency>
    <dependency>
      <groupId>io.quarkus</groupId>
      <artifactId>quarkus-smallrye-jwt</artifactId>
    </dependency>
    <dependency>
      <groupId>io.quarkus</groupId>
      <artifactId>quarkus-smallrye-jwt-build</artifactId>
    </dependency>
    <dependency>
      <groupId>io.quarkus</groupId>
      <artifactId>quarkus-hibernate-validator</artifactId>
    </dependency>
    <dependency>
      <groupId>io.quarkus</groupId>
      <artifactId>quarkus-jdbc-postgresql</artifactId>
    </dependency>
    <dependency>
      <groupId>io.quarkus</groupId>
      <artifactId>quarkus-flyway</artifactId>
    </dependency>
    <dependency>
      <groupId>io.quarkus</groupId>
      <artifactId>quarkus-junit5</artifactId>
      <scope>test</scope>
    </dependency>
    <dependency>
      <groupId>io.rest-assured</groupId>
      <artifactId>rest-assured</artifactId>
      <scope>test</scope>
    </dependency>
  </dependencies>
  <build>
    <plugins>
      <plugin>
        <groupId>\${quarkus.platform.group-id}</groupId>
        <artifactId>quarkus-maven-plugin</artifactId>
        <version>\${quarkus.platform.version}</version>
        <extensions>true</extensions>
        <executions>
          <execution>
            <goals>
              <goal>build</goal>
              <goal>generate-code</goal>
              <goal>generate-code-tests</goal>
            </goals>
          </execution>
        </executions>
      </plugin>
      <plugin>
        <artifactId>maven-compiler-plugin</artifactId>
        <version>\${compiler-plugin.version}</version>
        <configuration>
          <compilerArgs>
            <arg>-parameters</arg>
          </compilerArgs>
        </configuration>
      </plugin>
      <plugin>
        <artifactId>maven-surefire-plugin</artifactId>
        <version>\${surefire-plugin.version}</version>
        <configuration>
          <systemPropertyVariables>
            <java.util.logging.manager>org.jboss.logmanager.LogManager</java.util.logging.manager>
            <maven.home>\${maven.home}</maven.home>
          </systemPropertyVariables>
        </configuration>
      </plugin>
      <plugin>
        <artifactId>maven-failsafe-plugin</artifactId>
        <version>\${surefire-plugin.version}</version>
        <executions>
          <execution>
            <goals>
              <goal>integration-test</goal>
              <goal>verify</goal>
            </goals>
            <configuration>
              <systemPropertyVariables>
                <native.image.path>\${project.build.directory}/\${project.build.finalName}-runner</native.image.path>
                <java.util.logging.manager>org.jboss.logmanager.LogManager</java.util.logging.manager>
                <maven.home>\${maven.home}</maven.home>
              </systemPropertyVariables>
            </configuration>
          </execution>
        </executions>
      </plugin>
    </plugins>
  </build>
  <profiles>
    <profile>
      <id>dev</id>
      <activation>
        <activeByDefault>true</activeByDefault>
      </activation>
      <properties>
        <quarkus.profile>dev</quarkus.profile>
      </properties>
    </profile>
    <profile>
      <id>prod</id>
      <properties>
        <quarkus.profile>prod</quarkus.profile>
      </properties>
    </profile>
    <profile>
      <id>native</id>
      <activation>
        <property>
          <name>native</name>
        </property>
      </activation>
      <properties>
        <skipITs>false</skipITs>
        <quarkus.package.type>native</quarkus.package.type>
      </properties>
    </profile>
  </profiles>
</project>`;

    await fs.writeFile(path.join(projectPath, 'pom.xml'), pomContent);
  }

  async generateApplicationProperties(projectPath) {
    const propertiesContent = `# Quarkus Configuration
quarkus.application.name=digital-banking-portal
quarkus.application.version=1.0.0-SNAPSHOT

# Database Configuration
quarkus.datasource.db-kind=h2
quarkus.datasource.username=sa
quarkus.datasource.password=
quarkus.datasource.jdbc.url=jdbc:h2:mem:testdb

# Hibernate Configuration
quarkus.hibernate-orm.database.generation=drop-and-create
quarkus.hibernate-orm.log.sql=true

# OpenAPI Configuration
quarkus.swagger-ui.always-include=true
quarkus.swagger-ui.path=/swagger-ui

# Logging Configuration
quarkus.log.level=INFO
quarkus.log.category."com.inflecto".level=DEBUG

# HTTP Configuration
quarkus.http.port=8080
quarkus.http.cors=true
`;

    await fs.writeFile(
      path.join(projectPath, 'src/main/resources/application.properties'),
      propertiesContent
    );
  }

  async generateReadme(projectPath, analysis) {
    const readmeContent = `# ${path.basename(projectPath)}

This project was automatically migrated from .NET to Java using the Inflecto Migration Tool.

## Migration Summary

- **Original Solution**: ${analysis.solutionName}
- **Total Files**: ${analysis.totalFiles}
- **C# Files**: ${analysis.csharpFiles}
- **Lines of Code**: ${analysis.linesOfCode}
- **Namespaces Found**: ${analysis.namespaces.join(', ')}
- **Classes Detected**: ${analysis.classes.length}

## Running the Application

### Prerequisites
- Java 17 or higher
- Maven 3.8 or higher

### Development Mode
\`\`\`bash
mvn quarkus:dev
\`\`\`

### Production Build
\`\`\`bash
mvn clean package
java -jar target/quarkus-app/quarkus-run.jar
\`\`\`

### Native Build
\`\`\`bash
mvn clean package -Pnative
./target/quarkus-app-1.0.0-SNAPSHOT-runner
\`\`\`

## API Documentation

Once running, visit http://localhost:8080/swagger-ui to see the API documentation.

## Generated by Inflecto Migration Tool
Powered by GPT-4 and Quarkus Framework
`;

    await fs.writeFile(path.join(projectPath, 'README.md'), readmeContent);
  }


  async createZipFile(projectPath, outputPath) {
    console.log(`📦 Creating zip file from: ${projectPath}`);
    console.log(`📦 Output path: ${outputPath}`);
    
    return new Promise((resolve, reject) => {
      const output = fs.createWriteStream(outputPath);
      const archive = archiver('zip', { zlib: { level: 9 } });

      output.on('close', () => {
        console.log(`✅ Archive created: ${archive.pointer()} total bytes`);
        console.log(`✅ Zip file saved to: ${outputPath}`);
        resolve(outputPath);
      });

      archive.on('error', (err) => {
        console.error(`❌ Archive error:`, err);
        reject(err);
      });

      archive.pipe(output);
      archive.directory(projectPath, false);
      archive.finalize();
    });
  }

  async generateMainApplication(projectPath, projectName) {
    const basePackage = 'com.example.digitalbanking';
    const packagePath = basePackage.replace(/\./g, '/');
    const mainClassName = 'Application'; // Generic main class name
    
    const mainAppContent = `package ${basePackage};

import io.quarkus.runtime.Quarkus;
import io.quarkus.runtime.QuarkusApplication;
import io.quarkus.runtime.annotations.QuarkusMain;

@QuarkusMain
public class ${mainClassName} implements QuarkusApplication {
    public static void main(String... args) {
        Quarkus.run(${mainClassName}.class, args);
    }

    @Override
    public int run(String... args) throws Exception {
        System.out.println("Application started successfully!");
        Quarkus.waitForExit();
        return 0;
    }
}`;

    const mainAppPath = path.join(projectPath, 'src/main/java', packagePath, `${mainClassName}.java`);
    await fs.writeFile(mainAppPath, mainAppContent, 'utf8');
    console.log('✅ Generated main application class');
  }

  async generateAdditionalConfigs(projectPath, projectName) {
    const basePackage = 'com.example.app';
    
    // Generate logback configuration
    const logbackContent = `<?xml version="1.0" encoding="UTF-8"?>
<configuration>
    <appender name="STDOUT" class="ch.qos.logback.core.ConsoleAppender">
        <encoder>
            <pattern>%d{HH:mm:ss.SSS} [%thread] %-5level %logger{36} - %msg%n</pattern>
        </encoder>
    </appender>
    <root level="INFO">
        <appender-ref ref="STDOUT" />
    </root>
</configuration>`;

    const logbackPath = path.join(projectPath, 'src/main/resources/logback.xml');
    await fs.writeFile(logbackPath, logbackContent, 'utf8');

    // Generate application-dev.properties
    const devPropertiesContent = `# Development configuration
quarkus.datasource.db-kind=h2
quarkus.datasource.jdbc.url=jdbc:h2:mem:testdb
quarkus.datasource.jdbc.driver=org.h2.Driver
quarkus.hibernate-orm.database.generation=drop-and-create
quarkus.hibernate-orm.log.sql=true

# Logging
quarkus.log.level=DEBUG
quarkus.log.category."${basePackage}".level=DEBUG

# HTTP
quarkus.http.port=8080
quarkus.http.cors=true

# OpenAPI
quarkus.swagger-ui.always-include=true
quarkus.swagger-ui.path=/swagger-ui`;

    const devPropertiesPath = path.join(projectPath, 'src/main/resources/application-dev.properties');
    await fs.writeFile(devPropertiesPath, devPropertiesContent, 'utf8');

    // Generate application-prod.properties
    const prodPropertiesContent = `# Production configuration
quarkus.datasource.db-kind=postgresql
quarkus.datasource.jdbc.url=jdbc:postgresql://localhost:5432/digitalbanking
quarkus.datasource.jdbc.driver=org.postgresql.Driver
quarkus.datasource.username=dbuser
quarkus.datasource.password=dbpass

# Logging
quarkus.log.level=INFO
quarkus.log.category."${basePackage}".level=INFO

# HTTP
quarkus.http.port=8080

# OpenAPI
quarkus.swagger-ui.always-include=false`;

    const prodPropertiesPath = path.join(projectPath, 'src/main/resources/application-prod.properties');
    await fs.writeFile(prodPropertiesPath, prodPropertiesContent, 'utf8');

    console.log('✅ Generated additional configuration files');
  }

  async generateDockerFiles(projectPath) {
    // Generate Dockerfile
    const dockerfileContent = `FROM registry.access.redhat.com/ubi8/openjdk-17:1.15

ENV LANGUAGE='' ENV LC_ALL='en_US.UTF-8'

COPY --chown=185 target/quarkus-app/lib/ /deployments/lib/
COPY --chown=185 target/quarkus-app/*.jar /deployments/
COPY --chown=185 target/quarkus-app/app/ /deployments/app/
COPY --chown=185 target/quarkus-app/quarkus/ /deployments/quarkus/

EXPOSE 8080
USER 185
ENV JAVA_OPTS_APPEND="-Dquarkus.http.host=0.0.0.0 -Djava.util.logging.manager=org.jboss.logmanager.LogManager"
ENV JAVA_APP_JAR="/deployments/quarkus-run.jar"

ENTRYPOINT [ "/opt/jboss/container/java/run/run-java.sh" ]`;

    const dockerfilePath = path.join(projectPath, 'Dockerfile');
    await fs.writeFile(dockerfilePath, dockerfileContent, 'utf8');

    // Generate docker-compose.yml
    const dockerComposeContent = `version: '3.8'

services:
  app:
    build: .
    ports:
      - "8080:8080"
    environment:
      - QUARKUS_PROFILE=prod
    depends_on:
      - postgres

  postgres:
    image: postgres:13
    environment:
      POSTGRES_DB: digitalbanking
      POSTGRES_USER: dbuser
      POSTGRES_PASSWORD: dbpass
    ports:
      - "5432:5432"
    volumes:
      - postgres_data:/var/lib/postgresql/data

volumes:
  postgres_data:`;

    const dockerComposePath = path.join(projectPath, 'docker-compose.yml');
    await fs.writeFile(dockerComposePath, dockerComposeContent, 'utf8');

    console.log('✅ Generated Docker files');
  }

  async generateRunInstructions(projectPath, projectName) {
    const runInstructionsContent = `# ${projectName} - Quarkus Application

## Quick Start

### Prerequisites
- Java 17 or higher
- Maven 3.8 or higher

### Development Mode

1. **Start the application in development mode:**
   \`\`\`bash
   ./mvnw compile quarkus:dev
   \`\`\`

2. **Access the application:**
   - Application: http://localhost:8080
   - Swagger UI: http://localhost:8080/swagger-ui
   - Health Check: http://localhost:8080/q/health

### Production Mode

1. **Build the application:**
   \`\`\`bash
   ./mvnw clean package -Pprod
   \`\`\`

2. **Run the application:**
   \`\`\`bash
   java -jar target/quarkus-app/quarkus-run.jar
   \`\`\`

### Docker Deployment

1. **Build and run with Docker Compose:**
   \`\`\`bash
   docker-compose up --build
   \`\`\`

2. **Access the application:**
   - Application: http://localhost:8080

### Database Configuration

- **Development**: Uses H2 in-memory database
- **Production**: Uses PostgreSQL (configure in application-prod.properties)

### API Endpoints

The application provides RESTful APIs for:
- Authentication
- Account Management
- Transaction Processing
- User Management

### Configuration Profiles

- **dev**: Development configuration (H2 database)
- **prod**: Production configuration (PostgreSQL)

### Troubleshooting

- Check logs: \`tail -f target/quarkus.log\`
- Health check: http://localhost:8080/q/health
- Metrics: http://localhost:8080/q/metrics`;

    const runInstructionsPath = path.join(projectPath, 'RUN_INSTRUCTIONS.md');
    await fs.writeFile(runInstructionsPath, runInstructionsContent, 'utf8');

    console.log('✅ Generated run instructions');
  }

  async generateMavenWrapper(projectPath) {
    try {
      // Create .mvn directory
      const mvnDir = path.join(projectPath, '.mvn');
      await fs.ensureDir(mvnDir);
      await fs.ensureDir(path.join(mvnDir, 'wrapper'));
      
      // Maven wrapper properties
      const wrapperProperties = `# Licensed to the Apache Software Foundation (ASF) under one
# or more contributor license agreements.  See the NOTICE file
# distributed with this work for additional information
# regarding copyright ownership.  The ASF licenses this file
# to you under the Apache License, Version 2.0 (the
# "License"); you may not use this file except in compliance
# with the License.  You may obtain a copy of the License at
#
#   https://www.apache.org/licenses/LICENSE-2.0
#
# Unless required by applicable law or agreed to in writing,
# software distributed under the License is distributed on an
# "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
# KIND, either express or implied.  See the License for the
# specific language governing permissions and limitations
# under the License.
distributionUrl=https://repo.maven.apache.org/maven2/org/apache/maven/apache-maven/3.9.6/apache-maven-3.9.6-bin.zip
wrapperUrl=https://repo.maven.apache.org/maven2/org/apache/maven/wrapper/maven-wrapper/3.2.0/maven-wrapper-3.2.0.jar
`;

      await fs.writeFile(path.join(mvnDir, 'wrapper', 'maven-wrapper.properties'), wrapperProperties, 'utf8');
      
      // Create mvnw script (Unix) - simplified version
      const mvnwScript = `#!/bin/sh
# Maven Wrapper Script
export MAVEN_PROJECTBASEDIR="\$(pwd)"
export MAVEN_OPTS="\$(cat "\$MAVEN_PROJECTBASEDIR/.mvn/jvm.config" 2>/dev/null || echo '') \$MAVEN_OPTS"

# Download wrapper jar if not exists
if [ ! -f "\$MAVEN_PROJECTBASEDIR/.mvn/wrapper/maven-wrapper.jar" ]; then
  echo "Downloading Maven wrapper..."
  curl -o "\$MAVEN_PROJECTBASEDIR/.mvn/wrapper/maven-wrapper.jar" "https://repo.maven.apache.org/maven2/org/apache/maven/wrapper/maven-wrapper/3.2.0/maven-wrapper-3.2.0.jar"
fi

exec "\${JAVA_HOME:-/usr/bin}/bin/java" \\
  \$MAVEN_OPTS \\
  -classpath "\$MAVEN_PROJECTBASEDIR/.mvn/wrapper/maven-wrapper.jar" \\
  "-Dmaven.multiModuleProjectDirectory=\$MAVEN_PROJECTBASEDIR" \\
  org.apache.maven.wrapper.MavenWrapperMain "\$@"`;

      await fs.writeFile(path.join(projectPath, 'mvnw'), mvnwScript, 'utf8');
      
      // Create mvnw.cmd script (Windows) - simplified version
      const mvnwCmdScript = `@echo off
set MAVEN_PROJECTBASEDIR=%CD%
set MAVEN_OPTS=%MAVEN_OPTS%

REM Download wrapper jar if not exists
if not exist "%MAVEN_PROJECTBASEDIR%\\.mvn\\wrapper\\maven-wrapper.jar" (
  echo Downloading Maven wrapper...
  curl -o "%MAVEN_PROJECTBASEDIR%\\.mvn\\wrapper\\maven-wrapper.jar" "https://repo.maven.apache.org/maven2/org/apache/maven/wrapper/maven-wrapper/3.2.0/maven-wrapper-3.2.0.jar"
)

"%JAVA_HOME%\\bin\\java" ^
  %MAVEN_OPTS% ^
  -classpath "%MAVEN_PROJECTBASEDIR%\\.mvn\\wrapper\\maven-wrapper.jar" ^
  "-Dmaven.multiModuleProjectDirectory=%MAVEN_PROJECTBASEDIR%" ^
  org.apache.maven.wrapper.MavenWrapperMain %*`;

      await fs.writeFile(path.join(projectPath, 'mvnw.cmd'), mvnwCmdScript, 'utf8');
      
      // Create JVM configuration for Maven
      const jvmConfig = `# JVM configuration for Maven
-Xmx1024m
-XX:+UseG1GC
-XX:+UseStringDeduplication
-Dfile.encoding=UTF-8
-Djava.awt.headless=true
`;

      await fs.writeFile(path.join(mvnDir, 'jvm.config'), jvmConfig, 'utf8');
      
      console.log('✅ Maven wrapper generated');
    } catch (error) {
      console.error('Error generating Maven wrapper:', error);
    }
  }

  async generateIDEConfigs(projectPath) {
    try {
      // Create .vscode directory for VS Code
      const vscodeDir = path.join(projectPath, '.vscode');
      await fs.ensureDir(vscodeDir);
      
      // VS Code settings
      const vscodeSettings = {
        "java.configuration.updateBuildConfiguration": "automatic",
        "java.compile.nullAnalysis.mode": "automatic",
        "java.debug.settings.onBuildFailureProceed": true,
        "java.import.maven.enabled": true,
        "java.maven.downloadSources": true,
        "java.maven.updateSnapshots": true,
        "java.saveActions.organizeImports": true,
        "java.sources.organizeImports.starThreshold": 99,
        "java.sources.organizeImports.staticStarThreshold": 99,
        "quarkus.tools.enabled": true,
        "files.exclude": {
          "**/target": true,
          "**/.mvn": true,
          "**/mvnw": true,
          "**/mvnw.cmd": true
        }
      };
      
      await fs.writeFile(path.join(vscodeDir, 'settings.json'), JSON.stringify(vscodeSettings, null, 2), 'utf8');
      
      // VS Code launch configuration
      const launchConfig = {
        "version": "0.2.0",
        "configurations": [
          {
            "type": "java",
            "name": "Launch DigitalBankingApplication",
            "request": "launch",
            "mainClass": "com.example.digitalbanking.Application",
            "projectName": "digitalbanking",
            "args": "",
            "vmArgs": "-Dquarkus.profile=dev"
          },
          {
            "type": "java",
            "name": "Debug Quarkus Dev Mode",
            "request": "launch",
            "mainClass": "io.quarkus.runner.GeneratedMain",
            "projectName": "digitalbanking",
            "args": "",
            "vmArgs": "-Dquarkus.profile=dev"
          }
        ]
      };
      
      await fs.writeFile(path.join(vscodeDir, 'launch.json'), JSON.stringify(launchConfig, null, 2), 'utf8');
      
      // IntelliJ IDEA configuration
      const ideaDir = path.join(projectPath, '.idea');
      await fs.ensureDir(ideaDir);
      
      // IntelliJ project configuration
      const ideaProjectConfig = `<?xml version="1.0" encoding="UTF-8"?>
<project version="4">
  <component name="ProjectRootManager" version="2" languageLevel="JDK_17" default="true" project-jdk-name="17" project-jdk-type="JavaSDK">
    <output url="file://$PROJECT_DIR$/out" />
  </component>
</project>`;
      
      await fs.writeFile(path.join(ideaDir, 'misc.xml'), ideaProjectConfig, 'utf8');
      
      // IntelliJ run configurations
      const runConfigurationsDir = path.join(ideaDir, 'runConfigurations');
      await fs.ensureDir(runConfigurationsDir);
      
      const quarkusDevConfig = `<?xml version="1.0" encoding="UTF-8"?>
<component name="ProjectRunConfigurationManager">
  <configuration default="false" name="Quarkus Dev Mode" type="MavenRunConfiguration" factoryName="Maven">
    <MavenSettings>
      <option name="myGeneralSettings" />
      <option name="myRunnerSettings" />
      <option name="myRunnerParameters">
        <MavenRunnerParameters>
          <option name="profiles">
            <list>
              <option value="dev" />
            </list>
          </option>
          <option name="goals">
            <list>
              <option value="quarkus:dev" />
            </list>
          </option>
          <option name="pomFileName" />
          <option name="profilesMap">
            <map />
          </option>
          <option name="resolveToWorkspaceProjects" value="false" />
          <option name="workingDirPath" value="$PROJECT_DIR$" />
        </MavenRunnerParameters>
      </option>
    </MavenSettings>
    <method v="2">
      <option name="Maven.BeforeRunTask" enabled="true" file="$PROJECT_DIR$/pom.xml" goal="compile" />
    </method>
  </configuration>
</component>`;
      
      await fs.writeFile(path.join(runConfigurationsDir, 'Quarkus_Dev_Mode.xml'), quarkusDevConfig, 'utf8');
      
      // Eclipse configuration
      const eclipseProject = `<?xml version="1.0" encoding="UTF-8"?>
<projectDescription>
  <name>digitalbanking</name>
  <comment></comment>
  <projects>
  </projects>
  <buildSpec>
    <buildCommand>
      <name>org.eclipse.jdt.core.javabuilder</name>
      <arguments>
      </arguments>
    </buildCommand>
    <buildCommand>
      <name>org.eclipse.m2e.core.maven2Builder</name>
      <arguments>
      </arguments>
    </buildCommand>
  </buildSpec>
  <natures>
    <nature>org.eclipse.jdt.core.javanature</nature>
    <nature>org.eclipse.m2e.core.maven2Nature</nature>
  </natures>
</projectDescription>`;
      
      await fs.writeFile(path.join(projectPath, '.project'), eclipseProject, 'utf8');
      
      console.log('✅ IDE configuration files generated');
    } catch (error) {
      console.error('Error generating IDE configurations:', error);
    }
  }
}

module.exports = new QuarkusGeneratorService();
