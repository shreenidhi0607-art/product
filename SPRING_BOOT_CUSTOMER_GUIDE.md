# Spring Boot 4.0.6 Customer REST API Setup

This guide shows how to create a Spring Boot 4.0.6 + JDK 26 + Maven project, add the `Customer` model, repository, service, implementation, controller, and Swagger/OpenAPI support. It also includes the exact REST endpoints to test.

## 1. Create the project from Spring Initializr

1. Open a browser and go to: `https://start.spring.io`
2. Configure the project:
   - Project: `Maven`
   - Language: `Java`
   - Spring Boot: `4.0.6`
   - Packaging: `Jar`
   - Java: `26`
   - Group: `com.kgisl`
   - Artifact: `product`
   - Name: `product`
   - Package name: `com.kgisl.product`
3. Add dependencies:
   - `Spring Web`
   - `Spring Data JPA`
   - `H2 Database`
   - `SpringDoc OpenAPI Starter WebMVC UI`
4. Click `GENERATE` to download the project ZIP.

## 2. Extract and open the project in VS Code

1. Extract the downloaded ZIP to a folder, for example:
   - `C:\Users\SHREENIDHI\Downloads\product\product`
2. Open VS Code.
3. Choose `File > Open Folder...` and open the extracted project folder.

## 3. Create package folders

In `src/main/java/com/kgisl/product`, create these package folders:
- `controller`
- `service`
- `model`
- `repository`

If you use the command line inside the project folder, run:

```powershell
cd c:\Users\SHREENIDHI\Downloads\product\product
mkdir src\main\java\com\kgisl\product\controller
mkdir src\main\java\com\kgisl\product\service
mkdir src\main\java\com\kgisl\product\model
mkdir src\main\java\com\kgisl\product\repository
```

## 4. Create the `Customer` model

Create `src/main/java/com/kgisl/product/model/Customer.java` with:

```java
package com.kgisl.product.model;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "customers")
public class Customer {

    @Id
    private int id;
    private String customerType;
    private String fullName;
    private String email;
    private String phnNo;

    public Customer() {
    }

    public Customer(int id, String customerType, String fullName, String email, String phnNo) {
        this.id = id;
        this.customerType = customerType;
        this.fullName = fullName;
        this.email = email;
        this.phnNo = phnNo;
    }

    public int getId() {
        return id;
    }

    public void setId(int id) {
        this.id = id;
    }

    public String getCustomerType() {
        return customerType;
    }

    public void setCustomerType(String customerType) {
        this.customerType = customerType;
    }

    public String getFullName() {
        return fullName;
    }

    public void setFullName(String fullName) {
        this.fullName = fullName;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getPhnNo() {
        return phnNo;
    }

    public void setPhnNo(String phnNo) {
        this.phnNo = phnNo;
    }
}
```

## 5. Create the repository

Create `src/main/java/com/kgisl/product/repository/CustomerRepository.java`:

```java
package com.kgisl.product.repository;

import com.kgisl.product.model.Customer;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface CustomerRepository extends JpaRepository<Customer, Integer> {
}
```

## 6. Create the service interface

Create `src/main/java/com/kgisl/product/service/CustomerService.java`:

```java
package com.kgisl.product.service;

import com.kgisl.product.model.Customer;

import java.util.List;
import java.util.Optional;

public interface CustomerService {
    List<Customer> getAllCustomers();
    Optional<Customer> getCustomerById(int id);
    Customer createCustomer(Customer customer);
    Customer updateCustomer(int id, Customer customer);
    void deleteCustomer(int id);
}
```

## 7. Create the service implementation

Create `src/main/java/com/kgisl/product/service/CustomerServiceImpl.java`:

```java
package com.kgisl.product.service;

import com.kgisl.product.model.Customer;
import com.kgisl.product.repository.CustomerRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class CustomerServiceImpl implements CustomerService {

    private final CustomerRepository customerRepository;

    public CustomerServiceImpl(CustomerRepository customerRepository) {
        this.customerRepository = customerRepository;
    }

    @Override
    public List<Customer> getAllCustomers() {
        return customerRepository.findAll();
    }

    @Override
    public Optional<Customer> getCustomerById(int id) {
        return customerRepository.findById(id);
    }

    @Override
    public Customer createCustomer(Customer customer) {
        return customerRepository.save(customer);
    }

    @Override
    public Customer updateCustomer(int id, Customer customer) {
        customer.setId(id);
        return customerRepository.save(customer);
    }

    @Override
    public void deleteCustomer(int id) {
        customerRepository.deleteById(id);
    }
}
```

## 8. Create the controller

Create `src/main/java/com/kgisl/product/controller/CustomerController.java`:

```java
package com.kgisl.product.controller;

import com.kgisl.product.model.Customer;
import com.kgisl.product.service.CustomerService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/customers")
public class CustomerController {

    private final CustomerService customerService;

    public CustomerController(CustomerService customerService) {
        this.customerService = customerService;
    }

    @GetMapping
    public List<Customer> getAllCustomers() {
        return customerService.getAllCustomers();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Customer> getCustomerById(@PathVariable int id) {
        return customerService.getCustomerById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public Customer createCustomer(@RequestBody Customer customer) {
        return customerService.createCustomer(customer);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Customer> updateCustomer(@PathVariable int id, @RequestBody Customer customer) {
        return customerService.getCustomerById(id)
                .map(existing -> ResponseEntity.ok(customerService.updateCustomer(id, customer)))
                .orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteCustomer(@PathVariable int id) {
        return customerService.getCustomerById(id)
                .map(existing -> {
                    customerService.deleteCustomer(id);
                    return ResponseEntity.noContent().<Void>build();
                })
                .orElse(ResponseEntity.notFound().build());
    }
}
```

## 9. Add Swagger/OpenAPI support

In `pom.xml`, add or verify the dependency:

```xml
<dependency>
  <groupId>org.springdoc</groupId>
  <artifactId>springdoc-openapi-starter-webmvc-ui</artifactId>
  <version>3.0.2</version>
</dependency>
```

This enables automatic OpenAPI generation and Swagger UI.

## 10. Configure `application.properties`

Open `src/main/resources/application.properties` and add:

```properties
spring.datasource.url=jdbc:h2:mem:customerdb
spring.datasource.driverClassName=org.h2.Driver
spring.datasource.username=sa
spring.datasource.password=

spring.jpa.database-platform=org.hibernate.dialect.H2Dialect
spring.jpa.hibernate.ddl-auto=update
spring.h2.console.enabled=true
spring.h2.console.path=/h2-console

springdoc.api-docs.path=/v3/api-docs
springdoc.swagger-ui.path=/swagger-ui.html
```

## 11. Run the application

From the VS Code terminal inside the project folder, run:

```powershell
mvn spring-boot:run
```

Or build and run the jar:

```powershell
mvn clean package
java -jar target/product-0.0.1-SNAPSHOT.jar
```

## 12. Verify REST API endpoints

Use browser or Postman to test these endpoints:

- `GET http://localhost:8080/api/customers`
- `GET http://localhost:8080/api/customers/{id}`
- `POST http://localhost:8080/api/customers`
- `PUT http://localhost:8080/api/customers/{id}`
- `DELETE http://localhost:8080/api/customers/{id}`

### Example POST body

```json
{
  "id": 1,
  "customerType": "Premium",
  "fullName": "John Doe",
  "email": "john.doe@example.com",
  "phnNo": "1234567890"
}
```

## 13. Check Swagger UI

Open Swagger UI at:

```text
http://localhost:8080/swagger-ui.html
```

If that URL does not load, use:

```text
http://localhost:8080/swagger-ui/index.html
```

## 14. Check H2 console (optional)

Open the H2 database console at:

```text
http://localhost:8080/h2-console
```

JDBC URL: `jdbc:h2:mem:customerdb`
Username: `sa`
Password: `(leave blank)`

---

## 15. Notes

- `@Id` marks the primary key field `id`.
- Spring Boot 4 uses Jakarta packages such as `jakarta.persistence.*`.
- `springdoc-openapi-starter-webmvc-ui` provides built-in Swagger UI.
- Use JDK 26 to compile and run the project successfully.
