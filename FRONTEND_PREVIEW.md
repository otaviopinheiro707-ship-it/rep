# 🎬 Preview Visual do Frontend

## 🌐 Estrutura Geral

```
┌────────────────────────────────────────────────────────────────┐
│                    Navigation Bar (Azul)                        │
│  📚 Dashboard Escolar  | 🏠 Home | 📋 Presenças | ⭐ Notas | 👥  │
└────────────────────────────────────────────────────────────────┘
│                                                                  │
│                        Conteúdo da Página                       │
│                      (Branco com Cards)                         │
│                                                                  │
└────────────────────────────────────────────────────────────────┘
```

---

## 📄 Página Home

### Hero Section
```
╔════════════════════════════════════════════════════════════════╗
║                                                                ║
║     Bem-vindo ao Dashboard Escolar                            ║
║                                                                ║
║     Sistema completo de gerenciamento de presenças,           ║
║     faltas e notas para escolas                               ║
║                                                                ║
║          ∞ Escolas      ∞ Alunos      ∞ Registros            ║
║                                                                ║
║  (Gradiente Azul com efeito radial)                           ║
╚════════════════════════════════════════════════════════════════╝
```

### Features Grid (3 colunas)
```
┌──────────────────────┐  ┌──────────────────────┐  ┌──────────────────────┐
│                      │  │                      │  │                      │
│        📋            │  │        ⭐            │  │        👥            │
│                      │  │                      │  │                      │
│  Controle de         │  │  Gestão de           │  │  Gerenciamento       │
│  Presenças           │  │  Notas               │  │  de Alunos           │
│                      │  │                      │  │                      │
│  Marque presenças,   │  │  Registre notas      │  │  Adicione, edite     │
│  ausências e faltas  │  │  por disciplina      │  │  e organize alunos   │
│                      │  │                      │  │                      │
└──────────────────────┘  └──────────────────────┘  └──────────────────────┘

┌──────────────────────┐  ┌──────────────────────┐  ┌──────────────────────┐
│        📊            │  │        🏫            │  │        ⚙️            │
│  Relatórios e        │  │  Multi-Escola        │  │  Altamente           │
│  Análises            │  │                      │  │  Configurável        │
└──────────────────────┘  └──────────────────────┘  └──────────────────────┘
```

### Getting Started (Steps)
```
   ┌─────────┐        ┌─────────┐        ┌─────────┐        ┌─────────┐
   │    1    │   →    │    2    │   →    │    3    │   →    │    4    │
   │ Escola  │        │ Turmas  │        │ Alunos  │        │  Usar   │
   └─────────┘        └─────────┘        └─────────┘        └─────────┘
  Registre os      Crie turmas e      Adicione alunos    Marque presenças
  dados da        séries disponíveis   a cada turma      e registre notas
  escola
```

### Info Cards (3 colunas com gradientes)
```
┌──────────────────────────────┐  ┌──────────────────────────────┐  ┌──────────────────────────────┐
│                              │  │                              │  │                              │
│  📱 Responsivo               │  │  ⚡ Rápido                  │  │  🔒 Seguro                  │
│                              │  │                              │  │                              │
│  Funciona perfeitamente em   │  │  Interface otimizada para    │  │  Dados isolados por escola  │
│  desktop, tablet e móvel     │  │  melhor desempenho           │  │  com controle de acesso     │
│                              │  │                              │  │                              │
│  (Gradiente Azul)            │  │  (Gradiente Verde)           │  │  (Gradiente Teal)           │
└──────────────────────────────┘  └──────────────────────────────┘  └──────────────────────────────┘
```

---

## 📋 Dashboard de Presenças

### Seletor de Turma
```
╔════════════════════════════════════════════════════════════════╗
║  Selecionar Turma                                              ║
║  ┌──────────────────────────────────────────────────────────┐  ║
║  │ 7º A (7º ano)                                          ▼  │  ║
║  └──────────────────────────────────────────────────────────┘  ║
╚════════════════════════════════════════════════════════════════╝
```

### View Toggle
```
[ ✓ Marcar Presenças ] [ 📊 Resumo ]
   (Ativo: Azul)        (Inativo: Cinza)
```

### Tabela de Presenças (Modo: Marcar)
```
╔═══════════════════════════════════════════════════════════════════╗
║ Aluno          │ Presente │ Ausente │ Justificado │              ║
╠═══════════════════════════════════════════════════════════════════╣
║ João Silva     │    ✓     │   ✗    │     ⚠       │ (Verde)      ║
║ Maria Santos   │    ✓     │   ✗    │     ⚠       │ (Cinza)      ║
║ Pedro Costa    │    ✓     │   ✗    │     ⚠       │ (Cinza)      ║
║ Ana Costa      │    ✓     │   ✗    │     ⚠       │ (Amarelo)    ║
║ Carlos Oliveira│    ✓     │   ✗    │     ⚠       │ (Vermelho)   ║
╚═══════════════════════════════════════════════════════════════════╝

Cores dos botões:
✓ = Verde (#28a745)
✗ = Vermelho (#dc3545)
⚠ = Amarelo (#ffc107)
```

### Resumo de Frequência
```
╔═══════════════════════════════════════════════════════════════════╗
║ Aluno        │ Presenças │ Ausências │ Justificadas │ % Presença ║
╠═══════════════════════════════════════════════════════════════════╣
║ João Silva   │    20     │     2    │      1      │  90.9% ✓   ║
║ Maria Santos │    19     │     3    │      2      │  86.4% ✓   ║
║ Pedro Costa  │    15     │     5    │      2      │  68.2% ✗   ║
║ Ana Costa    │    21     │     1    │      0      │  95.5% ✓   ║
║ Carlos Oli.  │    14     │     6    │      2      │  63.6% ✗   ║
╚═══════════════════════════════════════════════════════════════════╝

% >= 75%: Verde (#d4edda) ✓
% < 75%: Vermelho (#f8d7da) ✗
```

---

## ⭐ Dashboard de Notas

### Layout com Duas Colunas

```
┌──────────────────────────────┐  ┌──────────────────────────────┐
│   ADICIONAR NOVA NOTA        │  │   RESUMO DE NOTAS            │
├──────────────────────────────┤  ├──────────────────────────────┤
│                              │  │ Aluno │ Disciplina │ Nota   │
│ Aluno: [7º A ▼]              │  ├───────────────────────────────┤
│                              │  │ João  │ Português  │ 7.5    │
│ Disciplina: [Português ▼]    │  │       │ Matemática │ 6.8    │
│                              │  │ Maria │ Português  │ 8.2    │
│ Nota (0-10): [______]        │  │       │ Matemática │ 7.5    │
│                              │  │ Pedro │ Português  │ 5.9 ✗ │
│ Avaliação: [Prova 1___]      │  │       │ Matemática │ 5.2 ✗ │
│                              │  │                              │
│ Data: [2024-11-17]           │  │                              │
│                              │  │                              │
│ Peso: [1.0]                  │  │                              │
│                              │  │                              │
│  [ADICIONAR NOTA]            │  │                              │
│  (Verde com gradient)        │  │                              │
└──────────────────────────────┘  └──────────────────────────────┘
```

### Cores de Status de Notas
```
Nota >= 7.0: Verde (#d4edda) ✓
Nota 5-7:    Amarelo (#fff3cd)
Nota < 5:    Vermelho (#f8d7da) ✗
```

---

## 👥 Gerenciar Turmas e Alunos

### Seleção de Escola
```
╔════════════════════════════════════════════════════════════════╗
║  Selecionar Escola                                             ║
║  ┌──────────────────────────────────────────────────────────┐  ║
║  │ Escola Estadual Pedro da Silva                         ▼  │  ║
║  └──────────────────────────────────────────────────────────┘  ║
╚════════════════════════════════════════════════════════════════╝
```

### View Selector
```
[ GERENCIAR TURMAS ] [ GERENCIAR ALUNOS (quando turma selecionada) ]
```

### Gerenciar Turmas (2 Colunas)
```
┌──────────────────────────────┐  ┌──────────────────────────────┐
│ TURMAS                       │  │ ADICIONAR TURMA              │
├──────────────────────────────┤  ├──────────────────────────────┤
│ 7º A (7º ano)                │  │                              │
│ 10 alunos                    │  │ Nome: [7º B_____]            │
│ ────────────────────────────  │  │                              │
│ 8º B (8º ano)                │  │ Série: [7º ano ▼]           │
│ 15 alunos                    │  │                              │
│ ────────────────────────────  │  │ Professor: [___________]     │
│ 9º A (9º ano)                │  │                              │
│ 12 alunos                    │  │                              │
│ ────────────────────────────  │  │  [ADICIONAR TURMA]          │
│                              │  │   (Verde)                    │
└──────────────────────────────┘  └──────────────────────────────┘

Hover na turma: Background azul claro, cursor pointer
Selected: Background azul claro + border-left azul
```

### Gerenciar Alunos (2 Colunas)
```
┌──────────────────────────────┐  ┌──────────────────────────────┐
│ ALUNOS DA 7º A               │  │ ADICIONAR ALUNO              │
├──────────────────────────────┤  ├──────────────────────────────┤
│ João Silva              [✕]   │  │ Nome: [________________]     │
│ Matrícula: 001             │  │                              │
│ ────────────────────────────  │  │ Email: [_______@email]      │
│ Maria Santos            [✕]   │  │                              │
│ Matrícula: 002             │  │ Matrícula: [001_______]     │
│ ────────────────────────────  │  │                              │
│ Pedro Costa             [✕]   │  │ Responsável: [________]     │
│ Matrícula: 003             │  │                              │
│ ────────────────────────────  │  │ Telefone: [(__)____-____]   │
│                              │  │                              │
│                              │  │  [ADICIONAR ALUNO]          │
│                              │  │   (Verde)                    │
└──────────────────────────────┘  └──────────────────────────────┘

[✕] = Botão vermelho para deletar
Hover: Cor mais escura
```

---

## 🎨 Elementos Visuais

### Shadows (Sombras)
```
Small:  0 1px 3px rgba(0, 0, 0, 0.1)
Medium: 0 4px 6px rgba(0, 0, 0, 0.1)
Large:  0 10px 20px rgba(0, 0, 0, 0.15)
```

### Gradients (Gradientes)
```
Azul:   linear-gradient(135deg, #007bff 0%, #0056b3 100%)
Verde:  linear-gradient(135deg, #28a745 0%, #1e7e34 100%)
Teal:   linear-gradient(135deg, #17a2b8 0%, #138496 100%)
```

### Border Radius
```
Pequeno: 4px
Médio:   6px
Grande:  8px
XLarge:  12px
```

---

## 📱 Responsividade

### Desktop (> 1024px)
```
┌─────────────────────────────────────────────────────────────┐
│ Navbar (Full)                                               │
├─────────────────┬───────────────────────────────────────────┤
│   Sidebar       │   Content (2+ colunas)                    │
│   (opcional)    │                                           │
└─────────────────┴───────────────────────────────────────────┘
```

### Tablet (768px - 1024px)
```
┌───────────────────────────────────────┐
│ Navbar (Compacto)                     │
├───────────────────────────────────────┤
│ Content (1-2 colunas)                 │
│                                       │
└───────────────────────────────────────┘
```

### Mobile (< 768px)
```
┌────────────────┐
│ Navbar (Menu)  │
├────────────────┤
│ Content        │
│ (1 coluna)     │
├────────────────┤
│ Footer         │
└────────────────┘
```

---

## ⌨️ Interações

### Buttons
```
Estado Normal:
┌──────────────┐
│ Texto Botão  │
└──────────────┘

Hover:
┌──────────────┐  ↑ +2px
│ Texto Botão  │  (shadow maior)
└──────────────┘

Ativo:
┌──────────────┐  (background mais escuro)
│ Texto Botão  │  (shadow)
└──────────────┘

Disabled:
┌──────────────┐  (opacidade 60%)
│ Texto Botão  │  (cursor not-allowed)
└──────────────┘
```

### Input Focus
```
Padrão:
┌──────────────────────────┐
│ [input text]             │
└──────────────────────────┘

Focus:
┌──────────────────────────┐
│ [input text] ✓           │  (Border azul)
└──────────────────────────┘  (Shadow azul)
    (Background: #f8f9ff)
```

### Card Hover
```
Padrão:
┌────────────────┐
│   Card Text    │
│                │
└────────────────┘

Hover:
┌────────────────┐  ↑ +8px
│   Card Text    │  (shadow maior)
│                │
└────────────────┘
```

---

## 🎯 Accessibility

### Focus States
```
Visíveis em azul (#007bff)
Contraste mínimo: 4.5:1
Tamanho mínimo: 12px
```

### Keyboard Navigation
```
Tab: Navega pelos elementos focáveis
Enter: Ativa botões e submete forms
Escape: Fecha modais (quando implementado)
```

---

## 📊 Resumo Visual

| Página | Layout | Cores | Componentes |
|--------|--------|-------|-------------|
| Home | Hero + Grid | Azul/Branco | Cards, Buttons |
| Presenças | Card + Table | Azul/Verde/Vermelho | Dropdowns, Buttons |
| Notas | 2Col + Form | Verde/Branco | Forms, Table |
| Turmas | 2Col + Lists | Azul/Branco | Lists, Forms |

---

Este design proporciona uma experiência moderna, limpa e profissional! 🎨✨
