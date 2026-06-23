# Estrutura de Arquivos

```
.
├── app/
│   ├── api/
│   │   └── auth/
│   │       └── [...all]/
│   │           └── route.ts              # Handler de roteamento do Better Auth
│   ├── login/
│   │   └── page.tsx                      # Página de login com botão GitHub
│   ├── page.tsx                          # Home page (Hello World)
│   ├── layout.tsx                        # Layout raiz
│   └── globals.css                       # Estilos Tailwind
├── lib/
│   ├── auth.ts                           # Configuração server do Better Auth
│   └── auth-client.ts                    # Cliente React para autenticação
├── package.json                          # Dependências (Next.js, Better Auth, SQLite, Tailwind)
├── tsconfig.json                         # Configuração TypeScript
├── next.config.ts                        # Configuração Next.js
├── tailwind.config.ts                    # Configuração Tailwind CSS
├── postcss.config.mjs                    # PostCSS + Autoprefixer
├── .env.example                          # Template variáveis de ambiente
├── .env.local                            # Variáveis privadas (não commitado)
├── better-auth.sqlite                    # Banco de dados SQLite (gerado)
└── README.md                             # Instruções

```

## Dependências Instaladas

- `next` (15.0.0) - Framework React com Server Components
- `react` (19.0.0) - Library React
- `better-auth` (1.6.11) - Autenticação modular com suporte OAuth2
- `better-sqlite3` (12.0.0) - Driver SQLite síncrono
- `tailwindcss` (3.4.0) - Framework CSS utility-first
- `postcss` (8.4.0) - Processador CSS
- `autoprefixer` (10.4.0) - Suporte cross-browser
- TypeScript + tipos

---

## Passo 1: Instalar Dependências

```bash
npm install
```

---

## Passo 2: Configurar Variáveis de Ambiente

1. Copie `.env.example` para `.env.local`:
   ```bash
   cp .env.example .env.local
   ```

2. Obtenha as credenciais GitHub OAuth em [https://github.com/settings/developers](https://github.com/settings/developers):
   - New OAuth App
   - Authorization callback URL: `http://localhost:3000/api/auth/callback/github`
   - Copie `Client ID` e `Client Secret` para `.env.local`

3. Preencha `.env.local`:
   ```env
   GITHUB_CLIENT_ID=seu_client_id
   GITHUB_CLIENT_SECRET=seu_client_secret
   BETTER_AUTH_SECRET=seu-secret-aleatorio
   ```

---

## Passo 3: Rodar Migração do Banco de Dados

Cria automaticamente as tabelas do Better Auth no SQLite:

```bash
npx better-auth migrate
```

---

## Passo 4: Iniciar Servidor de Desenvolvimento

```bash
npm run dev
```

Acesse: [http://localhost:3000](http://localhost:3000)

---

## Fluxo de Funcionamento

1. **Página Home** (`/`)
   - Se logado: mostra nome e email do usuário
   - Se não logado: botão "Ir para Login"

2. **Página Login** (`/login`)
   - Botão único: "Entrar com GitHub"
   - Clique ativa OAuth flow → redireciona GitHub → volta logado

3. **Sair** (Logout)
   - Botão "Sair" na navbar (apenas quando logado)
   - Limpa sessão e volta para home

4. **Banco de Dados** (`better-auth.sqlite`)
   - Tabelas criadas automaticamente: `user`, `account`, `session`, etc.
   - Persistência local do usuário e sessão

---

## Troubleshooting

### Erro: "Cannot find module 'better-sqlite3'"
- Execute: `npm rebuild better-sqlite3`

### OAuth Redirect Error
- Verifique se a callback URL no GitHub matches exatamente com `http://localhost:3000/api/auth/callback/github`

### Session não persiste
- Delete `better-auth.sqlite` e rode: `npx better-auth migrate` novamente

---

## Estrutura de Requisição

```
GET /api/auth/callback/github?code=XXXX&state=YYYY
    ↓
Better Auth valida com GitHub
    ↓
Cria usuário/sessão no SQLite
    ↓
Seta cookies/tokens
    ↓
Redireciona para `/`
```

---

## Tech Stack
- **Frontend**: React 19 + Next.js 15 (App Router) + Tailwind CSS
- **Backend**: Next.js API Routes
- **Autenticação**: Better Auth 1.6.11
- **Database**: SQLite com better-sqlite3
- **Styling**: Tailwind CSS
- **Language**: TypeScript
