import { db } from '../../../lib/db.js'
import { withAuth } from '../../../lib/authMiddleware.js'

async function handler(req, res) {
  try {
    const { record_id, book_id } = req.query || {}
    if (!record_id && !book_id) return res.status(400).json({ message: 'record_id or book_id required' })
    if (record_id) {
      const [rows] = await db.execute(
        `SELECT ir.*, b.title, b.author, b.category, u.name as user_name, u.student_employee_id
         FROM issue_records ir
         JOIN books b ON b.book_id = ir.book_id
         JOIN users u ON u.id = ir.user_id
         WHERE ir.record_id=? AND ir.status='issued'`,
        [record_id]
      )
      if (!rows || rows.length === 0) return res.status(404).json({ message: 'Active issue not found' })
      return res.status(200).json({ record: rows[0] })
    }
    if (book_id) {
      const [rows] = await db.execute(
        `SELECT ir.*, b.title, b.author, b.category, u.name as user_name, u.student_employee_id
         FROM issue_records ir
         JOIN books b ON b.book_id = ir.book_id
         JOIN users u ON u.id = ir.user_id
         WHERE ir.book_id=? AND ir.status='issued'
         ORDER BY ir.issue_date DESC
         LIMIT 1`,
        [book_id]
      )
      if (!rows || rows.length === 0) return res.status(404).json({ message: 'Active issue not found' })
      return res.status(200).json({ record: rows[0] })
    }
    res.status(400).json({ message: 'Invalid request' })
  } catch (e) {
    res.status(500).json({ message: 'Server error' })
  }
}

export default withAuth(handler, ['admin', 'librarian'])

