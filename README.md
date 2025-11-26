Biblioteca Web – API REST (CRUD de Livros)

API desenvolvida em TypeScript, utilizando Node.js, Express e TypeORM, para gerenciar livros de uma biblioteca.
Este projeto foi desenvolvido conforme as instruções do exercício individual da disciplina.

🚀 Tecnologias Utilizadas

Node.js

TypeScript

Express

TypeORM

SQLite (banco local simples)

ts-node-dev

📁 Estrutura do Projeto
src/
├─ controller/
│   └─ LivroController.ts
├─ entity/
│   └─ Livro.ts
├─ repository/
│   └─ LivroRepository.ts
├─ data-source.ts
└─ index.ts

📖 Entidade: Livro

A API trabalha com a entidade Livro, contendo os seguintes atributos:

Campo	Tipo	Obrigatório	Descrição
id	number	Sim	Identificador único
titulo	string	Sim	Título do livro
autor	string	Sim	Nome do autor
isbn	string	Sim	Código ISBN (único)
anoPublicacao	number	Não	Ano de publicação
disponivel	boolean	Não (default: true)	Indica se o livro está disponível
🔗 Endpoints da API
📌 Base URL
http://localhost:3000/api/livros

➕ Criar um livro

POST /api/livros

Body JSON exemplo:

{
  "titulo": "Java para Iniciantes",
  "autor": "Fulano de Tal",
  "isbn": "123456789",
  "anoPublicacao": 2020,
  "disponivel": true
}

📚 Listar todos os livros

GET /api/livros

🔍 Buscar livro por ID

GET /api/livros/:id

✏️ Atualizar livro

PUT / PATCH /api/livros/:id

🗑️ Excluir livro

DELETE /api/livros/:id

Retorna 204 No Content.

▶️ Como Rodar o Projeto
1️⃣ Instalar dependências
npm install

2️⃣ Executar em modo desenvolvimento
npm run dev

3️⃣ Servidor rodando!

A API ficará disponível em:

👉 http://localhost:3000

🗄️ Banco de Dados

Este projeto usa SQLite (arquivo local gerado automaticamente):

biblioteca.sqlite


Ideal para atividades acadêmicas por ser simples e não exigir instalação.

🧪 Testes rápidos via CURL (opcional)
Criar livro
curl -X POST http://localhost:3000/api/livros \
-H "Content-Type: application/json" \
-d "{\"titulo\":\"Livro Teste\",\"autor\":\"Autor X\",\"isbn\":\"888999777\"}"

Listar todos
curl http://localhost:3000/api/livros

👩‍💻 Autora

Maria Eduarda Araújo (Madu)
Projeto desenvolvido para fins acadêmicos.
