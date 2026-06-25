const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'Mohammed@2003', // لو عندك باسورد اكتبه هنا
  database: 'gymsystem' // هننشئها كمان شوية
});

db.connect((err) => {
  if (err) {
    console.log('❌ Error connecting to DB:', err);
  } else {
    console.log('✅ Connected to MySQL Database');
  }
});

// مثال على API للمنتجات
app.get('/products', (req, res) => {
  db.query('SELECT * FROM products', (err, result) => {
    if (err) {
      res.status(500).send('Database error');
    } else {
      res.json(result);
    }
  });
});
app.get('/locations', (req, res) => {
  db.query('SELECT * FROM locations', (err, result) => {
    if (err) {
      res.status(500).send('Database error');
    } else {
      res.json(result);
    }
  });
});
app.post('/login', (req, res) => {
  const { email, password } = req.body;
  db.query('SELECT * FROM users WHERE email = ? AND password = ?', [email, password], (err, result) => {
    if (err) {
      res.status(500).send('Database error');
    } else {
      if (result.length > 0) {
        res.json({ success: true });
      } else {
        res.json({ success: false });
      }
    }
  });
});
app.post('/add-to-cart', (req, res) => {
  console.log('Add to cart request:', req.body);
  const { product_id, user_id, quantity } = req.body;
  if (!user_id) {
    return res.status(400).json({ success: false, message: 'User ID is required' });
  }
  const query = 'INSERT INTO user_product (user_id, product_id, quantity, purchase_date) VALUES (?, ?, ?, NOW())';
  db.query(query, [user_id, product_id, quantity || 1], (err, result) => {
    if (err) {
      console.error('Error adding to cart:', err);
      res.status(500).json({ success: false, message: 'Error adding to cart: ' + (err.message || 'Unknown error') });
    } else {
      res.json({ success: true, message: 'Added to cart successfully' });
    }
  });
});

app.get('/user-cart/:user_id', (req, res) => {
  const user_id = req.params.user_id;
  console.log(`Fetching cart for user_id: ${user_id}`);
  const query = `
    SELECT up.*, p.name, p.price, p.image_location, p.type
    FROM user_product up
    JOIN products p ON up.product_id = p.id
    WHERE up.user_id = ?
  `;
  db.query(query, [user_id], (err, result) => {
    if (err) {
      console.error('Error fetching cart:', err);
      res.status(500).json({ success: false, message: 'Error fetching cart: ' + (err.message || 'Unknown error') });
    } else {
      res.json(result);
    }
  });
});

app.delete('/clear-cart/:user_id', (req, res) => {
  const user_id = req.params.user_id;
  console.log(`Clearing cart for user_id: ${user_id}`);
  const query = 'DELETE FROM user_product WHERE user_id = ?';
  db.query(query, [user_id], (err, result) => {
    if (err) {
      console.error('Error clearing cart:', err);
      res.status(500).json({ success: false, message: 'Error clearing cart: ' + (err.message || 'Unknown error') });
    } else {
      console.log(`Cleared ${result.affectedRows} items from cart for user_id: ${user_id}`);
      res.json({ success: true, message: 'Cart cleared successfully' });
    }
  });
});

app.delete('/remove-from-cart/:user_id/:product_id', (req, res) => {
  const { user_id, product_id } = req.params;
  console.log(`Removing item from cart: user_id=${user_id}, product_id=${product_id}`);
  const query = 'DELETE FROM user_product WHERE user_id = ? AND product_id = ? LIMIT 1';
  db.query(query, [user_id, product_id], (err, result) => {
    if (err) {
      console.error('Error removing item from cart:', err);
      res.status(500).json({ success: false, message: 'Error removing item: ' + (err.message || 'Unknown error') });
    } else {
      console.log(`Removed ${result.affectedRows} items from cart for user_id: ${user_id}, product_id: ${product_id}`);
      res.json({ success: true, message: 'Item removed from cart' });
    }
  });
});

app.put('/update-cart-quantity/:user_id/:product_id', (req, res) => {
  const { user_id, product_id } = req.params;
  const { quantity } = req.body;
  console.log(`Updating quantity: user_id=${user_id}, product_id=${product_id}, quantity=${quantity}`);
  const query = 'UPDATE user_product SET quantity = ? WHERE user_id = ? AND product_id = ?';
  db.query(query, [user_id, product_id, quantity], (err, result) => {
    if (err) {
      console.error('Error updating quantity:', err);
      res.status(500).json({ success: false, message: 'Error updating quantity: ' + (err.message || 'Unknown error') });
    } else {
      console.log(`Updated quantity for user_id: ${user_id}, product_id: ${product_id}, new quantity: ${quantity}`);
      res.json({ success: true, message: 'Quantity updated successfully' });
    }
  });
});

app.post('/checkout/:user_id', (req, res) => {
  const user_id = req.params.user_id;
  console.log(`Checkout initiated for user_id: ${user_id}`);
  try {
    db.query('SELECT * FROM user_product WHERE user_id = ?', [user_id], (err, result) => {
      if (err) {
        console.error('Database error during checkout:', err);
        return res.status(500).json({ success: false, message: 'Database error during checkout: ' + (err.message || 'Unknown error') });
      }
      if (result.length === 0) {
        return res.status(400).json({ success: false, message: 'Cart is empty' });
      }
      res.json({ success: true, message: 'Checkout successful (simplified)' });
    });
  } catch (error) {
    console.error('Unexpected error during checkout:', error);
    res.status(500).json({ success: false, message: 'Unexpected error during checkout: ' + (error.message || 'Unknown error') });
  }
});
app.listen(3000, () => {
  console.log('Server is running on port 3000');
});