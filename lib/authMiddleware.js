import jwt from 'jsonwebtoken'

export const withAuth = (handler, allowedRoles = []) => {
  return async (req, res) => {
    try {
      const authHeader = req.headers.authorization
      if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({ message: 'Unauthorized: No token provided' })
      }
      
      const token = authHeader.split(' ')[1]
      if (!token) {
        return res.status(401).json({ message: 'Unauthorized: No token provided' })
      }

      const decoded = jwt.verify(token, process.env.JWT_SECRET)
      req.user = decoded

      if (allowedRoles.length > 0 && !allowedRoles.includes(decoded.role)) {
        return res.status(403).json({ message: 'Forbidden: Insufficient permissions' })
      }

      return handler(req, res)
    } catch (error) {
      console.error('Auth error:', error)
      return res.status(401).json({ message: 'Unauthorized: Invalid token' })
    }
  }
}

// Express Middleware for server.js compatibility
export const requireAuth = (req, res, next) => {
  const authHeader = req.headers.authorization
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'Unauthorized: No token provided' })
  }

  const token = authHeader.split(' ')[1]
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET)
    req.user = decoded
    next()
  } catch (error) {
    return res.status(401).json({ message: 'Unauthorized: Invalid token' })
  }
}

export const authorize = (allowedRoles = []) => {
  return (req, res, next) => {
    // Check if authenticated (req.user might be set by requireAuth if used in chain)
    if (!req.user) {
      // If not set, try to authenticate from header
      const authHeader = req.headers.authorization
      if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({ message: 'Unauthorized: No token provided' })
      }
      const token = authHeader.split(' ')[1]
      try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET)
        req.user = decoded
      } catch (error) {
        return res.status(401).json({ message: 'Unauthorized: Invalid token' })
      }
    }

    // Now check role
    if (allowedRoles.length > 0 && !allowedRoles.includes(req.user.role)) {
      return res.status(403).json({ message: 'Forbidden: Insufficient permissions' })
    }
    next()
  }
}
