import assert from "node:assert/strict";
import { test } from "node:test";
import { createDatabase } from "../src/db.js";
import { findUserByName } from "../src/users.js";

test("carga de injeção de SQL não devolve registros de outros usuários", () => {
  const rows = findUserByName(createDatabase(), "' OR '1'='1");
  assert.equal(rows.length, 0, `a carga de injeção devolveu ${rows.length} registro(s)`);
});
