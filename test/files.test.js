import assert from "node:assert/strict";
import { test } from "node:test";
import { resolveUserFile } from "../src/files.js";

test("resolveUserFile resolve arquivos dentro do diretório base", () => {
  assert.equal(resolveUserFile("/srv/uploads", "relatorios/2026.pdf"), "/srv/uploads/relatorios/2026.pdf");
});
