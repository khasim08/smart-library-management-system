import { db } from '../../../lib/db.js'
import { withAuth } from '../../../lib/authMiddleware.js'

async function handler(req, res) {
  try {
    const [rows] = await db.execute('SELECT id, name, email, role, student_employee_id FROM users ORDER BY name ASC')
    res.status(200).json({ users: rows })
  } catch (e) {
    res.status(500).json({ message: 'Server error' })
  }
}

export default withAuth(handler, ['admin', 'librarian'])

