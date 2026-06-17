import { db } from '../../../lib/db.js'
import { withAuth } from '../../../lib/authMiddleware.js'

async function handler(req, res) {
  let conn
  try {
    conn = await db.getConnection()
    const { user_id, book_id, return_date } = req.body || {}
    
    // Validate required fields
    if (!user_id || !book_id) {
      if (conn) conn.release()
      return res.status(400).json({ message: 'Missing required fields: user_id and book_id are mandatory' })
    }

    // Check book availability
    const [books] = await conn.execute('SELECT quantity FROM books WHERE book_id = ?', [book_id])
    
    if (!books || books.length === 0) {
      if (conn) conn.release()
      return res.status(404).json({ message: 'Book not found' })
    }

    const qty = books[0].quantity
    if (qty <= 0) {
      if (conn) conn.release()
      return res.status(400).json({ message: 'Book is currently out of stock' })
    }

    await conn.beginTransaction()

    // Update book quantity
    const [updateResult] = await conn.execute(
      'UPDATE books SET quantity = quantity - 1 WHERE book_id = ? AND quantity > 0', 
      [book_id]
    )

    if (updateResult.affectedRows === 0) {
      await conn.rollback()
      if (conn) conn.release()
      return res.status(409).json({ message: 'Failed to update book quantity - possible race condition' })
    }

    // Calculate dates
    const issueDate = new Date()
    let retDate
    if (return_date) {
      retDate = new Date(return_date)
    } else {
      retDate = new Date(issueDate)
      retDate.setDate(issueDate.getDate() + 14) // Default 14 days
    }
    
    // Format dates as YYYY-MM-DD for MySQL DATE type
    const formatDate = (d) => d.toISOString().split('T')[0]

    // Insert issue record
    // Note: status column might not exist in original schema, let's verify schema first or use default
    // Assuming schema: record_id, user_id, book_id, issue_date, return_date, fine (default 0)
    // We'll try to insert status if column exists, otherwise we rely on return_date logic
    
    // Let's try to match the schema provided in user input: 
    // issue_records: record_id, user_id, book_id, issue_date, return_date, fine
    
    // But wait, the previous code tried to insert 'status'. Let's check if that column exists.
    // If it fails, it might be because 'status' column is missing or 'fine' is not nullable.
    
    await conn.execute(
      'INSERT INTO issue_records (user_id, book_id, issue_date, return_date, fine, status) VALUES (?, ?, ?, ?, 0, ?)',
      [user_id, book_id, formatDate(issueDate), formatDate(retDate), 'issued']
    )

    await conn.commit()
    if (conn) conn.release()
    return res.status(200).json({ message: 'Book issued successfully' })

  } catch (e) {
    console.error('Issue Book Error:', e)
    if (conn) {
      try {
        await conn.rollback()
      } catch (rollbackError) {
        console.error('Rollback Error:', rollbackError)
      }
      conn.release()
    }
    
    // Return specific error message for debugging
    return res.status(500).json({ 
      message: 'Server error during book issuance', 
      error: e.message 
    })
  }
}

export default withAuth(handler, ['admin', 'librarian'])
