import assert from "node:assert/strict";
import { test } from "node:test";
import { resolveUserFile } from "../src/files.js";

test("nome de arquivo com ../ não escapa do diretório base", () => {
  assert.throws(() => resolveUserFile("/srv/uploads", "../../etc/passwd"));
});

test("subida de diretório no meio do caminho também é barrada", () => {
  assert.throws(() => resolveUserFile("/srv/uploads", "fotos/../../../etc/shadow"));
});
