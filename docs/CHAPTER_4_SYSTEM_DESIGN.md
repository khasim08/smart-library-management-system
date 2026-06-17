# CHAPTER 4: SYSTEM DESIGN

## 4.1 GENERAL
System design is the process of defining the architecture, components, modules, interfaces, and data for a system to satisfy specified requirements. It serves as the bridge between the requirements engineering phase and the implementation phase. For the **Smart Library Management System**, the design focuses on modularity, scalability, and seamless integration between the modern web interface and the AI reasoning engine. This phase ensures that the system is not only functional but also maintainable and ready for future enhancements.

The design process involved creating logical and physical blueprints of the system using Unified Modeling Language (UML) diagrams and Data Flow Diagrams (DFDs). These visuals help in understanding the relationships between different entities, the flow of data across various modules, and the step-by-step logic of complex AI-driven processes. By establishing a solid design foundation, the project minimizes development errors and ensures that all stakeholder objectives are met efficiently.

## 4.2 SYSTEM ARCHITECTURE
The system follows a modern **3-Tier Client-Server Architecture**, which separates the concerns of presentation, business logic, and data storage to ensure high availability and efficient processing:

1. **Presentation Layer (Frontend)**:
   Developed using **React.js** and **Tailwind CSS**. This layer is responsible for the user experience, handling all client-side interactions, and rendering the dynamic book catalogs. It communicates with the backend via asynchronous HTTP requests (JSON) and manages the state of the multi-step borrow workflow and AI dashboards.

2. **Application Layer (Backend)**:
   Built with **Node.js** and **Express.js**. This layer serves as the central controller of the system. It manages user authentication via JWT, enforces role-based access control, handles library business logic (e.g., stock validation), and acts as an orchestrator for communicating with the external OpenRouter AI service.

3. **Data Layer (Database)**:
   A **MySQL** relational database provides persistent storage for all system data. It ensures data integrity through structured schemas and foreign key relationships between users, books, and issue records. This layer is optimized for complex join queries that provide the necessary context for the AI reasoning engine.

## 4.3 UML DIAGRAMS

### 4.3.1 Use case diagram
The Use Case Diagram describes the functional requirements of the system from the perspective of different actors. It illustrates the interactions between the Student, Librarian, and the external AI Service.
```text
       +--------------------------------------------------+
       |             Smart Library System                 |
       |                                                  |
       |   (( Login / Register )) <-------+               |
       |                                  |               |
       |   (( Search Books )) <-----------+--- Student    |
       |                                  |               |
       |   (( Request Borrow )) <---------+               |
       |                                                  |
       |   (( View AI Recommendations )) <+               |
       |                                  |               |
       |   (( Manage Inventory )) <-------+--- Librarian  |
       |                                  |               |
       |   (( Approve/Reject Request )) <-+               |
       |                                  |               |
       |   (( View Demand Forecast )) <---+               |
       |                                                  |
       |   (( Process AI Reasoning )) <------- OpenRouter |
       |                                                  |
       +--------------------------------------------------+
```

### 4.3.2 Class diagram
The Class Diagram describes the static structure of the system by showing the system's classes, their attributes, methods, and the relationships between objects.
```text
 +------------------+       +------------------+       +-------------------+
 |      User        |       |      Book        |       |   IssueRecord     |
 +------------------+       +------------------+       +-------------------+
 | - user_id (PK)   | 1   N | - book_id (PK)   | 1   N | - record_id (PK)  |
 | - username       |-------| - title          |-------| - user_id (FK)    |
 | - email          |       | - author         |       | - book_id (FK)    |
 | - role           |       | - quantity       |       | - status          |
 | - password       |       | - category       |       | - issue_date      |
 +------------------+       +------------------+       +-------------------+
 | + register()     |       | + updateStock()  |       | + createRequest() |
 | + login()        |       | + getDetails()   |       | + updateStatus()  |
 +------------------+       +------------------+       +-------------------+
```

### 4.3.3 Object diagram
The Object Diagram shows a snapshot of the objects in the system and the relationships between them at a specific point in time, such as a student requesting a specific book.
```text
 [u1:User]                 [b1:Book]                 [ir1:IssueRecord]
  username: "Khasim"        title: "Node.js Guide"    user_id: 101
  role: "student"           quantity: 3               book_id: 501
                            category: "CS"            status: "requested"
```

### 4.3.4 Component diagram
The Component Diagram describes how the system is split into physical components (frontend, backend, database, AI) and the dependencies between them.
```text
 [ Web UI (React) ] <--- JSON/HTTPS ---> [ API Gateway (Node.js) ]
                                               |
         +-------------------------------------+-----------------------+
         |                                     |                       |
 [ Auth Module ]                       [ AI Engine Module ]    [ Inventory Module ]
         |                                     |                       |
 [ MySQL Database ] <--------------------------+-----------------------+
```

### 4.3.5 Deployment diagram
The Deployment Diagram specifies the physical hardware on which the software system will execute, illustrating the client-server relationship over the internet.
```text
 [ Client PC / Mobile ] --- (HTTPS) --- [ Cloud Server / Localhost ]
                                               |
                                        +------+------+
                                        |             |
                                 [ Node.js Runtime ] [ MySQL Server ]
```

### 4.3.6 Sequence diagram: Borrow request
The Sequence Diagram shows the chronological order of messages exchanged between the Student, the React UI, the Express API, and the Database during a borrow request.
```text
 Student          React UI          Express API          Database
    |                |                  |                   |
    |--Select Book-->|                  |                   |
    |--Click Borrow->|                  |                   |
    |                |---POST /req ---->|                   |
    |                |                  |---Verify Stock--->|
    |                |                  |---Insert Record-->|
    |                |                  |<---Success--------|
    |                |<---200 OK -------|                   |
    |<-Show Success--|                  |                   |
```

### 4.3.7 Collaboration diagram
The Collaboration Diagram (also known as a Communication Diagram) focuses on the relationships between objects and how they work together to achieve a specific task like generating AI recommendations.
```text
 1: Request Recommendation
 [Student UI] ----------------------> [Recommendation Controller]
                                               |
                                               | 2: Fetch History
                                               v
 [OpenRouter AI] <-------------------- [Database Wrapper]
    ^            3: Send Prompt                |
    |                                          |
    +---------------- 4: Return JSON ----------+
```

### 4.3.8 State diagram: Book status
The State Diagram depicts the various lifecycle states of a book request, from the initial 'Requested' state to the final 'Returned' state.
```text
 [*] --> [Requested] --(Approve)--> [Borrowed] --(Return)--> [Returned] --> [*]
            |                          |
            +-------(Reject)-----------+
```

### 4.3.9 Activity diagram: Ai prediction
The Activity Diagram shows the step-by-step workflow of the AI-driven demand forecasting process, including error handling and fallback logic.
```text
 [Start] -> (Fetch 60d History) -> (Format AI Prompt) -> (Call OpenRouter)
    |                                                           |
    +----<---- (AI Fails?) ---->---- [Use Simple Regression] ---+
                                             |
 [Display Results] <--- (Parse JSON Result) -+
    |
 [End]
```

## 4.4 DATA FLOW DIAGRAM (DFD)

### 4.4.1 Level 0 (Context diagram)
The Context Diagram provides a high-level view of the entire system as a single process, showing its boundaries and interactions with external entities.
```text
 [Student] ---Requests---> ( Smart Library System ) <---Predictions--- [Librarian]
                                     |
                                     +---Prompt/Result--- [OpenRouter AI]
```

### 4.4.2 Level 1 dfd
The Level 1 DFD breaks the context diagram into sub-processes, showing how data moves between authentication, inventory, borrowing, and AI reasoning modules.
```text
 (P1) AUTHENTICATION <---> [User DB]
 (P2) SEARCH & BORROW <---> [Books DB] & [Records DB]
 (P3) AI REASONING <---> [Records DB] & [OpenRouter API]
 (P4) ADMIN/REPORTS <---> [All DB Tables]
```

## 4.5 E-R DIAGRAM
The Entity-Relationship (E-R) Diagram describes the logical structure of the database, highlighting the relationships between Users, Books, and their borrowing logs.
```text
 [User] (1)-------(N) [IssueRecord] (N)-------(1) [Book]
    |                      |                       |
    +- user_id (PK)        +- record_id (PK)       +- book_id (PK)
    +- username            +- status               +- title
    +- role                +- issue_date           +- quantity
```

## 4.6 GUI DESIGN

### 4.6.1 General
The Graphical User Interface (GUI) of the **Smart Library Management System** is designed with a user-centric approach, focusing on accessibility, responsiveness, and intuitive navigation. The primary objective of the GUI design is to bridge the gap between complex backend data processing—such as AI-driven demand forecasting and history analysis—and a seamless, human-readable interface for both students and librarians.

Developed using **React.js** and **Tailwind CSS**, the interface follows a modern, card-based layout that prioritizes information hierarchy. For students, the design emphasizes discovery and ease of borrowing, using clear call-to-action buttons and personalized recommendation carousels. For librarians, the interface transitions into a data-driven dashboard that uses color-coded priority levels and strategic insight panels to assist in inventory decision-making. The responsive nature of the design ensures that the entire system remains fully functional across a wide range of devices, including smartphones, tablets, and desktop computers.

### 4.6.2 Components of gui
The graphical user interface is composed of several key components designed for clarity and efficiency:
* **Interactive Navigation Bar**: Provides quick access to searching, history, and AI dashboards based on user role. It remains fixed at the top to ensure consistent navigation throughout the session.
* **Book Grid & Cards**: A visually appealing layout for browsing books, featuring cover images, availability badges, and action buttons. Each card is a self-contained unit showing the title, author, and current stock status.
* **AI Insight Panels**: Specialized dashboards for librarians showing ranked demand lists and strategic advice. These panels use visual cues like "High", "Medium", and "Low" badges to highlight inventory urgency.
* **Recommendation Carousel**: A personalized section for students showing tailored book suggestions. It includes a "Contextual Tooltip" that provides the AI-generated reasoning for each recommendation.
* **Status Notification System**: Provides real-time feedback (toasts/alerts) for actions like borrowing success, stock warnings, or session timeouts, ensuring the user is always informed of the system's state.

### 4.6.3 Features of gui

**User authentication interface**
* **Login and Logout**: Secure entry and exit points for both students and librarians, ensuring data privacy.
* **JWT-Based Security**: Utilizes secure tokens for authentication, preventing unauthorized access to administrative features.
* **Role-Based Redirection**: Automatically detects the user's role and redirects them to the appropriate dashboard (Student or Librarian).
* **Validation Forms**: Includes real-time input validation for registration and login to prevent common entry errors.

**Role-based dashboards**
* **Student dashboard**
   - **Personalized Recommendations**: A dedicated area showing books suggested by the AI based on personal reading history.
   - **Active Request Monitoring**: Allows students to track the status of their borrow requests in real-time.
   - **History & Reminders**: Displays a log of previously borrowed books and upcoming return deadlines.
* **Librarian dashboard**
   - **Inventory Priority List**: A ranked forecast of books that are in high demand, allowing for proactive restocking.
   - **Transaction Monitoring**: A global view of all library activities, including pending requests and total circulation stats.
   - **Strategic Advice Panel**: A natural language section where the AI provides specific advice on how to optimize library resources.

**Book discovery interface**
* **Real-Time Search**: A high-performance search bar that filters books by title, author, or category as the user types.
* **Availability Tracking**: Real-time badges that show whether a book is "In Stock" or "Waitlisted".
* **One-Click Requests**: Simplifies the borrowing process by allowing users to initiate a request directly from the book card.

**Interactive borrowing system**
* **Workflow Automation**: A multi-step process that guides a request from "Pending" to "Approved" and finally to "Returned".
* **Automated Stock Sync**: The system automatically decrements book quantities upon approval and increments them upon return, eliminating manual errors.
* **Visual Status Badges**: Uses distinct colors (Yellow for Pending, Green for Borrowed, Gray for Returned) to show the state of a transaction.

**Ai reasoning interface**
* **Natural Language Explanations**: Instead of just lists, the AI provides students with "Why you might like this" insights.
* **Pattern Recognition**: The interface displays findings from the AI's analysis of library-wide circulation velocity.
* **Contextual Discovery**: Helps users find books they didn't know they needed by identifying thematic links in their history.

**Demand prediction display**
* **Velocity Ranking**: Shows books ranked by their borrowing and return frequency over a 60-day period.
* **Priority Scores**: AI-generated scores that help librarians focus on the most critical inventory needs.
* **Administrative Clarity**: Designed to handle large datasets while maintaining a clean, scannable layout.

**History management interface**
* **Personal Reading Logs**: Provides students with a comprehensive record of every book they have borrowed.
* **Administrative Logs**: Allows librarians to view the entire history of the library to identify long-term trends.
* **Secure Persistence**: All history data is stored securely in the MySQL database and retrieved efficiently via optimized queries.

**Navigation system**
* **Responsive Sidebar**: A collapsible menu that provides easy access to all functional areas of the application.
- **Role-Adaptive Menu**: The sidebar dynamically changes its links based on whether the user is a Student or Librarian.
- **Session Continuity**: Ensures that the user's progress and state are maintained as they navigate between different pages.

**Responsive design**
* **Multi-Device Support**: The layout automatically adjusts to fit mobile, tablet, and desktop screens using Tailwind's grid system.
* **Consistent UI Elements**: Maintains a uniform look and feel across all pages to reduce the user's learning curve.
* **Accessibility-First**: Focuses on high-contrast text, clear labels, and touch-friendly buttons for a better user experience.
