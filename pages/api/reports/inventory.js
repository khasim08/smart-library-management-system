import { db } from '../../../lib/db.js'
import { withAuth } from '../../../lib/authMiddleware.js'

async function handler(req, res) {
  try {
    const [[lowStockRows], [newArrivalsRows]] = await Promise.all([
      db.execute(`SELECT title, quantity FROM books WHERE quantity < 3 LIMIT 1`),
      db.execute(`SELECT COUNT(*) as count FROM books WHERE created_at >= DATE_SUB(NOW(), INTERVAL 7 DAY)`),
    ])

    const lowStock = lowStockRows.length > 0 
      ? `"${lowStockRows[0].title}" (${lowStockRows[0].quantity} copies left)`
      : 'No low stock alerts'

    const newArrivals = newArrivalsRows[0].count > 0
      ? `${newArrivalsRows[0].count} new books added this week`
      : 'No new arrivals this week'

    // Placeholder for maintenance since we don't have a maintenance table/status yet
    const maintenance = 'No books reported for repair'

    res.status(200).json({
      lowStock,
      newArrivals,
      maintenance
    })
  } catch (e) {
    console.error('Inventory report error:', e)
    res.status(500).json({ message: 'Server error' })
  }
}

export default withAuth(handler, ['admin', 'librarian'])