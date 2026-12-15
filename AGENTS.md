# clone-tabnews-ia

Clone do [TabNews](https://www.tabnews.com.br) feito para o [curso.dev](https://curso.dev), construído com ajuda de agentes de IA.

O TabNews é uma comunidade brasileira de conteúdo sobre programação e tecnologia, parecida com o Hacker News: as pessoas publicam textos e comentam. O curso.dev ensina a montar esse projeto do zero, um passo de cada vez.

## Stack e estrutura

- Next.js com **App Router**: as rotas ficam em `app/`, e `app/layout.js` é o layout raiz.
- JavaScript (sem TypeScript) e React.
- Estilos globais em `app/globals.css`, importado no `app/layout.js`.

## Convenções

- Prefira a solução mais simples, com o mínimo de código necessário, seguindo as convenções atuais do Next.js.
- Componentes declarados com `export default function`.
- Código com 2 espaços de indentação, aspas duplas e ponto e vírgula.
- Dependências com versão exata no `package.json` (`npm install --save-exact`).
- Textos da interface, documentação e mensagens de commit em português do Brasil.
- Toda rota precisa de um teste E2E em `tests/`, que acessa o servidor e o banco de verdade, sem mocks. Rotas de API ficam em `app/api/v1/` e seus testes no caminho equivalente (ex.: `tests/api/v1/status/get.test.js`).

## Banco de dados

- Postgres 19.0 rodando no Docker (`infra/compose.yaml`), com as credenciais em `.env.development` (fora do git).
- O acesso ao banco passa pelo `infra/database.js`.
- `npm test` precisa do banco no ar: rode `npm run services:up` antes. No CI, o workflow de testes sobe um Postgres como service container.

## Comandos

- `npm run dev`: servidor de desenvolvimento em http://localhost:3000
- `npm run build`: build de produção
- `npm run start`: roda o build de produção
- `npm run lint`: verifica o código com o ESLint
- `npm run format`: formata os arquivos com o Prettier
- `npm run format:check`: verifica se os arquivos estão formatados
- `npm run services:up`: sobe o Postgres 19.0 local no Docker (`infra/compose.yaml`, credenciais em `.env.development`)
- `npm run services:stop`: para o container do Postgres
- `npm run services:down`: remove o container do Postgres (os dados se perdem)
- `npm test`: faz o build e roda os testes do Vitest (em `tests/`) contra o servidor de produção na porta 3001

## Hook de pre-commit

O Husky roda o lint-staged antes de cada commit. Ele verifica só os arquivos em stage: o ESLint (sem aceitar avisos) e o `prettier --check`. Se algo falhar, o commit é bloqueado; rode `npm run format` ou corrija o lint e tente de novo.
