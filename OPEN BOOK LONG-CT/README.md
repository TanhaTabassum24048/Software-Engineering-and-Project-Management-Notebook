
# Spring Boot -- Cognition

## Open Book Assessment: Full Solutions

This README contains the full solutions to the Spring Boot open-book
assessment, including identified mistakes, explanations, corrected code,
and expected API behaviour.

## Contents

1.  [Q1. Main Class](#q1-main-class)
2.  [Q2. Stereotype Annotations](#q2-stereotype-annotations)
3.  [Q3. Dependency Injection](#q3-dependency-injection)
4.  [Q4. Dependency Injection --
    Ambiguity](#q4-dependency-injection--ambiguity)
5.  [Q5. IoC -- Bean Configuration](#q5-ioc--bean-configuration)
6.  [Q6. JPA -- Entity Mapping](#q6-jpa--entity-mapping)
7.  [Q7. JPA -- Repository](#q7-jpa--repository)
8.  [Q8. JDBC](#q8-jdbc)
9.  [Q9. REST API -- Controller](#q9-rest-api--controller)
10. [Q10. REST API -- HTTP Semantics & Error
    Management](#q10-rest-api--http-semantics--error-management)

------------------------------------------------------------------------

## Q1. Main Class

### Mistakes

1.  No `@SpringBootApplication` annotation.
2.  No import statement for `SpringApplication`.
3.  Arguments are not provided to `SpringApplication.run()`.

### What will go wrong?

Without `@SpringBootApplication`, Spring Boot will not automatically
configure the application, enable auto-configuration, or scan for
components. Therefore, the application may not correctly start as a
Spring Boot application.

### Correct Code

``` java
package com.example.demo;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class DemoApplication {
    public static void main(String[] args) {
        SpringApplication.run(DemoApplication.class, args);
    }
}
```

### Explanation

`@SpringBootApplication` is the main Spring Boot application annotation.
It includes:

-   `@Configuration`
-   `@EnableAutoConfiguration`
-   `@ComponentScan`

Calling `SpringApplication.run()` starts the Spring application and
builds the `ApplicationContext` (IoC Container).

------------------------------------------------------------------------

## Q2. Stereotype Annotations

### Mistakes

1.  `@Repository` is applied incorrectly to `OrderService`.
2.  `OrderRepository` is not recognised by Spring as a Bean.
3.  `OrderRepository` is defined as a class, but it should be an
    interface for Spring Data JPA.

### Why can't `OrderRepository` be injected?

Spring can only inject objects that are recognised as Spring Beans.
Since neither a stereotype annotation nor a Spring Data repository
interface is present for `OrderRepository`, Spring is unable to
automatically generate and inject an implementation.

### Correct Code

``` java
import org.springframework.stereotype.Service;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

@Service
public class OrderService {
    private final OrderRepository orderRepository;

    public OrderService(OrderRepository orderRepository) {
        this.orderRepository = orderRepository;
    }

    public List<Order> findAll() {
        return orderRepository.findAll();
    }
}

public interface OrderRepository extends JpaRepository<Order, Long> {
}
```

### Explanation

`@Service` is used to identify the business logic layer. `JpaRepository`
enables basic Create, Read, Update, and Delete (CRUD) functionality.
Spring Data JPA can automatically generate an implementation of the
interface. Constructor Injection is then used to supply the
`OrderRepository` object to `OrderService`.

**Note:** `Order` must be a suitable JPA entity and possess an ID
attribute of type `Long`.

------------------------------------------------------------------------

## Q3. Dependency Injection

### What runtime error is generated?

A `NullPointerException` will be thrown if the following line is
attempted:

``` java
gateway.init();
```

### Why does this occur?

Field Injection is executed by Spring after the object is created.
Therefore, at the point when the constructor runs, `gateway` is still
`null`.

### Option 1: Constructor Injection (Preferred Option)

``` java
@Service
public class PaymentService {
    private final PaymentGateway gateway;

    public PaymentService(PaymentGateway gateway) {
        this.gateway = gateway;
        this.gateway.init();
    }
}
```

### Option 2: Lifecycle Callback with `@PostConstruct`

``` java
import jakarta.annotation.PostConstruct;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class PaymentService {
    @Autowired
    private PaymentGateway gateway;

    @PostConstruct
    public void initialize() {
        gateway.init();
    }
}
```

### Explanation

Constructor Injection ensures that dependencies are supplied to an
object. `@PostConstruct` runs after Spring completes dependency
injection. Both methods guarantee that `gateway` is initialised before
`init()` is invoked.

In general, Constructor Injection is preferred because it clearly shows
what an object needs to function. It also allows objects to be immutable
and makes them easier to test.

------------------------------------------------------------------------

## Q4. Dependency Injection -- Ambiguity

### What exception is generated?

`NoUniqueBeanDefinitionException`. It may also appear as the root cause
of an `UnsatisfiedDependencyException`.

### Why does this occur?

Both `EmailNotifier` and `SmsNotifier` implement the `Notifier`
interface. Moreover, both are recognised as Beans by Spring because of
the `@Component` annotation. When Spring attempts to inject `Notifier`
into `AlertService`, it finds two suitable options and cannot determine
which one to use.

### Option 1: Application of `@Primary`

``` java
@Component
@Primary
public class EmailNotifier implements Notifier {
    public void send(String msg) {
        // Send email
    }
}
```

Spring will now use `EmailNotifier` by default for a single `Notifier`
dependency.

### Option 2: Application of `@Qualifier`

``` java
@Service
public class AlertService {
    private final Notifier notifier;

    public AlertService(@Qualifier("smsNotifier") Notifier notifier) {
        this.notifier = notifier;
    }
}
```

### Explanation

-   `@Primary` establishes the default option when several suitable
    Beans exist.
-   `@Qualifier` specifies the particular Bean required for injection.

The default Bean name for `SmsNotifier` is `smsNotifier`.

------------------------------------------------------------------------

## Q5. IoC -- Bean Configuration

### Which part breaches the IoC rule?

The following statement breaks the Inversion of Control principle:

``` java
DataSource ds = new AppConfig().dataSource();
```

### Issues

1.  Object instantiation is performed manually rather than being managed
    by Spring.
2.  The `dataSource()` method is invoked directly and is not routed
    through Spring's IoC Container.
3.  Consequently, multiple `DataSource` and connection-pool objects may
    be created.
4.  The manually instantiated object does not benefit from standard
    Spring Bean lifecycle processes or dependency injection.

### Correct Code

``` java
@Configuration
public class AppConfig {
    @Bean
    public DataSource dataSource() {
        return new HikariDataSource();
    }
}

@Service
public class ReportService {
    private final DataSource dataSource;

    public ReportService(DataSource dataSource) {
        this.dataSource = dataSource;
    }

    public void run() {
        // Use the injected DataSource
    }
}
```

### Explanation

`@Configuration` identifies the configuration class. `@Bean` adds the
returned object to the Spring Container. Constructor Injection is then
used to supply the managed `DataSource` to `ReportService`.

By default, Spring Beans use singleton scope, so only one managed
instance exists within a given application context.

### What are the benefits of this?

Spring is responsible for object instantiation, dependency injection,
lifecycle processes, and Bean scope. Thus, the IoC principle is followed
and unnecessary object creation is avoided.

------------------------------------------------------------------------

## Q6. JPA -- Entity Mapping

### Mistakes

1.  No semicolon is appended to the `private String email` attribute.
2.  There is no `@Id` annotation. Each JPA entity must include a primary
    key.
3.  The `id` attribute is not identified as a primary key.
4.  For cross-JPA portability, a no-argument constructor must be public
    or protected.
5.  Relevant JPA import statements should be added.

### Correct Code

``` java
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Column;

@Entity
public class Student {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;

    @Column(name = "email")
    private String email;

    protected Student() {
    }
}
```

### Explanation

-   `@Entity` recognises the class as a JPA entity.
-   `@Id` designates a primary key.
-   `@GeneratedValue` is used to automatically generate primary keys.
-   `GenerationType.IDENTITY` uses the database's
    identity/auto-increment feature for primary-key generation.
-   `@Column` maps Java attributes to database columns.
-   A no-argument constructor is compulsory for JPA.

**Note:** Spring Boot 3.x uses `jakarta.persistence`, whereas Spring
Boot 2.x uses `javax.persistence`.

------------------------------------------------------------------------

## Q7. JPA -- Repository

### Mistakes

1.  `JpaRepository` is an interface and therefore cannot be inherited as
    a class.
2.  The repository should be declared using the `interface` keyword.
3.  The two generic arguments for `JpaRepository` are the entity class
    and primary-key type.
4.  Although there are two query conditions (Name and Age), the derived
    query must accept two arguments.
5.  `Student` must have an `age` attribute.

### Correct Code

``` java
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface StudentRepository extends JpaRepository<Student, Long> {
    List<Student> findByNameAndAge(String name, Integer age);
}
```

### Explanation

`JpaRepository` identifies the entity and its primary-key type. It
offers CRUD functionality such as `save()`, `findAll()`, and
`findById()`.

`findByNameAndAge()` is an example of a derived query. Spring Data JPA
can automatically construct queries based on method names.

### Equivalent SQL Query

``` sql
SELECT * FROM student
WHERE name = ? AND age = ?;
```

**Note:** Spring Data JPA repositories do not require the `@Repository`
annotation because Spring Data can recognise and register them
automatically.

------------------------------------------------------------------------

## Q8. JDBC

### Two Significant Issues

#### 1. SQL Injection (Security)

The following statement is unsafe:

``` java
"SELECT name FROM users WHERE city = '" + city + "'"
```

If a user provides malicious SQL input, the query may be exploited and
SQL Injection can occur.

**Prevention:** Use a `PreparedStatement` and a parameterised query.

#### 2. Resource Management

Resources are not closed, including `Connection`, `Statement`, and
`ResultSet`. This may lead to resource leakage and eventually cause
database connections to become depleted.

### Correct Code

``` java
public List<String> getNames(String city) throws SQLException {
    String sql = "SELECT name FROM users WHERE city = ?";
    List<String> names = new ArrayList<>();

    try (Connection conn = DriverManager.getConnection(url, user, pass);
         PreparedStatement stmt = conn.prepareStatement(sql)) {

        stmt.setString(1, city);

        try (ResultSet rs = stmt.executeQuery()) {
            while (rs.next()) {
                names.add(rs.getString("name"));
            }
        }
    }

    return names;
}
```

### Explanation

`PreparedStatement` helps prevent SQL Injection by separating SQL code
from user input. The `?` symbol represents a query parameter.
`setString(1, city)` associates the city value with that parameter.

`try-with-resources` automatically closes database resources. This
improves security, reliability, and resource management.

### Alternative: Spring's `JdbcTemplate`

``` java
public List<String> getNames(String city) {
    return jdbcTemplate.query(
        "SELECT name FROM users WHERE city = ?",
        (rs, rowNum) -> rs.getString("name"),
        city
    );
}
```

### Why use `JdbcTemplate`?

`JdbcTemplate` simplifies JDBC tasks, manages resources, and facilitates
parameterised queries in Spring.

------------------------------------------------------------------------

## Q9. REST API -- Controller

### Mistakes

1.  `@Controller` has been used instead of `@RestController`.
2.  There is no `@PathVariable` annotation in the GET method.
3.  There is no `@RequestBody` annotation in the POST method.

### Why will `GET /api/users/5` not work?

As the method argument (`Long id`) lacks the `@PathVariable` annotation,
Spring does not explicitly associate the number `5` from the URL with
the method argument.

### Why will `POST /api/users` (with JSON) not work?

The `User` method argument does not have the `@RequestBody` annotation.
Therefore, Spring does not know that it should convert the JSON request
body into a Java `User` object.

### Correct Code

``` java
@RestController
@RequestMapping("/api/users")
public class UserController {
    private final UserService userService;

    public UserController(UserService userService) {
        this.userService = userService;
    }

    @GetMapping("/{id}")
    public User getUser(@PathVariable Long id) {
        return userService.findById(id);
    }

    @PostMapping
    public User create(@RequestBody User user) {
        return userService.save(user);
    }
}
```

### Explanation

-   `@RestController` incorporates both `@Controller` and
    `@ResponseBody`.
-   `@RequestMapping` sets the base URL.
-   `@GetMapping` processes HTTP GET requests.
-   `@PathVariable` extracts information from a URL.
-   `@PostMapping` handles HTTP POST requests.
-   `@RequestBody` uses an HTTP message converter (such as Jackson) to
    transform JSON data into a Java object.

### Example JSON

``` json
{
    "name": "Rahim",
    "email": "rahim@gmail.com"
}
```

### Examples of API Endpoints

  HTTP Method   URL              Function
  ------------- ---------------- --------------------
  GET           `/api/users/5`   Get user with ID 5
  POST          `/api/users`     Add a new user

------------------------------------------------------------------------

## Q10. REST API -- HTTP Semantics & Error Management

### Three Issues Relating to Design and/or Code

#### 1. Improper Management of `Optional`

Problematic code:

``` java
return repo.findById(id).get();
```

`findById()` returns an `Optional`. If no Product exists, `.get()`
throws a `NoSuchElementException`.

**Resolution:** Handle the absence of a value and return an HTTP
`404 Not Found` response.

#### 2. Unusual HTTP Method and URL

The initial code included:

``` java
@PostMapping("/delete/{id}")
```

This is not a typical way to remove data within a RESTful API.

**Resolution:** Use `@DeleteMapping("/{id}")`.

#### 3. Inappropriate HTTP Status Codes

Returning a message such as "deleted" usually results in HTTP `200 OK`.
However, `204 No Content` is more appropriate for a successful deletion
with no response body. HTTP `404 Not Found` should be returned if the
product does not exist.

### Correct Code

``` java
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/products")
public class ProductController {
    private final ProductRepository repo;

    public ProductController(ProductRepository repo) {
        this.repo = repo;
    }

    @GetMapping("/{id}")
    public ResponseEntity<Product> get(@PathVariable Long id) {
        return repo.findById(id)
            .map(ResponseEntity::ok)
            .orElseGet(() -> ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        if (!repo.existsById(id)) {
            return ResponseEntity.notFound().build();
        }

        repo.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}
```

### Explanation

`ResponseEntity` allows control over both the response body and HTTP
status code. `Optional` is used to manage situations where no database
record exists.

-   HTTP `200 OK` is returned for a successfully completed GET request.
-   HTTP `404 Not Found` is returned if the requested product is
    unavailable.
-   HTTP `204 No Content` is returned for a successful deletion without
    a response body.
-   `@DeleteMapping` follows RESTful HTTP semantics.

### Expected API Behaviour

  HTTP Method   URL                   Anticipated Status
  ------------- --------------------- --------------------
  GET           `/api/products/5`     `200 OK`
  GET           `/api/products/100`   `404 Not Found`
  DELETE        `/api/products/5`     `204 No Content`
  DELETE        `/api/products/100`   `404 Not Found`

------------------------------------------------------------------------

## End of Solutions
