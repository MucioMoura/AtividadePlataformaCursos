# EduPlatform - Plataforma de Cursos Online

## LAB03 - React + TypeScript + Bootstrap 5 + JSON Server

---

## 🚀 Como Rodar o Projeto

### Pré-requisitos
- Node.js (v16+)
- npm

### 1. Instalar dependências
```bash
npm install
```

### 2. Rodar o projeto completo (JSON Server + React)
```bash
npm run dev
```

Isso sobe:
- **JSON Server** em `http://localhost:3001` (API REST)
- **React App** em `http://localhost:3000`

### Rodar separadamente
```bash
# Apenas o JSON Server (API)
npm run server

# Apenas o React
npm start
```

---

## 📁 Estrutura do Projeto

```
src/
├── components/
│   ├── common/
│   │   ├── PageHeader.tsx       # Cabeçalho reutilizável
│   │   └── ConfirmModal.tsx     # Modal de confirmação
│   └── layout/
│       ├── Navbar.tsx           # Barra de navegação
│       └── Sidebar.tsx          # Menu lateral
├── models/
│   └── index.ts                 # Interfaces TypeScript (todas as entidades)
├── pages/
│   ├── Dashboard.tsx            # Painel principal com KPIs
│   ├── usuarios/
│   │   └── UsuariosPage.tsx     # CRUD de Usuários
│   ├── cursos/
│   │   ├── CategoriasPage.tsx   # CRUD de Categorias
│   │   └── CursosPage.tsx       # CRUD de Cursos
│   ├── modulos/
│   │   └── ModulosPage.tsx      # CRUD de Módulos
│   ├── aulas/
│   │   └── AulasPage.tsx        # CRUD de Aulas
│   ├── matriculas/
│   │   ├── MatriculasPage.tsx   # CRUD de Matrículas
│   │   └── ProgressoPage.tsx    # Progresso e Avaliações
│   ├── trilhas/
│   │   └── TrilhasPage.tsx      # Trilhas de Conhecimento
│   ├── certificados/
│   │   └── CertificadosPage.tsx # Emissão visual de Certificados
│   ├── planos/
│   │   └── PlanosPage.tsx       # Planos de Assinatura
│   └── financeiro/
│       └── FinanceiroPage.tsx   # Assinaturas e Pagamentos
├── services/
│   └── api.ts                   # Camada de serviço (Axios + JSON Server)
├── App.tsx                      # Roteamento (React Router v6)
└── index.tsx                    # Entry point
```

---

## 🛠️ Tecnologias

| Tecnologia | Uso |
|---|---|
| React 18 + TypeScript | Framework principal |
| Bootstrap 5 | Estilização e componentes |
| Bootstrap Icons | Ícones |
| React Router v6 | Roteamento |
| Axios | Consumo da API |
| JSON Server | API REST simulada |

---

## 📋 Funcionalidades Implementadas

### Módulo Acadêmico
- ✅ CRUD de **Categorias**
- ✅ CRUD de **Cursos** (com filtro por categoria)
- ✅ CRUD de **Módulos** (com ordem e filtro por curso)
- ✅ CRUD de **Aulas** (com tipo de conteúdo e filtro por módulo)

### Módulo de Usuário
- ✅ CRUD de **Usuários** (com perfis: aluno/instrutor/admin)
- ✅ CRUD de **Matrículas** (com status automático)
- ✅ **Progresso de Aulas** (marcar conclusão)
- ✅ **Avaliações** de cursos (1 a 5 estrelas)

### Curadoria
- ✅ **Trilhas de Conhecimento** (adicionar cursos com ordem)
- ✅ **Certificados** com código de verificação único e visualização visual

### Módulo Financeiro
- ✅ **Planos** de assinatura
- ✅ **Assinaturas** (data fim calculada automaticamente)
- ✅ **Pagamentos** com método e ID de transação
- ✅ KPIs financeiros (total faturado, assinaturas ativas)

---

## 🌐 Endpoints da API (JSON Server)

| Recurso | Endpoint |
|---|---|
| Usuários | `GET/POST/PUT/DELETE /usuarios` |
| Categorias | `GET/POST/PUT/DELETE /categorias` |
| Cursos | `GET/POST/PUT/DELETE /cursos` |
| Módulos | `GET/POST/PUT/DELETE /modulos` |
| Aulas | `GET/POST/PUT/DELETE /aulas` |
| Matrículas | `GET/POST/PUT/DELETE /matriculas` |
| Progresso | `GET/POST /progressoAulas` |
| Avaliações | `GET/POST /avaliacoes` |
| Trilhas | `GET/POST/PUT/DELETE /trilhas` |
| TrilhasCursos | `GET/POST /trilhasCursos` |
| Certificados | `GET/POST/DELETE /certificados` |
| Planos | `GET/POST/PUT/DELETE /planos` |
| Assinaturas | `GET/POST /assinaturas` |
| Pagamentos | `GET/POST /pagamentos` |
