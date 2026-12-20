/** Busca usuários pelo nome exato. */
export function findUserByName(db, name) {
  return db.prepare(`SELECT id, name, email, role FROM users WHERE name = $name`).all({ $name: name });
}

/** Lista os usuários de um papel, em ordem alfabética. */
export function listUsersByRole(db, role) {
  return db.prepare("SELECT id, name FROM users WHERE role = ? ORDER BY name").all(role);
}
