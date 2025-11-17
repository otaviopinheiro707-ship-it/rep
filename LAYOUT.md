# 🎨 Layout e Design do Frontend

## Visão Geral

O Dashboard Escolar possui uma interface moderna, responsiva e intuitiva com design profissional em azul e branco, otimizado para desktop, tablet e dispositivos móveis.

---

## 📱 Componentes Principais

### 1. **Navigation Bar** (Barra de Navegação)
```
┌─────────────────────────────────────────────────────────┐
│  📚 Dashboard Escolar    │ 🏠 Home │ 📋 Presenças │ ⭐ Notas │ 👥 Turmas │
└─────────────────────────────────────────────────────────┘
```
- **Estilo**: Gradiente azul (007bff → 0056b3)
- **Features**:
  - Logo e título clickável
  - Menu de navegação com emojis
  - Botões com hover effect
  - Botão ativo destacado
  - Responsive: Colapsa em mobile
- **Altura**: 70px (60px em mobile)

---

## 🏠 Página Home

### Hero Section
```
┌─────────────────────────────────────────────────────────┐
│           BEM-VINDO AO DASHBOARD ESCOLAR                │
│                                                         │
│   Sistema completo de gerenciamento de presenças,      │
│   faltas e notas para escolas                          │
│                                                         │
│        ∞ Escolas  │  ∞ Alunos  │  ∞ Registros           │
└─────────────────────────────────────────────────────────┘
```
- **Background**: Gradiente azul com efeito de radial-gradient
- **Conteúdo**:
  - Título grande (48px)
  - Subtitle (20px)
  - Estatísticas com números e labels

### Features Section
```
┌────────────────┐  ┌────────────────┐  ┌────────────────┐
│      📋        │  │      ⭐        │  │      👥        │
│               │  │               │  │               │
│Controle de    │  │ Gestão de      │  │Gerenciamento   │
│Presenças      │  │ Notas          │  │de Alunos       │
│               │  │               │  │               │
│Marque...      │  │Registre...     │  │Adicione...     │
└────────────────┘  └────────────────┘  └────────────────┘

┌────────────────┐  ┌────────────────┐  ┌────────────────┐
│      📊        │  │      🏫        │  │      ⚙️        │
│Relatórios e   │  │Multi-Escola    │  │Altamente       │
│Análises       │  │               │  │Configurável    │
└────────────────┘  └────────────────┘  └────────────────┘
```
- **Grid**: 3 colunas (responsivo)
- **Cards**:
  - Ícone grande (48px)
  - Título (20px)
  - Descrição
  - Hover: Sobe 8px + Shadow
  - Border-top: Azul

### Getting Started Section
```
┌─────────┐    ┌─────────┐    ┌─────────┐    ┌─────────┐
│    1    │ →  │    2    │ →  │    3    │ →  │    4    │
│ Escola  │    │ Turmas  │    │ Alunos  │    │  Usar   │
└─────────┘    └─────────┘    └─────────┘    └─────────┘
```
- **Layout**: Horizontal com setas
- **Cada step**:
  - Número em círculo (gradiente azul)
  - Título
  - Descrição
  - Hover: Sobe + Shadow

### Info Cards
```
┌────────────────────┐  ┌────────────────────┐  ┌────────────────────┐
│  📱 Responsivo     │  │  ⚡ Rápido        │  │  🔒 Seguro        │
│ Funciona em...     │  │ Interface...      │  │ Dados isolados... │
└────────────────────┘  └────────────────────┘  └────────────────────┘
```
- **3 Cards**: Com gradientes diferentes
  - Primário (Azul)
  - Success (Verde)
  - Info (Teal)

---

## 📋 Dashboard de Presenças

### Layout
```
┌─────────────────────────────────────────────────────┐
│ 📋 Dashboard de Presenças                           │
│ Gerencie presenças e faltas dos alunos             │
└─────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────┐
│ Selecionar Turma                                    │
│ [Dropdown com opções de turmas...]                  │
└─────────────────────────────────────────────────────┘

[✓ Marcar Presenças] [📊 Resumo]

DATA: [2024-11-17]

┌─────────────────────────────────────────────────────┐
│ Aluno           │ Presente │ Ausente │ Justificado │
├─────────────────────────────────────────────────────┤
│ João Silva      │    ✓     │   ✗    │     ⚠       │
│ Maria Santos    │    ✓     │   ✗    │     ⚠       │
│ Pedro Costa     │    ✓     │   ✗    │     ⚠       │
└─────────────────────────────────────────────────────┘
```

### Componentes
- **View Toggle**:
  - 2 botões: "Marcar Presenças" | "Resumo"
  - Botão ativo com background azul
  - Hover effect

- **Date Picker**:
  - Input type="date"
  - Max width: 250px
  - Estilo padrão com focus azul

- **Tabela de Presenças**:
  - Header com gradiente azul
  - Botões de status coloridos:
    - ✓ Verde (#28a745)
    - ✗ Vermelho (#dc3545)
    - ⚠ Amarelo (#ffc107)
  - Hover: Sobe 10%
  - Rows com hover background light

- **Resumo (View Alternado)**:
  - Mesma tabela com dados de frequência
  - Coluna % com badge colorido:
    - >= 75%: Verde
    - < 75%: Vermelho

---

## ⭐ Dashboard de Notas

### Layout
```
┌─────────────────────────────────────────────────────┐
│ ⭐ Dashboard de Notas                               │
│ Registre e acompanhe o desempenho dos alunos       │
└─────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────┐
│ Selecionar Turma                                    │
│ [Dropdown com opções de turmas...]                  │
└─────────────────────────────────────────────────────┘

[+ Adicionar Nota] [📊 Resumo de Notas]

┌──────────────────────┐  ┌──────────────────────┐
│ Adicionar Nova Nota  │  │ Resumo de Notas      │
├──────────────────────┤  ├──────────────────────┤
│ Aluno: [Dropdown]    │  │ Aluno │ Disciplina  │
│                      │  │ Média │ Nota Final  │
│ Disciplina:...       │  │───────────────────  │
│ Nota (0-10): [...]   │  │ João  │ Português   │
│ Avaliação: [...]     │  │ 7.5   │ 7.5        │
│ Data: [...]          │  └──────────────────────┘
│ Peso: [...]          │
│                      │
│ [Adicionar Nota]     │
└──────────────────────┘
```

### Componentes
- **View Toggle**: Similar ao de presenças
- **Formulário**:
  - Grid: 2 colunas (1 coluna em mobile)
  - Card com shadow
  - Form groups com labels
  - Inputs e selects com focus azul
  - Botão submit verde com gradient

- **Resumo Table**:
  - Header com gradiente verde
  - Colunas: Aluno, Disciplina, Média, Nota Final
  - Nota Final com background colorido

---

## 👥 Gerenciador de Turmas e Alunos

### Layout - Turmas
```
┌──────────────────────┐  ┌──────────────────────┐
│ Turmas               │  │ Adicionar Turma      │
├──────────────────────┤  ├──────────────────────┤
│ 7º A (7º ano)       │  │ Nome: [...]          │
│ 10 alunos           │  │                      │
│                      │  │ Série: [Dropdown]    │
│ 8º B (8º ano)       │  │                      │
│ 15 alunos           │  │ Professor: [...]     │
│                      │  │                      │
│ 9º A (9º ano)       │  │ [Adicionar Turma]    │
│ 12 alunos           │  │                      │
└──────────────────────┘  └──────────────────────┘
```

### Layout - Alunos
```
┌──────────────────────┐  ┌──────────────────────┐
│ Alunos da 7º A       │  │ Adicionar Aluno      │
├──────────────────────┤  ├──────────────────────┤
│ João Silva      [✕]  │  │ Nome: [...]          │
│ Matrícula: 001       │  │                      │
│                      │  │ Email: [...]         │
│ Maria Santos    [✕]  │  │                      │
│ Matrícula: 002       │  │ Matrícula: [...]     │
│                      │  │                      │
│ Pedro Costa     [✕]  │  │ Responsável: [...]   │
│ Matrícula: 003       │  │                      │
│                      │  │ Telefone: [...]      │
│                      │  │                      │
│                      │  │ [Adicionar Aluno]    │
└──────────────────────┘  └──────────────────────┘
```

### Componentes
- **Two Column Layout**: Grid 1fr 1fr
- **List Items**:
  - Padding 15px
  - Hover: +5px left padding, background light
  - Selected: Background azul claro, border-left azul
  - Ação button: Vermelho no hover

- **Forms**:
  - Card com shadow
  - Form groups (margem 20px)
  - Inputs com focus azul
  - Submit button verde com gradient

---

## 🎨 Paleta de Cores

| Uso | Cor | Código |
|-----|-----|--------|
| Primário | Azul | #007bff |
| Primário Dark | Azul Escuro | #0056b3 |
| Success | Verde | #28a745 |
| Success Dark | Verde Escuro | #1e7e34 |
| Danger | Vermelho | #dc3545 |
| Warning | Amarelo | #ffc107 |
| Info | Teal | #17a2b8 |
| Light | Cinza Claro | #f8f9fa |
| Dark | Cinza Escuro | #343a40 |
| Border | Cinza Borda | #dee2e6 |
| Background | Cinza BG | #f5f7fa |

---

## 📐 Typography

```
h1: 32px, font-weight 700, color dark
h2: 24px, font-weight 600, color dark
h3: 18px, font-weight 600, color dark
p:  16px, color gray
small: 0.85em, color gray
label: 14px, font-weight 500, color dark
```

---

## 🎯 Espaçamento (Margin/Padding)

- **Pequeno**: 8px
- **Médio**: 15px
- **Grande**: 20px
- **Extra**: 30px
- **Seção**: 60px-80px

---

## ✨ Efeitos e Animações

### Transições
- **Padrão**: 0.3s cubic-bezier(0.4, 0, 0.2, 1)
- **Rápido**: 0.1s ease
- **Lento**: 0.5s ease

### Animações
- **fadeIn**: Entrada suave (0.3s)
- **slideIn**: Deslizamento pela esquerda
- **float**: Flutuação suave (3s)
- **shine**: Brilho (3s)
- **spin**: Rotação (1s linear infinite)

### Hover Effects
- **Botões**: TranslateY(-2px) + Shadow
- **Cards**: TranslateY(-8px) + Shadow maior
- **Links**: Cor muda + Border-bottom

---

## 📱 Breakpoints Responsivos

```css
Desktop:     > 1024px
Tablet:      768px - 1024px
Mobile:      < 768px
Small Phone: < 480px
```

### Mudanças por Breakpoint

**Tablet (max-width: 768px)**
- Padding reduzido
- Font sizes menores
- Grid 1 coluna onde aplicável

**Mobile (max-width: 480px)**
- Headers menores
- Padding mínimo
- Botões fullwidth
- Fonte reduzida em tabelas

---

## 🔍 Componentes Reutilizáveis

### .card
```css
background: white
border-radius: 8px
box-shadow: 0 4px 15px rgba(0, 0, 0, 0.08)
padding: 20px
transition: all 0.3s
```

### .btn-*
```css
padding: 10px 20px
border-radius: 8px
font-weight: 500
transition: all 0.3s
```

### .form-group
```css
margin-bottom: 20px
label: block, 500, 14px
input/select: 100%, padding, focus azul
```

### .table
```css
border-collapse: separate
border-radius: 8px
box-shadow: 0 4px 15px rgba(0, 0, 0, 0.08)
thead: gradiente azul
tbody: hover light
```

---

## 🚀 Performance

- **CSS Modular**: Cada página tem seu próprio CSS
- **Variáveis CSS**: Reutilização de cores e valores
- **Sem frameworks CSS**: CSS puro, sem dependências
- **Animações GPU**: Transform e opacity
- **Media queries**: Mobile-first approach

---

## 🎨 Exemplos de Estilos

### Botão Azul
```css
background: linear-gradient(135deg, #007bff, #0056b3)
color: white
padding: 10px 20px
border-radius: 6px
box-shadow: 0 4px 12px rgba(0, 123, 255, 0.25)
```

### Card com Hover
```css
background: white
border-radius: 12px
padding: 30px
box-shadow: 0 4px 15px rgba(0, 0, 0, 0.08)
transition: all 0.3s
:hover { transform: translateY(-8px); }
```

### Tabela com Gradient Header
```css
thead { background: linear-gradient(135deg, #007bff, #0056b3) }
th { color: white; text-transform: uppercase }
tbody tr:hover { background: #f8f9fa }
```

---

## 📊 Layout em Grid

### Home Page
- Hero Section: 1 coluna full-width
- Features: 3 colunas (1 em mobile)
- Getting Started: 4 steps (responsive)
- Info Cards: 3 colunas (1 em mobile)

### Dashboards
- Class Selector: 1 coluna
- View Toggle: Flex row (coluna em mobile)
- Content: Tabela full-width responsiva

### Manager
- 2 colunas (1 em tablet/mobile)
- Left: List (max-height 500px)
- Right: Form

---

## ✅ Acessibilidade

- Labels associadas aos inputs
- Focus states visíveis (azul)
- Contraste adequado
- Tamanho mínimo de fonte: 12px
- Espaçamento adequado para cliques (min 44px)

---

Este design proporciona uma experiência profissional, moderna e intuitiva para usuários de todas as idades!
