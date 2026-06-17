# CHAPTER 7: SOFTWARE TESTING

## 7.1 GENERAL
The purpose of software testing is to identify errors and ensure that the system functions correctly according to its requirements. Testing is the process of evaluating the software by executing it with the intent of finding faults, verifying functionality, and ensuring that it meets user expectations without failure.

In the **Smart Library Management System**, testing plays a crucial role in validating the accuracy of AI-driven demand predictions, the correctness of borrowing workflows, and the reliability of user interactions. It ensures that all components such as book searching, borrow requests, AI recommendations, and history management work as expected.

Testing is performed at different levels, including individual components, integrated modules, and the complete system. It helps in identifying bugs, improving performance, and ensuring that the system behaves correctly under various conditions.

Various types of testing are carried out, each focusing on specific aspects such as functionality, performance, usability, and security. This ensures that the system is robust, efficient, and ready for real-world usage.

## 7.2 DEVELOPING METHODOLOGIES
The testing process is initiated by developing a comprehensive plan to verify the functionality and performance of the Smart Library Management System. This includes testing all major features such as book search, borrow request workflow, AI recommendations, librarian demand prediction, and history management across different scenarios.

Strict quality control procedures are followed to ensure that the system meets the requirements specified in the system requirements document. The testing process focuses on identifying errors, validating system behavior, and ensuring that the application works correctly under various conditions.

The methodology includes testing individual modules, integrating components, and evaluating the complete system to ensure smooth interaction between the React frontend, Node.js backend, MySQL database, and the OpenRouter AI service. Special attention is given to the accuracy of AI reasoning, response time, and the reliability of generated strategic insights.

Overall, the testing methodology ensures that the system is stable, efficient, and free from major bugs before deployment.

## 7.3 TEST STRATEGY
A comprehensive plan is developed to validate:
* General functionality
* Special AI features
* Compatibility across platforms

Emphasis is placed on:
* Strict quality control procedures
* Verifying conformance to system requirements
* Ensuring the application is bug-free

The test strategy includes structural and functional testing, focusing on whether the software behaves as expected in real-world use and remains internally consistent.

### 7.3.1 Levels of testing

**Unit testing**
Tests individual modules or components.
Focuses on internal logic, branches, and code flow (e.g., authentication logic).
Ensures each function (like stock decrement) works as expected before integration.

**Integration testing**
* Tests how different modules interact with each other.
* Identifies interface defects when combining units (e.g., React frontend calling the AI API).
* Ensures smooth interaction between subsystems.

**System testing**
* Validates the entire integrated system.
* Ensures it meets all defined requirements (e.g., end-to-end borrow-to-return flow).
* Example: system integration test using configured environments.

**Acceptance testing**
* Performed by end users (Students and Librarians).
* Confirms the system meets user needs and business requirements.
* Involves data synchronization, route requests, and history log updates.

### 7.3.2 Test case type - gui

| Sl. No | Test Scenario | User Action | Expected Result | Actual Result | Remarks |
|--------|---------------|-------------|-----------------|---------------|---------|
| 1 | Registration | User enters details and registers | User account created successfully with confirmation | Successfully registered | Pass |
| 2 | Login | User enters valid email and password | User is logged in and redirected to dashboard | Successfully logged in | Pass |
| 3 | Book Search | User searches for a book by title | Matching books are displayed correctly in the grid | Successfully displayed | Pass |
| 4 | Borrow Request | Student clicks "Request" on a book | Request is recorded and status becomes 'Pending' | Request generated successfully | Pass |
| 5 | AI Recommendation | User opens recommendation page | AI returns personalized book suggestions with reasoning | AI response generated successfully | Pass |
| 6 | Librarian Approval | Librarian approves a borrow request | Book quantity decreases and status updates to 'Borrowed' | Updated results displayed | Pass |
| 7 | History View | User opens history page | Previous borrow/return records are displayed | Successfully displayed | Pass |
| 8 | Admin Dashboard | Librarian logs in and views demand forecast | AI returns high-demand books and strategic advice | Successfully displayed | Pass |

### 7.3.3 Types of testing

**Unit testing**
Unit testing involves testing individual components of the system such as book search functions, borrow request logic, and user authentication calls. Each module is tested independently to ensure correctness and proper functionality.

**Integration testing**
Integration testing ensures that different modules of the system work together properly. It verifies the interaction between the frontend, backend, MySQL database, and the AI API to ensure smooth data flow.

**System testing**
System testing validates the complete Smart Library Management System. It ensures that all features such as inventory management, borrow workflow, AI recommendations, and history tracking function correctly in the final environment.

**Functional testing**
Functional testing checks whether the system operates according to specified requirements. It verifies that the system correctly processes borrows, displays real-time stock, and provides accurate AI-based insights.

**GUI testing**
GUI testing ensures that the user interface components display correctly and respond properly to user actions. It verifies elements such as navigation bars, book cards, librarian dashboards, and result pages for usability and responsiveness.

### 7.3.4 Test design techniques
These techniques are used to create effective test cases to ensure the software meets both functional and non-functional requirements.

**Black box testing**
* Focuses on inputs and expected outputs without knowledge of internal code.
* Used to test functionalities such as book search results, borrow requests, and AI responses.

**White box testing**
* Tests internal logic and code structure of the system.
* Requires knowledge of the Node.js/Express logic and is used for validating backend processing and database joins.

**Gray box testing**
* Combines both black box and white box testing techniques.
* Useful for testing interactions between the React UI, backend API, and database consistency.

**Error guessing**
* Based on developer experience and intuition.
* Used to identify possible errors such as invalid search queries, borrowing out-of-stock books, or handling API timeouts.

**Decision table testing**
* Used when the system involves multiple conditions and decisions.
* For example, different combinations of user roles and borrowing history leading to different AI recommendations.

**Use case testing**
* Test cases are derived from system use cases.
* Ensures all user flows such as login, book discovery, requesting a borrow, and viewing history are properly tested.

### 7.3.5 Test environment

**Software requirements**
| Component | Description |
|-----------|-------------|
| Operating System | Windows 10/11, Linux (Ubuntu), or macOS |
| Programming Languages | JavaScript (ES6+), SQL |
| Frontend | React, Tailwind CSS |
| Backend | Node.js, Express.js |
| Database | MySQL |
| API Integration | OpenRouter API (for AI reasoning) |
| Web Browser | Google Chrome, Firefox, Edge |
| IDE/Editor | Visual Studio Code |

**Hardware requirements**
| Component | Specification |
|-----------|---------------|
| Processor | Minimum: Dual-core 2.4 GHz, Recommended: Quad-core i5 or higher |
| RAM | Minimum: 8 GB, Recommended: 16 GB |
| Disk Space | Minimum: 256 GB SSD |
| Display | 1366x768 or higher |

**Testing tools (Optional but useful)**
| Tool Type | Example |
|-----------|---------|
| Browser Testing | Chrome DevTools, React Developer Tools |
| API Testing | Postman |
| Database Tools | MySQL Workbench |
| Version Control | Git, GitHub |

## 7.4 ACCEPTANCE CRITERIA

**1) User authentication**
The system must allow students and librarians to log in with valid credentials.
Invalid login details should display an appropriate error message.
Users must be redirected to their respective dashboards after successful login.

**2) Role-based access**
The system should support different roles such as Student and Librarian.
Students should access discovery features and personal history.
Librarians should be able to manage inventory and view demand predictions.

**3) Book search**
Users must be able to search for books by title, author, or category.
Results should be displayed clearly with real-time availability.
The system should handle empty search results gracefully.

**4) Borrow workflow**
Students must be able to request a book if it is in stock.
Librarians must be able to approve or reject requests.
The system should update stock levels automatically upon approval.

**5) AI demand prediction
The system should generate demand forecasts based on historical borrowing logs.
Librarians must be able to view a ranked list of high-priority books.
AI should provide strategic advice for inventory optimization.

**6) AI recommendations**
The system must analyze a student's history to suggest relevant available books.
Suggestions should include natural language reasoning for why they are recommended.
Results should be displayed in an interactive carousel format.

**7) Result display**
The system must display transaction status clearly (Requested, Borrowed, Returned).
Dashboards should use intuitive badges and color codes for status.

**8) History management**
Logged-in users must be able to view their past borrow and return records.
History should include book titles, dates, and final status.
Data should be stored securely in the MySQL database.

**9) Admin dashboard**
Librarians must be able to view and manage the entire book catalog.
Admin should have access to global library statistics and user lists.
System data should be updated in real time.

### 7.4.1 Acceptance testing
Acceptance testing is the final phase of testing where the Smart Library Management System is evaluated by end users to ensure that it meets all functional requirements and user expectations. This phase confirms that the system is ready for real-world usage and performs all operations accurately and efficiently.

**Acceptance testing scenarios**
Users are able to successfully register and log in to the system.
Students can search for books and initiate borrow requests successfully.
Librarians can approve requests and see real-time stock updates.
AI correctly analyzes patterns to provide recommendations and demand forecasts.
Logged-in users can view and access their complete transaction history.
Librarians can monitor global library activities through the admin dashboard.

## 7.5 BUILD THE TEST PLAN
Any software project can be divided into smaller units or modules for detailed testing and validation. In the **Smart Library Management System**, each module such as user authentication, book discovery, borrow workflow, AI reasoning, and history management is tested individually.

A specific testing strategy is applied to each unit to ensure that all functionalities work correctly. Unit testing helps in identifying bugs within individual components so that they can be detected early and rectified efficiently.

After unit testing, the modules are integrated and tested together to ensure smooth interaction between the React frontend, Node.js backend, MySQL database, and the AI API. This structured testing approach improves system reliability and ensures that the final application is stable, accurate, and free from major errors.
