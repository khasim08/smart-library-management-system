import { db } from '../../../lib/db.js'
import { withAuth } from '../../../lib/authMiddleware.js'

async function handler(req, res) {
  try {
    const [[issuedTodayRows], [returnsTodayRows], [overdueRows], [fineRows], [pendingRows]] = await Promise.all([
      db.execute(`SELECT COUNT(*) AS count FROM issue_records WHERE DATE(issue_date)=CURDATE()`),
      db.execute(`SELECT COUNT(*) AS count FROM issue_records WHERE DATE(actual_return)=CURDATE() AND status='returned'`),
      db.execute(
        `SELECT COUNT(*) AS count FROM issue_records
         WHERE status='issued' AND return_date < CURDATE()`
      ),
      db.execute(`SELECT COALESCE(SUM(fine),0) AS total FROM issue_records WHERE DATE(actual_return)=CURDATE()`),
      db.execute(`SELECT COUNT(*) AS count FROM issue_records WHERE status='requested'`),
    ])
    
    // Fetch recent activities (last 5 issues/returns)
    const [recentActivities] = await db.execute(`
      (SELECT 'issue' as type, i.issue_date as date, b.title, u.name 
       FROM issue_records i 
       JOIN books b ON i.book_id = b.book_id 
       JOIN users u ON i.user_id = u.id 
       WHERE i.status = 'issued')
      UNION
      (SELECT 'return' as type, i.actual_return as date, b.title, u.name 
       FROM issue_records i 
       JOIN books b ON i.book_id = b.book_id 
       JOIN users u ON i.user_id = u.id 
       WHERE i.status = 'returned')
      ORDER BY date DESC 
      LIMIT 5
    `)

    // Placeholder for pending requests if table existed
    const pendingRequests = pendingRows[0]?.count || 0

    res.status(200).json({
      totalIssuedToday: issuedTodayRows[0]?.count || 0,
      totalReturnsToday: returnsTodayRows[0]?.count || 0,
      overdueBooks: overdueRows[0]?.count || 0,
      fineCollectedToday: fineRows[0]?.total || 0,
      pendingRequests: pendingRequests,
      recentActivities: recentActivities || []
    })
  } catch (e) {
    console.error('Report generation error:', e)
    res.status(500).json({ message: 'Server error' })
  }
}

export default withAuth(handler, ['admin', 'librarian'])

