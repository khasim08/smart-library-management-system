
import { db } from '../../../lib/db.js'
import { withAuth } from '../../../lib/authMiddleware.js'

async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' })
  }

  const { book_id } = req.body
  const user_id = req.user.id

  if (!book_id) {
    return res.status(400).json({ message: 'Book ID is required' })
  }

  try {
    // Check if user already has this book requested or issued
    const [existing] = await db.execute(
      `SELECT * FROM issue_records 
       WHERE book_id = ? AND user_id = ? AND status IN ('issued', 'requested')`,
      [book_id, user_id]
    )

    if (existing.length > 0) {
      return res.status(400).json({ message: 'You have already requested or borrowed this book' })
    }

    // Check availability
    const [books] = await db.execute('SELECT quantity FROM books WHERE book_id = ?', [book_id])
    if (books.length === 0) {
      return res.status(404).json({ message: 'Book not found' })
    }
    
    // Check if copies are available (simple check, ideally we subtract issued count)
    // For now, let's allow request even if 0, but librarian can reject. 
    // Or better: count 'issued' records.
    const [issuedCount] = await db.execute(
      `SELECT COUNT(*) as count FROM issue_records WHERE book_id = ? AND status = 'issued'`,
      [book_id]
    )
    
    if (books[0].quantity <= issuedCount[0].count) {
        return res.status(400).json({ message: 'No copies available currently' })
    }

    // Create request
    // We set issue_date to NOW() but it's just a request timestamp effectively.
    // Return date is null for now.
    await db.execute(
      `INSERT INTO issue_records (book_id, user_id, issue_date, return_date, status)
       VALUES (?, ?, CURDATE(), DATE_ADD(CURDATE(), INTERVAL 15 DAY), 'requested')`,
      [book_id, user_id]
    )

    res.status(201).json({ message: 'Book requested successfully' })
  } catch (error) {
    console.error('Request error:', error)
    res.status(500).json({ message: 'Server error' })
  }
}

export default withAuth(handler, ['user', 'student', 'faculty', 'admin', 'librarian'])
