import { db } from '../../../lib/db.js'
import { withAuth } from '../../../lib/authMiddleware.js'

async function handler(req, res) {
  try {
    const { q, title, author, category } = req.query || {}
    const term = q || ''
    let sql = 'SELECT * FROM books'
    const clauses = []
    const params = []
    if (q !== undefined) {
      clauses.push('(title LIKE ? OR author LIKE ? OR category LIKE ?)')
      params.push(`%${term}%`, `%${term}%`, `%${term}%`)
    } else {
      if (title) {
        clauses.push('title LIKE ?')
        params.push(`%${title}%`)
      }
      if (author) {
        clauses.push('author LIKE ?')
        params.push(`%${author}%`)
      }
      if (category) {
        clauses.push('category LIKE ?')
        params.push(`%${category}%`)
      }
    }
    if (clauses.length > 0) sql += ' WHERE ' + clauses.join(' AND ')
    const [rows] = await db.execute(sql, params)
    res.status(200).json({ results: rows })
  } catch (e) {
    res.status(500).json({ message: 'Server error' })
  }
}

export default withAuth(handler)

