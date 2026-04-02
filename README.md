# Todo List - React Native

Aplicativo de lista de tarefas desenvolvido com **React Native**, **Expo**, **SQLite** e **Drizzle ORM**.

## 🚀 Tecnologias

- **React Native** 0.81.5
- **Expo** 54.0.33
- **TypeScript** 5.9.2
- **Expo Router** 6.0.23 (navegação baseada em arquivos)
- **SQLite** (expo-sqlite 55.0.11)
- **Drizzle ORM** 0.45.2 (ORM para SQLite)
- **React Native Reanimated** 4.1.1

## 📋 Pré-requisitos

- [Node.js](https://nodejs.org/) (v18 ou superior)
- [npm](https://www.npmjs.com/) ou [yarn](https://yarnpkg.com/)
- [Expo CLI](https://docs.expo.dev/)
- [Expo Go](https://expo.dev/go) (para testar no dispositivo físico)

## 🛠️ Instalação

### 1. Clone o repositório

```bash
git clone https://github.com/hugobatista27/todo-list-expo-drizzle.git
cd todo-list-expo-drizzle
```

### 2. Instale as dependências

```bash
npm install
```

### 3. Inicie o projeto

```bash
npm start
```

### 4. Execute no dispositivo/emulador

- **Android:** `npm run android`
- **iOS:** `npm run ios`
- **Web:** `npm run web`

Ou escaneie o QR Code que aparece no terminal usando o app **Expo Go**.

## 📁 Estrutura do Projeto

```
todo-list/
├── app/                    # Rotas do Expo Router
│   ├── (tabs)/             # Telas de navegação por tabs
│   │   ├── _layout.tsx     # Layout das tabs
│   │   ├── index.tsx       # Tab principal (Tasks)
│   │   └── tests.tsx       # Tab de testes
│   └── _layout.tsx         # Layout root
├── components/             # Componentes reutilizáveis
├── constants/              # Constantes do app (cores, etc.)
├── db/                     # Banco de dados
│   ├── index.ts            # Hook useDb() para acessar o banco
│   ├── init.ts             # Inicialização do banco
│   └── schema.ts           # Schema Drizzle ORM
├── assets/                 # Imagens, ícones e fontes
├── drizzle.config.ts       # Configuração do Drizzle Kit
└── package.json
```

## 🗄️ Banco de Dados

O projeto utiliza **SQLite** com **Drizzle ORM** para persistência de dados.

### Schema

O schema está definido em `db/schema.ts`:

```typescript
// Tabela: tasks
- id: string (PK)
- description: string
- done: boolean
- created_at: timestamp
```

### Comandos do Drizzle

```bash
# Gerar migrations
npm run db:generate

# Aplicar migrations
npm run db:migrate
```

> **Nota:** Atualmente o banco é inicializado automaticamente ao iniciar o app via `useEffect` no `db/init.ts`.

## 🎨 Features

- [x] Listagem de tarefas
- [x] Persistência local com SQLite
- [x] Navegação por tabs (Expo Router)
- [x] TypeScript
- [x] Drizzle ORM
- [x] Criar nova tarefa
- [x] Marcar/desmarcar tarefa
- [x] Excluir tarefa
