# SolidWorks Cursos - Plataforma Completa de Cursos Online

## 🎯 Sobre o Projeto

Plataforma completa de cursos online com painel administrativo profissional, sistema de pagamentos, gerenciamento de alunos, mentorias e consultorias empresariais.

## ✨ Funcionalidades

### 🌐 Site Público
- ✅ Página inicial moderna e responsiva
- ✅ Catálogo de cursos com filtros
- ✅ Detalhes completos de cada curso
- ✅ Sistema de depoimentos
- ✅ Formulário de contato
- ✅ FAQ
- ✅ Páginas de Mentoria e Consultoria

### 🔐 Painel Administrativo
- ✅ Dashboard com estatísticas
- ✅ Gerenciamento completo de cursos
- ✅ Gerenciamento de depoimentos
- ✅ Gerenciamento de contatos
- ✅ Gerenciamento de alunos/matrículas
- ✅ **NOVO**: Gerenciamento de mentorias
- ✅ **NOVO**: Gerenciamento de consultorias
- ✅ Sistema de autenticação OAuth
- ✅ Interface responsiva e moderna

### 💾 Backend
- ✅ API REST com tRPC
- ✅ Banco de dados MySQL
- ✅ Sistema de autenticação seguro
- ✅ Upload de arquivos para S3
- ✅ Sistema de pagamentos (Stripe)
- ✅ Envio de emails (SMTP)

## 🏗️ Arquitetura

### Stack Tecnológico

**Frontend**
- React 18
- TypeScript
- Vite
- TailwindCSS
- shadcn/ui
- Wouter (routing)
- TanStack Query

**Backend**
- Node.js
- Express
- tRPC
- Drizzle ORM
- MySQL

**Infraestrutura**
- AWS S3 (armazenamento)
- Stripe (pagamentos)
- SMTP (emails)

## 📁 Estrutura do Projeto

```
solidworks-cursos/
├── client/                 # Frontend React
│   └── src/
│       ├── components/     # Componentes reutilizáveis
│       ├── pages/          # Páginas
│       │   ├── admin/      # Páginas do admin
│       │   │   ├── Dashboard.tsx
│       │   │   ├── Cursos.tsx
│       │   │   ├── Depoimentos.tsx
│       │   │   ├── Contatos.tsx
│       │   │   ├── Alunos.tsx
│       │   │   ├── Mentorias.tsx      ✨ NOVO
│       │   │   └── Consultorias.tsx   ✨ NOVO
│       │   ├── Home.tsx
│       │   ├── Cursos.tsx
│       │   ├── CursoDetalhes.tsx
│       │   ├── Depoimentos.tsx
│       │   ├── FAQ.tsx
│       │   └── Contato.tsx
│       ├── contexts/       # Contextos React
│       └── hooks/          # Hooks customizados
├── server/                 # Backend Node.js
│   ├── _core/             # Sistema core
│   ├── db.ts              # Funções de banco de dados
│   ├── routers.ts         # Rotas tRPC
│   └── storage.ts         # Gerenciamento de arquivos
├── drizzle/               # Schemas e migrações
│   ├── schema.ts          # Schema do banco
│   ├── 0000_*.sql         # Migrações
│   ├── 0001_*.sql
│   ├── 0002_*.sql
│   └── 0003_add_mentorships_consultancies.sql  ✨ NOVO
└── shared/                # Tipos compartilhados
```

## 🗄️ Banco de Dados

### Tabelas

1. **users** - Usuários do sistema
2. **categories** - Categorias de cursos
3. **courses** - Cursos disponíveis
4. **enrollments** - Matrículas de alunos
5. **testimonials** - Depoimentos
6. **contacts** - Mensagens de contato
7. **lessons** - Aulas/vídeos dos cursos
8. **lesson_progress** - Progresso nas aulas
9. **payments** - Pagamentos
10. **mentorships** - Solicitações de mentoria ✨ NOVO
11. **consultancies** - Solicitações de consultoria ✨ NOVO

## 🚀 Como Executar Localmente

### Pré-requisitos
- Node.js 18+
- MySQL 8+
- pnpm

### Passo 1: Clonar o Repositório
```bash
git clone https://github.com/seu-usuario/solidworks-cursos.git
cd solidworks-cursos
```

### Passo 2: Instalar Dependências
```bash
pnpm install
```

### Passo 3: Configurar Banco de Dados
```bash
# Criar banco de dados
mysql -u root -p
CREATE DATABASE solidworks_cursos;
exit;

# Aplicar migrações
mysql -u root -p solidworks_cursos < drizzle/0000_small_betty_ross.sql
mysql -u root -p solidworks_cursos < drizzle/0001_mute_thanos.sql
mysql -u root -p solidworks_cursos < drizzle/0002_sudden_goliath.sql
mysql -u root -p solidworks_cursos < drizzle/0003_add_mentorships_consultancies.sql
```

### Passo 4: Configurar Variáveis de Ambiente
```bash
cp .env.example .env
# Edite o arquivo .env com suas configurações
```

### Passo 5: Executar em Desenvolvimento
```bash
pnpm dev
```

Acesse:
- Site: http://localhost:3000
- Admin: http://localhost:3000/admin

## 📦 Build para Produção

```bash
# Compilar projeto
pnpm build

# Executar em produção
pnpm start
```

## 🔐 Configuração do Primeiro Admin

1. Configure a variável `OWNER_OPEN_ID` no arquivo `.env`
2. Faça login pela primeira vez em `/admin`
3. Você será automaticamente definido como administrador

## 📚 Documentação

- **[Guia do Painel Admin](./GUIA_PAINEL_ADMIN.md)** - Como usar o painel administrativo
- **[Guia de Deploy](./GUIA_DEPLOY_COMPLETO.md)** - Como fazer deploy em produção
- **[Análise do Projeto](./ANALISE_COMPLETA.md)** - Análise técnica completa

## 🆕 Novidades da Versão 1.0

### Sistema de Mentorias
- Formulário de solicitação de mentoria
- Painel admin para gerenciar solicitações
- Status: Nova, Contatado, Agendado, Em Andamento, Concluído, Cancelado
- Campos: desafios, objetivos, horário preferido
- Notas internas para acompanhamento

### Sistema de Consultorias
- Formulário de solicitação de consultoria
- Painel admin para gerenciar solicitações
- Status: Nova, Em Análise, Proposta Enviada, Negociando, Aprovado, Em Andamento, Concluído, Cancelado
- Campos: situação atual, resultados esperados, prazo, orçamento
- Notas internas para acompanhamento

## 🛠️ Scripts Disponíveis

```bash
# Desenvolvimento
pnpm dev              # Iniciar servidor de desenvolvimento

# Build
pnpm build            # Compilar para produção
pnpm start            # Executar build de produção

# Qualidade de Código
pnpm check            # Verificar tipos TypeScript
pnpm format           # Formatar código com Prettier

# Banco de Dados
pnpm db:push          # Aplicar migrações

# Testes
pnpm test             # Executar testes
```

## 🔒 Segurança

- ✅ Autenticação OAuth
- ✅ Proteção CSRF
- ✅ Sanitização de inputs
- ✅ Rate limiting
- ✅ Validação de dados com Zod
- ✅ Senhas nunca armazenadas
- ✅ Cookies seguros (httpOnly, secure)

## 🌍 Deploy

### Opções de Hospedagem

1. **Render** (Recomendado para iniciantes)
   - Deploy automático via Git
   - SSL gratuito
   - Fácil configuração

2. **Vercel** (Recomendado para performance)
   - Deploy instantâneo
   - CDN global
   - Otimização automática

3. **VPS** (Recomendado para controle total)
   - Ubuntu 22.04+
   - Nginx + PM2
   - SSL via Let's Encrypt

Veja o [Guia de Deploy Completo](./GUIA_DEPLOY_COMPLETO.md) para instruções detalhadas.

## 📊 Status do Projeto

- ✅ Frontend público completo
- ✅ Painel administrativo completo
- ✅ Backend e APIs funcionais
- ✅ Sistema de autenticação
- ✅ Sistema de cursos
- ✅ Sistema de depoimentos
- ✅ Sistema de contatos
- ✅ Sistema de matrículas
- ✅ Sistema de mentorias
- ✅ Sistema de consultorias
- ⚠️ Sistema de pagamentos (configuração manual necessária)
- ⚠️ Sistema de emails (configuração manual necessária)

## 🤝 Contribuindo

Contribuições são bem-vindas! Por favor:

1. Fork o projeto
2. Crie uma branch para sua feature (`git checkout -b feature/MinhaFeature`)
3. Commit suas mudanças (`git commit -m 'Adicionar MinhaFeature'`)
4. Push para a branch (`git push origin feature/MinhaFeature`)
5. Abra um Pull Request

## 📝 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

## 📞 Suporte

Para dúvidas ou problemas:
- Abra uma issue no GitHub
- Email: suporte@seudominio.com
- WhatsApp: +55 (XX) XXXXX-XXXX

## 🙏 Agradecimentos

- [Manus](https://manus.im) - Sistema de autenticação
- [shadcn/ui](https://ui.shadcn.com) - Componentes UI
- [Drizzle ORM](https://orm.drizzle.team) - ORM TypeScript
- [tRPC](https://trpc.io) - Type-safe APIs

---

**Desenvolvido com ❤️ por M Projetos**

**Última atualização**: 03/11/2025
**Versão**: 1.0.0
