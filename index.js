import mysql from 'mysql2/promise';

// Step 5: Database Connection
const pool = mysql.createPool({
  host: '127.0.0.1',
  port: 3307, 
  user: 'root',
  password: 'Phelisa@2001', 
  database: 'shopleft_database',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// -------------------------------------------------------------
// Functions (Questions 6 & 7)
// -------------------------------------------------------------

// 6a. Get all users
async function getUsers() {
  const [rows] = await pool.query('SELECT * FROM users');
  console.log('\n--- ALL USERS ---');
  console.table(rows);
  return rows;
}

// 6b. Get all products
async function getProducts() {
  const [rows] = await pool.query('SELECT * FROM products');
  console.log('\n--- ALL PRODUCTS ---');
  console.table(rows);
  return rows;
}

// 7a. Delete product 'baro1'
async function deleteProduct(productCode) {
  const [result] = await pool.query('DELETE FROM products WHERE product_code = ?', [productCode]);
  console.log(`\nDeleted product code: ${productCode}`);
  return result;
}

// 7b. Insert a new product
async function addProduct(code, name, price, quantity) {
  await pool.query('DELETE FROM products WHERE product_code = ?', [code]); // Prevents duplicate error on nodemon restart

  const [result] = await pool.query(
    'INSERT INTO products (product_code, product_name, product_price, product_quantity) VALUES (?, ?, ?, ?)',
    [code, name, price, quantity]
  );
  console.log(`\nAdded new product: ${name}`);
  return result;
}

// 7c. Update existing product
async function updateProduct(code, newPrice, newQuantity) {
  const [result] = await pool.query(
    'UPDATE products SET product_price = ?, product_quantity = ? WHERE product_code = ?',
    [newPrice, newQuantity, code]
  );
  console.log(`\nUpdated product code: ${code}`);
  return result;
}

// -------------------------------------------------------------
// Runner Function
// -------------------------------------------------------------
async function main() {
  try {
    // Show initial tables
    await getUsers();
    await getProducts();

    // Perform requested operations (Question 7)
    await deleteProduct('baro1');
    await addProduct('pizz1', 'Pizza', 89.99, 10);
    await updateProduct('hand1', 25.00, 8);

    // View updated products list
    console.log('\n--- FINAL PRODUCTS TABLE ---');
    await getProducts();

  } catch (error) {
    console.error('Database Query Error:', error);
  } finally {
    await pool.end();
  }
}

main();