import assert from "node:assert/strict";
import https from "node:https";
import { test } from "node:test";
import { createPartnerAgent, partnerAgentOptions } from "../src/http-client.js";

test("o agente de parceiros mantém conexões e tem timeout", () => {
  const options = partnerAgentOptions();
  assert.equal(options.keepAlive, true);
  assert.equal(options.timeout, 5000);
});

test("createPartnerAgent devolve um https.Agent", () => {
  const agent = createPartnerAgent();
  assert.ok(agent instanceof https.Agent);
  agent.destroy();
});
