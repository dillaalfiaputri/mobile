import * as SQLite from "expo-sqlite";

let db;

export const initDB = async () => {
  db = await SQLite.openDatabaseAsync("uts.db");

  await db.execAsync(`
    DROP TABLE IF EXISTS orders;
    CREATE TABLE orders (
      id TEXT PRIMARY KEY NOT NULL,
      customerName TEXT,
      phone TEXT,
      serviceId TEXT,
      serviceName TEXT,
      weight REAL,
      totalPrice INTEGER,
      receivedDate TEXT,
      receivedAt INTEGER,
      estimatedDate TEXT,
      estimatedAt INTEGER,
      createdAt INTEGER,
      isDone INTEGER,
      completedAt INTEGER
    );
  `);

  console.log("Database berhasil dibuat");
};

export const getDB = () => db;