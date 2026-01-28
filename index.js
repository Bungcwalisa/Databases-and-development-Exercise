const db = require("./db");

/* =========================
   GET ALL USERS
   ========================= */
function getAllUsers() {
  const sql = "SELECT * FROM users";

  db.query(sql, (err, results) => {
    if (err) {
      console.error(err);
      return;
    }
    console.log("Users:", results);
  });
}

/* =========================
   GET ALL PRODUCTS
   ========================= */
function getAllProducts() {
  const sql = "SELECT * FROM products";

  db.query(sql, (err, results) => {
    if (err) {
      console.error(err);
      return;
    }
    console.log("Products:", results);
  });
}

/* =========================
   DELETE PRODUCT (baro)
   ========================= */
function deleteProduct() {
  const sql = "DELETE FROM products WHERE name = ?";

  db.query(sql, ["baro"], (err, result) => {
    if (err) {
      console.error(err);
      return;
    }
    console.log("Product 'baro' deleted");
  });
}

/* =========================
   INSERT NEW PRODUCT
   ========================= */
function insertProduct() {
  const sql = `
    INSERT INTO products (name, price, stock)
    VALUES (?, ?, ?)
  `;

  const values = ["Pizza", 45.00, 30];

  db.query(sql, values, (err, result) => {
    if (err) {
      console.error(err);
      return;
    }
    console.log("New product inserted", result.insertId);
  });
}

/* =========================
   UPDATE PRODUCT
   ========================= */
function updateProduct() {
  const sql = `
    UPDATE products
    SET price = ?, stock = ?
    WHERE name = ?
  `;

  db.query(sql, [30.00, 50, "bread"], (err, result) => {
    if (err) {
      console.error(err);
      return;
    }
    console.log("Product updated 🔧");
  });
}

/* =========================
   CALL FUNCTIONS
   ========================= */

// READ
getAllUsers();
getAllProducts();

// WRITE (uncomment when testing)
// deleteProduct();
// insertProduct();
// updateProduct();
