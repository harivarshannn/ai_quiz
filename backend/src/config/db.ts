import sqlite3 from 'sqlite3';
import { open } from 'sqlite';
import path from 'path';
import fs from 'fs';

let db: any;

const dbPath = path.join(process.cwd(), 'data', 'database.sqlite');
const dataDir = path.dirname(dbPath);
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

export const pool = {
  query: async (text: string, params: any[] = []) => {
    if (!db) {
      db = await open({
        filename: dbPath,
        driver: sqlite3.Database
      });
      await initSchema();
    }

    // Convert PostgreSQL $1, $2, ... to SQLite ? syntax
    const sql = text.replace(/\$(\d+)/g, '?');
    
    // SQLite doesn't support RETURNING in older versions or with the same syntax easily
    // We'll handle the common INSERT ... RETURNING case used in the controllers
    const isInsert = sql.trim().toUpperCase().startsWith('INSERT');
    const isUpdate = sql.trim().toUpperCase().startsWith('UPDATE');
    const isSelect = sql.trim().toUpperCase().startsWith('SELECT');

    if (isSelect) {
      const rows = await db.all(sql, params);
      return { rows };
    } else {
      const result = await db.run(sql, params);
      
      // If the query wanted RETURNING, we fetch the last inserted/updated row
      if (text.toUpperCase().includes('RETURNING')) {
        // Extract table name from INSERT INTO <table> ...
        const tableNameMatch = text.match(/INSERT\s+INTO\s+(\w+)/i) || text.match(/UPDATE\s+(\w+)/i);
        if (tableNameMatch) {
          const tableName = tableNameMatch[1];
          const lastId = result.lastID;
          // Note: This logic assumes ID is the primary key and we want the most recent change
          // For register, it works well.
          const rows = await db.all(`SELECT * FROM ${tableName} WHERE id = ?`, [lastId]);
          return { rows };
        }
      }
      return { rows: [] };
    }
  }
};

async function initSchema() {
  await db.exec(`
    CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        email TEXT UNIQUE NOT NULL,
        password_hash TEXT NOT NULL,
        current_level TEXT DEFAULT 'Easy',
        easy_score INTEGER DEFAULT 0,
        medium_score INTEGER DEFAULT 0,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS questions (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        domain TEXT NOT NULL,
        difficulty TEXT NOT NULL,
        question TEXT NOT NULL,
        options TEXT NOT NULL,
        answer TEXT NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS user_questions (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        user_id INTEGER,
        question_id INTEGER,
        attempted BOOLEAN DEFAULT 1,
        correct BOOLEAN NOT NULL,
        UNIQUE(user_id, question_id),
        FOREIGN KEY(user_id) REFERENCES users(id) ON DELETE CASCADE,
        FOREIGN KEY(question_id) REFERENCES questions(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS quiz_results (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        user_id INTEGER,
        domain TEXT NOT NULL,
        level TEXT NOT NULL,
        score INTEGER NOT NULL,
        completed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY(user_id) REFERENCES users(id) ON DELETE CASCADE
    );
  `);
  
  console.log('SQLite Schema initialized successfully.');
}
