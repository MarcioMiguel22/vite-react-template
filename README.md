# Vite React TypeScript Template

Template moderno e pronto para produção com as melhores práticas e ferramentas do ecossistema React.

## Stack Tecnológica

| Categoria | Ferramenta | Descrição |
|-----------|------------|-----------|
| **Build & Dev** | Vite | Bundler rápido com HMR instantâneo |
| **UI** | React | Biblioteca de componentes |
| **Tipagem** | TypeScript | Segurança, autocomplete e escalabilidade |
| **Estilo** | CSS3 Modules | Estilos isolados sem conflitos |
| **Code Quality** | ESLint + Prettier | Consistência e qualidade de código |
| **API / Requests** | Axios | Comunicação com backend e interceptors |
| **Navegação** | React Router | Rotas SPA com lazy loading |
| **State** | Zustand | Estado global simples e leve |
| **Data Fetching** | TanStack Query | Cache, revalidação, loading e error automáticos |

## Estrutura do Projeto

```
src/
├── components/      # Componentes reutilizáveis
│   ├── Layout.tsx
│   └── Layout.module.css
├── pages/          # Páginas/rotas da aplicação
│   ├── Home.tsx
│   ├── Home.module.css
│   ├── Users.tsx
│   └── Users.module.css
├── stores/         # Zustand stores (estado global)
│   └── authStore.ts
├── services/       # Serviços API e integrações
│   └── api.ts
├── hooks/          # Custom hooks React
│   └── useUsers.ts
├── utils/          # Funções utilitárias
├── types/          # Definições TypeScript
└── styles/         # Estilos globais
```

## Funcionalidades

- ⚡ **Vite** - Build ultrarrápido e HMR instantâneo
- 🎨 **CSS Modules** - Estilos com scope isolado
- 🔍 **TypeScript** - Type safety completo
- 🎯 **ESLint + Prettier** - Code quality automático
- 🔄 **TanStack Query** - Cache inteligente e sincronização automática
- 🗂️ **Zustand** - State management minimalista
- 🌐 **React Router** - Navegação SPA
- 📡 **Axios** - HTTP client com interceptors configurados
- 🐳 **Docker** - Containerização pronta
- 🚂 **Railway Ready** - Deploy automático configurado

## Começar

### Instalação

```bash
npm install
```

### Configuração

Copie o ficheiro `.env.example` para `.env`:

```bash
cp .env.example .env
```

Edite as variáveis de ambiente conforme necessário:

```env
VITE_API_URL=http://localhost:8000
```

### Desenvolvimento

```bash
npm run dev
```

Aceda a aplicação em `http://localhost:5173`

### Build de Produção

```bash
npm run build
```

### Preview da Build

```bash
npm run preview
```

### Linting e Formatação

```bash
# Verificar problemas de linting
npm run lint

# Corrigir automaticamente
npm run lint:fix

# Formatar código com Prettier
npm run format
```

## Deploy no Railway

Este template está pronto para deploy no Railway:

1. Faça push do código para um repositório Git
2. No Railway, crie um novo projeto a partir do repositório
3. Configure as variáveis de ambiente necessárias
4. O Railway irá automaticamente:
   - Detetar o `Dockerfile`
   - Fazer build da aplicação
   - Fazer deploy com Nginx

### Variáveis de Ambiente no Railway

```
VITE_API_URL=https://seu-backend.railway.app
```

## Axios Interceptors

O template inclui interceptors configurados em `src/services/api.ts`:

- **Request Interceptor**: Adiciona automaticamente o token de autenticação aos headers
- **Response Interceptor**: Trata erros 401 (não autorizado) redirecionando para login

## Zustand Store Exemplo

Exemplo de store de autenticação em `src/stores/authStore.ts`:

```typescript
const user = useAuthStore(state => state.user)
const setAuth = useAuthStore(state => state.setAuth)
const logout = useAuthStore(state => state.logout)
```

## TanStack Query Exemplo

Exemplo de hooks de data fetching em `src/hooks/useUsers.ts`:

```typescript
// Fetch data
const { data, isLoading, error } = useUsers()

// Mutation
const createUser = useCreateUser()
await createUser.mutateAsync({ name: 'João', email: 'joao@email.com' })
```

## Docker

### Build local

```bash
docker build -t vite-react-app .
```

### Run local

```bash
docker run -p 80:80 vite-react-app
```

## Scripts Disponíveis

- `npm run dev` - Inicia servidor de desenvolvimento
- `npm run build` - Build de produção
- `npm run preview` - Preview da build de produção
- `npm run lint` - Verifica problemas de linting
- `npm run lint:fix` - Corrige problemas automaticamente
- `npm run format` - Formata código com Prettier

## Licença

MIT
