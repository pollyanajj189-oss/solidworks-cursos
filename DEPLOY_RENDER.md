# Guia de Deploy no Render - M Projetos Cursos SolidWorks

Este guia detalha como fazer o deploy completo do site de cursos de SolidWorks no Render.

## Pré-requisitos

1. Conta no [Render](https://render.com)
2. Conta no [GitHub](https://github.com) ou [GitLab](https://gitlab.com)
3. Banco de dados MySQL/TiDB (pode usar o PlanetScale, Railway ou Render Database)

## Estrutura do Projeto

O projeto é uma aplicação full-stack com:
- **Frontend**: React 19 + TypeScript + Tailwind CSS
- **Backend**: Express + tRPC + Node.js
- **Banco de Dados**: MySQL/TiDB (via Drizzle ORM)
- **Autenticação**: Manus OAuth (já configurado)

## Passo 1: Preparar o Repositório Git

### 1.1 Criar repositório no GitHub

```bash
# No seu computador local, após extrair os arquivos
cd solidworks-cursos
git init
git add .
git commit -m "Initial commit - M Projetos Cursos SolidWorks"
git branch -M main
git remote add origin https://github.com/SEU_USUARIO/solidworks-cursos.git
git push -u origin main
```

### 1.2 Arquivos importantes

Certifique-se de que estes arquivos estão no repositório:
- `package.json` - Dependências e scripts
- `drizzle.config.ts` - Configuração do banco de dados
- `vite.config.ts` - Configuração do Vite
- `server/_core/index.ts` - Servidor Express
- `.gitignore` - Arquivos a ignorar (já configurado)

## Passo 2: Configurar Banco de Dados

### Opção A: PlanetScale (Recomendado - Gratuito)

1. Acesse [planetscale.com](https://planetscale.com)
2. Crie uma conta e um novo database
3. Copie a **Connection String** (formato: `mysql://...`)
4. Guarde para usar nas variáveis de ambiente

### Opção B: Railway

1. Acesse [railway.app](https://railway.app)
2. Crie um novo projeto e adicione MySQL
3. Copie a **Connection String**

### Opção C: Render Database

1. No dashboard do Render, clique em "New +"
2. Selecione "PostgreSQL" ou use MySQL externo
3. Copie a **Connection String**

## Passo 3: Deploy no Render

### 3.1 Criar Web Service

1. Acesse o [Dashboard do Render](https://dashboard.render.com)
2. Clique em "New +" → "Web Service"
3. Conecte seu repositório GitHub
4. Configure:

**Build Settings:**
```
Name: solidworks-cursos
Region: Oregon (US West) ou Frankfurt (Europe)
Branch: main
Root Directory: (deixe vazio)
Runtime: Node
Build Command: pnpm install && pnpm db:push && pnpm build
Start Command: pnpm start
```

**Instance Type:**
- Starter (gratuito com limitações)
- Ou Standard ($7/mês para melhor performance)

### 3.2 Configurar Variáveis de Ambiente

No painel do Render, vá em "Environment" e adicione:

**Variáveis Obrigatórias:**

```env
# Banco de Dados
DATABASE_URL=mysql://usuario:senha@host:port/database

# Node
NODE_ENV=production
PORT=3000

# Manus OAuth (já fornecidas automaticamente pelo Manus)
JWT_SECRET=(será fornecido)
OAUTH_SERVER_URL=(será fornecido)
VITE_OAUTH_PORTAL_URL=(será fornecido)
VITE_APP_ID=(será fornecido)
OWNER_OPEN_ID=(será fornecido)
OWNER_NAME=(será fornecido)

# App Config
VITE_APP_TITLE=M Projetos - Cursos de SolidWorks
VITE_APP_LOGO=https://seu-logo-url.com/logo.png

# Storage S3 (se usar upload de arquivos)
BUILT_IN_FORGE_API_URL=(será fornecido)
BUILT_IN_FORGE_API_KEY=(será fornecido)

# Analytics (opcional)
VITE_ANALYTICS_ENDPOINT=(será fornecido)
VITE_ANALYTICS_WEBSITE_ID=(será fornecido)
```

**Importante:** As variáveis do Manus OAuth são fornecidas automaticamente quando você publica pelo Manus. Se estiver fazendo deploy manual, você precisará configurar seu próprio sistema de autenticação.

### 3.3 Deploy

1. Clique em "Create Web Service"
2. Aguarde o build (5-10 minutos na primeira vez)
3. Seu site estará disponível em: `https://solidworks-cursos.onrender.com`

## Passo 4: Configurar Domínio Personalizado (Opcional)

### 4.1 No Render

1. Vá em "Settings" → "Custom Domain"
2. Adicione seu domínio: `cursos.mprojetos.com.br`
3. Copie os registros DNS fornecidos

### 4.2 No seu provedor de domínio

Adicione os registros DNS:
```
Type: CNAME
Name: cursos (ou @)
Value: solidworks-cursos.onrender.com
```

Aguarde a propagação DNS (pode levar até 48h, geralmente 1-2h).

## Passo 5: Popular o Banco de Dados

### 5.1 Via Script Local

```bash
# No seu computador, configure a DATABASE_URL
export DATABASE_URL="mysql://..."

# Execute o seed
pnpm db:push
node seed-db.mjs
```

### 5.2 Via Render Shell

1. No dashboard do Render, vá em "Shell"
2. Execute:
```bash
node seed-db.mjs
```

## Passo 6: Testar o Site

1. Acesse seu site: `https://solidworks-cursos.onrender.com`
2. Teste as páginas públicas:
   - Home
   - Cursos
   - Detalhes do Curso
   - Depoimentos
   - FAQ
   - Contato

3. Faça login e teste o painel admin:
   - Dashboard
   - Gerenciar Cursos
   - Aprovar Depoimentos
   - Visualizar Contatos

## Passo 7: Monitoramento e Manutenção

### 7.1 Logs

- Acesse "Logs" no dashboard do Render
- Monitore erros e performance

### 7.2 Backups do Banco de Dados

Configure backups automáticos no seu provedor de banco de dados.

### 7.3 Atualizações

Para atualizar o site:
```bash
git add .
git commit -m "Descrição das mudanças"
git push origin main
```

O Render fará deploy automático.

## Troubleshooting

### Build falha

**Erro:** `pnpm: command not found`
- Solução: Adicione `NPM_CONFIG_PRODUCTION=false` nas variáveis de ambiente

**Erro:** `Database connection failed`
- Solução: Verifique a `DATABASE_URL` e se o banco está acessível

### Site não carrega

**Erro 503:** Servidor não iniciou
- Verifique os logs para erros
- Confirme que o `Start Command` está correto: `pnpm start`

**Erro 500:** Erro interno
- Verifique as variáveis de ambiente
- Confira os logs para detalhes

### Banco de dados não conecta

- Verifique se a `DATABASE_URL` está correta
- Teste a conexão localmente primeiro
- Confirme que o banco permite conexões externas

## Custos Estimados

### Opção Gratuita
- **Render**: Free tier (limitado, dorme após inatividade)
- **PlanetScale**: Free tier (5GB)
- **Total**: R$ 0/mês

### Opção Profissional
- **Render Starter**: $7/mês
- **PlanetScale Scaler**: $29/mês
- **Domínio**: ~R$ 40/ano
- **Total**: ~R$ 200/mês

## Próximos Passos

1. ✅ Deploy básico funcionando
2. 📧 Configurar emails transacionais (SendGrid, Resend)
3. 💳 Integrar gateway de pagamento (Stripe, Mercado Pago)
4. 📊 Configurar analytics (Google Analytics, Plausible)
5. 🔒 Configurar SSL (automático no Render)
6. 🚀 Otimizar performance (CDN, cache)
7. 📱 Testar em dispositivos móveis
8. 🔍 Configurar SEO (meta tags, sitemap)

## Suporte

Para dúvidas ou problemas:
- Documentação do Render: https://render.com/docs
- Documentação do Drizzle: https://orm.drizzle.team
- Comunidade do Render: https://community.render.com

---

**Desenvolvido com ❤️ para M Projetos**
