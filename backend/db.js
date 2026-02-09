// backend/db.js
const mysql = require('mysql2/promise');
require('dotenv').config();

// Create a connection pool using the configuration from .env file
const pool = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  port: process.env.DB_PORT || 3306,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// Test the connection
pool.getConnection()
  .then(connection => {
    console.log('Successfully connected to the database.');
    connection.release();
  })
  .catch(err => {
    console.error('Error connecting to the database:');
    console.error(`- Host: ${process.env.DB_HOST}`);
    console.error(`- User: ${process.env.DB_USER}`);
    console.error(`- Database: ${process.env.DB_NAME}`);
    console.error('Please check your .env file and MySQL server status.');
    console.error('Error details:', err.message);
    // Exit the process if the database connection fails on startup
    process.exit(1);
  });

// Export a query function to be used throughout the application
module.exports = {
  query: (sql, params) => pool.query(sql, params)
};
