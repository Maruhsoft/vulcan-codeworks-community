// Author: Vulcan CodeWorks
// This module owns the database connection and table setup. Repositories
// receive this connection; controllers and services never import SQLite.
import Database from "better-sqlite3";
import { mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { env } from "./env.js";

const databasePath = resolve(env.databaseFile);
mkdirSync(dirname(databasePath), { recursive: true });

export const database = new Database(databasePath);
database.pragma("journal_mode = WAL");
database.pragma("foreign_keys = ON");

// A small schema keeps this teaching project easy to run without a separate
// database server. In a larger application, use versioned migrations.
database.exec(`
  CREATE TABLE IF NOT EXISTS waitlist_entries (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT NOT NULL UNIQUE COLLATE NOCASE,
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
  );
`);
