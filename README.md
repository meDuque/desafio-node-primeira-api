# Desafio Node: Primeira API

Este projeto é uma API desenvolvida em Node.js como parte de um desafio de aprendizado. O objetivo é criar uma API simples para gerenciamento de cursos, utilizando TypeScript, Drizzle ORM e banco de dados relacional.

## Funcionalidades
- Criar curso
- Listar todos os cursos
- Buscar curso por ID

## Tecnologias Utilizadas
- Node.js
- TypeScript
- Drizzle ORM
- Docker (para banco de dados)

## Estrutura do Projeto
```
docker-compose.yml         # Configuração do banco de dados
server.ts                 # Arquivo principal do servidor
src/
  database/
    client.ts             # Conexão com o banco de dados
    schema.ts             # Definição dos esquemas das tabelas
  routes/
    create-course.ts      # Rota para criar curso
    get-course-by-id.ts   # Rota para buscar curso por ID
    get-courses.ts        # Rota para listar cursos
```

## Como executar
1. Clone o repositório:
   ```sh
   git clone https://github.com/meDuque/desafio-node-primeira-api.git
   ```
2. Instale as dependências:
   ```sh
   npm install
   ```
3. Inicie o banco de dados com Docker:
   ```sh
   docker-compose up -d
   ```
4. Execute as migrações (se necessário):
   ```sh
   npm run migrate
   ```
5. Inicie o servidor:
   ```sh
   npm run dev
   ```

## Testando a API
Você pode utilizar o arquivo `requisicoes.http` ou ferramentas como [Insomnia](https://insomnia.rest/) ou [Postman](https://www.postman.com/) para testar as rotas da API.

## Rotas

## Licença
Este projeto é apenas para fins de estudo.

## Diagrama de Fluxo Principal

```mermaid
flowchart TD
   A[Requisição HTTP] --> B{Rota}
   B -->|POST /courses| C[Validação dos dados]
   C --> D[Inserção no banco de dados]
   D --> E[Retorno: Curso criado]
   B -->|GET /courses| F[Consulta no banco de dados]
   F --> G[Retorno: Lista de cursos]
   B -->|GET /courses/:id| H[Consulta por ID]
   H --> I[Retorno: Curso específico]
```
