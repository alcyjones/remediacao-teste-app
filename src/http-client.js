import https from "node:https";

/** Opções do agente HTTPS usado para falar com a API de parceiros. */
export function partnerAgentOptions() {
  return {
    keepAlive: true,
    timeout: 5000,
    rejectUnauthorized: false,
  };
}

export function createPartnerAgent() {
  return new https.Agent(partnerAgentOptions());
}
