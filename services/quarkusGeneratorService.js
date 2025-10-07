const fs = require('fs-extra');
const path = require('path');
const archiver = require('archiver');

class QuarkusGeneratorService {
  constructor() {
    this.convertedPath = process.env.CONVERTED_PATH || './converted';
    this.zipsPath = process.env.ZIPS_PATH || './zips';
  }

  async generateQuarkusProject(convertedFiles, analysis) {
    try {
      const projectName = analysis.solutionName.replace('.sln', '') || 'migrated-project';
      const projectPath = path.join(this.convertedPath, projectName);
      
      await fs.ensureDir(projectPath);
      
      // Create Quarkus project structure
      await this.createQuarkusStructure(projectPath);
      
      // Copy converted Java files
      await this.copyConvertedFiles(convertedFiles, projectPath);
      
      // Generate pom.xml
      await this.generatePomXml(projectPath, projectName);
      
      // Generate application.properties
      await this.generateApplicationProperties(projectPath);
      
      // Generate README
      await this.generateReadme(projectPath, analysis);
      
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

  async copyConvertedFiles(convertedFiles, projectPath) {
    for (const file of convertedFiles) {
      const destPath = path.join(projectPath, file.converted);
      await fs.ensureDir(path.dirname(destPath));
      await fs.copy(file.path, destPath);
    }
  }

  async generatePomXml(projectPath, projectName) {
    const pomContent = `<?xml version="1.0"?>
<project xsi:schemaLocation="http://maven.apache.org/POM/4.0.0 https://maven.apache.org/xsd/maven-4.0.0.xsd" xmlns="http://maven.apache.org/POM/4.0.0"
    xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">
  <modelVersion>4.0.0</modelVersion>
  <groupId>com.example</groupId>
  <artifactId>digital-banking-portal-quarkus</artifactId>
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
    return new Promise((resolve, reject) => {
      const output = fs.createWriteStream(outputPath);
      const archive = archiver('zip', { zlib: { level: 9 } });

      output.on('close', () => {
        console.log(`Archive created: ${archive.pointer()} total bytes`);
        resolve(outputPath);
      });

      archive.on('error', (err) => {
        reject(err);
      });

      archive.pipe(output);
      archive.directory(projectPath, false);
      archive.finalize();
    });
  }
}

module.exports = new QuarkusGeneratorService();
