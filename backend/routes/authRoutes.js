import express from 'express'
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import { connectToDatabase } from '../lib/db.js'

const router = express.Router()

router.post('/register', async (req, res) => {
  const { username, email, password } = req.body
  if (!username || !email || !password) {
    return res.status(400).json({ message: 'Username, email and password are required' })
  }
  try {
    const db = await connectToDatabase()
    const [rows] = await db.query('SELECT * FROM users WHERE email = ?', [email])
    if (rows.length > 0) {
      return res.status(409).json({ message: 'User account already exists' })
    }
    const hashPassword = await bcrypt.hash(password, 10)
    await db.query('INSERT INTO users (username, email, password) VALUES (?, ?, ?)',
      [username, email, hashPassword])
    res.status(201).json({ message: 'User account created successfully' })
  } catch (err) {
    console.error(err)
    res.status(500).json({ message: 'Registration failed' })
  }
})

router.post('/login', async (req, res) => {
  const { email, password } = req.body
  if (!email || !password) {
    return res.status(400).json({ message: 'Email and password are required' })
  }
  try {
    const db = await connectToDatabase()
    const [rows] = await db.query('SELECT * FROM users WHERE email = ?', [email])
    if (rows.length === 0) {
      return res.status(401).json({ message: 'Invalid email or password' })
    }
    const user = rows[0]
    const valid = await bcrypt.compare(password, user.password)
    if (!valid) {
      return res.status(401).json({ message: 'Invalid email or password' })
    }
    const token = jwt.sign(
      { id: user.id, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    )
    res.json({ token, user: { id: user.id, username: user.username, email: user.email } })
  } catch (err) {
    console.error(err)
    res.status(500).json({ message: 'Login failed' })
  }
})

export default router