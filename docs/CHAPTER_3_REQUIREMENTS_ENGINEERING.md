# CHAPTER 3: REQUIREMENTS ENGINEERING

## 3.1 GENERAL
Requirements engineering is a critical phase in the software development lifecycle that focuses on identifying, analyzing, and documenting the needs of stakeholders to ensure the final system provides value and functions correctly. For the **Smart Library Management System**, this process involved gathering requirements from two primary user perspectives: students who need an intelligent book discovery platform, and librarians who require advanced inventory oversight tools. This chapter outlines the hardware, software, and functional specifications necessary to build and deploy the system effectively.

The requirements gathering process followed a structured approach, starting with a feasibility study to ensure that integrating AI reasoning with a standard web stack was technically and economically viable. By defining these requirements upfront, the project ensures that development stays focused on solving the identified problems—such as manual stock analysis and poor user engagement—while maintaining high standards of performance and security.

## 3.2 HARDWARE REQUIREMENTS
To ensure smooth development and efficient execution of the full-stack application and AI processing, the following hardware specifications are recommended:
Processor: Dual Core 2.4GHz or higher (Intel Core i3/i5/i7 or AMD Ryzen equivalent).
RAM: 8GB Minimum (16GB Recommended for running local DB, Node server, and React dev environment simultaneously).
Storage: 256GB SSD Minimum (Solid State Drive is preferred over HDD for faster database indexing and application build times).
Network: High-speed internet connection required for communicating with the OpenRouter AI API.
Display: Standard monitor with 1366x768 resolution or higher for effective UI development and dashboard monitoring.

## 3.3 SOFTWARE REQUIREMENTS
The system utilizes a modern, open-source technology stack designed for high performance and developer productivity:
Operating System: Windows 10/11, macOS, or Linux (Ubuntu/Debian).
Frontend Framework: **React.js** (built with Vite for optimized development and bundling).
Backend Runtime: **Node.js** (Version 18.x or higher).
Web Framework: **Express.js** for handling RESTful API routes.
Database Management: **MySQL** (Version 8.0 or higher) for relational data storage.
AI Integration: **OpenRouter API** for accessing state-of-the-art Large Language Models.
Styling Engine: **Tailwind CSS** for rapid, responsive UI development.
Development Tools: VS Code (Visual Studio Code), MySQL Workbench, and Postman for API testing.

### 3.3.1 Node.js and javascript
The core of the system is built using the **JavaScript** ecosystem. Node.js provides a high-performance runtime for the backend, while modern JavaScript features (ES6+) are used across both the frontend and backend to ensure code consistency, readability, and ease of maintenance.

### 3.3.2 Importance of javascript
JavaScript is the primary language for full-stack web development. In the context of the Smart Library project, it allows for seamless communication between the React-based user interface and the Node.js server. The asynchronous nature of JavaScript is crucial for handling multiple concurrent borrow requests and performing real-time searches without blocking the main application thread.

### 3.3.3 Features of javascript (es6+)
Arrow Functions: Provides a concise syntax for writing function expressions.
Promises and Async/Await: Simplifies the handling of asynchronous operations like database queries and API calls.
Modules (Import/Export): Enables a modular architecture, making the codebase easier to organize and scale.
Destructuring: Allows for extracting data from arrays and objects into distinct variables.
Template Literals: Facilitates the creation of complex string patterns, especially useful for dynamic SQL queries and AI prompts.

### 3.3.4 Npm (node package manager)
The project relies on NPM to manage dependencies and external libraries. Key packages installed via NPM include:
Express: For building the RESTful API framework.
MySQL2: To provide high-performance database connectivity with Promise support.
Bcryptjs: For secure password hashing and data protection.
JSONWebToken (JWT): To implement secure, role-based authentication.
CORS: To handle cross-origin resource sharing between the frontend and backend.
Dotenv: For managing environment variables and sensitive API keys.

## 3.4 FUNCTIONAL REQUIREMENTS
Functional requirements define the specific behaviors and features that the system must provide to its users:
User Authentication: Students and librarians must be able to register and log in securely using encrypted credentials.
Book Discovery: Users must be able to search for books by title, author, or category with real-time results.
Borrow Workflow: Students must be able to request a book, and librarians must have the ability to approve or reject those requests.
AI Recommendations: The system must analyze a user's borrowing history to suggest relevant books currently in stock.
AI Demand Prediction: Librarians must be able to view a ranked list of high-demand books based on AI-analyzed circulation patterns.
Inventory Management: Librarians must be able to add, edit, and delete book records and update stock quantities.

## 3.5 NON-FUNCTIONAL REQUIREMENTS
Non-functional requirements specify the quality attributes and constraints of the system:
Performance: The application should load the main dashboard within 2 seconds, and AI responses should be processed within 5 seconds.
Usability: The UI should be clean, intuitive, and accessible to users with minimal technical training.
Security: Sensitive data must be protected using JWT authentication and password hashing (bcrypt).
Reliability: The database must maintain 99.9% uptime and ensure data consistency (ACID compliance) for all transactions.
Scalability: The system architecture should support an increasing number of users and books without significant performance degradation.

## 3.6 DOMAIN REQUIREMENTS
The system must comply with standard library management protocols, such as using the 13-digit ISBN (International Standard Book Number) format and enforcing a standard 14-day borrowing period for all issued resources.
