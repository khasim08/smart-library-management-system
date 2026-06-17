import './lib/config.js'
import express from 'express'
import cors from 'cors'
import mysql from 'mysql2/promise'
import register from './pages/api/auth/register.js'
import login from './pages/api/auth/login.js'
import addBook from './pages/api/books/add.js'
import updateBook from './pages/api/books/update.js'
import deleteBook from './pages/api/books/delete.js'
import searchBooks from './pages/api/books/search.js'
import issueBook from './pages/api/issue/issueBook.js'
import returnBook from './pages/api/issue/returnBook.js'
import findActive from './pages/api/issue/findActive.js'
import requestBook from './pages/api/issue/request.js'
import listRequests from './pages/api/issue/listRequests.js'
import approveRequest from './pages/api/issue/approve.js'
import recommend from './pages/api/ai/recommend.js'
import predictDemand from './pages/api/ai/predictDemand.js'
import userHistory from './pages/api/history/userHistory.js'
import generateReport from './pages/api/reports/generate.js'
import inventoryReport from './pages/api/reports/inventory.js'
import usersList from './pages/api/users/list.js'
import { authorize, requireAuth } from './lib/authMiddleware.js'


async function ensureDatabase() {
  const host = process.env.DB_HOST
  const user = process.env.DB_USER
  const password = process.env.DB_PASS
  const dbName = process.env.DB_NAME
  if (!host || !user || !dbName) return
  const conn = await mysql.createConnection({ host, user, password })
  try {
    await conn.execute(`CREATE DATABASE IF NOT EXISTS \`${dbName}\``)
  } finally {
    await conn.end()
  }
}

const app = express()
app.use(express.json())
app.use(
  cors({
    origin: process.env.CORS_ORIGIN || '*',
  })
)

app.get('/', (req, res) => {
  res.status(200).json({
    service: 'smart-library-api',
    status: 'ok',
    endpoints: [
      'POST /api/auth/register',
      'POST /api/auth/login',
      'POST /api/books/add',
      'PUT /api/books/update',
      'DELETE /api/books/delete',
      'GET /api/books/search',
      'POST /api/issue/issueBook',
      'POST /api/issue/returnBook',
      'GET /api/ai/recommend',
      'POST /api/ai/predictDemand',
      'GET /api/history/userHistory',
      'GET /api/reports/generate',
    ],
  })
})

app.get('/healthz', (req, res) => res.status(200).send('ok'))

app.post('/api/auth/register', register)
app.post('/api/auth/login', login)

app.post('/api/books/add', authorize(['librarian', 'admin']), addBook)
app.put('/api/books/update', authorize(['librarian', 'admin']), updateBook)
app.delete('/api/books/delete', authorize(['librarian', 'admin']), deleteBook)
app.get('/api/books/search', searchBooks)

app.post('/api/issue/issueBook', authorize(['librarian', 'admin']), issueBook)
app.post('/api/issue/returnBook', authorize(['librarian', 'admin']), returnBook)
app.get('/api/issue/findActive', authorize(['librarian', 'admin']), findActive)

// New endpoints for borrow request workflow
app.post('/api/issue/request', requireAuth, requestBook)
app.get('/api/issue/listRequests', authorize(['admin', 'librarian']), listRequests)
app.post('/api/issue/approve', authorize(['admin', 'librarian']), approveRequest)

app.get('/api/ai/recommend', requireAuth, recommend)
app.post('/api/ai/predictDemand', authorize(['librarian', 'admin']), predictDemand)

app.get('/api/history/userHistory', requireAuth, userHistory)
app.get('/api/reports/generate', authorize(['admin', 'librarian']), generateReport)
app.get('/api/reports/inventory', authorize(['admin', 'librarian']), inventoryReport)
app.get('/api/users/list', authorize(['librarian', 'admin']), usersList)

const port = process.env.PORT || 4000
ensureDatabase().then(() => {
  app.listen(port, () => {
    console.log(`http://localhost:${port}`)
  })
})

