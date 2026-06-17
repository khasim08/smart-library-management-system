import { db } from '../../../lib/db.js'
import bcrypt from 'bcryptjs'

export default async function handler(req, res) {
  try {
    const { name, email, password, role, student_employee_id } = req.body || {}
    if (!name || !email || !password || !role) return res.status(400).json({ message: 'Missing required fields' })
    const hashedPassword = await bcrypt.hash(password, 10)
    await db.execute(
      `CREATE TABLE IF NOT EXISTS users (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        email VARCHAR(255) NOT NULL UNIQUE,
        password VARCHAR(255) NOT NULL,
        role ENUM('user','librarian','admin') NOT NULL DEFAULT 'user',
        student_employee_id VARCHAR(64) NULL
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4`
    )
    await db.execute(
      'INSERT INTO users (name,email,password,role,student_employee_id) VALUES (?,?,?,?,?)',
      [name, email, hashedPassword, role, student_employee_id || null]
    )
    res.status(200).json({ message: 'User registered successfully' })
  } catch (e) {
    console.error('register error:', e && e.code ? e.code : e)
    if (e && e.code === 'ER_DUP_ENTRY') return res.status(409).json({ message: 'Email already exists' })
    res.status(500).json({ message: e && e.code ? e.code : 'Server error' })
  }
}
