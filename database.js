const mysql = require("mysql2");

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "20January2004",
  database: "shopleft_database"
});

db.connect((err) => {
  if (err) {
    console.error("Connection failed:", err);
    return;
  }
  console.log("Connected to SHOPLEFT database");
});

module.exports = db;
