# remediacao-teste-app

Aplicação de exemplo **vulnerável de propósito**, usada para testar uma ferramenta de remediação automática de vulnerabilidades. Não use este código em produção.

| Arquivo | Falha |
|---|---|
| `src/users.js` | Consulta SQL montada com texto vindo de fora (SQL injection) |
| `src/http-client.js` | Validação do certificado TLS desativada |
| `src/files.js` | Caminho montado sem conferir o diretório base (path traversal) |

`security/` tem os testes que demonstram cada falha: eles falham no código original e passam depois da correção. `test/` tem os testes de regressão.

```bash
node --test test/*.test.js        # regressão
node --test security/*.test.js    # demonstração das falhas
```

Os pull requests abertos neste repositório são gerados pela ferramenta e existem só para validação: cada um traz a saída do teste antes e depois do patch.

O PR 9 serve para validar a reverificação: depois que ele foi aberto, esta nota entrou na `main` para a base andar, e a execução seguinte da ferramenta conferiu a correção de novo sobre a base nova.
