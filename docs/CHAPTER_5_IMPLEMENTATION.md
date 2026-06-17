# CHAPTER 5: IMPLEMENTATION

## 5.1 GENERAL
Implementation is the stage where the theoretical design and architectural blueprints are transformed into a functional, executable software system. For the **Smart Library Management System**, the implementation phase involved building a high-performance full-stack environment that integrates a responsive React frontend, a scalable Node.js backend, and a robust MySQL database, all orchestrated with an external AI reasoning engine.

The development process followed a modular approach, ensuring that each layer—from the database schema to the user interface—was built with security, scalability, and efficiency in mind. Special emphasis was placed on the "Contextual Reasoning" layer, where complex database logs are transformed into natural language insights for both students and librarians.

## 5.2 IMPLEMENTATION DETAILS

### 5.2.1 Server entry point (server.js)
The `server.js` file serves as the main entry point for the backend application. It initializes the Express server, configures middleware for security and cross-origin requests, and routes incoming requests to their respective handlers.

```javascript
import './lib/config.js'
import express from 'express'
import cors from 'cors'
import register from './pages/api/auth/register.js'
import login from './pages/api/auth/login.js'
import addBook from './pages/api/books/add.js'
import searchBooks from './pages/api/books/search.js'
import approveRequest from './pages/api/issue/approve.js'
import recommend from './pages/api/ai/recommend.js'
import predictDemand from './pages/api/ai/predictDemand.js'
import { authorize, requireAuth } from './lib/authMiddleware.js'

const app = express()
app.use(express.json())
app.use(cors({ origin: process.env.CORS_ORIGIN || '*' }))

// Authentication Routes
app.post('/api/auth/register', register)
app.post('/api/auth/login', login)

// Book & Inventory Management
app.post('/api/books/add', authorize(['librarian', 'admin']), addBook)
app.get('/api/books/search', searchBooks)

// AI & Reasoning Endpoints
app.get('/api/ai/recommend', requireAuth, recommend)
app.post('/api/ai/predictDemand', authorize(['librarian', 'admin']), predictDemand)

const port = process.env.PORT || 4000
app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`)
})
```

### 5.2.2 Ai reasoning engine (lib/aiEngine.js)
The `aiEngine.js` file contains the core logic for communicating with the OpenRouter AI. It handles the construction of complex prompts that include historical circulation data and parses the AI's natural language responses into structured JSON for the frontend.

```javascript
import fetch from 'node-fetch'

export async function getGlobalInsights(historyData) {
  const apiKey = process.env.OPENROUTER_API_KEY
  const prompt = `
    Analyze the following 60-day library circulation history:
    ${JSON.stringify(historyData)}
    Identify the top 5 high-demand books and provide strategic inventory advice.
    Return only a JSON object: { "findings": [...], "actions": [...] }
  `

  try {
    const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model: 'openrouter/free',
        messages: [{ role: 'user', content: prompt }]
      })
    })

    const data = await response.json()
    const content = data.choices?.[0]?.message?.content?.trim()
    const jsonStr = content.replace(/^```json\n?|```$/g, '')
    return JSON.parse(jsonStr)
  } catch (error) {
    console.error('AI Insights Error:', error)
    return { findings: [], actions: [] }
  }
}
```

### 5.2.3 Frontend api utility (src/lib/api.js)
To ensure consistent communication between the React UI and the Node.js backend, a centralized API utility was implemented using the `fetch` API and interceptors for JWT token handling.

```javascript
const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000'

async function request(path, { method = 'GET', body, headers } = {}) {
  const token = localStorage.getItem('token')
  const res = await fetch(`${BASE_URL}${path}`, {
    method,
    headers: {
      'Content-Type': 'application/json',
      'Authorization': token ? `Bearer ${token}` : '',
      ...(headers || {}),
    },
    body: body ? JSON.stringify(body) : undefined,
  })
  
  if (!res.ok) throw new Error('Request failed')
  return await res.json()
}

export const api = {
  get: (path) => request(path, { method: 'GET' }),
  post: (path, body) => request(path, { method: 'POST', body }),
}
```

### 5.2.4 User authentication controller (pages/api/auth/login.js)
This module handles secure user access. It uses `bcryptjs` for password verification and `jsonwebtoken` (JWT) for generating secure session tokens that define the user's role (Student/Librarian).

```javascript
import { db } from '../../../lib/db.js'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'

export default async function handler(req, res) {
  const { email, password } = req.body
  const [rows] = await db.execute('SELECT * FROM users WHERE email=?', [email])
  
  if (rows.length === 0) return res.status(401).json({ message: 'User not found' })
  
  const user = rows[0]
  const isMatch = await bcrypt.compare(password, user.password)
  
  if (!isMatch) return res.status(401).json({ message: 'Invalid credentials' })
  
  const token = jwt.sign(
    { id: user.id, role: user.role, name: user.name }, 
    process.env.JWT_SECRET, 
    { expiresIn: '1d' }
  )
  
  res.status(200).json({ token, user: { id: user.id, name: user.name, role: user.role } })
}
```

## 5.3 IMPLEMENTATION MODULES
1. **Database Persistence**: Implemented using MySQL with connection pooling for performance.
2. **Role-Based Access Control (RBAC)**: Enforced via custom middleware to protect librarian routes.
3. **Responsive UI**: Built with React and Tailwind CSS for cross-device compatibility.
4. **AI Reasoning**: Integrated via OpenRouter to provide intelligent discovery and forecasting.
