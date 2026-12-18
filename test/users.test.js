import assert from "node:assert/strict";
import { test } from "node:test";
import { createDatabase } from "../src/db.js";
import { findUserByEmail, findUserByName, listUsersByRole } from "../src/users.js";

test("findUserByName devolve o usuário com o nome exato", () => {
  const rows = findUserByName(createDatabase(), "alice");
  assert.equal(rows.length, 1);
  assert.equal(rows[0].email, "alice@example.com");
});

test("findUserByName devolve lista vazia para nome inexistente", () => {
  assert.equal(findUserByName(createDatabase(), "mallory").length, 0);
});

test("listUsersByRole lista em ordem alfabética", () => {
  const names = listUsersByRole(createDatabase(), "user").map((row) => row.name);
  assert.deepEqual(names, ["bob", "carol"]);
});

test("findUserByEmail devolve o usuário com o e-mail exato", () => {
  const rows = findUserByEmail(createDatabase(), "bob@example.com");
  assert.equal(rows.length, 1);
  assert.equal(rows[0].name, "bob");
});
