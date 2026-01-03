const express = require('express');
const cors = require('cors');
const { Pool } = require('pg');
const bcrypt = require('bcrypt');

const app = express();
app.use(cors());
app.use(express.json());

let pool;

// --------- Database Initialization ---------
async function initDb() {
  const dbConfig = {
    user: 'postgres',
    host: 'localhost',
    database: 'Travel',
    password: 'komal', // update if needed
    port: 5432,
  };

  // Try connecting to target DB; if missing, create it
  try {
    pool = new Pool(dbConfig);
    await pool.query('SELECT 1');
  } catch (err) {
    if (err.code === '3D000' || /does not exist/i.test(err.message)) {
      console.log('Database "Travel" does not exist — creating it...');
      const adminPool = new Pool({ ...dbConfig, database: 'postgres' });
      try {
        const exists = await adminPool.query(
          'SELECT 1 FROM pg_database WHERE datname = $1',
          [dbConfig.database]
        );
        if (exists.rowCount === 0) {
          await adminPool.query(`CREATE DATABASE "${dbConfig.database}"`);
          console.log(`Database "${dbConfig.database}" created)`);
        }
      } finally {
        await adminPool.end();
      }
      pool = new Pool(dbConfig);
      await pool.query('SELECT 1');
    } else {
      console.error('Postgres connection failed:', err.message);
      process.exit(1);
    }
  }

  pool.on('error', (err) => {
    console.error('Unexpected PG client error', err);
    process.exit(1);
  });

  // Ensure tables exist
  await pool.query(`
    CREATE TABLE IF NOT EXISTS users (
      id SERIAL PRIMARY KEY,
      username TEXT UNIQUE NOT NULL,
      email TEXT UNIQUE NOT NULL,
      password TEXT NOT NULL,
      created_at TIMESTAMP DEFAULT NOW()
    )`);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS favorites (
      id SERIAL PRIMARY KEY,
      username TEXT NOT NULL,
      destination_name TEXT NOT NULL,
      image_url TEXT,
      created_at TIMESTAMP DEFAULT NOW()
    )`);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS reviews (
      id SERIAL PRIMARY KEY,
      user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
      review TEXT NOT NULL,
      created_at TIMESTAMP DEFAULT NOW(),
      CONSTRAINT unique_review UNIQUE (user_id, review)
    )`);

  console.log('Database initialized and tables ensured');
}


// --------- Signup route ---------
app.post('/signup', async (req, res) => {
  const { username, email, password } = req.body;

  if (!username || !email || !password)
    return res.status(400).json({ error: 'Please fill all fields' });

  try {
    const existing = await pool.query(
      'SELECT * FROM users WHERE username=$1 OR email=$2',
      [username, email]
    );

    if (existing.rows.length > 0) {
      return res
        .status(400)
        .json({ error: 'Username or Email already exists' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const result = await pool.query(
      'INSERT INTO users (username, email, password) VALUES ($1, $2, $3) RETURNING id, username, email',
      [username, email, hashedPassword]
    );

    res.json({ message: 'Signup successful', user: result.rows[0] });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// --------- Login route ---------
app.post('/login', async (req, res) => {
  const { username, password } = req.body;

  if (!username || !password)
    return res
      .status(400)
      .json({ error: 'Please enter username and password' });

  try {
    const userRes = await pool.query('SELECT * FROM users WHERE username=$1', [
      username,
    ]);
    const user = userRes.rows[0];

    if (!user) return res.status(400).json({ error: 'Invalid credentials' });

    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(400).json({ error: 'Invalid credentials' });

    res.json({
      message: 'Login successful',
      user: { username: user.username, email: user.email },
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// --------- Favorites routes ---------
app.post('/api/favorites', async (req, res) => {
  const { username, destination_name, image_url } = req.body;
  try {
    const exists = await pool.query(
      'SELECT * FROM favorites WHERE username=$1 AND destination_name=$2',
      [username, destination_name]
    );

    if (exists.rows.length > 0) {
      return res.status(400).json({ error: 'Already in favorites' });
    }

    const result = await pool.query(
      'INSERT INTO favorites (username, destination_name, image_url) VALUES ($1, $2, $3) RETURNING *',
      [username, destination_name, image_url]
    );
    res.json({ favorite: result.rows[0] });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Database error' });
  }
});

app.get('/api/favorites/:username', async (req, res) => {
  const { username } = req.params;
  try {
    const result = await pool.query(
      'SELECT * FROM favorites WHERE username = $1 ORDER BY created_at DESC',
      [username]
    );
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Database error' });
  }
});

app.delete('/api/favorites/:username/:destination_name', async (req, res) => {
  const { username, destination_name } = req.params;
  try {
    await pool.query(
      'DELETE FROM favorites WHERE username=$1 AND destination_name=$2',
      [username, destination_name]
    );
    res.json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Database error' });
  }
});

// --------- Reviews routes ---------
app.get('/reviews', async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT r.id, u.username, r.review, r.created_at
       FROM reviews r
       JOIN users u ON r.user_id = u.id
       ORDER BY r.created_at DESC`
    );
    res.json(result.rows);
  } catch (err) {
    console.error("Error fetching reviews:", err.message);
    res.status(500).json({ error: 'Database error fetching reviews' });
  }
});

// Add a new review
app.post('/reviews', async (req, res) => {
  const { username, review } = req.body;

  // Validation
  if (!username || !review || !username.trim() || !review.trim()) {
    return res.status(400).json({ error: 'Username and review are required' });
  }

  if (review.length > 500) {
    return res.status(400).json({ error: 'Review too long (max 500 chars)' });
  }

  try {
    // Find user by username
    const userRes = await pool.query(
      'SELECT id FROM users WHERE username=$1',
      [username]
    );

    if (userRes.rows.length === 0) {
      return res.status(400).json({ error: 'User does not exist' });
    }

    const userId = userRes.rows[0].id;

    // Insert review (avoid duplicates with UNIQUE constraint)
    const result = await pool.query(
      'INSERT INTO reviews (user_id, review) VALUES ($1, $2) RETURNING id, review, created_at',
      [userId, review.trim()]
    );

    console.log('Added review:', result.rows[0]);

    res.json({
      message: 'Review added successfully',
      review: {
        id: result.rows[0].id,
        username,
        review: result.rows[0].review,
        created_at: result.rows[0].created_at,
      },
    });
  } catch (err) {
    if (err.code === '23505') {
      // Unique constraint violation
      return res.status(400).json({ error: 'You already posted this review' });
    }
    console.error("Error adding review:", err.message);
    res.status(500).json({ error: 'Database error adding review' });
  }
});

// Start server
(async () => {
  try {
    await initDb();
    app.listen(5000, () =>
      console.log('Server running on http://localhost:5000')
    );
  } catch (err) {
    console.error('Initialization failed:', err);
    process.exit(1);
  }
})();