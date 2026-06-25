import * as SQLite from "expo-sqlite";

let db;

export const initDB = async () => {
  db = await SQLite.openDatabaseAsync("uts.db");

  await db.execAsync(`
    CREATE TABLE IF NOT EXISTS orders (
      id TEXT PRIMARY KEY NOT NULL,
      customerName TEXT,
      service TEXT,
      weight REAL,
      total INTEGER,
      isDone INTEGER
    );
  `);

  console.log("Database berhasil dibuat");
};

export const getDB = () => db;