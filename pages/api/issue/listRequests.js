import { db } from '../../../lib/db.js'
import { withAuth } from '../../../lib/authMiddleware.js'

async function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ message: 'Method not allowed' })
  }

  try {
    const [rows] = await db.execute(
      `SELECT ir.*, b.title, u.name as user_name, u.student_employee_id as student_id 
       FROM issue_records ir
       JOIN books b ON ir.book_id = b.book_id
       JOIN users u ON ir.user_id = u.id
       WHERE ir.status = 'requested'
       ORDER BY ir.issue_date DESC`
    )
    
    res.status(200).json(rows)
  } catch (error) {
    console.error('Fetch requests error:', error)
    res.status(500).json({ message: 'Server error' })
  }
}

export default withAuth(handler, ['admin', 'librarian'])
