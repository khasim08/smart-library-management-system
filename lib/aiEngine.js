import { db } from './db.js'

export async function getUserTopCategory(userId) {
  const [rows] = await db.execute(
    `SELECT b.category AS category, COUNT(*) AS total
     FROM issue_records ir
     JOIN books b ON b.book_id = ir.book_id
     WHERE ir.user_id = ?
     GROUP BY b.category
     ORDER BY total DESC
     LIMIT 1`,
    [userId]
  )
  if (!rows || rows.length === 0) return null
  return rows[0]
}

export async function recommendBooksForUser(userId) {
  const apiKey = process.env.OPENROUTER_API_KEY
  
  // 1. Get user history
  const [historyRows] = await db.execute(
    `SELECT b.title, b.category, b.author
     FROM issue_records ir
     JOIN books b ON b.book_id = ir.book_id
     WHERE ir.user_id = ?
     ORDER BY ir.issue_date DESC
     LIMIT 10`,
    [userId]
  )

  if (!apiKey) {
    console.warn('OPENROUTER_API_KEY not found for recommendations. Falling back to category matching.')
    const top = await getUserTopCategory(userId)
    
    // If no history, suggest top rated/trending books
    if (!top) {
      const [items] = await db.execute(
        `SELECT * FROM books WHERE quantity > 0 ORDER BY quantity DESC LIMIT 6`
      )
      return { category: 'Trending', confidence: 0.5, items }
    }

    const [items] = await db.execute(
      `SELECT * FROM books WHERE category=? AND quantity > 0 ORDER BY quantity DESC LIMIT 6`,
      [top.category]
    )
    return { category: top.category, confidence: 0.5, items }
  }

  try {
    const userHistoryText = historyRows.length > 0 
      ? historyRows.map(h => `"${h.title}" (${h.category}) by ${h.author}`).join(', ')
      : 'No borrowing history yet.'

    // If no history, we can still use AI to suggest "popular" genres if we want, 
    // but for now let's just use the fallback if AI fails or has no data.
    if (historyRows.length === 0) {
      const [items] = await db.execute(
        `SELECT * FROM books WHERE quantity > 0 ORDER BY quantity DESC LIMIT 6`
      )
      return { category: 'Trending', confidence: 0.5, items }
    }

    const [allCategoriesRows] = await db.execute('SELECT DISTINCT category FROM books')
    const categories = allCategoriesRows.map(c => c.category).join(', ')

    const prompt = `
      You are a library recommendation assistant.
      User History (recently borrowed): ${userHistoryText}
      Available Categories: ${categories}

      Instructions:
      - Analyze the user's history to find their core interests.
      - If they borrow multiple books from the same category or author, prioritize those.
      - Suggest the most suitable category for them.
      - Provide 5 specific book search keywords or titles they might like from available stock.

      Respond ONLY with a valid JSON object:
      { "category": "string", "confidence": number, "suggestions": ["string", "string", "string", "string", "string"] }
    `

    const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
        'HTTP-Referer': 'https://localhost:3000',
        'X-Title': 'Smart Library'
      },
      body: JSON.stringify({
        model: 'openrouter/free',
        messages: [{ role: 'user', content: prompt }]
      })
    })

    const data = await response.json()
    const content = data.choices[0].message.content.trim()
    const jsonStr = content.replace(/^```json\n?|```$/g, '')
    const aiResponse = JSON.parse(jsonStr)

    // Fetch actual books based on the suggested category and keywords
    // Ensure we only suggest books with quantity > 0
    const [items] = await db.execute(
      `SELECT * FROM books 
       WHERE (category = ? 
       OR title LIKE ? OR title LIKE ? OR title LIKE ?)
       AND quantity > 0
       LIMIT 6`,
      [
        aiResponse.category, 
        `%${aiResponse.suggestions[0]}%`, 
        `%${aiResponse.suggestions[1]}%`, 
        `%${aiResponse.suggestions[2]}%`
      ]
    )

    return { 
      category: aiResponse.category, 
      confidence: aiResponse.confidence, 
      items 
    }

  } catch (error) {
    console.error('OpenRouter Recommendation Error:', error)
    // Fallback
    const top = await getUserTopCategory(userId)
    if (!top) {
      const [items] = await db.execute(
        `SELECT * FROM books WHERE quantity > 0 ORDER BY quantity DESC LIMIT 6`
      )
      return { category: 'Trending', confidence: 0.3, items }
    }
    const [items] = await db.execute(
      `SELECT * FROM books WHERE category=? AND quantity > 0 ORDER BY quantity DESC LIMIT 6`,
      [top.category]
    )
    return { category: top.category, confidence: 0.3, items }
  }
}

export async function predictDemandForBook(bookId) {
  try {
    // Fetch daily issue counts (both borrowed and returned) for the last 60 days
    const [dailyStats] = await db.execute(
      `SELECT date, SUM(count) as count
       FROM (
         SELECT DATE(issue_date) as date, COUNT(*) as count 
         FROM issue_records 
         WHERE book_id=? AND issue_date >= DATE_SUB(CURDATE(), INTERVAL 60 DAY)
         GROUP BY DATE(issue_date)
         UNION ALL
         SELECT DATE(actual_return) as date, COUNT(*) as count 
         FROM issue_records 
         WHERE book_id=? AND actual_return >= DATE_SUB(CURDATE(), INTERVAL 60 DAY) AND status='returned'
         GROUP BY DATE(actual_return)
       ) as combined
       GROUP BY date
       ORDER BY date ASC`,
      [bookId, bookId]
    )

    const [bookDetails] = await db.execute('SELECT title, category FROM books WHERE book_id = ?', [bookId])
    const bookTitle = bookDetails[0]?.title || 'Unknown Book'
    const bookCategory = bookDetails[0]?.category || 'Unknown Category'

    const apiKey = process.env.OPENROUTER_API_KEY
    let predicted = 0
    let confidence = 0
    let trend = 'stable'

    if (!apiKey) {
      // Fallback simple logic if no API key
      const totalIssues = dailyStats.reduce((sum, row) => sum + row.count, 0)
      const n = dailyStats.length
      predicted = n > 0 ? (totalIssues / n) * 7 : 0 // Naive prediction for next 7 days
      confidence = Math.min(0.5, n / 14)
      trend = 'stable'
    } else {
      try {
        const historyText = dailyStats.map(s => `${s.date}: ${s.count}`).join(', ')
        const prompt = `
          You are a library demand prediction AI. 
          Book: "${bookTitle}" (Category: ${bookCategory})
          Historical activity (borrows and returns in last 60 days): ${historyText || 'No recent activity'}
          
          Instructions:
          - Predict the total expected demand (borrows) for this book over the NEXT 7 days.
          - If a book has been borrowed recently (even just 1 or 2 times), it is a STRONG signal of demand.
          - If multiple different users are borrowing the same book, demand is INCREASING.
          - Provide:
            1. predicted_demand: A number (e.g., 0.5, 1.2, 5.0).
            2. confidence: A number between 0 and 1.
            3. trend: One of ["increasing", "decreasing", "stable"].

          Respond ONLY with a valid JSON object:
          { "predicted_demand": number, "confidence": number, "trend": string }
        `

        const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${apiKey}`,
            'Content-Type': 'application/json',
            'HTTP-Referer': 'https://localhost:3000',
            'X-Title': 'Smart Library'
          },
          body: JSON.stringify({
            model: 'openrouter/free',
            messages: [{ role: 'user', content: prompt }]
          })
        })

        const data = await response.json()
        const content = data.choices[0]?.message?.content?.trim() || '{}'
        
        // Clean up markdown if AI returns it
        const jsonStr = content.replace(/^```json\n?|```$/g, '')
        const aiResponse = JSON.parse(jsonStr)
        
        predicted = Number(aiResponse.predicted_demand) || 0
        confidence = Number(aiResponse.confidence) || 0
        trend = aiResponse.trend || 'stable'

      } catch (error) {
        console.error(`OpenRouter Error for book ${bookId}:`, error)
        const totalIssues = dailyStats.reduce((sum, row) => sum + row.count, 0)
        predicted = dailyStats.length > 0 ? (totalIssues / dailyStats.length) * 7 : 0
        confidence = 0.1
        trend = 'stable'
      }
    }

    // Store prediction
    await db.execute(
      `INSERT INTO demand_prediction (book_id, predicted_demand, confidence, trend, updated_at)
       VALUES (?,?,?,?, NOW())
       ON DUPLICATE KEY UPDATE predicted_demand=VALUES(predicted_demand), confidence=VALUES(confidence), trend=VALUES(trend), updated_at=NOW()`,
      [bookId, predicted, confidence, trend]
    )
    
    return { book_id: bookId, predicted_demand: predicted, confidence, trend }
  } catch (err) {
    console.error(`Prediction fatal error for book ${bookId}:`, err)
    return { book_id: bookId, predicted_demand: 0, confidence: 0, trend: 'stable' }
  }
}

export async function getLibraryDemandHistory() {
  // Get last 60 days of total issues (borrowed and returned)
  const [rows] = await db.execute(
    `SELECT DATE_FORMAT(date, '%Y-%m-%d') as date, SUM(count) as count
     FROM (
       SELECT DATE(issue_date) as date, COUNT(*) as count 
       FROM issue_records 
       WHERE issue_date >= DATE_SUB(CURDATE(), INTERVAL 60 DAY)
       GROUP BY DATE(issue_date)
       UNION ALL
       SELECT DATE(actual_return) as date, COUNT(*) as count 
       FROM issue_records 
       WHERE actual_return >= DATE_SUB(CURDATE(), INTERVAL 60 DAY) AND status='returned'
       GROUP BY DATE(actual_return)
     ) as combined
     GROUP BY date
     ORDER BY date ASC`
  )
  return rows
}

export async function generateGlobalInsights() {
  const apiKey = process.env.OPENROUTER_API_KEY
  if (!apiKey) return { findings: [], actions: [] }

  try {
    // Fetch summary data for AI analysis
    const [topBooks] = await db.execute(`
      SELECT b.title, dp.predicted_demand, dp.trend, dp.confidence
      FROM demand_prediction dp
      JOIN books b ON dp.book_id = b.book_id
      ORDER BY dp.predicted_demand DESC
      LIMIT 5
    `)

    const [catStats] = await db.execute(`
      SELECT b.category, SUM(dp.predicted_demand) as total_demand, AVG(dp.confidence) as avg_confidence
      FROM demand_prediction dp
      JOIN books b ON dp.book_id = b.book_id
      GROUP BY b.category
      ORDER BY total_demand DESC
    `)

    const prompt = `
      You are a library management expert AI. 
      Analyze the following library data and provide 3-4 key findings and 3-4 recommended actions.
      Focus on recent borrowing patterns and stock availability.
      
      Top Demand Books: ${topBooks.map(b => `${b.title} (Demand Forecast: ${b.predicted_demand}, Trend: ${b.trend})`).join(', ')}
      Category Stats: ${catStats.map(c => `${c.category} (Total Forecasted Demand: ${c.total_demand}, Avg Confidence: ${Math.round(c.avg_confidence * 100)}%)`).join(', ')}

      Respond ONLY with a valid JSON object:
      {
        "findings": ["finding 1", "finding 2", ...],
        "actions": ["action 1", "action 2", ...]
      }
    `

    const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
        'HTTP-Referer': 'https://localhost:3000',
        'X-Title': 'Smart Library'
      },
      body: JSON.stringify({
        model: 'openrouter/free',
        messages: [{ role: 'user', content: prompt }]
      })
    })

    const data = await response.json()
    const content = data.choices?.[0]?.message?.content?.trim()
    if (!content) throw new Error('Empty response from AI')
    
    const jsonStr = content.replace(/^```json\n?|```$/g, '')
    return JSON.parse(jsonStr)

  } catch (error) {
    console.error('Global Insights Error:', error)
    return { findings: [], actions: [] }
  }
}

export async function predictDemandForAllBooks() {
  // 1. Get all current predictions from DB
  try {
    const [allPredictions] = await db.execute(`
      SELECT dp.*, b.title, b.category 
      FROM demand_prediction dp
      JOIN books b ON dp.book_id = b.book_id
      ORDER BY dp.predicted_demand DESC
    `)

    // 2. Identify books that need updating (older than 24h or missing)
    const [booksToUpdate] = await db.execute(`
      SELECT b.book_id 
      FROM books b
      LEFT JOIN demand_prediction dp ON b.book_id = dp.book_id
      WHERE dp.updated_at IS NULL OR dp.updated_at < DATE_SUB(NOW(), INTERVAL 1 DAY)
      LIMIT 10
    `)
    
    // 3. Trigger updates in background (don't await)
    if (booksToUpdate.length > 0) {
      (async () => {
        for (const b of booksToUpdate) {
          await predictDemandForBook(b.book_id).catch(e => console.error('Background update error:', e))
        }
      })()
    }

    return allPredictions
  } catch (err) {
    console.error('predictDemandForAllBooks fatal error:', err)
    return []
  }
}

