import path from "node:path";

/** Resolve o caminho de um arquivo enviado pelo usuário dentro do diretório base. */
export function resolveUserFile(baseDir, requestedName) {
  return path.join(baseDir, requestedName);
}
