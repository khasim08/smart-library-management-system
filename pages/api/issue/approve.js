import { db } from '../../../lib/db.js'
import { withAuth } from '../../../lib/authMiddleware.js'

async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' })
  }

  const { record_id, action } = req.body
  // action: 'approve' or 'reject'

  if (!record_id || !action) {
    return res.status(400).json({ message: 'Missing parameters' })
  }

  try {
    const [record] = await db.execute(
      'SELECT * FROM issue_records WHERE record_id = ?',
      [record_id]
    )

    if (record.length === 0) {
      return res.status(404).json({ message: 'Request not found' })
    }

    if (record[0].status !== 'requested') {
      return res.status(400).json({ message: 'Record is not in requested state' })
    }

    if (action === 'approve') {
      // Update status to issued
      // Update issue_date to today
      // Update return_date to today + 15 days
      await db.execute(
        `UPDATE issue_records 
         SET status = 'issued', issue_date = CURDATE(), return_date = DATE_ADD(CURDATE(), INTERVAL 15 DAY)
         WHERE record_id = ?`,
        [record_id]
      )
      return res.status(200).json({ message: 'Request approved and book issued' })

    } else if (action === 'reject') {
      // Either delete the record or set to 'rejected'
      // Setting to rejected is better for history
      await db.execute(
        `UPDATE issue_records SET status = 'rejected' WHERE record_id = ?`,
        [record_id]
      )
      // Alternatively delete it if we don't want clutter
      // await db.execute('DELETE FROM issue_records WHERE record_id = ?', [record_id])
      
      return res.status(200).json({ message: 'Request rejected' })
    } else {
      return res.status(400).json({ message: 'Invalid action' })
    }

  } catch (error) {
    console.error('Action error:', error)
    res.status(500).json({ message: 'Server error' })
  }
}

export default withAuth(handler, ['admin', 'librarian'])
