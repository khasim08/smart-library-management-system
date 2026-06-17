import mysql from 'mysql2/promise';
import dotenv from 'dotenv';

dotenv.config();

const passwordsToTry = [
  process.env.DB_PASS,
  '',
  'root',
  'password',
  'admin',
  '123456'
];

async function testConnection() {
  console.log('Testing MySQL connection...');
  
  // Remove duplicates and filter undefined
  const uniquePasswords = [...new Set(passwordsToTry)].filter(p => p !== undefined);

  for (const password of uniquePasswords) {
    console.log(`Trying password: "${password}"...`);
    try {
      const connection = await mysql.createConnection({
        host: process.env.DB_HOST || 'localhost',
        user: process.env.DB_USER || 'root',
        password: password,
      });
      console.log(`✅ Success! The correct password is: "${password}"`);
      await connection.end();
      return password;
    } catch (err) {
      if (err.code === 'ER_ACCESS_DENIED_ERROR') {
        console.log(`❌ Failed.`);
      } else {
        console.log(`❌ Error: ${err.message}`);
      }
    }
  }
  
  console.log('\n❌ Could not connect with any common password.');
  console.log('Please verify your MySQL password and update the .env file.');
  return null;
}

testConnection().then((foundPassword) => {
  if (foundPassword !== null && foundPassword !== process.env.DB_PASS) {
    console.log(`\nSUGGESTION: Update your .env file with DB_PASS=${foundPassword}`);
  }
});
