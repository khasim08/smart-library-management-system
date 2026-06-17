import { db } from '../../../lib/db.js'
import { withAuth } from '../../../lib/authMiddleware.js'

async function handler(req, res) {
  try {
    const requestedUserId = req.query?.user_id ? Number(req.query.user_id) : req.user?.id
    if (!requestedUserId) return res.status(400).json({ message: 'user_id required' })
    if (req.user?.role === 'user' && requestedUserId !== req.user.id) {
      return res.status(403).json({ message: 'Access Denied' })
    }
    const [rows] = await db.execute(
      `SELECT ir.record_id, ir.book_id, ir.issue_date, ir.return_date, ir.actual_return, ir.fine, ir.status,
              b.title, b.author, b.category
       FROM issue_records ir
       JOIN books b ON b.book_id = ir.book_id
       WHERE ir.user_id=?
       ORDER BY ir.issue_date DESC`,
      [requestedUserId]
    )
    res.status(200).json({ history: rows })
  } catch (e) {
    res.status(500).json({ message: 'Server error' })
  }
}

export default withAuth(handler)

