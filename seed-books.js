import './lib/config.js'
import { db } from './lib/db.js'

const books = [
  {
    title: 'Introduction to Algorithms',
    author: 'Thomas H. Cormen',
    category: 'Computer Science',
    quantity: 5
  },
  {
    title: 'Clean Code',
    author: 'Robert C. Martin',
    category: 'Software Engineering',
    quantity: 3
  },
  {
    title: 'Design Patterns',
    author: 'Erich Gamma',
    category: 'Software Engineering',
    quantity: 4
  },
  {
    title: 'Artificial Intelligence: A Modern Approach',
    author: 'Stuart Russell',
    category: 'AI & ML',
    quantity: 2
  },
  {
    title: 'Deep Learning',
    author: 'Ian Goodfellow',
    category: 'AI & ML',
    quantity: 3
  },
  {
    title: 'The Pragmatic Programmer',
    author: 'Andrew Hunt',
    category: 'Software Engineering',
    quantity: 6
  },
  {
    title: 'Database System Concepts',
    author: 'Abraham Silberschatz',
    category: 'Database',
    quantity: 4
  },
  {
    title: 'Computer Networking: A Top-Down Approach',
    author: 'James F. Kurose',
    category: 'Networking',
    quantity: 5
  },
  {
    title: 'Operating System Concepts',
    author: 'Abraham Silberschatz',
    category: 'Operating Systems',
    quantity: 4
  },
  {
    title: 'Structure and Interpretation of Computer Programs',
    author: 'Harold Abelson',
    category: 'Computer Science',
    quantity: 2
  }
]

async function seedBooks() {
  console.log('🌱 Seeding books...')
  try {
    // Create books table if not exists (just in case)
    await db.execute(`
      CREATE TABLE IF NOT EXISTS books (
        book_id INT AUTO_INCREMENT PRIMARY KEY,
        title VARCHAR(255) NOT NULL,
        author VARCHAR(255) NOT NULL,
        category VARCHAR(100),
        quantity INT DEFAULT 1,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `)

    for (const book of books) {
      // Check if book exists
      const [existing] = await db.execute(
        'SELECT book_id FROM books WHERE title = ? AND author = ?',
        [book.title, book.author]
      )

      if (existing.length === 0) {
        await db.execute(
          'INSERT INTO books (title, author, category, quantity) VALUES (?, ?, ?, ?)',
          [book.title, book.author, book.category, book.quantity]
        )
        console.log(`✅ Added: ${book.title}`)
      } else {
        console.log(`ℹ️ Skipped (already exists): ${book.title}`)
      }
    }
    console.log('✨ Seeding completed!')
  } catch (error) {
    console.error('❌ Seeding failed:', error)
  } finally {
    process.exit()
  }
}

seedBooks()
