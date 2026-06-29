const mysql = require('mysql2/promise');
require('dotenv').config();

const dbConfig = {
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  port: parseInt(process.env.DB_PORT || '3306', 10),
};

const dbName = 'error_solver_db';
let pool;

async function initializeDatabase() {
  try {
    // Connect without database selected first
    const connection = await mysql.createConnection(dbConfig);
    console.log('Connected to MySQL server for initialization...');
    
    // Create database if not exists
    await connection.query(`CREATE DATABASE IF NOT EXISTS \`${dbName}\`;`);
    console.log(`Database '${dbName}' verified/created.`);
    await connection.end();

    // Now connect with database specified and create pool
    pool = mysql.createPool({
      ...dbConfig,
      database: dbName,
      waitForConnections: true,
      connectionLimit: 10,
      queueLimit: 0
    });

    // Create users table if not exists
    const createTableQuery = `
      CREATE TABLE IF NOT EXISTS users (
        id INT AUTO_INCREMENT PRIMARY KEY,
        username VARCHAR(255) NOT NULL UNIQUE,
        password VARCHAR(255) NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `;
    await pool.query(createTableQuery);
    console.log(`Table 'users' verified/created.`);
    return true;
  } catch (error) {
    console.error('MySQL database initialization failed!');
    console.error(error.message);
    console.error('Please make sure MySQL is running and your DB_PASSWORD is set correctly in .env');
    return false;
  }
}

module.exports = {
  initializeDatabase,
  getPool: () => pool,
};
