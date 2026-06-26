# Poções & Soluções

Site de vendas da loja mágica de Annabelle Merigold — **SCC0219 · Atividade Prática 2**.

## Estrutura

```
ativ2Web/
├── backend/
│   ├── app.js          # Web Service Node.js (Express + Sequelize + SQLite)
│   └── package.json
└── public/
    ├── index.html      # Página da loja (comprador)
    ├── admin.html      # Painel de administração
    ├── css/
    │   └── style.css
    ├── js/
    │   ├── loja.js     # AJAX — lista poções na loja
    │   └── admin.js    # AJAX — listar, cadastrar e remover
    └── imgs/           # Imagens estáticas
```

## Tecnologias

- **Backend:** Node.js · Express · Sequelize · SQLite (via `sqlite3`)
- **Frontend:** HTML5 · CSS3 · JavaScript (Fetch API / AJAX) — sem frameworks

## Pré-requisitos

- Node.js 18+
- npm

## Instalação e execução

### 1. Backend

```bash
cd backend
npm install
npm start
```

O servidor sobe em **http://localhost:3000**.

### 2. Frontend

O Express já serve os arquivos estáticos da pasta `public/`. Acesse:

**http://localhost:3000** — Loja  
**http://localhost:3000/admin.html** — Painel de administração

## Endpoints da API

| Método | Rota          | Descrição               |
|--------|---------------|-------------------------|
| GET    | `/pocoes`     | Lista todas as poções   |
| GET    | `/pocoes/:id` | Retorna uma poção       |
| POST   | `/pocoes`     | Cadastra nova poção     |
| DELETE | `/pocoes/:id` | Remove uma poção        |

### Body — POST `/pocoes`

```json
{
  "nome": "Poção da Sorte",
  "descricao": "Aumenta sua sorte por 1 hora.",
  "imagem": "https://exemplo.com/imagem.jpg",
  "preco": 250
}
```

## Observações

- O banco SQLite roda em memória (`:memory:`); os dados são perdidos ao reiniciar o servidor (comportamento esperado pelo enunciado).
- O banco é populado automaticamente com as 6 poções de exemplo ao iniciar.

## Estudante

Matheus Vieira Fernandes
