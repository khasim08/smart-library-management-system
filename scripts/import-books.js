import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import mysql from 'mysql2/promise';
import dotenv from 'dotenv';

// Load env vars
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
dotenv.config({ path: path.join(rootDir, '.env') });

const dbConfig = {
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASS || '',
  database: process.env.DB_NAME || 'library_db',
};

// Robust CSV Parser for Semicolon-delimited files
function parseCSVLine(line) {
  const result = [];
  let currentField = '';
  let inQuotes = false;
  
  for (let i = 0; i < line.length; i++) {
    const char = line[i];
    
    if (char === '"') {
      // Check for escaped quote ("")
      if (inQuotes && line[i+1] === '"') {
        currentField += '"';
        i++; // Skip next quote
      } else {
        inQuotes = !inQuotes;
      }
    } else if (char === ';' && !inQuotes) {
      result.push(currentField);
      currentField = '';
    } else {
      currentField += char;
    }
  }
  result.push(currentField);
  return result;
}

function parseCSV(content) {
  const lines = content.split(/\r?\n/);
  const result = [];
  
  // Skip header (first line)
  for (let i = 1; i < lines.length; i++) {
    const line = lines[i].trim();
    if (!line) continue;
    
    const row = parseCSVLine(line);
    
    // Ensure we have enough columns (8 columns in sample)
    if (row.length >= 5) {
      result.push({
        isbn: row[0],
        title: row[1],
        author: row[2],
        year: row[3],
        publisher: row[4],
        imageS: row[5],
        imageM: row[6],
        imageL: row[7]
      });
    }
  }
  return result;
}

// Random helpers
const categories = ['Fiction', 'Science', 'Technology', 'History', 'Arts', 'Biography', 'Philosophy', 'Psychology', 'Computer Science', 'Mathematics'];
const shelves = ['A-1', 'A-2', 'B-1', 'B-2', 'C-1', 'C-2', 'D-1', 'D-2', 'E-1', 'E-2'];

function getRandomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function getRandomDate(daysBack) {
  const d = new Date();
  d.setDate(d.getDate() - getRandomInt(0, daysBack));
  return d;
}

async function main() {
  console.log('Connecting to database...');
  let connection;
  try {
    connection = await mysql.createConnection(dbConfig);
  } catch (e) {
    console.error('Database connection failed:', e);
    process.exit(1);
  }

  try {
    // 1. Read CSV
    const csvPath = path.join(rootDir, 'books.csv');
    console.log(`Reading ${csvPath}...`);
    if (!fs.existsSync(csvPath)) {
      console.error('books.csv not found in root directory!');
      process.exit(1);
    }
    
    const content = fs.readFileSync(csvPath, 'utf-8');
    const books = parseCSV(content);
    console.log(`Found ${books.length} valid book entries in CSV.`);

    if (books.length === 0) {
      console.log('No books to import.');
      return;
    }

    // 2. Get a valid user ID for issue records
    const [users] = await connection.execute('SELECT id FROM users LIMIT 1');
    let userId = 1;
    if (users.length > 0) {
      userId = users[0].id;
    } else {
      console.log('No users found. Creating a dummy user for history...');
      const [res] = await connection.execute('INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)', 
        ['System User', 'system@library.com', 'hashedpassword', 'student']);
      userId = res.insertId;
    }

    // 3. Import Books
    console.log('Starting import...');
    let importedCount = 0;
    
    // Limit to first 100 books for performance/demo, unless user wants all. 
    // 100 is enough for a good demo.
    const limit = 100; 
    
    for (let i = 0; i < Math.min(books.length, limit); i++) {
      const b = books[i];
      
      // Assign random category if missing or use mapping if possible
      // (The CSV has no category, so we randomize)
      const category = categories[getRandomInt(0, categories.length - 1)];
      const quantity = getRandomInt(3, 15);
      const shelf = shelves[getRandomInt(0, shelves.length - 1)];
      
      // Clean up title (remove quotes if parser missed any)
      const cleanTitle = b.title.replace(/^"|"$/g, '');
      const cleanAuthor = b.author.replace(/^"|"$/g, '');
      const cleanISBN = b.isbn.replace(/^"|"$/g, '');
      const cleanPublisher = b.publisher.replace(/^"|"$/g, '');

      // Insert Book
      const [res] = await connection.execute(
        `INSERT INTO books (title, author, isbn, publisher, year_of_publication, image_url_s, image_url_m, image_url_l, category, quantity, shelf_location, created_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, NOW())`,
        [cleanTitle, cleanAuthor, cleanISBN, cleanPublisher, b.year, b.imageS, b.imageM, b.imageL, category, quantity, shelf]
      );
      
      const bookId = res.insertId;
      importedCount++;

      // 4. Generate Synthetic Issue History (Training Data)
      // Randomly decide if this book is "popular" (30% chance)
      const isPopular = Math.random() > 0.7;
      
      // Generate issue count: Popular books get 20-50 issues, others get 0-10
      const issueCount = isPopular ? getRandomInt(20, 50) : getRandomInt(0, 10);

      // Batch insert issues for speed? Or just loop (simple)
      for (let k = 0; k < issueCount; k++) {
        // Random date in last 90 days
        const daysAgo = getRandomInt(0, 90);
        const issueDate = new Date();
        issueDate.setDate(issueDate.getDate() - daysAgo);
        
        // Return date 3-14 days after issue
        const returnDate = new Date(issueDate);
        returnDate.setDate(returnDate.getDate() + getRandomInt(3, 14));
        
        // Status logic
        const now = new Date();
        let status = 'returned';
        if (returnDate > now) {
            status = 'issued';
        }
        
        // Format dates for MySQL DATE type (YYYY-MM-DD)
        const issueDateStr = issueDate.toISOString().slice(0, 10);
        const returnDateStr = returnDate.toISOString().slice(0, 10);
        const actualReturnStr = status === 'returned' ? returnDateStr : null;

        await connection.execute(
          `INSERT INTO issue_records (book_id, user_id, issue_date, return_date, actual_return, status)
           VALUES (?, ?, ?, ?, ?, ?)`,
          [bookId, userId, issueDateStr, returnDateStr, actualReturnStr, status]
        );
      }
      
      if (importedCount % 10 === 0) {
        process.stdout.write('.');
      }
    }

    console.log(`\nDone! Successfully imported ${importedCount} books and generated synthetic history.`);

  } catch (err) {
    console.error('Error in main execution:', err);
  } finally {
    if (connection) await connection.end();
  }
}

main();
