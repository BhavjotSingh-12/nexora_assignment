const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const sqlite3 = require("sqlite3").verbose();
const { v4: uuidv4 } = require("uuid");

const DB_PATH = "./vibe.db";
const PORT = process.env.PORT || 4000;

// Create a database connection pool
const db = new sqlite3.Database(DB_PATH, (err) => {
  if (err) {
    console.error("Database connection error:", err);
    process.exit(1);
  }
});

// Promisify database operations
const dbAsync = {
  all: (sql, params = []) =>
    new Promise((resolve, reject) => {
      db.all(sql, params, (err, rows) => {
        if (err) reject(err);
        else resolve(rows);
      });
    }),
  run: (sql, params = []) =>
    new Promise((resolve, reject) => {
      db.run(sql, params, function (err) {
        if (err) reject(err);
        else resolve(this);
      });
    }),
  get: (sql, params = []) =>
    new Promise((resolve, reject) => {
      db.get(sql, params, (err, row) => {
        if (err) reject(err);
        else resolve(row);
      });
    }),
};

const app = express();

app.use(cors());
app.use(bodyParser.json());

// Input validation middleware
const validateCartItem = (req, res, next) => {
  const { productId, qty } = req.body;
  if (!productId || !qty || qty <= 0) {
    return res.status(400).json({ error: "Invalid product data" });
  }
  next();
};

const validateCheckout = (req, res, next) => {
  const { name, email } = req.body;
  if (!name || !email || !email.includes("@")) {
    return res.status(400).json({ error: "Invalid checkout data" });
  }
  next();
};

// API Routes
app.get("/api/products", async (req, res) => {
  try {
    const products = await dbAsync.all("SELECT id, name, price FROM products");
    res.json(products);
  } catch (err) {
    res.status(500).json({ error: "Database error", details: err.message });
  }
});

app.post("/api/cart", validateCartItem, async (req, res) => {
  const { productId, qty } = req.body;
  try {
    const cartId = uuidv4();
    await dbAsync.run(
      "INSERT INTO cart (id, productId, qty) VALUES (?,?,?)",
      [cartId, productId, qty]
    );

    const cartItem = await dbAsync.get(
      `SELECT c.id, c.productId, c.qty, p.name, p.price 
       FROM cart c 
       JOIN products p ON p.id = c.productId 
       WHERE c.id = ?`,
      [cartId]
    );

    res.status(201).json(cartItem);
  } catch (err) {
    res.status(500).json({ error: "Cart operation failed", details: err.message });
  }
});

app.delete("/api/cart/:id", async (req, res) => {
  try {
    const result = await dbAsync.run("DELETE FROM cart WHERE id = ?", [
      req.params.id,
    ]);
    if (result.changes === 0) {
      return res.status(404).json({ error: "Cart item not found" });
    }
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: "Delete operation failed", details: err.message });
  }
});

app.get("/api/cart", async (req, res) => {
  try {
    const rows = await dbAsync.all(
      `SELECT c.id, c.productId, c.qty, p.name, p.price 
       FROM cart c 
       JOIN products p ON p.id = c.productId`
    );

    const items = rows.map((r) => ({
      id: r.id,
      productId: r.productId,
      name: r.name,
      price: r.price,
      qty: r.qty,
      lineTotal: +(r.price * r.qty).toFixed(2),
    }));

    const total = +items.reduce((s, it) => s + it.lineTotal, 0).toFixed(2);
    res.json({ items, total });
  } catch (err) {
    res.status(500).json({ error: "Cart retrieval failed", details: err.message });
  }
});

app.post("/api/checkout", validateCheckout, async (req, res) => {
  const { name, email } = req.body;

  try {
    const rows = await dbAsync.all(
      `SELECT c.id, c.productId, c.qty, p.name, p.price 
       FROM cart c 
       JOIN products p ON p.id = c.productId`
    );

    if (rows.length === 0) {
      return res.status(400).json({ error: "Cart is empty" });
    }

    const items = rows.map((r) => ({
      productId: r.productId,
      name: r.name,
      price: r.price,
      qty: r.qty,
      lineTotal: +(r.price * r.qty).toFixed(2),
    }));

    const total = +items.reduce((s, it) => s + it.lineTotal, 0).toFixed(2);
    const receiptId = uuidv4();
    const createdAt = new Date().toISOString();

    await dbAsync.run(
      `INSERT INTO receipts (id, name, email, total, createdAt, items) 
       VALUES (?,?,?,?,?,?)`,
      [receiptId, name, email, total, createdAt, JSON.stringify(items)]
    );

    await dbAsync.run("DELETE FROM cart");

    res.json({
      receipt: { id: receiptId, name, email, items, total, createdAt },
    });
  } catch (err) {
    res.status(500).json({ error: "Checkout failed", details: err.message });
  }
});

app.get("/api/receipts", async (req, res) => {
  try {
    const rows = await dbAsync.all(
      `SELECT id, name, email, total, createdAt, items 
       FROM receipts 
       ORDER BY createdAt DESC`
    );

    const receipts = rows.map((r) => ({
      id: r.id,
      name: r.name,
      email: r.email,
      total: r.total,
      createdAt: r.createdAt,
      items: JSON.parse(r.items),
    }));

    res.json(receipts);
  } catch (err) {
    res.status(500).json({ error: "Receipt retrieval failed", details: err.message });
  }
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: "Something broke!", details: err.message });
});


process.on("SIGINT", () => {
  db.close(() => {
    console.log("Database connection closed");
    process.exit(0);
  });
});

app.listen(PORT, () => console.log(`Backend listening on ${PORT}`));