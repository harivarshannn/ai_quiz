const sqlite3 = require('sqlite3').verbose();
const bcrypt = require('bcryptjs');
const path = require('path');

async function seedAdmin() {
  const dbPath = path.join(__dirname, 'backend', 'data', 'database.sqlite');
  const db = new sqlite3.Database(dbPath);

  const name = 'Administrator';
  const email = 'admin@admin.com';
  const password = 'admin123';
  const salt = await bcrypt.genSalt(10);
  const hash = await bcrypt.hash(password, salt);

  db.run(`INSERT OR IGNORE INTO users (name, email, password_hash, current_level) VALUES (?, ?, ?, ?)`, 
    [name, email, hash, 'Medium'], 
    (err) => {
      if (err) {
        console.error('Error seeding admin:', err);
      } else {
        console.log('Admin user seeded: admin@admin.com / admin123');
      }
      db.close();
    }
  );
}

seedAdmin();
