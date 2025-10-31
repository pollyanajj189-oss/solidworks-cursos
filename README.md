# M Projetos - Cursos de SolidWorks

Plataforma completa de vendas e gerenciamento de cursos profissionais de SolidWorks com design moderno preto e verde.

## 🚀 Funcionalidades

### Frontend Público
- ✅ Página inicial com hero section e estatísticas
- ✅ Catálogo de cursos com busca e filtros por nível
- ✅ Página de detalhes de cada curso
- ✅ Galeria de depoimentos de alunos
- ✅ FAQ com perguntas organizadas por categoria
- ✅ Formulário de contato funcional
- ✅ Botão flutuante do WhatsApp
- ✅ Design responsivo para mobile e desktop

### Backend e API
- ✅ Banco de dados MySQL/TiDB com 5 tabelas
- ✅ API tRPC type-safe com validação Zod
- ✅ Rotas públicas para cursos, categorias, depoimentos e contato
- ✅ Rotas protegidas para administração
- ✅ Autenticação Manus OAuth integrada

### Painel Administrativo
- ✅ Dashboard com estatísticas gerais
- ✅ Gerenciamento de cursos (CRUD completo)
- ✅ Aprovação de depoimentos
- ✅ Gerenciamento de contatos recebidos
- ✅ Sidebar com navegação intuitiva
- ✅ Autenticação obrigatória

## 📊 Banco de Dados

### Tabelas
- **users**: Usuários e administradores
- **categories**: Categorias de cursos
- **courses**: Cursos com detalhes completos
- **enrollments**: Matrículas de alunos
- **testimonials**: Depoimentos de alunos
- **contacts**: Mensagens de contato

### Dados Iniciais
- 3 categorias (Básico, Intermediário, Avançado)
- 6 cursos completos com descrições e preços
- 3 depoimentos aprovados

## 🛠️ Tecnologias

- **Frontend**: React 19, TypeScript, Tailwind CSS 4, shadcn/ui
- **Backend**: Node.js, Express 4, tRPC 11
- **Banco de Dados**: MySQL/TiDB com Drizzle ORM
- **Autenticação**: Manus OAuth
- **Build**: Vite
- **Validação**: Zod

## 📁 Estrutura do Projeto

```
solidworks-cursos/
├── client/                 # Frontend React
│   ├── src/
│   │   ├── pages/         # Páginas públicas
│   │   │   ├── admin/     # Páginas do painel admin
│   │   │   ├── Home.tsx
│   │   │   ├── Cursos.tsx
│   │   │   ├── CursoDetalhes.tsx
│   │   │   ├── Depoimentos.tsx
│   │   │   ├── FAQ.tsx
│   │   │   └── Contato.tsx
│   │   ├── components/    # Componentes reutilizáveis
│   │   │   ├── Header.tsx
│   │   │   ├── Footer.tsx
│   │   │   ├── WhatsAppButton.tsx
│   │   │   └── DashboardLayout.tsx
│   │   └── lib/trpc.ts    # Cliente tRPC
├── server/                # Backend Node.js
│   ├── routers.ts         # Rotas da API
│   ├── db.ts              # Funções de banco de dados
│   └── _core/             # Configurações do servidor
├── drizzle/               # Schema e migrations
│   └── schema.ts          # Definição das tabelas
├── seed-db.mjs            # Script de seed
└── todo.md                # Lista de funcionalidades

```

## 🎨 Design

- **Tema**: Preto (#000000) e Verde (#22c55e)
- **Fonte**: Inter (Google Fonts)
- **Estilo**: Moderno, profissional, responsivo
- **Inspiração**: Site antigo da M Projetos

## 🔐 Autenticação

O site usa Manus OAuth para autenticação:
- Usuários comuns podem se cadastrar e fazer login
- Apenas administradores têm acesso ao painel admin (`/admin`)
- O primeiro usuário (owner) é automaticamente admin

## 📝 Rotas da API

### Públicas
- `trpc.courses.list` - Listar cursos ativos
- `trpc.courses.getById` - Buscar curso por ID
- `trpc.courses.getBySlug` - Buscar curso por slug
- `trpc.categories.list` - Listar categorias
- `trpc.testimonials.listApproved` - Depoimentos aprovados
- `trpc.contact.submit` - Enviar formulário de contato

### Admin (Protegidas)
- `trpc.admin.courses.*` - CRUD de cursos
- `trpc.admin.testimonials.*` - Gerenciar depoimentos
- `trpc.admin.contacts.*` - Gerenciar contatos

## 🚀 Deploy

O projeto está pronto para deploy na plataforma Manus:

1. Salve um checkpoint no painel
2. Clique no botão "Publish" no Management UI
3. Configure domínio personalizado em Settings → Domains
4. O site será publicado automaticamente com CDN global

## 📞 Contato

- **Email**: comercial@mprojetosbr.com
- **WhatsApp**: +55 71 99916-3467
- **Localização**: Lauro de Freitas - BA, Brasil

## 📄 Licença

© 2025 M Projetos - Cursos de SolidWorks. Todos os direitos reservados.
