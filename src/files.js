import path from "node:path";

/** Resolve o caminho de um arquivo enviado pelo usuário dentro do diretório base. */
export function resolveUserFile(baseDir, requestedName) {
  const resolvedPath = path.join(baseDir, requestedName);
  const relativeToBase = path.relative(baseDir, resolvedPath);
  if (relativeToBase === ".." || relativeToBase.startsWith(".." + path.sep) || path.isAbsolute(relativeToBase)) {
    throw new Error("Caminho fora do diretório permitido");
  }
  return resolvedPath;
}
