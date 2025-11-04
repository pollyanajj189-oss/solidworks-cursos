# Guia Completo de Deploy - SolidWorks Cursos

## 📋 Índice
1. [Pré-requisitos](#pré-requisitos)
2. [Configuração do Banco de Dados](#configuração-do-banco-de-dados)
3. [Variáveis de Ambiente](#variáveis-de-ambiente)
4. [Deploy na Render](#deploy-na-render)
5. [Deploy na Vercel](#deploy-na-vercel)
6. [Deploy em VPS (Ubuntu)](#deploy-em-vps-ubuntu)
7. [Configuração de Domínio](#configuração-de-domínio)
8. [Pós-Deploy](#pós-deploy)
9. [Troubleshooting](#troubleshooting)

---

## ✅ Pré-requisitos

Antes de fazer o deploy, certifique-se de ter:

- [ ] Conta no serviço de hospedagem (Render, Vercel, VPS, etc.)
- [ ] Banco de dados MySQL configurado
- [ ] Conta AWS S3 (para upload de arquivos)
- [ ] Domínio próprio (opcional, mas recomendado)
- [ ] Git instalado localmente
- [ ] Node.js 18+ instalado

---

## 🗄️ Configuração do Banco de Dados

### Opção 1: PlanetScale (Recomendado)

1. Acesse [PlanetScale](https://planetscale.com)
2. Crie uma nova database
3. Copie a connection string
4. Aplique as migrações:
   ```bash
   pnpm db:push
   ```

### Opção 2: MySQL Local ou VPS

1. Instale MySQL:
   ```bash
   sudo apt update
   sudo apt install mysql-server
   ```

2. Crie o banco de dados:
   ```sql
   CREATE DATABASE solidworks_cursos;
   CREATE USER 'solidworks_user'@'localhost' IDENTIFIED BY 'senha_segura';
   GRANT ALL PRIVILEGES ON solidworks_cursos.* TO 'solidworks_user'@'localhost';
   FLUSH PRIVILEGES;
   ```

3. Configure a connection string:
   ```
   DATABASE_URL=mysql://solidworks_user:senha_segura@localhost:3306/solidworks_cursos
   ```

### Aplicar Migrações

Execute as migrações SQL na ordem:
```bash
# Conecte ao MySQL
mysql -u solidworks_user -p solidworks_cursos

# Execute cada arquivo de migração
source drizzle/0000_small_betty_ross.sql
source drizzle/0001_mute_thanos.sql
source drizzle/0002_sudden_goliath.sql
source drizzle/0003_add_mentorships_consultancies.sql
```

---

## 🔐 Variáveis de Ambiente

### Arquivo `.env` Completo

Crie um arquivo `.env` na raiz do projeto:

```bash
# ===== DATABASE =====
DATABASE_URL=mysql://user:password@host:3306/database_name

# ===== APPLICATION =====
NODE_ENV=production
PORT=3000

# ===== OWNER CONFIGURATION =====
# Este é o OpenID do primeiro administrador
# Obtenha fazendo login no Manus e verificando seu perfil
OWNER_OPEN_ID=seu_manus_open_id_aqui

# ===== SESSION =====
# Gere uma string aleatória segura
SESSION_SECRET=gere_uma_string_aleatoria_segura_aqui

# ===== AWS S3 (Para Upload de Arquivos) =====
AWS_ACCESS_KEY_ID=sua_access_key
AWS_SECRET_ACCESS_KEY=sua_secret_key
AWS_REGION=us-east-1
AWS_S3_BUCKET=nome-do-seu-bucket

# ===== PAYMENT GATEWAY (Opcional) =====
STRIPE_SECRET_KEY=sk_live_...
STRIPE_WEBHOOK_SECRET=whsec_...

# ===== EMAIL (Opcional) =====
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=seu_email@gmail.com
SMTP_PASS=sua_senha_de_app

# ===== URLS =====
APP_URL=https://seu-dominio.com
API_URL=https://seu-dominio.com/api
```

### Como Gerar SESSION_SECRET

```bash
# Opção 1: Node.js
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"

# Opção 2: OpenSSL
openssl rand -hex 32

# Opção 3: Online
# Acesse: https://generate-secret.vercel.app/32
```

### Como Obter OWNER_OPEN_ID

1. Acesse https://manus.im
2. Faça login
3. Vá em Configurações > Perfil
4. Copie seu OpenID
5. Cole na variável `OWNER_OPEN_ID`

---

## 🚀 Deploy na Render

### Passo 1: Preparar o Repositório

```bash
# Inicialize o Git (se ainda não foi feito)
git init
git add .
git commit -m "Preparar para deploy"

# Crie um repositório no GitHub e faça push
git remote add origin https://github.com/seu-usuario/seu-repo.git
git push -u origin main
```

### Passo 2: Criar Web Service

1. Acesse [Render Dashboard](https://dashboard.render.com)
2. Clique em "New +" > "Web Service"
3. Conecte seu repositório GitHub
4. Configure:
   - **Name**: solidworks-cursos
   - **Environment**: Node
   - **Build Command**: `pnpm install && pnpm build`
   - **Start Command**: `pnpm start`
   - **Plan**: Free ou Starter

### Passo 3: Configurar Variáveis de Ambiente

No painel do Render:
1. Vá em "Environment"
2. Adicione todas as variáveis do arquivo `.env`
3. Clique em "Save Changes"

### Passo 4: Deploy

1. Clique em "Manual Deploy" > "Deploy latest commit"
2. Aguarde o build completar (5-10 minutos)
3. Acesse a URL fornecida pelo Render

---

## ⚡ Deploy na Vercel

### Passo 1: Instalar Vercel CLI

```bash
npm i -g vercel
```

### Passo 2: Fazer Deploy

```bash
# Na raiz do projeto
vercel

# Siga as instruções:
# - Set up and deploy? Yes
# - Which scope? Sua conta
# - Link to existing project? No
# - Project name? solidworks-cursos
# - Directory? ./
# - Override settings? No
```

### Passo 3: Configurar Variáveis de Ambiente

```bash
# Adicione cada variável
vercel env add DATABASE_URL
vercel env add OWNER_OPEN_ID
vercel env add SESSION_SECRET
# ... adicione todas as variáveis necessárias
```

### Passo 4: Deploy de Produção

```bash
vercel --prod
```

---

## 🖥️ Deploy em VPS (Ubuntu)

### Passo 1: Conectar ao VPS

```bash
ssh root@seu-ip-vps
```

### Passo 2: Instalar Dependências

```bash
# Atualizar sistema
sudo apt update && sudo apt upgrade -y

# Instalar Node.js 18+
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install -y nodejs

# Instalar pnpm
npm install -g pnpm

# Instalar PM2 (gerenciador de processos)
npm install -g pm2

# Instalar Nginx
sudo apt install -y nginx

# Instalar MySQL
sudo apt install -y mysql-server
```

### Passo 3: Clonar Repositório

```bash
cd /var/www
git clone https://github.com/seu-usuario/seu-repo.git solidworks-cursos
cd solidworks-cursos
```

### Passo 4: Configurar Projeto

```bash
# Instalar dependências
pnpm install

# Criar arquivo .env
nano .env
# Cole todas as variáveis de ambiente

# Build do projeto
pnpm build
```

### Passo 5: Configurar PM2

```bash
# Iniciar aplicação
pm2 start dist/index.js --name solidworks-cursos

# Configurar para iniciar no boot
pm2 startup
pm2 save

# Ver logs
pm2 logs solidworks-cursos
```

### Passo 6: Configurar Nginx

```bash
# Criar configuração
sudo nano /etc/nginx/sites-available/solidworks-cursos
```

Cole a configuração:

```nginx
server {
    listen 80;
    server_name seu-dominio.com www.seu-dominio.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

Ative a configuração:

```bash
sudo ln -s /etc/nginx/sites-available/solidworks-cursos /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

### Passo 7: Configurar SSL (HTTPS)

```bash
# Instalar Certbot
sudo apt install -y certbot python3-certbot-nginx

# Obter certificado SSL
sudo certbot --nginx -d seu-dominio.com -d www.seu-dominio.com

# Renovação automática já está configurada
```

---

## 🌐 Configuração de Domínio

### Passo 1: Configurar DNS

No seu provedor de domínio (GoDaddy, Namecheap, etc.):

1. Adicione um registro A:
   - **Type**: A
   - **Name**: @
   - **Value**: IP do seu servidor
   - **TTL**: 3600

2. Adicione um registro CNAME (opcional):
   - **Type**: CNAME
   - **Name**: www
   - **Value**: seu-dominio.com
   - **TTL**: 3600

### Passo 2: Aguardar Propagação

- Propagação DNS pode levar de 1 a 48 horas
- Verifique em: https://dnschecker.org

---

## ✅ Pós-Deploy

### 1. Aplicar Migrações do Banco de Dados

```bash
# Se estiver usando Drizzle
pnpm db:push

# Ou execute manualmente os arquivos SQL
```

### 2. Criar Primeiro Usuário Admin

1. Acesse `https://seu-dominio.com/admin`
2. Faça login com a conta Manus configurada em `OWNER_OPEN_ID`
3. Você será automaticamente definido como admin

### 3. Testar Funcionalidades

- [ ] Login no painel admin
- [ ] Criar um curso de teste
- [ ] Enviar mensagem de contato
- [ ] Verificar se emails estão funcionando
- [ ] Testar upload de imagens

### 4. Configurar Backups

```bash
# Criar script de backup
nano /root/backup-db.sh
```

Cole:

```bash
#!/bin/bash
DATE=$(date +%Y%m%d_%H%M%S)
mysqldump -u solidworks_user -p solidworks_cursos > /root/backups/db_$DATE.sql
# Manter apenas últimos 7 dias
find /root/backups -name "db_*.sql" -mtime +7 -delete
```

Configure cron:

```bash
chmod +x /root/backup-db.sh
crontab -e
# Adicione: 0 2 * * * /root/backup-db.sh
```

### 5. Monitoramento

```bash
# Ver status da aplicação
pm2 status

# Ver logs em tempo real
pm2 logs solidworks-cursos --lines 100

# Ver uso de recursos
pm2 monit
```

---

## 🔧 Troubleshooting

### Erro: "Cannot connect to database"

**Solução**:
1. Verifique se `DATABASE_URL` está correta
2. Confirme que o banco de dados está acessível
3. Verifique firewall/security groups

### Erro: "Port 3000 already in use"

**Solução**:
```bash
# Encontrar processo usando a porta
sudo lsof -i :3000

# Matar processo
sudo kill -9 PID
```

### Erro: "Module not found"

**Solução**:
```bash
# Limpar cache e reinstalar
rm -rf node_modules
rm pnpm-lock.yaml
pnpm install
pnpm build
```

### Site não carrega após deploy

**Solução**:
1. Verifique logs: `pm2 logs`
2. Confirme que Nginx está rodando: `sudo systemctl status nginx`
3. Teste porta local: `curl http://localhost:3000`

### SSL não funciona

**Solução**:
```bash
# Renovar certificado
sudo certbot renew --dry-run

# Verificar configuração Nginx
sudo nginx -t
```

---

## 📊 Monitoramento e Analytics

### Configurar Umami (Opcional)

1. Instale Umami: https://umami.is
2. Adicione variáveis de ambiente:
   ```
   VITE_ANALYTICS_ENDPOINT=https://analytics.seu-dominio.com
   VITE_ANALYTICS_WEBSITE_ID=seu-website-id
   ```

### Logs de Aplicação

```bash
# Ver logs em tempo real
pm2 logs solidworks-cursos

# Salvar logs em arquivo
pm2 logs solidworks-cursos > logs.txt
```

---

## 🔄 Atualizações Futuras

Para atualizar o site após mudanças:

```bash
# No VPS
cd /var/www/solidworks-cursos
git pull origin main
pnpm install
pnpm build
pm2 restart solidworks-cursos
```

---

## 📞 Suporte

Para problemas durante o deploy:
- Documentação Render: https://render.com/docs
- Documentação Vercel: https://vercel.com/docs
- Documentação PM2: https://pm2.keymetrics.io/docs

---

**Última atualização**: 03/11/2025
**Versão**: 1.0.0
