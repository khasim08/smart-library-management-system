import { db } from '../../../lib/db.js'
import { withAuth } from '../../../lib/authMiddleware.js'

async function handler(req, res) {
  try {
    const { book_id } = req.body || {}
    if (!book_id) return res.status(400).json({ message: 'book_id required' })
    const [result] = await db.execute('DELETE FROM books WHERE book_id=?', [book_id])
    if (result.affectedRows === 0) return res.status(404).json({ message: 'Book not found' })
    res.status(200).json({ message: 'Book deleted' })
  } catch (e) {
    res.status(500).json({ message: 'Server error' })
  }
}

export default withAuth(handler, ['admin', 'librarian'])

