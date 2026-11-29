Question Link - https://github.com/golamrabby900/SOFTWARE-ENGINEERING_AND_PROJECT-MANAGEMENT/blob/main/README%20(1).md




Answer-
Section A — Short Answer Questions [20 Marks]
Q1. Define Software Design and explain Architectural Design and Detailed Design. What is the output? [4 Marks]
Software Design: Software design is the process of transforming software requirements into a blueprint that describes the system's structure, components, interfaces, and functionality.
The two main steps are:
1.	Architectural Design: Defines the overall structure of the software system, including major components, their responsibilities, and how they interact with each other.
2.	Detailed Design: Describes the internal implementation of each component, including classes, methods, algorithms, data structures, and interfaces.
Output: The output of the software design process is a Software Design Specification (SDS) or design document, which serves as a blueprint for the implementation (coding) phase.
IMPORTANT KEYWORDS: Blueprint, system structure, components, interfaces, algorithms, SDS.
Q2. Explain Coupling and Cohesion. Why are low coupling and high cohesion desirable? [4 Marks]
Coupling: Coupling refers to the degree of dependency between different modules or classes in a software system. Low coupling means modules have minimal dependency on each other.
Cohesion: Cohesion refers to how closely related the responsibilities of methods and data within a single module or class are. High cohesion means a class focuses on one specific responsibility.
Why low coupling and high cohesion are desirable:
1.	Low Coupling: Makes modules independent, easier to modify, test, and maintain without affecting other modules.
2.	High Cohesion: Ensures that a class performs a single, well-defined task, making the code easier to understand, reuse, and maintain.
Conclusion: Good software design aims for Low Coupling and High Cohesion to improve maintainability, reusability, and flexibility.
IMPORTANT KEYWORDS: Dependency, independence, single responsibility, maintainability, reusability.
Q3. State the intent of the following GoF Design Patterns. [4 Marks]
(a) Strategy Pattern:
Defines a family of interchangeable algorithms, encapsulates each one, and allows them to be selected or changed at runtime without modifying the client.
(b) Adapter Pattern:
Converts the interface of an existing class into another interface expected by the client, allowing incompatible classes to work together.
(c) Facade Pattern:
Provides a simple, unified interface to a complex subsystem, hiding its internal complexity from clients.
(d) Command Pattern:
Encapsulates a request as an object, allowing requests to be parameterized, queued, logged, and undone independently of the object that performs them.
IMPORTANT KEYWORDS: Interchangeable algorithms, interface conversion, unified interface, request as an object.
Q4. List and describe four architectural styles. [4 Marks]
1. Layered Architecture: Divides a system into multiple layers, where each layer performs a specific responsibility and communicates with adjacent layers. Example: Presentation, Business Logic, and Data Access layers.
2. MVC (Model-View-Controller): Separates an application into three components: Model manages data, View displays information, and Controller handles user input and coordinates actions.
3. Event-Based Architecture: Components communicate by producing and responding to events. This allows loose coupling and asynchronous communication.
4. Pipes and Filters Architecture: Processes data through a sequence of independent filters, where each filter transforms the input and passes the output to the next filter through pipes.
IMPORTANT KEYWORDS: Layers, separation of concerns, events, asynchronous communication, filters, data flow.
Q5. Distinguish between Single Table Inheritance and Class Table Inheritance. [4 Marks]
Single Table Inheritance (STI):
All classes in an inheritance hierarchy are stored in a single database table. A discriminator column identifies the type of each object.
•	Benefit: Simple queries and fewer joins because all data is stored in one table.
•	Drawback: The table may contain many NULL values for fields that are not applicable to certain subclasses.
Class Table Inheritance (CTI):
Each class in the inheritance hierarchy has a separate database table. The parent table stores common attributes, while subclass tables store specific attributes and use foreign keys to connect to the parent table.
•	Benefit: Reduces NULL values and provides a normalized database structure.
•	Drawback: Retrieving a complete subclass object often requires JOIN operations across multiple tables.
Comparison Table:
Feature	Single Table Inheritance	Class Table Inheritance
Storage	One table for all classes	Separate table for each class
Identification	Discriminator column	Foreign key relationship
Benefit	Faster, simpler queries	Less data duplication and fewer NULLs
Drawback	Many NULL values	More JOIN operations
IMPORTANT KEYWORDS: One table, discriminator column, separate tables, foreign key, JOIN, NULL values.
Section B — Structured Questions [20 Marks]
Q6. Design Quality Metrics [10 Marks]
(a) Define CBO. What does it measure and how is it calculated? [2 Marks]
CBO (Coupling Between Object Classes) is a CK (Chidamber and Kemerer) metric that measures the number of other classes to which a particular class is coupled or dependent.
Calculation:
CBO is calculated by counting the number of distinct other classes to which a class is directly connected through method calls, attribute access, or other dependencies, according to the metric's counting rules.
Example: If class A depends on classes B, C, and D, then:
\[ CBO(A)=3 \]
A high CBO indicates strong dependency and potentially lower maintainability.
(b) Define LCOM2. Write its formula and explain LCOM2 = 0 and LCOM2 = 1. [3 Marks]
LCOM2 (Lack of Cohesion of Methods) is a CK metric that measures the lack of cohesion among methods in a class by examining whether methods share common instance variables.
Formula:
\[ LCOM2= \begin{cases} 0, & \text{if } P \leq Q\\ \frac{P-Q}{P}, & \text{if } P>Q \end{cases} \]
Where:
•	P: Number of pairs of methods that do not share any instance variable.
•	Q: Number of pairs of methods that share at least one instance variable.
Interpretation:
•	LCOM2 = 0: Indicates high cohesion because methods generally share common instance variables.
•	LCOM2 = 1: Indicates very low cohesion because no method pairs share instance variables.
A lower LCOM2 value generally indicates better class cohesion.
(c) Define WMC. Explain McCabe's complexity and how Cᵢ is calculated. [3 Marks]
WMC (Weighted Methods per Class) is a CK metric that measures the complexity of a class by calculating the sum of the complexities of all its methods.
Formula:
\[ WMC=\sum_{i=1}^{n}C_i \]
Where:
•	\(n\) = Total number of methods in the class.
•	\(C_i\) = Complexity of the \(i\)-th method.
McCabe's Cyclomatic Complexity:
McCabe's complexity is used to calculate the complexity of each method. It measures the number of linearly independent execution paths in a method.
A common calculation is:
\[ V(G)=E-N+2P \]
Where E = number of edges, N = number of nodes, and P = number of connected components (usually 1 for a single method).
Alternatively, for a single connected method:
\[ V(G)=D+1 \]
Where D is the number of decision points.
Each of the following generally adds one decision point:
•	if statement = +1
•	for loop = +1
•	while loop = +1
•	case branch in a switch = +1 (depending on counting convention)
•	Ternary conditional (?:) = +1
Therefore, a method with three decision points has:
\[ C_i=3+1=4 \]
A higher WMC indicates greater class complexity and potentially higher maintenance and testing effort.
(d) Write the formula for RFC and explain its usefulness. [2 Marks]
RFC (Response For a Class) measures the total number of methods that can potentially execute in response to a message received by an object of a class.
Formula:
\[ RFC=|RS| \]
Where:
\[ RS=M \cup R \]
•	M: Set of methods defined in the class.
•	R: Set of methods directly invoked by methods of that class.
•	|RS|: Number of distinct methods in the combined set.
Usefulness: RFC helps estimate class complexity, testing effort, and potential response behavior. A higher RFC indicates that more methods may execute in response to a request, making the class harder to understand and test.
Q7. GoF Design Patterns — Structure and Benefits [10 Marks]
(a) Explain the Template Method Pattern. State its intent and describe AbstractClass and ConcreteClass. [3 Marks]
Template Method Pattern: It is a behavioral design pattern that defines the skeleton of an algorithm in a superclass while allowing subclasses to override specific steps without changing the overall algorithm structure.
Intent: To define the fixed sequence of an algorithm while allowing subclasses to customize certain steps.
Participants:
1.	AbstractClass: Defines the template method and declares abstract or common operations that represent the steps of the algorithm.
2.	ConcreteClass: Implements or overrides the specific steps of the algorithm defined by the AbstractClass.
Example: A document processing system may follow the same sequence: open file, read data, process data, and close file. Different subclasses can implement different processing steps.
(b) Explain the Composite Pattern and its four participant roles. [3 Marks]
Composite Pattern: It is a structural design pattern that allows individual objects and groups of objects to be treated uniformly through a common interface.
Problem it solves: It handles tree-like hierarchical structures where clients need to work with individual objects and collections of objects in the same way.
Four Participants:
1.	Component: Defines the common interface for both Leaf and Composite objects.
2.	Leaf (Primitive): Represents an individual object that has no child components.
3.	Composite: Represents a group of child components and manages them. It can contain both Leaf and other Composite objects.
4.	Client: Interacts with objects through the common Component interface without worrying about whether an object is individual or a group.
Example: In a file system, a file is a Leaf, while a folder is a Composite that can contain files and other folders.
 (c) State two benefits and one liability of the Strategy Pattern. [2 Marks]
Benefits:
1.	Flexibility: Allows algorithms to be changed or selected at runtime without modifying the client.
2.	Maintainability: Encapsulates different algorithms into separate classes, making them easier to test, modify, and extend.
Liability:
- Increases the number of classes and objects, which may make the system more complex. The client must also know which strategy to select.
(d) Classify the following design patterns. [2 Marks]
Design Pattern	Category
Singleton	Creational
Adapter	Structural
Observer	Behavioral
Facade	Structural
Builder	Creational
Remember:
•	Creational: Deals with object creation.
•	Structural: Deals with class and object composition.
•	Behavioral: Deals with communication and interaction between objects.
Q8. Enterprise Application Architecture (EAA) Patterns [10 Marks]
(a) Describe the Domain Model pattern. What business logic is it suited for? How does it differ from a data-centric approach? [3 Marks]
Domain Model: It is an Enterprise Application Architecture pattern in which business logic and business rules are represented through a set of interconnected objects that model real-world business concepts.
Best suited for: Complex business applications involving multiple business rules, relationships, calculations, and workflows.
Difference from a simple data-centric approach:
•	Domain Model: Contains both business data and business logic inside domain objects. Objects have behavior as well as attributes.
•	Data-Centric Approach: Mainly focuses on storing and retrieving data, while most business logic is handled separately in service or procedural code.
Example: In a banking system, an Account object can contain account balance and methods such as deposit(), withdraw(), and calculateInterest().
(b) Explain the Data Mapper pattern (also known as Repository / DAO). What is its key benefit? [3 Marks]
Data Mapper: It is an architectural pattern that transfers data between in-memory domain objects and a relational database while keeping them independent of each other.
A Data Mapper handles database operations such as inserting, updating, deleting, and retrieving records.
Repository / DAO:
•	Repository: Provides a collection-like interface for accessing and managing domain objects.
•	DAO (Data Access Object): Provides an interface that abstracts low-level database operations.
These are related data-access patterns, although they are not exactly the same as Data Mapper.
Key Benefit:
It separates business logic from database logic, reducing dependency between the application and the database structure.
Advantages:
1.	Improves maintainability and testability.
2.	Allows changes to the database without significantly affecting domain objects.
3.	Makes it easier to switch database technologies.
Example: A StudentMapper can convert a Student object into a database record and retrieve database records as Student objects.
(c) Compare Page Controller and Front Controller. When is each appropriate? [2 Marks]
Page Controller	Front Controller
Each web page or action has its own controller.	A single central controller handles incoming requests.
Handles requests for a specific page.	Dispatches requests to appropriate handlers.
Simple and suitable for small applications.	Suitable for large applications with many pages and shared processing requirements.
Page Controller: Appropriate for small applications where each page has simple and independent processing logic.
Front Controller: Appropriate for large applications where centralized request handling, authentication, logging, and navigation are required.
(d) Explain Foreign Key Mapping in ORM. Give a One-to-Many example and describe its database mapping. [2 Marks]
Foreign Key Mapping: It is an ORM technique used to represent relationships between objects by storing a foreign key in one database table that references the primary key of another table.
Example: One-to-Many Relationship
One Department can have many Employees, but each Employee belongs to one Department.
Data Modeling - kni8.com
kni8.com
Database Mapping:
Department Table:
dept_id (PK)	dept_name
1	CSE
2	EEE
Employee Table:
emp_id (PK)	emp_name	dept_id (FK)
101	Rahim	1
102	Karim	1
103	Sakib	2
Explanation:
•	dept_id in the Department table is the Primary Key (PK).
•	dept_id in the Employee table is the Foreign Key (FK).
•	Multiple employees can reference the same department.
•	Therefore, one Department can have many Employees.

