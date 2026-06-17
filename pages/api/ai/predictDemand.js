import { db } from '../../../lib/db.js'
import { predictDemandForBook, predictDemandForAllBooks, getLibraryDemandHistory, generateGlobalInsights } from '../../../lib/aiEngine.js'
import { withAuth } from '../../../lib/authMiddleware.js'

async function handler(req, res) {
  try {
    console.log('PredictDemand API called');
    const { book_id } = req.body || {}
    if (book_id) {
      const r = await predictDemandForBook(Number(book_id))
      return res.status(200).json(r)
    }
    // Run tasks with individual error handling
    const [all, history, insights, books] = await Promise.all([
      predictDemandForAllBooks().catch(e => { console.error('Predictions error:', e); return [] }),
      getLibraryDemandHistory().catch(e => { console.error('History error:', e); return [] }),
      generateGlobalInsights().catch(e => { console.error('Insights error:', e); return { findings: [], actions: [] } }),
      db.execute('SELECT book_id, title, quantity FROM books').then(([rows]) => rows).catch(e => { console.error('Books query error:', e); return [] })
    ])
    
    console.log(`API predictDemand: Got ${all.length} predictions, ${history.length} history points, ${books.length} books, and insights.`)

    // Map stock and total borrows to results
    const [borrowCounts] = await db.execute('SELECT book_id, COUNT(*) as total_borrows FROM issue_records GROUP BY book_id')
    const borrowMap = new Map(borrowCounts.map(b => [b.book_id, b.total_borrows]))
    const bookMap = new Map(books.map(b => [b.book_id, b]))

    const resultsWithStock = all.map(r => ({
      ...r,
      stock: bookMap.get(r.book_id)?.quantity || 0,
      total_borrows: borrowMap.get(r.book_id) || 0
    }))
    
    console.log(`API predictDemand: Returning ${resultsWithStock.length} results to client.`)
    res.status(200).json({ results: resultsWithStock, history, insights })
  } catch (e) {
    console.error('PredictDemand API Error:', e);
    res.status(500).json({ message: 'Server error: ' + e.message })
  }
}

export default withAuth(handler, ['admin', 'librarian'])

