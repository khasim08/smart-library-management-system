import { db } from '../../../lib/db.js'
import { withAuth } from '../../../lib/authMiddleware.js'

function diffDays(a, b) {
  const ms = a.getTime() - b.getTime()
  return Math.floor(ms / (1000 * 60 * 60 * 24))
}

async function handler(req, res) {
  const conn = await db.getConnection()
  try {
    const { record_id } = req.body || {}
    if (!record_id) {
      conn.release()
      return res.status(400).json({ message: 'record_id required' })
    }
    const [rows] = await conn.execute('SELECT * FROM issue_records WHERE record_id=? AND status=?', [
      record_id,
      'issued',
    ])
    if (!rows || rows.length === 0) {
      conn.release()
      return res.status(404).json({ message: 'Active issue not found' })
    }
    const rec = rows[0]
    const today = new Date()
    const due = new Date(rec.return_date)
    const late = diffDays(today, due)
    const fine = late > 0 ? late * 5 : 0
    await conn.beginTransaction()
    await conn.execute('UPDATE issue_records SET actual_return=?, status=?, fine=? WHERE record_id=?', [
      today.toISOString().slice(0, 10),
      'returned',
      fine,
      record_id,
    ])
    await conn.execute('UPDATE books SET quantity = quantity + 1 WHERE book_id=?', [rec.book_id])
    await conn.commit()
    conn.release()
    res.status(200).json({ message: 'Book returned', fine })
  } catch (e) {
    try {
      await conn.rollback()
    } catch (_e2) { void 0 }
    conn.release()
    res.status(500).json({ message: 'Server error' })
  }
}

export default withAuth(handler, ['admin', 'librarian'])
