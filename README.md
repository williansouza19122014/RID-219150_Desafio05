# Desafio 05 - Biblioteca Central Online

Aplicação construída com React (Vite) integrada a uma API Express. A interface consome os livros cadastrados (GET), permite criar, atualizar e remover itens através da API em Node.js.

## Rodando localmente

### Backend (API)
1. `cd backend`
2. `npm install`
3. `npm start` (expõe as rotas em `http://localhost:3000`)

### Front-end (Vite + React)
1. Volte para a raiz (`cd ..`)
2. `npm install`
3. `npm run dev`
4. O front espera o servidor em `http://localhost:3000`, mas você pode configurar `VITE_API_URL` para outra base (por exemplo quando fizer deploy).

## Rotas disponíveis
- `[GET] /livros` - lista todos os livros
- `[GET] /livros/:id` - retorna um livro específico
- `[POST] /livros` - cadastra um novo livro (body com `id`, `titulo`, `num_paginas`, `isbn`, `editora`)
- `[PUT] /livros/:id` - atualiza o livro informado
- `[DELETE] /livros/:id` - remove o livro informado

## Dados iniciais
O arquivo `backend/data/livros.json` já vem com alguns registros para facilitar testes. A API grava as alterações diretamente nesse JSON.

## Observações
- O front já está integrado com a API por meio do `LivrosService` (usa `axios`).
- Os formulários passaram a usar `onSubmit` para evitar recarregamentos inesperados e exibem mensagens com `alert` baseadas na resposta da API.
