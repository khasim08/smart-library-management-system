# PROJECT FIGURES (TEXT-BASED VISUALS)

## 2.3 MODULES DIAGRAM
```text
          +-------------------------------------------------+
          |          Smart Library System Modules           |
          +-------------------------------------------------+
                   |                |                |
    +--------------+       +--------+-------+       +--------------+
    | AUTH MODULE  |       | INVENTORY      |       |  AI ENGINE   |
    | - Login      |       | - CRUD Books   |       | - Prediction |
    | - Register   |       | - Stock Mgmt   |       | - Suggestion |
    +--------------+       +--------+-------+       +--------------+
                   |                |                |
    +--------------+       +--------+-------+       +--------------+
    | BORROW MODULE|       | HISTORY MODULE |       | ADMIN MODULE |
    | - Request    |       | - Logs         |       | - Monitoring |
    | - Approve    |       | - Statistics   |       | - User Mgmt  |
    +--------------+       +----------------+       +--------------+
```

---

## 2.3.1 USER INTERFACE DIAGRAM
```text
    +-----------------------------------------------------------+
    | [NAVBAR: Home | Recommendations | History | Admin ]       |
    +-----------------------------------------------------------+
    |                                                           |
    |  +-----------------------+       +---------------------+  |
    |  |    BOOK SEARCH        |       |    AI INSIGHTS      |  |
    |  | [_________________] Q |       | - High Demand List  |  |
    |  +-----------------------+       | - Stock Alerts      |  |
    |                                  +---------------------+  |
    |  +-----------------------------------------------------+  |
    |  |                   BOOK GRID / CARDS                 |  |
    |  |  [Book 1]  [Book 2]  [Book 3]  [Book 4]  [Book 5]   |  |
    |  +-----------------------------------------------------+  |
    +-----------------------------------------------------------+
```

---

## 3.3.5 NODE.JS & REACT ECOSYSTEM
```text
    +-----------------------------------------------------------+
    |                JAVASCRIPT FULL-STACK LAYER                |
    +-----------------------------------------------------------+
    |  [ React ] ----> [ Express ] ----> [ MySQL2 ]             |
    |  (UI Library)    (API Framework)   (DB Driver)            |
    +-----------------------------------------------------------+
             |                  |                  |
    +--------v--------+ +-------v-------+ +--------v--------+
    |   Tailwind CSS  | |    JWT / Auth | |   OpenRouter    |
    | (Styling)       | |  (Security)   | | (LLM Reasoning) |
    +-----------------+ +---------------+ +-----------------+
```

---

## 4.2 SYSTEM ARCHITECTURE (3-TIER)
```text
    +------------------------+      +------------------------+
    |   PRESENTATION LAYER   |      |    APPLICATION LAYER   |
    | (React + Tailwind CSS) |<---->|  (Node.js + Express)   |
    +------------------------+      +-----------+------------+
                                                |
                                        +-------v-------+
                                        |   DATA LAYER  |
                                        | (MySQL Server)|
                                        +---------------+
```

---

## 4.3.1 USE CASE DIAGRAM
```text
    +-----------------------------------------------------------+
    |                 Smart Library System                      |
    |                                                           |
    |  [Student] ----> (( Login/Register )) <---- [Librarian]   |
    |                                                           |
    |  [Student] ----> (( Search Books ))                       |
    |                                                           |
    |  [Student] ----> (( Request Borrow ))                     |
    |                                                           |
    |  [Student] ----> (( View AI Recs ))                       |
    |                                                           |
    |  [Librarian] --> (( Manage Books ))                       |
    |                                                           |
    |  [Librarian] --> (( Approve Borrow ))                     |
    |                                                           |
    |  [Librarian] --> (( View AI Predictions ))                |
    |                                                           |
    +-----------------------------------------------------------+
```

---

## 4.3.2 CLASS DIAGRAM
```text
    +------------------+       +------------------+       +-------------------+
    |      User        |       |      Book        |       |   IssueRecord     |
    +------------------+       +------------------+       +-------------------+
    | - user_id (PK)   | 1   N | - book_id (PK)   | 1   N | - record_id (PK)  |
    | - username       |-------| - title          |-------| - user_id (FK)    |
    | - role           |       | - quantity       |       | - book_id (FK)    |
    | - email          |       | - category       |       | - status          |
    +------------------+       +------------------+       +-------------------+
    | + login()        |       | + updateStock()  |       | + createRequest() |
    | + register()     |       | + search()       |       | + updateStatus()  |
    +------------------+       +------------------+       +-------------------+
```

---

## 4.3.3 OBJECT DIAGRAM
```text
    [u1:User]                 [b1:Book]                 [ir1:IssueRecord]
     username: "Khasim"        title: "Node.js Guide"    user_id: 101
     role: "student"           quantity: 3               book_id: 501
                               category: "CS"            status: "requested"
```

---

## 4.3.4 COMPONENT DIAGRAM
```text
    +-----------------+       +-------------------+       +-----------------+
    |  Frontend SPA   |       |   Backend API     |       |   External AI   |
    |  (React Comp)   |------>|  (Express Rtr)    |------>|  (OpenRouter)   |
    +-----------------+       +---------+---------+       +-----------------+
                                        |
                              +---------v---------+
                              | Database Service  |
                              | (MySQL Schema)    |
                              +-------------------+
```

---

## 4.3.5 DEPLOYMENT DIAGRAM
```text
    +---------------+       +-------------------+       +-------------------+
    | Client Device |       |   Web Server      |       |   DB Server       |
    | (PC / Mobile) |------>| (Node.js Runtime) |------>| (MySQL Instance)  |
    +---------------+       +-------------------+       +-------------------+
```

---

## 4.3.6 SEQUENCE DIAGRAM (BORROW WORKFLOW)
```text
    Student          React UI          Express API          Database
       |                |                  |                   |
       |--Select Book-->|                  |                   |
       |--Click Borrow->|                  |                   |
       |                |---POST /req ---->|                   |
       |                |                  |---Insert Record-->|
       |                |                  |<---Success--------|
       |                |<---200 OK -------|                   |
       |<-Show Success--|                  |                   |
```

---

## 4.3.7 COLLABORATION DIAGRAM
```text
    1: Request Recommendation
    [Student UI] ----------------------> [Rec. Controller]
                                               |
                                               | 2: Fetch History
                                               v
    [OpenRouter AI] <-------------------- [DB Wrapper]
       ^            3: Send Prompt                |
       |                                          |
       +---------------- 4: Return JSON ----------+
```

---

## 4.3.8 STATE DIAGRAM
```text
    [*] --> [Requested] --(Approve)--> [Borrowed] --(Return)--> [Returned] --> [*]
               |                                                                ^
               +-----------------------(Reject)---------------------------------+
```

---

## 4.3.9 ACTIVITY DIAGRAM
```text
    [Start] -> (Fetch 60d History) -> (Format AI Prompt) -> (Call OpenRouter)
       |                                                           |
       +----<---- (AI Fails?) ---->---- [Use Fallback Trends] -----+
                                                |
    [Display Results] <--- (Parse JSON Result) -+
       |
    [End]
```

---

## 4.4 DATA FLOW DIAGRAM (DFD)

### 4.4.1 Level 0 DFD (Context diagram)
```text
    [Student] ---Requests---> ( Smart Library System ) <---Data--- [Database]
                                     |
                                     +---Prompt/Result--- [OpenRouter AI]
                                     |
    [Librarian] --Management--+------+
```

### 4.4.2 Level 1 DFD
```text
    [Student] --Login/Reg--> (1.0 Auth) <----> [User DB]
                                |
    [Student] --Search/Req-> (2.0 Borrow) <---> [Book/Record DB]
                                |
    [Record DB] --Logs-----> (3.0 AI Engine) <--> [OpenRouter AI]
                                |
    [Librarian] --Manage---> (4.0 Admin) <----> [All DB Tables]
```

---

## 4.5 E-R DIAGRAM
```text
    [User] (1)-------(N) [IssueRecord] (N)-------(1) [Book]
       |                      |                       |
       +- user_id (PK)        +- record_id (PK)       +- book_id (PK)
       +- username            +- status               +- title
       +- role                +- issue_date           +- quantity
```

---

## 4.6 GUI DESIGN (LAYOUT)
```text
    +-----------------------------------------------------------+
    | [LOGO] Search: [________________]  [USER PROFILE] [LOGOUT]|
    +-----------------------------------------------------------+
    |                                                           |
    |  SIDEBAR      |  MAIN CONTENT AREA                        |
    |  - Books      |  +-------------------------------------+  |
    |  - Recs       |  |  [ Book Card ]  [ Book Card ]       |  |
    |  - History    |  |  [ Book Card ]  [ Book Card ]       |  |
    |  - Admin      |  +-------------------------------------+  |
    |               |                                           |
    +-----------------------------------------------------------+
```

---

## 6.2.1 LOGIN & REGISTER PAGE
```text
    +---------------------------------------+
    |             LOGIN PORTAL              |
    +---------------------------------------+
    | Email:    [________________________]  |
    | Password: [________________________]  |
    |                                       |
    |          [   SIGN IN   ]              |
    |                                       |
    |  Don't have an account? [Register]    |
    +---------------------------------------+
```

---

## 6.2.2 HOME & BOOK DISCOVERY
```text
    +---------------------------------------+
    |         FIND YOUR NEXT BOOK           |
    +---------------------------------------+
    | Category: [ Fiction | CS | Sci-Fi ]   |
    | Search:   [____________________] [Q]  |
    |                                       |
    | [Book 1: Title] [Stock: 5] [BORROW]   |
    | [Book 2: Title] [Stock: 0] [WAITING]  |
    +---------------------------------------+
```

---

## 6.2.3 AI RECOMMENDATION PANEL
```text
    +---------------------------------------+
    |         AI REASONING IN PROGRESS      |
    +---------------------------------------+
    | Based on your history, do you prefer  |
    | hard science fiction?                 |
    |                                       |
    |      [ YES ]          [ NO ]          |
    +---------------------------------------+
```

---

## 6.2.4 AI DEMAND FORECAST RESULTS
```text
    +---------------------------------------+
    |         HIGH DEMAND PRIORITY          |
    +---------------------------------------+
    | 1. AI Fundamentals (Stock: 1) [HIGH]  |
    | 2. Clean Code      (Stock: 3) [MED]   |
    |                                       |
    | AI INSIGHT: "Increase stock for AI    |
    | books due to 40% rise in borrows."    |
    +---------------------------------------+
```

---

## 6.2.5 USER HISTORY LOG
```text
    +---------------------------------------+
    |           YOUR READING LOG            |
    +---------------------------------------+
    | DATE       | BOOK TITLE | STATUS      |
    | 2024-03-01 | Node.js    | RETURNED    |
    | 2024-03-15 | React Cook | BORROWED    |
    +---------------------------------------+
```

---

## 6.2.6 ADMIN MONITORING DASHBOARD
```text
    +---------------------------------------+
    |           SYSTEM OVERVIEW             |
    +---------------------------------------+
    | TOTAL USERS: 120   | BOOKS ISSUED: 45 |
    | PENDING REQS: 12   | ALERTS: 2        |
    |                                       |
    | [ Manage Users ]   [ Manage Stock ]   |
    +---------------------------------------+
```
