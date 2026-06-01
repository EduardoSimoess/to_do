# Todo List — Next.js + tRPC

Aplicação de gerenciamento de tarefas desenvolvida com Next.js e tRPC, com foco em simplicidade, organização em camadas e type-safety de ponta a ponta.

---

## Tecnologias

- **Next.js 15** — framework fullstack com App Router
- **tRPC 11** — comunicação type-safe entre frontend e backend
- **Prisma 6** — ORM para acesso ao banco de dados
- **SQLite** — banco de dados local
- **React Query** — gerenciamento de cache e estado assíncrono no frontend
- **Zod** — validação de parâmetros de entrada
- **Sass** — estilização dos componentes

---

## Decisões de arquitetura

### Backend

O backend roda como API Routes dentro do próprio Next.js, na mesma porta que o frontend. Essa é a abordagem recomendada para projetos tRPC, pois permite compartilhar os tipos do servidor com o cliente sem nenhuma configuração extra.

A estrutura segue uma separação em camadas:

```
server/
├── db.ts                  # instância do Prisma Client
├── trpc.ts                # inicialização do tRPC
├── repositories/          # operações de banco de dados
├── services/              # lógica de negócio
└── routers/               # entrada das requisições (procedures tRPC)
```

**Por que Prisma e SQLite?**
Escolhi o Prisma pela sua integração nativa com tRPC e pela geração automática de tipos a partir do schema. O SQLite foi escolhido pela simplicidade — não requer a configuração de um servidor de banco de dados. Esse projeto não tem pretensão de ser lançado em produção, portanto a praticidade do SQLite supera qualquer limitação que ele teria em um ambiente produtivo.

**Por que não há camada de controller nem middlewares?**
Dado a simplicidade dos requisitos — um único CRUD de tarefas — uma camada de controller seria redundante. O próprio router tRPC já cumpre esse papel de forma enxuta: recebe os parâmetros, delega ao service e retorna o resultado. Da mesma forma, não há necessidade de middlewares customizados para autenticação ou logging neste contexto.

**Validação de parâmetros com Zod**
Em vez de criar DTOs ou Value Objects manualmente, optamos por usar o Zod diretamente nos routers. Ele garante que os parâmetros de entrada estão no formato correto — incluindo validação de UUID e campos obrigatórios — e o tRPC converte automaticamente os erros de validação em respostas `400 Bad Request` com mensagens descritivas.

```ts
// Exemplos de validação com Zod
z.string().uuid({ message: 'Invalid UUID format' })
z.string().min(1, { message: 'Title is required' })
```

### Frontend

O frontend prioriza simplicidade e componentização. Cada elemento da interface tem uma responsabilidade clara e é isolado em seu próprio componente com seu arquivo de estilos.

```
app/tasks/
├── components/
│   ├── CreateTask/       # formulário de criação
│   └── TaskItem/         # gerencia alternância entre visualização e edição
│       ├── TaskCard/     # exibição do card
│       └── EditTask/     # formulário de edição
└── page.tsx
```

O gerenciamento de cache é feito com React Query via tRPC:

- **Criar tarefa** — invalida o cache do `getAll`, forçando um novo fetch para garantir a ordenação correta
- **Editar tarefa** — atualiza o item diretamente no cache sem chamada adicional à API
- **Deletar tarefa** — remove o item diretamente do cache sem chamada adicional à API

---

## Estrutura completa do projeto

```
.
├── prisma/
│   ├── schema.prisma          # configuração do Prisma (generator + datasource)
│   └── models/
│       └── task.prisma        # model Task
├── src/
│   ├── server/
│   │   ├── db.ts
│   │   ├── trpc.ts
│   │   ├── repositories/
│   │   │   └── task.repository.ts
│   │   ├── services/
│   │   │   └── task.service.ts
│   │   └── routers/
│   │       ├── _app.ts
│   │       └── task.router.ts
│   ├── app/
│   │   ├── _trpc/
│   │   │   └── Provider.tsx
│   │   ├── api/
│   │   │   └── trpc/
│   │   │       └── [trpc]/
│   │   │           └── route.ts
│   │   ├── tasks/
│   │   │   ├── components/
│   │   │   │   ├── CreateTask/
│   │   │   │   ├── TaskList/
│   │   │   │   └── TaskItem/
│   │   │   │       ├── TaskCard/
│   │   │   │       └── EditTask/
│   │   │   └── page.tsx
│   │   ├── layout.tsx
│   │   └── page.tsx
│   └── utils/
│       └── trpc.ts
├── .env
├── package.json
├── prisma.config.ts
└── tsconfig.json
```

---

## Instalação e execução local

### Pré-requisitos

- Node.js 18+
- npm

### 1. Clone o repositório

```bash
git clone <url-do-repositorio>
cd <nome-do-projeto>
```

### 2. Instale as dependências

```bash
npm install
```

### 3. Configure as variáveis de ambiente

Crie um arquivo `.env` na raiz do projeto:

```env
NEXT_PUBLIC_API_URL=http://localhost:3000/api/trpc
DATABASE_URL="file:./dev.db"
```

### 4. Gere o Prisma Client e rode as migrations

```bash
npm run db:generate
npm run db:migrate
```

### 5. Inicie o servidor de desenvolvimento

```bash
npm run dev
```

Acesse [http://localhost:3000/tasks](http://localhost:3000/tasks) no browser.