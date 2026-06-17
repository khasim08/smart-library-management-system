import { db } from '../../../lib/db.js'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'

export default async function handler(req, res) {
  try {
    const { email, password } = req.body || {}
    if (!email || !password) return res.status(400).json({ message: 'Missing credentials' })
    const [rows] = await db.execute('SELECT * FROM users WHERE email=? OR student_employee_id=?', [email, email])
    if (!rows || rows.length === 0) return res.status(401).json({ message: 'User not found' })
    const user = rows[0]
    const isMatch = await bcrypt.compare(password, user.password)
    if (!isMatch) return res.status(401).json({ message: 'Invalid credentials' })
    const token = jwt.sign({ id: user.id, role: user.role, name: user.name, email: user.email }, process.env.JWT_SECRET, {
      expiresIn: '1d',
    })
    res.status(200).json({ token, user: { id: user.id, name: user.name, role: user.role, email: user.email } })
  } catch (e) {
    res.status(500).json({ message: 'Server error' })
  }
}

