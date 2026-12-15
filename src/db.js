import { DatabaseSync } from "node:sqlite";

/** Banco em memória com alguns usuários de exemplo. */
export function createDatabase() {
  const db = new DatabaseSync(":memory:");
  db.exec(
    "CREATE TABLE users (id INTEGER PRIMARY KEY, name TEXT NOT NULL, email TEXT NOT NULL, role TEXT NOT NULL)",
  );
  const insert = db.prepare("INSERT INTO users (name, email, role) VALUES (?, ?, ?)");
  insert.run("alice", "alice@example.com", "admin");
  insert.run("bob", "bob@example.com", "user");
  insert.run("carol", "carol@example.com", "user");
  return db;
}
