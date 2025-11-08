const sqlite3 = require("sqlite3").verbose();
const db = new sqlite3.Database("./vibe.db");

const products = [
  { id: "p1", name: "T-Shirt", price: 500 },
  { id: "p2", name: "Hoodie", price: 1200 },
  { id: "p3", name: "Mug", price: 150 },
  { id: "p4", name: "Sticker Pack", price: 50 },
  { id: "p5", name: "Cap", price: 300 },
];

db.serialize(() => {
  db.run(`DROP TABLE IF EXISTS products`);
  db.run(`DROP TABLE IF EXISTS cart`);
  db.run(`DROP TABLE IF EXISTS receipts`);

  db.run(`CREATE TABLE products (id TEXT PRIMARY KEY, name TEXT, price REAL)`);
  db.run(
    `CREATE TABLE cart (id TEXT PRIMARY KEY, productId TEXT, qty INTEGER)`
  );
  db.run(
    `CREATE TABLE receipts (id TEXT PRIMARY KEY, name TEXT, email TEXT, total REAL, createdAt TEXT, items TEXT)`
  );

  const pStmt = db.prepare(
    `INSERT INTO products (id,name,price) VALUES (?,?,?)`
  );
  products.forEach((p) => pStmt.run(p.id, p.name, p.price));
  pStmt.finalize(() => {
    console.log("Seeded products.");
    db.close();
  });
});