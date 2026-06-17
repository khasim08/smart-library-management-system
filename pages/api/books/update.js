import { db } from '../../../lib/db.js'
import { withAuth } from '../../../lib/authMiddleware.js'

async function handler(req, res) {
  try {
    const { book_id, title, author, category, quantity } = req.body || {}
    if (!book_id) return res.status(400).json({ message: 'book_id required' })
    const fields = []
    const params = []
    if (title !== undefined) {
      fields.push('title=?')
      params.push(title)
    }
    if (author !== undefined) {
      fields.push('author=?')
      params.push(author)
    }
    if (category !== undefined) {
      fields.push('category=?')
      params.push(category)
    }
    if (quantity !== undefined) {
      const qty = Number(quantity)
      if (Number.isNaN(qty) || qty < 0) return res.status(400).json({ message: 'Invalid quantity' })
      fields.push('quantity=?')
      params.push(qty)
    }
    if (fields.length === 0) return res.status(400).json({ message: 'No fields to update' })
    params.push(book_id)
    const sql = `UPDATE books SET ${fields.join(', ')} WHERE book_id=?`
    const [result] = await db.execute(sql, params)
    if (result.affectedRows === 0) return res.status(404).json({ message: 'Book not found' })
    res.status(200).json({ message: 'Book updated' })
  } catch (e) {
    res.status(500).json({ message: 'Server error' })
  }
}

export default withAuth(handler, ['admin', 'librarian'])

