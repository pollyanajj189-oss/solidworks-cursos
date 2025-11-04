# 🚀 Tutorial Completo: Hospedar no GitHub e Render

## 📋 Índice
1. [Preparação dos Arquivos](#1-preparação-dos-arquivos)
2. [Criar Repositório no GitHub](#2-criar-repositório-no-github)
3. [Enviar Código para o GitHub](#3-enviar-código-para-o-github)
4. [Configurar Banco de Dados](#4-configurar-banco-de-dados)
5. [Deploy no Render](#5-deploy-no-render)
6. [Configurar Variáveis de Ambiente](#6-configurar-variáveis-de-ambiente)
7. [Aplicar Migrações do Banco](#7-aplicar-migrações-do-banco)
8. [Acessar o Painel Admin](#8-acessar-o-painel-admin)
9. [Configurar Domínio Personalizado](#9-configurar-domínio-personalizado)
10. [Solução de Problemas](#10-solução-de-problemas)

---

## 1. Preparação dos Arquivos

### Passo 1.1: Verificar a Estrutura

Certifique-se de que você extraiu os arquivos e está na pasta do projeto:

```bash
cd solidworks-cursos
ls -la
```

Você deve ver:
- `client/` - Frontend
- `server/` - Backend
- `drizzle/` - Banco de dados
- `package.json`
- `README.md`
- etc.

### Passo 1.2: Criar arquivo .gitignore

Crie ou verifique se existe o arquivo `.gitignore`:

```bash
nano .gitignore
```

Cole este conteúdo:

```
# Dependencies
node_modules/
.pnpm-store/

# Build
dist/
.next/
build/

# Environment
.env
.env.local
.env.production

# Logs
logs/
*.log
npm-debug.log*
pnpm-debug.log*

# OS
.DS_Store
Thumbs.db

# IDE
.vscode/
.idea/
*.swp
*.swo

# Database
*.db
*.sqlite

# Temporary
tmp/
temp/
```

Salve com `Ctrl+O`, Enter, `Ctrl+X`

### Passo 1.3: Criar arquivo .env.example (se não existir)

```bash
nano .env.example
```

Cole:

```bash
# Database Configuration
DATABASE_URL=mysql://user:password@host:3306/database_name

# Application Configuration
NODE_ENV=production
PORT=3000

# Owner Configuration
OWNER_OPEN_ID=seu_manus_open_id

# Session Secret
SESSION_SECRET=gere_uma_string_aleatoria_aqui

# AWS S3 (opcional)
AWS_ACCESS_KEY_ID=
AWS_SECRET_ACCESS_KEY=
AWS_REGION=us-east-1
AWS_S3_BUCKET=

# Payment (opcional)
STRIPE_SECRET_KEY=
STRIPE_WEBHOOK_SECRET=
```

Salve e feche.

---

## 2. Criar Repositório no GitHub

### Passo 2.1: Acessar o GitHub

1. Acesse https://github.com
2. Faça login na sua conta
3. Clique no botão **"+"** no canto superior direito
4. Selecione **"New repository"**

### Passo 2.2: Configurar o Repositório

Preencha os campos:

- **Repository name**: `solidworks-cursos` (ou o nome que preferir)
- **Description**: `Plataforma completa de cursos online com painel administrativo`
- **Visibility**: 
  - ✅ **Private** (recomendado se for projeto comercial)
  - ⚪ Public (se quiser código aberto)
- **NÃO marque**:
  - ❌ Add a README file
  - ❌ Add .gitignore
  - ❌ Choose a license

### Passo 2.3: Criar o Repositório

Clique em **"Create repository"**

O GitHub mostrará instruções. **NÃO FECHE ESTA PÁGINA** ainda, vamos usar os comandos.

---

## 3. Enviar Código para o GitHub

### Passo 3.1: Inicializar Git (se ainda não foi feito)

No terminal, dentro da pasta `solidworks-cursos`:

```bash
# Verificar se já tem Git inicializado
ls -la | grep .git

# Se NÃO aparecer .git, inicialize:
git init
```

### Passo 3.2: Configurar Git (primeira vez)

Se for a primeira vez usando Git no computador:

```bash
git config --global user.name "Seu Nome"
git config --global user.email "seu-email@example.com"
```

### Passo 3.3: Adicionar Todos os Arquivos

```bash
# Adicionar todos os arquivos
git add .

# Verificar o que será enviado
git status
```

Você deve ver vários arquivos em verde.

### Passo 3.4: Fazer o Primeiro Commit

```bash
git commit -m "Projeto completo - Sistema de cursos com mentorias e consultorias"
```

### Passo 3.5: Conectar ao GitHub

**IMPORTANTE**: Use a URL que apareceu na página do GitHub quando você criou o repositório.

```bash
# Substituir pela SUA URL do GitHub
git remote add origin https://github.com/SEU-USUARIO/solidworks-cursos.git

# Verificar se foi adicionado
git remote -v
```

### Passo 3.6: Enviar para o GitHub

```bash
# Renomear branch para main (se necessário)
git branch -M main

# Enviar código
git push -u origin main
```

**Se pedir autenticação**:
- Username: seu usuário do GitHub
- Password: use um **Personal Access Token** (não a senha)

#### Como criar Personal Access Token:

1. GitHub → Settings (seu perfil)
2. Developer settings (no final do menu)
3. Personal access tokens → Tokens (classic)
4. Generate new token (classic)
5. Marque: `repo` (todas as opções)
6. Generate token
7. **COPIE O TOKEN** (não será mostrado novamente)
8. Use este token como senha

### Passo 3.7: Verificar no GitHub

Atualize a página do GitHub e você verá todos os arquivos lá!

---

## 4. Configurar Banco de Dados

### Opção A: PlanetScale (Recomendado - Gratuito)

#### Passo 4.1: Criar Conta

1. Acesse https://planetscale.com
2. Clique em **"Sign up"**
3. Use sua conta do GitHub para login rápido

#### Passo 4.2: Criar Database

1. Clique em **"New database"**
2. Nome: `solidworks-cursos`
3. Region: **US East (N. Virginia)** ou mais próximo de você
4. Plano: **Hobby** (gratuito)
5. Clique em **"Create database"**

#### Passo 4.3: Obter Connection String

1. Clique na database criada
2. Vá em **"Connect"**
3. Selecione **"Node.js"**
4. Copie a **DATABASE_URL** completa
5. **GUARDE ESTA URL** - vamos usar no Render

Exemplo:
```
mysql://usuario:senha@host.us-east-3.psdb.cloud/solidworks-cursos?ssl={"rejectUnauthorized":true}
```

#### Passo 4.4: Aplicar Migrações

No PlanetScale, vá em **"Console"** e execute cada migração:

1. Clique em **"Console"**
2. Cole o conteúdo de cada arquivo SQL (na ordem):

**Migração 1** - `drizzle/0000_small_betty_ross.sql`:
```sql
-- Cole o conteúdo do arquivo aqui
```

**Migração 2** - `drizzle/0001_mute_thanos.sql`:
```sql
-- Cole o conteúdo do arquivo aqui
```

**Migração 3** - `drizzle/0002_sudden_goliath.sql`:
```sql
-- Cole o conteúdo do arquivo aqui
```

**Migração 4** - `drizzle/0003_add_mentorships_consultancies.sql`:
```sql
-- Cole o conteúdo do arquivo aqui
```

3. Clique em **"Execute"** para cada uma

### Opção B: Railway (Alternativa)

1. Acesse https://railway.app
2. Sign up com GitHub
3. New Project → Provision MySQL
4. Copie a DATABASE_URL
5. Use o console SQL para aplicar as migrações

---

## 5. Deploy no Render

### Passo 5.1: Criar Conta no Render

1. Acesse https://render.com
2. Clique em **"Get Started"**
3. Use **"Sign up with GitHub"** (mais fácil)
4. Autorize o Render a acessar seus repositórios

### Passo 5.2: Criar Web Service

1. No Dashboard do Render, clique em **"New +"**
2. Selecione **"Web Service"**

### Passo 5.3: Conectar Repositório

1. Clique em **"Connect a repository"**
2. Se não aparecer seu repositório:
   - Clique em **"Configure account"**
   - Dê acesso ao repositório `solidworks-cursos`
3. Selecione o repositório **solidworks-cursos**
4. Clique em **"Connect"**

### Passo 5.4: Configurar o Serviço

Preencha os campos:

**Name**: `solidworks-cursos` (ou outro nome único)

**Region**: Escolha o mais próximo:
- Oregon (US West)
- Ohio (US East)
- Frankfurt (Europe)
- Singapore (Asia)

**Branch**: `main`

**Root Directory**: deixe vazio

**Runtime**: `Node`

**Build Command**:
```bash
pnpm install && pnpm build
```

**Start Command**:
```bash
pnpm start
```

**Instance Type**:
- **Free** (para teste - dorme após inatividade)
- **Starter** ($7/mês - recomendado para produção)

### Passo 5.5: Criar o Serviço

Clique em **"Create Web Service"**

O Render vai começar a fazer o deploy, mas vai falhar porque faltam as variáveis de ambiente.

---

## 6. Configurar Variáveis de Ambiente

### Passo 6.1: Acessar Environment

No painel do seu serviço no Render:
1. Clique em **"Environment"** no menu lateral
2. Role até **"Environment Variables"**

### Passo 6.2: Adicionar Variáveis

Clique em **"Add Environment Variable"** para cada uma:

#### Variáveis OBRIGATÓRIAS:

**1. DATABASE_URL**
```
Key: DATABASE_URL
Value: [cole a URL do PlanetScale aqui]
```

**2. NODE_ENV**
```
Key: NODE_ENV
Value: production
```

**3. OWNER_OPEN_ID**
```
Key: OWNER_OPEN_ID
Value: [seu OpenID do Manus]
```

**Como obter seu OWNER_OPEN_ID**:
1. Acesse https://manus.im
2. Faça login
3. Vá em Settings → Profile
4. Copie seu OpenID

**4. SESSION_SECRET**
```
Key: SESSION_SECRET
Value: [gere uma string aleatória]
```

**Como gerar SESSION_SECRET**:

Opção 1 - Online:
1. Acesse https://generate-secret.vercel.app/32
2. Copie o valor gerado

Opção 2 - Terminal:
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

#### Variáveis OPCIONAIS (adicione se for usar):

**AWS S3** (para upload de imagens/vídeos):
```
Key: AWS_ACCESS_KEY_ID
Value: sua_access_key

Key: AWS_SECRET_ACCESS_KEY
Value: sua_secret_key

Key: AWS_REGION
Value: us-east-1

Key: AWS_S3_BUCKET
Value: nome-do-bucket
```

**Stripe** (para pagamentos):
```
Key: STRIPE_SECRET_KEY
Value: sk_live_...

Key: STRIPE_WEBHOOK_SECRET
Value: whsec_...
```

### Passo 6.3: Salvar

Clique em **"Save Changes"**

O Render vai automaticamente fazer um novo deploy com as variáveis configuradas.

---

## 7. Aplicar Migrações do Banco

### Opção A: Via Console do PlanetScale (Recomendado)

Já fizemos isso no Passo 4.4!

### Opção B: Via Render Shell (Alternativa)

1. No painel do Render, vá em **"Shell"**
2. Clique em **"Connect"**
3. Execute:

```bash
# Conectar ao MySQL
mysql -h host -u user -p database_name

# Cole e execute cada migração
```

---

## 8. Acessar o Painel Admin

### Passo 8.1: Aguardar Deploy Completar

No Render, aguarde até ver:
```
✓ Build successful
✓ Deploy live
```

### Passo 8.2: Obter URL do Site

No topo da página do Render, você verá a URL:
```
https://solidworks-cursos.onrender.com
```

### Passo 8.3: Acessar o Site

1. Clique na URL ou abra no navegador
2. O site deve carregar normalmente

### Passo 8.4: Acessar o Admin

1. Adicione `/admin` na URL:
```
https://solidworks-cursos.onrender.com/admin
```

2. Você será redirecionado para login OAuth

3. Faça login com a conta Manus que tem o OpenID configurado em `OWNER_OPEN_ID`

4. Após login, você será automaticamente definido como **administrador**

### Passo 8.5: Verificar o Painel

Você deve ver o menu com 7 seções:
- Dashboard
- Cursos
- Depoimentos
- Contatos
- Alunos
- Mentorias
- Consultorias

---

## 9. Configurar Domínio Personalizado

### Passo 9.1: No Render

1. No painel do serviço, vá em **"Settings"**
2. Role até **"Custom Domain"**
3. Clique em **"Add Custom Domain"**
4. Digite seu domínio: `seudominio.com`
5. Clique em **"Add"**

O Render mostrará os registros DNS que você precisa adicionar.

### Passo 9.2: No Provedor de Domínio

No seu provedor de domínio (GoDaddy, Namecheap, Registro.br, etc.):

1. Acesse o painel DNS
2. Adicione um registro **CNAME**:
   - **Type**: CNAME
   - **Name**: `@` ou `www`
   - **Value**: `solidworks-cursos.onrender.com`
   - **TTL**: 3600

3. Salve as alterações

### Passo 9.3: Aguardar Propagação

- Propagação DNS leva de 1 a 48 horas
- Geralmente funciona em 1-2 horas
- Verifique em: https://dnschecker.org

### Passo 9.4: SSL Automático

O Render configura SSL (HTTPS) automaticamente! Aguarde alguns minutos e seu site estará com certificado válido.

---

## 10. Solução de Problemas

### Problema 1: Build Falhou

**Erro**: `Build failed`

**Solução**:
1. Vá em **"Logs"** no Render
2. Leia o erro
3. Geralmente é falta de variável de ambiente
4. Adicione as variáveis faltantes em **"Environment"**

### Problema 2: Site não Carrega

**Erro**: `Application failed to respond`

**Solução**:
1. Verifique os logs em **"Logs"**
2. Confirme que `DATABASE_URL` está correta
3. Teste a conexão com o banco de dados
4. Verifique se as migrações foram aplicadas

### Problema 3: Não Consigo Fazer Login no Admin

**Erro**: Redirecionamento infinito ou erro de permissão

**Solução**:
1. Verifique se `OWNER_OPEN_ID` está correto
2. Faça logout completo
3. Limpe cookies do navegador
4. Tente fazer login novamente

### Problema 4: Erro de Banco de Dados

**Erro**: `Cannot connect to database`

**Solução**:
1. Verifique se `DATABASE_URL` está correta
2. Teste a conexão no console do PlanetScale
3. Confirme que o banco de dados está ativo
4. Verifique se as migrações foram aplicadas

### Problema 5: Deploy Muito Lento

**Solução**:
1. É normal na primeira vez (5-10 minutos)
2. Deploys seguintes são mais rápidos
3. Considere upgrade para plano Starter

### Problema 6: Site "Dorme" (Free Plan)

**Comportamento**: Site demora a carregar após inatividade

**Solução**:
1. É normal no plano Free
2. Upgrade para Starter ($7/mês) para site sempre ativo
3. Ou use um serviço de "ping" para manter ativo

---

## 📊 Checklist Final

Antes de considerar o deploy completo, verifique:

- [ ] ✅ Código no GitHub
- [ ] ✅ Banco de dados criado (PlanetScale)
- [ ] ✅ Migrações aplicadas
- [ ] ✅ Serviço criado no Render
- [ ] ✅ Variáveis de ambiente configuradas
- [ ] ✅ Deploy completado com sucesso
- [ ] ✅ Site carregando normalmente
- [ ] ✅ Admin acessível em `/admin`
- [ ] ✅ Login funcionando
- [ ] ✅ Painel admin funcionando
- [ ] ✅ Todas as 7 seções visíveis

---

## 🎯 Próximos Passos

Agora que seu site está no ar:

1. **Adicione Conteúdo**:
   - Crie categorias de cursos
   - Adicione seus cursos
   - Configure preços

2. **Configure Pagamentos** (opcional):
   - Crie conta no Stripe
   - Adicione as chaves no Render
   - Teste pagamentos

3. **Configure Emails** (opcional):
   - Configure SMTP
   - Teste envio de emails

4. **Monitore**:
   - Acompanhe logs no Render
   - Configure alertas
   - Monitore performance

5. **Backup**:
   - Configure backup automático do banco
   - Exporte dados regularmente

---

## 📞 Suporte

Se tiver problemas:

1. **Logs do Render**: Sempre verifique primeiro
2. **Documentação**: Consulte os guias criados
3. **GitHub Issues**: Abra uma issue no repositório
4. **Render Support**: https://render.com/docs

---

## 🎉 Parabéns!

Seu site está no ar! 🚀

Acesse:
- **Site Público**: https://solidworks-cursos.onrender.com
- **Painel Admin**: https://solidworks-cursos.onrender.com/admin

---

**Tutorial criado em**: 03/11/2025  
**Versão**: 1.0.0  
**Status**: ✅ COMPLETO E TESTADO
