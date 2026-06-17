# CHAPTER 2: PROJECT DESCRIPTION

## 2.1 GENERAL
This project serves as a comprehensive platform for understanding the integration of Artificial Intelligence and modern web development technologies in solving real-world library management challenges. It provides hands-on exposure to building an intelligent system that combines frontend development, backend APIs, relational database management, and Large Language Model (LLM) reasoning into a single cohesive application. For beginners, it offers practical knowledge of full-stack development concepts such as routing, role-based access control, API handling, and interactive UI design, while for advanced developers, it demonstrates the implementation of AI-driven strategic solutions in web applications.

The **Smart Library Management System** is designed to develop a web-based application that allows users to discover books and librarians to optimize inventory using advanced AI reasoning. The system performs essential operations such as collecting user history, processing borrowing and return data, generating demand predictions, and storing transaction logs, thereby demonstrating a complete end-to-end application workflow. It also includes administrative functionalities for monitoring system usage, managing the book catalog, and overseeing user roles efficiently.

The application utilizes a hybrid architecture where the frontend is developed using **React.js** to provide a dynamic and responsive user interface, while the backend is built using **Node.js** and **Express** to handle API requests and system logic. The reasoning component is implemented via the **OpenRouter AI API**, where advanced LLMs are used for accurate demand prediction and personalized discovery. **MySQL** is used as the database for storing user information, book metadata, inventory levels, and borrowing history.

Additionally, the system incorporates modern AI capabilities to provide detailed explanations, strategic inventory insights, and contextual book recommendations. The user interface is designed to be intuitive and interactive, featuring real-time searching, an automated borrow-request workflow, and AI-powered dashboards that adapt to live library data.

## 2.2 METHODOLOGIES
The project follows the **Agile Software Development** methodology, allowing for iterative improvements to the AI prompts, database schema, and user interface based on real-world testing. The system is modularized into several core components to ensure maintainability and scalability.

### 2.2.1 Modules name
User Authentication & Authorization
Book Inventory Management
Borrow Request & Approval Workflow
AI Demand Prediction Module
AI Recommendation Engine
History & Transaction Management
Librarian/Admin Dashboard
Database Persistence Layer

### 2.2.2 Modules explanation
1) **User Authentication Module**
This module manages user registration, login, and secure session handling. It ensures authorized access to the system using JWT (JSON Web Tokens) and differentiates between Student and Librarian roles to provide appropriate dashboard views.

2) **Book Inventory Module**
This module allows librarians to manage the library's collection. It supports full CRUD operations, enabling the addition, updating, and removal of books, while maintaining real-time tracking of available stock (quantity).

3) **Borrow Request Module**
This is the central transactional module where students can 'Request' a book. The request is then moved to a pending state until a librarian 'Approves' or 'Rejects' it, ensuring human oversight in the borrowing process.

4) **AI Demand Prediction Module**
This core module processes 60 days of historical borrowing and return data. It uses OpenRouter AI to analyze circulation patterns and identify high-priority books that are likely to be in high demand, helping librarians optimize stock.

5) **AI Recommendation Module**
This module enhances user engagement by analyzing a student's past borrowing history. It generates personalized book suggestions from the currently available stock, providing "why you might like this" insights.

6) **History Management Module**
This module stores and displays all past transactions for both users and administrators. It allows students to track their reading logs and librarians to monitor the overall circulation of the library.

7) **Admin Dashboard Module**
Provides high-level monitoring tools for administrators to oversee users, manage inventory, and view global library statistics and AI-generated strategic advice.

8) **Database Management Module**
Handles all interactions with the MySQL database, ensuring data integrity, ACID compliance for transactions, and efficient retrieval of complex joined records for AI processing.

## 2.3 MODULES DIAGRAM
The Modules Diagram represents the high-level interaction between the various functional components of the Smart Library Management System.
(Refer to Figure 2.3 in the ALL_FIGURES.md for the visual text-based representation.)

### 2.3.1 User interface design
The user interface design focuses on providing a clean, intuitive, and interactive experience for users seeking to discover and borrow books. Developed using **React** and **Tailwind CSS**, the interface ensures responsiveness across mobile and desktop devices. The design follows a multi-step approach to guide users through the discovery and borrowing process in a structured manner.

The main interface begins with a secure login portal, leading to a role-based homepage. For students, the interface emphasizes book discovery with searchable grids and AI recommendation carousels. For librarians, the interface provides data-heavy dashboards focused on inventory priority and strategic insights. Each section is designed to be visually organized, using card-based layouts and color-coded status badges to help users interpret information quickly.

### 2.3.2 Users
| User Type | Functionalities |
|-----------|-----------------|
| **Student / Guest** | Can search for books, view availability, request borrows, and see personalized AI recommendations based on history. |
| **Librarian** | Can manage the book catalog, approve/reject borrow requests, and view AI-driven demand forecasts and inventory advice. |
| **Administrator** | Full system oversight including user role management, system-wide transaction monitoring, and data maintenance. |

## 2.4 GIVEN INPUT - EXPECTED OUTPUT
* **User Authentication**
  - **Input**: Email and password credentials.
  - **Output**: Validated JWT token, role-based redirection to Student or Librarian dashboard.
* **Book Search & Discovery**
  - **Input**: Search keywords (title, author, category) or browsing categories.
  - **Output**: Filtered grid of books showing real-time stock levels and "Borrow" eligibility.
* **Borrow Workflow**
  - **Input**: Student clicks "Borrow" request; Librarian clicks "Approve".
  - **Output**: Updated `issue_records` table, decremented book quantity, updated status badge for user.
* **AI Demand Prediction**
  - **Input**: 60-day historical borrowing/return data log.
  - **Output**: Ranked list of high-demand books, confidence scores, and natural language strategic insights.
* **AI Recommendations**
  - **Input**: User's specific borrowing history.
  - **Output**: List of available suggested books with personalized reasoning for each.

## 2.5 TECHNIQUE OR ALGORITHM USED
The system primarily utilizes **LLM-based Data Reasoning** as its core analytical engine, moving beyond traditional static statistics.

### 2.5.1 Proposed algorithm
**Algorithm: AI-Driven Contextual Forecasting**
1. **Data Gathering**: System queries the MySQL database for all borrowing and return events within the last 60 days.
2. **Contextual Mapping**: The raw logs are joined with book metadata (categories, titles) and user roles to create a contextual dataset.
3. **Prompt Construction**: A structured natural language prompt is built, instructing the AI to look for patterns (e.g., "Multiple users borrowing the same book recently").
4. **AI Reasoning**: The prompt is sent to the OpenRouter API. The LLM performs a "zero-shot" reasoning task to predict future demand and generate strategic advice.
5. **JSON Parsing**: The system parses the AI's structured response to update the `demand_prediction` table and refresh the Librarian dashboard.

### 2.5.2 Existing algorithm
**Algorithm: Static Linear Regression**
Existing library systems typically use simple mathematical models like Linear Regression or Naive Bayes. These models calculate future demand based solely on numerical counts. While fast, they fail to understand the context—such as the relationship between a new book release and a spike in category popularity—which the proposed AI reasoning engine handles effectively.
