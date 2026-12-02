# API de Produtos e Fornecedores

API REST com Node.js (ES Modules), Express e MySQL (`mysql2/promise`).
Camadas: Model, Repository, Controller e Routes.

## Como executar
1. `npm install`
2. Execute `database/script.sql` no MySQL.
3. Copie `.env.example` para `.env` e preencha as credenciais.
4. `npm start`

## Rotas (12)
| Método | Rota | Ação |
|---|---|---|
| POST | /fornecedor | Cadastrar fornecedor |
| GET | /fornecedor | Listar fornecedores |
| GET | /fornecedor/:id | Buscar fornecedor |
| PATCH | /fornecedor/:id | Atualizar campos enviados (nome, cnpj, id_fornecedor) |
| DELETE | /fornecedor/:id | Excluir (produtos ficam com vínculo NULL) |
| POST | /produto | Cadastrar produto sem fornecedor |
| GET | /produto | Listar produtos |
| GET | /produto/:id | Buscar produto com dados do fornecedor |
| PATCH | /produto/:id | Atualizar descricao, preco, peso |
| DELETE | /produto/:id | Excluir produto |
| PATCH | /produto/:idProduto/fornecedor/:idFornecedor | Vincular ou substituir o fornecedor principal |
| PATCH | /produto/:idProduto/remover-fornecedor | Definir a FK como NULL |

## Códigos HTTP
200 consulta/atualização/exclusão/vínculo · 201 cadastro · 400 dados ou IDs inválidos (inclui CNPJ duplicado) · 404 não encontrado · 500 erro inesperado.

## Testes
Prints em `docs/testes/` (cadastro/consulta, vínculo, remoção de vínculo, fornecedor inexistente, ID inexistente, dados inválidos).
