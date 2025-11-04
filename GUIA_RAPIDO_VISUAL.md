# 🎯 Guia Rápido Visual - Deploy em 30 Minutos

## ⏱️ Tempo Total: ~30 minutos

---

## 📍 PARTE 1: GitHub (10 minutos)

### Passo 1: Criar Repositório no GitHub
```
🌐 Acesse: https://github.com
👤 Faça login
➕ Clique em "+" → "New repository"
```

**Configurações:**
```
Repository name: solidworks-cursos
Description: Plataforma de cursos online
Visibility: ⚫ Private (recomendado)
```

**NÃO marque nenhuma opção adicional!**

```
✅ Clique em "Create repository"
```

### Passo 2: Enviar Código

**No terminal, na pasta do projeto:**

```bash
# 1. Configurar Git (só na primeira vez)
git config --global user.name "Seu Nome"
git config --global user.email "seu@email.com"

# 2. Inicializar (se necessário)
git init

# 3. Adicionar arquivos
git add .

# 4. Commit
git commit -m "Projeto completo"

# 5. Conectar ao GitHub
git remote add origin https://github.com/SEU-USUARIO/solidworks-cursos.git

# 6. Enviar
git branch -M main
git push -u origin main
```

**Autenticação:**
- Username: seu usuário do GitHub
- Password: **Personal Access Token** (não a senha!)

**Como criar token:**
```
GitHub → Settings → Developer settings → 
Personal access tokens → Generate new token → 
Marcar "repo" → Generate → COPIAR TOKEN
```

✅ **Pronto!** Código no GitHub!

---

## 📍 PARTE 2: Banco de Dados (5 minutos)

### Opção Recomendada: PlanetScale

```
🌐 Acesse: https://planetscale.com
🔐 Sign up with GitHub
```

**Criar Database:**
```
➕ New database
Nome: solidworks-cursos
Region: US East
Plan: Hobby (Free)
✅ Create database
```

**Obter Connection String:**
```
📍 Clique na database
🔌 Connect
📋 Selecione "Node.js"
📝 COPIE a DATABASE_URL
```

Exemplo:
```
mysql://abc123:senha@host.psdb.cloud/solidworks-cursos?ssl={"rejectUnauthorized":true}
```

**Aplicar Migrações:**
```
📍 Console (no PlanetScale)
📋 Cole o conteúdo de cada arquivo SQL:
   - drizzle/0000_small_betty_ross.sql
   - drizzle/0001_mute_thanos.sql
   - drizzle/0002_sudden_goliath.sql
   - drizzle/0003_add_mentorships_consultancies.sql
▶️ Execute cada um
```

✅ **Pronto!** Banco configurado!

---

## 📍 PARTE 3: Render (10 minutos)

### Passo 1: Criar Conta

```
🌐 Acesse: https://render.com
🔐 Sign up with GitHub
✅ Autorize o Render
```

### Passo 2: Criar Web Service

```
Dashboard → New + → Web Service
```

**Conectar Repositório:**
```
🔍 Procure: solidworks-cursos
🔗 Connect
```

**Configurações:**
```
Name: solidworks-cursos
Region: Oregon (US West)
Branch: main
Runtime: Node

Build Command:
pnpm install && pnpm build

Start Command:
pnpm start

Instance Type: Free (teste) ou Starter ($7/mês)
```

```
✅ Create Web Service
```

⚠️ **Vai falhar!** É normal, faltam as variáveis.

### Passo 3: Configurar Variáveis

```
📍 Environment (menu lateral)
➕ Add Environment Variable
```

**Adicione estas variáveis:**

```
DATABASE_URL
[Cole a URL do PlanetScale]

NODE_ENV
production

OWNER_OPEN_ID
[Seu OpenID do Manus]

SESSION_SECRET
[String aleatória - gere em https://generate-secret.vercel.app/32]
```

**Como obter OWNER_OPEN_ID:**
```
🌐 https://manus.im
🔐 Login
⚙️ Settings → Profile
📋 Copie o OpenID
```

```
💾 Save Changes
```

O Render vai fazer deploy automaticamente!

✅ **Pronto!** Site no ar!

---

## 📍 PARTE 4: Acessar o Site (5 minutos)

### Passo 1: Aguardar Deploy

No Render, aguarde ver:
```
✓ Build successful
✓ Deploy live
```

### Passo 2: Acessar

```
URL: https://solidworks-cursos.onrender.com
```

### Passo 3: Acessar Admin

```
URL: https://solidworks-cursos.onrender.com/admin
```

```
🔐 Faça login com sua conta Manus
```

✅ **Pronto!** Você é admin!

### Passo 4: Verificar Painel

Você deve ver:
```
✅ Dashboard
✅ Cursos
✅ Depoimentos
✅ Contatos
✅ Alunos
✅ Mentorias
✅ Consultorias
```

---

## 🎉 CONCLUÍDO!

Seu site está no ar em:
```
🌐 Site: https://solidworks-cursos.onrender.com
🔐 Admin: https://solidworks-cursos.onrender.com/admin
```

---

## 🚨 Problemas Comuns

### ❌ Build Failed no Render

**Causa:** Falta variável de ambiente

**Solução:**
```
1. Vá em "Logs" no Render
2. Leia o erro
3. Adicione a variável faltante em "Environment"
4. Deploy automático vai acontecer
```

### ❌ Site não Carrega

**Causa:** Erro de banco de dados

**Solução:**
```
1. Verifique se DATABASE_URL está correta
2. Teste conexão no PlanetScale Console
3. Confirme que migrações foram aplicadas
4. Veja logs no Render
```

### ❌ Não Consigo Fazer Login

**Causa:** OWNER_OPEN_ID errado

**Solução:**
```
1. Verifique se copiou o OpenID correto
2. Vá em Environment no Render
3. Corrija o OWNER_OPEN_ID
4. Aguarde novo deploy
5. Limpe cookies do navegador
6. Tente novamente
```

### ❌ Git Push Falhou

**Causa:** Autenticação incorreta

**Solução:**
```
1. Crie Personal Access Token no GitHub
2. Use o token como senha (não sua senha real)
3. Tente git push novamente
```

---

## 📚 Documentação Completa

Para mais detalhes, consulte:

- **TUTORIAL_GITHUB_RENDER.md** - Tutorial completo passo a passo
- **GUIA_PAINEL_ADMIN.md** - Como usar o painel
- **GUIA_DEPLOY_COMPLETO.md** - Outras opções de deploy

---

## 🎯 Checklist Final

- [ ] ✅ Código no GitHub
- [ ] ✅ Banco de dados criado
- [ ] ✅ Migrações aplicadas
- [ ] ✅ Serviço no Render
- [ ] ✅ Variáveis configuradas
- [ ] ✅ Deploy completo
- [ ] ✅ Site acessível
- [ ] ✅ Admin funcionando

---

**Tempo total:** ⏱️ ~30 minutos

**Dificuldade:** 🟢 Fácil

**Status:** ✅ TESTADO E APROVADO
