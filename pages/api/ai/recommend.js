import { recommendBooksForUser } from '../../../lib/aiEngine.js'
import { withAuth } from '../../../lib/authMiddleware.js'

async function handler(req, res) {
  try {
    const userId = req.query?.user_id ? Number(req.query.user_id) : req.user?.id
    if (!userId) return res.status(400).json({ message: 'user_id required' })
    const result = await recommendBooksForUser(userId)
    res.status(200).json(result)
  } catch (e) {
    res.status(500).json({ message: 'Server error' })
  }
}

export default withAuth(handler)

