/** Busca usuários pelo nome exato. */
export function findUserByName(db, name) {
  return db.prepare(`SELECT id, name, email, role FROM users WHERE name = '${name}'`).all();
}

/** Busca usuários pelo e-mail exato. */
export function findUserByEmail(db, email) {
  return db.prepare(`SELECT id, name, email, role FROM users WHERE email = '${email}'`).all();
}

/** Lista os usuários de um papel, em ordem alfabética. */
export function listUsersByRole(db, role) {
  return db.prepare("SELECT id, name FROM users WHERE role = ? ORDER BY name").all(role);
}
