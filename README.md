# Academia de Automação: Playwright + playwright-bdd

Automação de testes (Interface e API) do módulo **Banco QA** da plataforma [Testa aí QA](https://vercel.app) com Playwright e `playwright-bdd`.

## Como rodar

1. Instale as dependências: `npm install`
2. Instale o navegador: `npx playwright install chromium`
3. Copie o `.env.example` para `.env` e preencha `USUARIO_EMAIL` e `USUARIO_SENHA` com um usuário já cadastrado manualmente na aba **Cadastro** do site
4. Rode os testes do desafio: `npm test -- --grep "@desafio"`
5. Veja o relatório: `npm run report`

Para rodar todos os testes: `npm test`
Para ver o navegador abrindo: `npm run test:headed`
