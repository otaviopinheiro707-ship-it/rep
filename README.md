# Dashboard Escolar - Presenças e Notas

Um sistema completo de gerenciamento de presenças, faltas e notas para escolas, desenvolvido com React (Frontend) e Node.js/Express (Backend).

## Características

✨ **Funcionalidades Principais:**
- 📋 **Controle de Presenças**: Marque presenças, ausências e faltas justificadas
- ⭐ **Gestão de Notas**: Registre e acompanhe notas dos alunos por disciplina
- 👥 **Gerenciamento de Alunos**: Adicione, edite e remova alunos
- 📊 **Relatórios**: Gere resumos e relatórios de frequência e desempenho
- 🏫 **Multi-escola**: Suporte para múltiplas escolas
- 📈 **Cálculo Automático**: Médias e porcentagens de frequência calculadas automaticamente

## Estrutura do Projeto

```
.
├── backend/                    # API Node.js/Express
│   ├── src/
│   │   ├── controllers/       # Lógica de negócio
│   │   ├── routes/            # Rotas da API
│   │   ├── models/            # Tipos TypeScript
│   │   ├── database/          # Configuração do banco
│   │   └── index.ts           # Arquivo principal
│   ├── package.json
│   └── tsconfig.json
│
├── frontend/                   # Interface React
│   ├── src/
│   │   ├── components/        # Componentes React
│   │   ├── services/          # Serviços de API
│   │   ├── types/             # Tipos TypeScript
│   │   ├── App.tsx            # Componente principal
│   │   └── main.tsx           # Entrada da aplicação
│   ├── index.html
│   ├── package.json
│   └── vite.config.ts
│
└── README.md                   # Este arquivo
```

## Pré-requisitos

- Node.js 16.0+
- npm ou yarn

## Instalação

### 1. Backend

```bash
cd backend
npm install
npm run dev
```

O servidor iniciará em `http://localhost:5000`

### 2. Frontend

```bash
cd frontend
npm install
npm run dev
```

A aplicação abrirá em `http://localhost:5173`

## Banco de Dados

O sistema usa SQLite para armazenamento de dados. O arquivo de banco é criado automaticamente como `data.db` na raiz do backend.

### Tabelas principais:

- **schools**: Informações das escolas
- **classes**: Turmas/salas de aula
- **students**: Alunos
- **subjects**: Disciplinas/matérias
- **attendance**: Registros de presença
- **grades**: Notas dos alunos
- **users**: Usuários do sistema

## API Endpoints

### Escolas
- `GET /api/schools` - Listar todas as escolas
- `POST /api/schools` - Criar nova escola
- `GET /api/schools/:id` - Detalhes da escola
- `PUT /api/schools/:id` - Atualizar escola
- `DELETE /api/schools/:id` - Deletar escola

### Turmas
- `GET /api/classes/school/:schoolId` - Listar turmas da escola
- `POST /api/classes` - Criar nova turma
- `GET /api/classes/:id` - Detalhes da turma
- `PUT /api/classes/:id` - Atualizar turma
- `DELETE /api/classes/:id` - Deletar turma

### Alunos
- `GET /api/students/class/:classId` - Listar alunos da turma
- `POST /api/students` - Criar novo aluno
- `GET /api/students/:id` - Detalhes do aluno
- `PUT /api/students/:id` - Atualizar aluno
- `DELETE /api/students/:id` - Deletar aluno
- `POST /api/students/import` - Importar múltiplos alunos

### Presenças
- `GET /api/attendance/class/:classId` - Listar presenças da turma
- `GET /api/attendance/student/:studentId` - Presenças de um aluno
- `POST /api/attendance` - Registrar presença
- `POST /api/attendance/batch/mark` - Registrar múltiplas presenças
- `GET /api/attendance/summary/:classId` - Resumo de frequência
- `PUT /api/attendance/:id` - Atualizar presença
- `DELETE /api/attendance/:id` - Deletar presença

### Notas
- `GET /api/grades/student/:studentId` - Notas de um aluno
- `GET /api/grades/class/:classId` - Notas de todos alunos da turma
- `POST /api/grades` - Registrar nova nota
- `GET /api/grades/summary/:classId` - Resumo de notas
- `GET /api/grades/final/:studentId` - Notas finais do aluno
- `PUT /api/grades/:id` - Atualizar nota
- `DELETE /api/grades/:id` - Deletar nota

### Disciplinas
- `GET /api/subjects/class/:classId` - Listar disciplinas da turma
- `POST /api/subjects` - Criar nova disciplina
- `GET /api/subjects/:id` - Detalhes da disciplina
- `PUT /api/subjects/:id` - Atualizar disciplina
- `DELETE /api/subjects/:id` - Deletar disciplina

## Como Usar

### 1. Criar uma Escola
- Navegue para o menu ou API
- Registre os dados da escola (nome, email, localização, etc)

### 2. Criar Turmas
- Acesse a seção de Turmas
- Selecione a escola
- Adicione uma nova turma com nome e série

### 3. Adicionar Alunos
- Selecione a turma
- Clique em "Adicionar Aluno"
- Preencha os dados do aluno (nome, matrícula, contato do responsável)

### 4. Registrar Presenças
- Acesse o Dashboard de Presenças
- Selecione a turma e a data
- Clique nos botões para marcar presença (✓), ausência (✗) ou falta justificada (⚠)

### 5. Registrar Notas
- Acesse o Dashboard de Notas
- Selecione a turma
- Clique em "Adicionar Nota"
- Preencha aluno, disciplina, nota e data

## Tecnologias Utilizadas

### Backend
- **Node.js** - Runtime JavaScript
- **Express** - Framework web
- **TypeScript** - Linguagem tipada
- **SQLite3** - Banco de dados
- **UUID** - Geração de IDs únicos

### Frontend
- **React 18** - Biblioteca de UI
- **TypeScript** - Linguagem tipada
- **Vite** - Build tool
- **Axios** - Cliente HTTP
- **React Router** - Navegação (pronto para expansão)

## Scripts Disponíveis

### Backend
```bash
npm run dev      # Iniciar em modo desenvolvimento
npm run build    # Compilar TypeScript
npm start        # Iniciar servidor compilado
npm test         # Executar testes (quando configurado)
```

### Frontend
```bash
npm run dev      # Iniciar servidor Vite
npm run build    # Build para produção
npm run preview  # Preview do build
npm run lint     # Verificar código
```

## Próximas Melhorias

- [ ] Autenticação e autorização
- [ ] Interface de login
- [ ] Relatórios em PDF
- [ ] Gráficos e visualizações
- [ ] Notificações por email
- [ ] App mobile
- [ ] Backup automático
- [ ] Suporte a múltiplos idiomas

## Licença

MIT

## Suporte

Para reportar bugs ou sugerir melhorias, abra uma issue no repositório.

## Autor

Desenvolvido como um sistema educacional completo para gerenciamento escolar.
