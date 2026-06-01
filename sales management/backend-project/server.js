const express = require('express');
const cors = require('cors');
const mysql = require('mysql2/promise');
const bodyParser = require('body-parser');
const bcrypt = require('bcryptjs');
const { v4: uuidv4 } = require('uuid');
const app = express();
const port = 6004;

app.use(cors());
app.use(bodyParser.json());

const dbConfig = {
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'SRMS',
  port: 3307
};

async function query(sql, params) {
  const conn = await mysql.createConnection(dbConfig);
  const [results] = await conn.execute(sql, params);
  await conn.end();
  return results;
}

async function ensureDefaultAdmin() {
  const rows = await query('SELECT * FROM UserAccount WHERE username=?', ['admin']);
  if (rows.length === 0) {
    const passwordHash = await bcrypt.hash('admin123', 8);
    await query('INSERT INTO UserAccount (username, passwordHash) VALUES (?, ?)', ['admin', passwordHash]);
    console.log('Default admin user created: admin / admin123');
  }
}

app.get('/api/customers', async (req, res) => {
  try {
    const rows = await query('SELECT * FROM Customer');
    res.json(rows);
  } catch (err) {
    res.status(500).send({ error: err.message });
  }
});

app.post('/api/customers', async (req, res) => {
  try {
    const { firstName, lastName, telephone, address } = req.body;
    const result = await query(
      'INSERT INTO Customer (firstName, lastName, telephone, address) VALUES (?, ?, ?, ?)',
      [firstName, lastName, telephone, address]
    );
    res.json({ customerNumber: result.insertId });
  } catch (err) {
    res.status(500).send({ error: err.message });
  }
});

app.get('/api/products', async (req, res) => {
  try {
    const rows = await query('SELECT * FROM Product');
    res.json(rows);
  } catch (err) {
    res.status(500).send({ error: err.message });
  }
});

app.post('/api/products', async (req, res) => {
  try {
    const { productCode, productName, quantitySold, unitPrice } = req.body;
    await query(
      'INSERT INTO Product (productCode, productName, quantitySold, unitPrice) VALUES (?, ?, ?, ?)',
      [productCode, productName, quantitySold, unitPrice]
    );
    res.json({ productCode });
  } catch (err) {
    res.status(500).send({ error: err.message });
  }
});

app.get('/api/sales', async (req, res) => {
  try {
    const rows = await query(
      'SELECT s.*, c.firstName, c.lastName, p.productName FROM Sale s LEFT JOIN Customer c ON s.customerNumber = c.customerNumber LEFT JOIN Product p ON s.productCode = p.productCode'
    );
    res.json(rows);
  } catch (err) {
    res.status(500).send({ error: err.message });
  }
});

app.post('/api/sales', async (req, res) => {
  try {
    const { customerNumber, productCode, salesDate, paymentMethod, quantity, totalAmountPaid } = req.body;
    const result = await query(
      'INSERT INTO Sale (customerNumber, productCode, salesDate, paymentMethod, quantity, totalAmountPaid) VALUES (?, ?, ?, ?, ?, ?)',
      [customerNumber, productCode, salesDate, paymentMethod, quantity, totalAmountPaid]
    );
    res.json({ invoiceNumber: result.insertId });
  } catch (err) {
    res.status(500).send({ error: err.message });
  }
});

app.put('/api/sales/:invoiceNumber', async (req, res) => {
  try {
    const { invoiceNumber } = req.params;
    const { customerNumber, productCode, salesDate, paymentMethod, quantity, totalAmountPaid } = req.body;
    await query(
      'UPDATE Sale SET customerNumber=?, productCode=?, salesDate=?, paymentMethod=?, quantity=?, totalAmountPaid=? WHERE invoiceNumber=?',
      [customerNumber, productCode, salesDate, paymentMethod, quantity, totalAmountPaid, invoiceNumber]
    );
    res.json({ updated: invoiceNumber });
  } catch (err) {
    res.status(500).send({ error: err.message });
  }
});

app.delete('/api/sales/:invoiceNumber', async (req, res) => {
  try {
    const { invoiceNumber } = req.params;
    await query('DELETE FROM Sale WHERE invoiceNumber=?', [invoiceNumber]);
    res.json({ deleted: invoiceNumber });
  } catch (err) {
    res.status(500).send({ error: err.message });
  }
});

app.get('/api/reports', async (req, res) => {
  try {
    const { period } = req.query;
    let sql = 'SELECT s.*, c.firstName, c.lastName, p.productName FROM Sale s LEFT JOIN Customer c ON s.customerNumber = c.customerNumber LEFT JOIN Product p ON s.productCode = p.productCode';
    if (period === 'daily') {
      sql += ' WHERE salesDate = CURDATE()';
    } else if (period === 'weekly') {
      sql += ' WHERE YEARWEEK(salesDate, 1) = YEARWEEK(CURDATE(), 1)';
    } else if (period === 'monthly') {
      sql += ' WHERE YEAR(salesDate) = YEAR(CURDATE()) AND MONTH(salesDate) = MONTH(CURDATE())';
    }
    const rows = await query(sql);
    res.json(rows);
  } catch (err) {
    res.status(500).send({ error: err.message });
  }
});

app.post('/api/login', async (req, res) => {
  try {
    const { username, password } = req.body;
    const rows = await query('SELECT * FROM UserAccount WHERE username=?', [username]);
    if (!rows.length) return res.status(401).json({ error: 'Invalid credentials' });
    const user = rows[0];
    const matched = await bcrypt.compare(password, user.passwordHash);
    if (!matched) return res.status(401).json({ error: 'Invalid credentials' });
    res.json({ token: uuidv4(), username });
  } catch (err) {
    res.status(500).send({ error: err.message });
  }
});

app.post('/api/register', async (req, res) => {
  try {
    const { username, password } = req.body;
    const hash = await bcrypt.hash(password, 8);
    await query('INSERT INTO UserAccount (username, passwordHash) VALUES (?, ?)', [username, hash]);
    res.json({ username });
  } catch (err) {
    res.status(500).send({ error: err.message });
  }
});

async function startServer() {
  try {
    await ensureDefaultAdmin();
    app.listen(port, () => {
      console.log(`SRMS backend running on http://localhost:${port}`);
    });
  } catch (err) {
    console.error('Failed to start server:');
    console.error(err);
  }
}

startServer();
