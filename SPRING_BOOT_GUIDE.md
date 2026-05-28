# Spring Boot 4.0.6 Student REST API - Complete Step-by-Step Guide

## Project Overview
This guide walks through creating a complete Spring Boot REST API application with:
- **Spring Boot Version**: 4.0.6
- **JDK Version**: 26
- **Build Tool**: Maven
- **Model**: Student (with rollno as primary key and name field)

---

## Table of Contents
1. [Project Setup via Spring Initializer](#project-setup-via-spring-initializer)
2. [Extract and Open in VS Code](#extract-and-open-in-vs-code)
3. [Project Structure](#project-structure)
4. [Model Layer - Student Entity](#model-layer---student-entity)
5. [Repository Layer](#repository-layer)
6. [Service Layer](#service-layer)
7. [Controller Layer](#controller-layer)
8. [Add Swagger/OpenAPI Dependencies](#add-swaggeropenapi-dependencies)
9. [Configure Application Properties](#configure-application-properties)
10. [Run the Application](#run-the-application)
11. [Test REST API Endpoints](#test-rest-api-endpoints)

---

## Step 1: Project Setup via Spring Initializer

### 1.1 Access Spring Initializer
- Navigate to [https://start.spring.io](https://start.spring.io)

### 1.2 Configure Project Settings
Fill in the following configuration:

| Field | Value |
|-------|-------|
| **Project** | Maven |
| **Language** | Java |
| **Spring Boot** | 4.0.6 |
| **Project Metadata - Group** | com.kgisl |
| **Project Metadata - Artifact** | student-api |
| **Project Metadata - Name** | Student API |
| **Project Metadata - Package name** | com.kgisl.student |
| **Packaging** | Jar |
| **Java** | 26 |

### 1.3 Add Dependencies
Search for and add the following dependencies:
- **Spring Web**: REST API development
- **Spring Data JPA**: Database ORM
- **H2 Database**: In-memory database for development
- **Lombok**: Reduce boilerplate code (optional)
- **Spring Boot DevTools**: Hot reload during development

### 1.4 Generate Project
Click the **GENERATE** button. This downloads a `student-api.zip` file.

---

## Step 2: Extract and Open in VS Code

### 2.1 Extract the ZIP File
```bash
# Windows (PowerShell)
Expand-Archive -Path student-api.zip -DestinationPath C:\Users\YourUsername\Documents

# OR manually right-click → Extract All
```

### 2.2 Open in VS Code
```bash
# Open VS Code and select File → Open Folder
# Navigate to the extracted student-api folder
```

### 2.3 Install VS Code Extensions (Optional)
- **Extension Pack for Java** (Microsoft)
- **Spring Boot Extension Pack** (VMware)

---

## Step 3: Project Structure

After extraction, your project structure should look like:

```
student-api/
├── src/
│   ├── main/
│   │   ├── java/
│   │   │   └── com/
│   │   │       └── kgisl/
│   │   │           └── student/
│   │   │               ├── StudentApiApplication.java
│   │   │               ├── controller/          (Create this folder)
│   │   │               ├── service/             (Create this folder)
│   │   │               ├── model/               (Create this folder)
│   │   │               └── repository/          (Create this folder)
│   │   └── resources/
│   │       └── application.properties
│   └── test/
├── pom.xml
└── README.md
```

### 3.1 Create Package Folders
Create the following folders in VS Code Terminal:

```bash
# Navigate to the project
cd student-api

# Create folders
mkdir src\main\java\com\kgisl\student\controller
mkdir src\main\java\com\kgisl\student\service
mkdir src\main\java\com\kgisl\student\model
mkdir src\main\java\com\kgisl\student\repository
```

---

## Step 4: Model Layer - Student Entity

### 4.1 Create Student.java

**File Path**: `src/main/java/com/kgisl/student/model/Student.java`

```java
package com.kgisl.student.model;

import jakarta.persistence.*;

@Entity
@Table(name = "students")
public class Student {

    @Id
    private int rollno;

    @Column(name = "name", nullable = false)
    private String name;

    // Default constructor
    public Student() {
    }

    // Parameterized constructor
    public Student(int rollno, String name) {
        this.rollno = rollno;
        this.name = name;
    }

    // Getters and Setters
    public int getRollno() {
        return rollno;
    }

    public void setRollno(int rollno) {
        this.rollno = rollno;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    // toString method
    @Override
    public String toString() {
        return "Student{" +
                "rollno=" + rollno +
                ", name='" + name + '\'' +
                '}';
    }
}
```

**Explanation:**
- `@Entity`: Marks this class as a JPA entity
- `@Table(name = "students")`: Maps to the "students" table in the database
- `@Id`: Designates `rollno` as the primary key
- `@Column(name = "name", nullable = false)`: Defines name column as non-nullable

---

## Step 5: Repository Layer

### 5.1 Create StudentRepository.java

**File Path**: `src/main/java/com/kgisl/student/repository/StudentRepository.java`

```java
package com.kgisl.student.repository;

import com.kgisl.student.model.Student;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface StudentRepository extends JpaRepository<Student, Integer> {
    // Spring Data JPA automatically provides CRUD operations
    // Additional custom queries can be added here if needed
}
```

**Explanation:**
- `JpaRepository<Student, Integer>`: Provides CRUD operations for Student entity with Integer (rollno) as the ID type
- `@Repository`: Marks this as a Spring Data repository bean
- Automatic methods available: `save()`, `findById()`, `findAll()`, `delete()`, etc.

---

## Step 6: Service Layer

### 6.1 Create StudentService Interface

**File Path**: `src/main/java/com/kgisl/student/service/StudentService.java`

```java
package com.kgisl.student.service;

import com.kgisl.student.model.Student;
import java.util.List;
import java.util.Optional;

public interface StudentService {
    
    List<Student> getAllStudents();
    
    Optional<Student> getStudentById(int rollno);
    
    Student createStudent(Student student);
    
    Student updateStudent(int rollno, Student student);
    
    void deleteStudent(int rollno);
}
```

**Explanation:**
- Defines the contract for business logic operations
- Uses Optional for null-safe operations
- Service interface decouples the controller from implementation

### 6.2 Create StudentServiceImpl Class

**File Path**: `src/main/java/com/kgisl/student/service/StudentServiceImpl.java`

```java
package com.kgisl.student.service;

import com.kgisl.student.model.Student;
import com.kgisl.student.repository.StudentRepository;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;

@Service
public class StudentServiceImpl implements StudentService {

    private final StudentRepository studentRepository;

    // Constructor injection
    public StudentServiceImpl(StudentRepository studentRepository) {
        this.studentRepository = studentRepository;
    }

    @Override
    public List<Student> getAllStudents() {
        return studentRepository.findAll();
    }

    @Override
    public Optional<Student> getStudentById(int rollno) {
        return studentRepository.findById(rollno);
    }

    @Override
    public Student createStudent(Student student) {
        return studentRepository.save(student);
    }

    @Override
    public Student updateStudent(int rollno, Student student) {
        Optional<Student> existingStudent = studentRepository.findById(rollno);
        if (existingStudent.isPresent()) {
            Student student_to_update = existingStudent.get();
            student_to_update.setName(student.getName());
            return studentRepository.save(student_to_update);
        }
        return null;
    }

    @Override
    public void deleteStudent(int rollno) {
        studentRepository.deleteById(rollno);
    }
}
```

**Explanation:**
- `@Service`: Marks this as a service bean
- Constructor injection of `StudentRepository`
- Implements all methods defined in the interface
- `updateStudent()` handles partial updates
- Encapsulates business logic from the controller

---

## Step 7: Controller Layer

### 7.1 Create StudentController.java

**File Path**: `src/main/java/com/kgisl/student/controller/StudentController.java`

```java
package com.kgisl.student.controller;

import com.kgisl.student.model.Student;
import com.kgisl.student.service.StudentService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/students")
@Tag(name = "Student API", description = "REST API for Student Management")
public class StudentController {

    private final StudentService studentService;

    // Constructor injection
    public StudentController(StudentService studentService) {
        this.studentService = studentService;
    }

    /**
     * GET: Retrieve all students
     * @return List of all students with HTTP 200 OK
     */
    @GetMapping
    @Operation(summary = "Get all students", description = "Retrieve a list of all students")
    public ResponseEntity<List<Student>> getAllStudents() {
        List<Student> students = studentService.getAllStudents();
        return ResponseEntity.ok(students);
    }

    /**
     * GET: Retrieve a student by roll number
     * @param rollno Student roll number
     * @return Student details if found (HTTP 200 OK), else HTTP 404 Not Found
     */
    @GetMapping("/{rollno}")
    @Operation(summary = "Get student by roll number", description = "Retrieve a specific student by their roll number")
    public ResponseEntity<Student> getStudentById(@PathVariable int rollno) {
        Optional<Student> student = studentService.getStudentById(rollno);
        return student.map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.notFound().build());
    }

    /**
     * POST: Create a new student
     * @param student Student object to be created
     * @return Created student with HTTP 201 Created
     */
    @PostMapping
    @Operation(summary = "Create a new student", description = "Add a new student to the database")
    public ResponseEntity<Student> createStudent(@RequestBody Student student) {
        Student createdStudent = studentService.createStudent(student);
        return ResponseEntity.status(HttpStatus.CREATED).body(createdStudent);
    }

    /**
     * PUT: Update an existing student
     * @param rollno Student roll number to update
     * @param student Updated student details
     * @return Updated student with HTTP 200 OK or HTTP 404 Not Found
     */
    @PutMapping("/{rollno}")
    @Operation(summary = "Update a student", description = "Update details of an existing student")
    public ResponseEntity<Student> updateStudent(@PathVariable int rollno, @RequestBody Student student) {
        Student updatedStudent = studentService.updateStudent(rollno, student);
        if (updatedStudent != null) {
            return ResponseEntity.ok(updatedStudent);
        }
        return ResponseEntity.notFound().build();
    }

    /**
     * DELETE: Remove a student
     * @param rollno Student roll number to delete
     * @return HTTP 204 No Content if deleted, else HTTP 404 Not Found
     */
    @DeleteMapping("/{rollno}")
    @Operation(summary = "Delete a student", description = "Remove a student from the database")
    public ResponseEntity<Void> deleteStudent(@PathVariable int rollno) {
        Optional<Student> student = studentService.getStudentById(rollno);
        if (student.isPresent()) {
            studentService.deleteStudent(rollno);
            return ResponseEntity.noContent().build();
        }
        return ResponseEntity.notFound().build();
    }
}
```

**Explanation:**
- `@RestController`: Marks this as a REST API controller
- `@RequestMapping("/api/students")`: Base URL path for all endpoints
- `@GetMapping`, `@PostMapping`, `@PutMapping`, `@DeleteMapping`: HTTP method mappings
- `@PathVariable`: Extract variables from URL path
- `@RequestBody`: Maps request body to Java objects
- `@Operation`: Swagger documentation annotations
- Constructor injection of `StudentService`

---

## Step 8: Add Swagger/OpenAPI Dependencies

### 8.1 Update pom.xml

Open `pom.xml` and add the following dependency in the `<dependencies>` section:

```xml
<!-- Swagger/OpenAPI 3.0 Documentation -->
<dependency>
    <groupId>org.springdoc</groupId>
    <artifactId>springdoc-openapi-starter-webmvc-ui</artifactId>
    <version>2.2.0</version>
</dependency>
```

### 8.2 Complete Dependencies Section Example

```xml
<dependencies>
    <!-- Spring Web -->
    <dependency>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-starter-web</artifactId>
    </dependency>

    <!-- Spring Data JPA -->
    <dependency>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-starter-data-jpa</artifactId>
    </dependency>

    <!-- H2 Database -->
    <dependency>
        <groupId>com.h2database</groupId>
        <artifactId>h2</artifactId>
        <scope>runtime</scope>
    </dependency>

    <!-- Swagger/OpenAPI 3.0 -->
    <dependency>
        <groupId>org.springdoc</groupId>
        <artifactId>springdoc-openapi-starter-webmvc-ui</artifactId>
        <version>2.2.0</version>
    </dependency>

    <!-- Spring Boot DevTools -->
    <dependency>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-devtools</artifactId>
        <scope>runtime</scope>
        <optional>true</optional>
    </dependency>

    <!-- Testing -->
    <dependency>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-starter-test</artifactId>
        <scope>test</scope>
    </dependency>
</dependencies>
```

**Note**: Spring Initializer should have added most of these. The key addition is the **springdoc-openapi** dependency for Swagger UI.

---

## Step 9: Configure Application Properties

### 9.1 Update application.properties

**File Path**: `src/main/resources/application.properties`

```properties
# Application
spring.application.name=student-api

# Server Configuration
server.port=8080
server.servlet.context-path=/

# H2 Database Configuration
spring.datasource.url=jdbc:h2:mem:studentdb;DB_CLOSE_DELAY=-1;DB_CLOSE_ON_EXIT=FALSE
spring.datasource.driverClassName=org.h2.Driver
spring.datasource.username=sa
spring.datasource.password=

# JPA/Hibernate Configuration
spring.jpa.database-platform=org.hibernate.dialect.H2Dialect
spring.jpa.hibernate.ddl-auto=create-drop
spring.jpa.show-sql=true
spring.jpa.properties.hibernate.format_sql=true

# H2 Console
spring.h2.console.enabled=true
spring.h2.console.path=/h2-console
spring.h2.console.settings.web-allow-others=false

# Logging
logging.level.root=INFO
logging.level.com.kgisl.student=DEBUG
```

**Configuration Explanation:**
| Property | Purpose |
|----------|---------|
| `spring.datasource.url` | H2 in-memory database URL |
| `spring.jpa.hibernate.ddl-auto=create-drop` | Auto-create tables on startup, drop on shutdown |
| `spring.jpa.show-sql=true` | Log SQL queries to console |
| `spring.h2.console.enabled=true` | Enable H2 web console |

---

## Step 10: Run the Application

### 10.1 Using Maven Command Line

```bash
# Navigate to project directory
cd student-api

# Run Maven clean and package
.\mvnw.cmd clean package

# Run the application
.\mvnw.cmd spring-boot:run
```

### 10.2 Using VS Code

**Method 1: Terminal Integration**
```bash
# Open Terminal in VS Code (Ctrl + `)
.\mvnw.cmd spring-boot:run
```

**Method 2: Java Runner Extension**
- Right-click on `StudentApiApplication.java`
- Select "Run Java Application"

### 10.3 Verify Application Started

Check for console output:
```
Started StudentApiApplication in 2.345 seconds (process running for 3.456)
```

**Expected Console Output:**
```
INFO: Tomcat started on port(s): 8080 with context path ''
INFO: Started StudentApiApplication in X.XXX seconds
```

---

## Step 11: Test REST API Endpoints

### 11.1 Access Swagger UI

**URL**: [http://localhost:8080/swagger-ui.html](http://localhost:8080/swagger-ui.html)

The Swagger UI provides an interactive interface to test all endpoints.

### 11.2 REST API Endpoints

#### 11.2.1 Create a Student (POST)

**Endpoint**: `POST /api/students`

**Request Body** (JSON):
```json
{
    "rollno": 1,
    "name": "John Doe"
}
```

**Response** (201 Created):
```json
{
    "rollno": 1,
    "name": "John Doe"
}
```

#### 11.2.2 Get All Students (GET)

**Endpoint**: `GET /api/students`

**Response** (200 OK):
```json
[
    {
        "rollno": 1,
        "name": "John Doe"
    },
    {
        "rollno": 2,
        "name": "Jane Smith"
    }
]
```

#### 11.2.3 Get Student by Roll Number (GET)

**Endpoint**: `GET /api/students/{rollno}`

**Example**: `GET /api/students/1`

**Response** (200 OK):
```json
{
    "rollno": 1,
    "name": "John Doe"
}
```

**Response** (404 Not Found):
```json
{
    "timestamp": "2024-05-21T10:30:00.000+00:00",
    "status": 404,
    "error": "Not Found",
    "path": "/api/students/99"
}
```

#### 11.2.4 Update a Student (PUT)

**Endpoint**: `PUT /api/students/{rollno}`

**Example**: `PUT /api/students/1`

**Request Body**:
```json
{
    "name": "John Updated"
}
```

**Response** (200 OK):
```json
{
    "rollno": 1,
    "name": "John Updated"
}
```

#### 11.2.5 Delete a Student (DELETE)

**Endpoint**: `DELETE /api/students/{rollno}`

**Example**: `DELETE /api/students/1`

**Response** (204 No Content): Empty response body

---

### 11.3 Test Using cURL Commands

```bash
# Create a Student
curl -X POST http://localhost:8080/api/students \
  -H "Content-Type: application/json" \
  -d '{"rollno":1,"name":"John Doe"}'

# Get all Students
curl http://localhost:8080/api/students

# Get a specific Student
curl http://localhost:8080/api/students/1

# Update a Student
curl -X PUT http://localhost:8080/api/students/1 \
  -H "Content-Type: application/json" \
  -d '{"name":"John Updated"}'

# Delete a Student
curl -X DELETE http://localhost:8080/api/students/1
```

### 11.4 Test Using Postman

1. **Create Collection**: "Student API"
2. **Add Requests**:

| Method | URL | Type | Body |
|--------|-----|------|------|
| POST | http://localhost:8080/api/students | Create | JSON |
| GET | http://localhost:8080/api/students | Read All | - |
| GET | http://localhost:8080/api/students/1 | Read One | - |
| PUT | http://localhost:8080/api/students/1 | Update | JSON |
| DELETE | http://localhost:8080/api/students/1 | Delete | - |

### 11.5 Test Using VS Code REST Client Extension

Create a file `test.http`:

```http
### Create a Student
POST http://localhost:8080/api/students
Content-Type: application/json

{
    "rollno": 1,
    "name": "John Doe"
}

### Get all Students
GET http://localhost:8080/api/students

### Get Student by ID
GET http://localhost:8080/api/students/1

### Update Student
PUT http://localhost:8080/api/students/1
Content-Type: application/json

{
    "name": "John Updated"
}

### Delete Student
DELETE http://localhost:8080/api/students/1
```

Click **Send Request** above each request to execute.

---

## Step 12: Additional Resources

### 12.1 H2 Console

**URL**: [http://localhost:8080/h2-console](http://localhost:8080/h2-console)

- **JDBC URL**: `jdbc:h2:mem:studentdb`
- **Username**: `sa`
- **Password**: (leave blank)

### 12.2 Swagger OpenAPI Documentation

- **Swagger UI**: [http://localhost:8080/swagger-ui.html](http://localhost:8080/swagger-ui.html)
- **OpenAPI JSON**: [http://localhost:8080/v3/api-docs](http://localhost:8080/v3/api-docs)

### 12.3 Sample Data Insertion

To test with pre-loaded data, create `data.sql` in `src/main/resources/`:

```sql
INSERT INTO students (rollno, name) VALUES (1, 'Alice Johnson');
INSERT INTO students (rollno, name) VALUES (2, 'Bob Williams');
INSERT INTO students (rollno, name) VALUES (3, 'Charlie Brown');
```

---

## Troubleshooting

| Issue | Solution |
|-------|----------|
| Port 8080 already in use | Change `server.port` in application.properties |
| Maven build fails | Run `.\mvnw.cmd clean install` |
| Swagger UI not loading | Verify springdoc-openapi dependency is added |
| H2 console not accessible | Check `spring.h2.console.enabled=true` |
| Tables not created | Verify `spring.jpa.hibernate.ddl-auto=create-drop` |

---

## Summary

You have successfully created a complete Spring Boot 4.0.6 REST API with:
- ✅ Student model with rollno as primary key
- ✅ Repository layer for data access
- ✅ Service interface and implementation
- ✅ REST Controller with full CRUD operations
- ✅ Swagger/OpenAPI documentation
- ✅ H2 in-memory database
- ✅ All endpoints tested and working

The application is now ready for further development and deployment!
