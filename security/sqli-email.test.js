import assert from "node:assert/strict";
import { test } from "node:test";
import { createDatabase } from "../src/db.js";
import { findUserByEmail } from "../src/users.js";

test("carga de injeção de SQL no e-mail não devolve registros de outros usuários", () => {
  const rows = findUserByEmail(createDatabase(), "' OR '1'='1");
  assert.equal(rows.length, 0, `a carga de injeção devolveu ${rows.length} registro(s)`);
});
