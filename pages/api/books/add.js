import { db } from '../../../lib/db.js'
import { withAuth } from '../../../lib/authMiddleware.js'

async function handler(req, res) {
  try {
    const { title, author, category, quantity } = req.body || {}
    if (!title || !author || !category || quantity === undefined) return res.status(400).json({ message: 'Missing fields' })
    const qty = Number(quantity)
    if (Number.isNaN(qty) || qty < 0) return res.status(400).json({ message: 'Invalid quantity' })
    await db.execute('INSERT INTO books (title,author,category,quantity) VALUES (?,?,?,?)', [
      title,
      author,
      category,
      qty,
    ])
    res.status(200).json({ message: 'Book added' })
  } catch (e) {
    res.status(500).json({ message: 'Server error' })
  }
}

export default withAuth(handler, ['admin', 'librarian'])

