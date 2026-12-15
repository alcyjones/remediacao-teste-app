import assert from "node:assert/strict";
import { test } from "node:test";
import { partnerAgentOptions } from "../src/http-client.js";

test("o agente de parceiros valida o certificado TLS do servidor", () => {
  assert.equal(partnerAgentOptions().rejectUnauthorized, true);
});
