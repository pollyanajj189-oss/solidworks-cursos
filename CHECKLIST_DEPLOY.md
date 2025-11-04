# ✅ Checklist de Deploy - Imprima e Acompanhe

## 📋 PREPARAÇÃO

- [ ] Extraí os arquivos do projeto
- [ ] Estou na pasta `solidworks-cursos`
- [ ] Tenho Git instalado (`git --version`)
- [ ] Tenho conta no GitHub
- [ ] Li o tutorial completo

---

## 🐙 GITHUB

### Criar Repositório
- [ ] Acessei https://github.com
- [ ] Cliquei em "+" → "New repository"
- [ ] Nome: `solidworks-cursos`
- [ ] Visibilidade: Private
- [ ] NÃO marquei nenhuma opção
- [ ] Cliquei em "Create repository"
- [ ] Copiei a URL do repositório

### Configurar Git Local
- [ ] `git config --global user.name "Meu Nome"`
- [ ] `git config --global user.email "meu@email.com"`
- [ ] `git init` (se necessário)
- [ ] `git add .`
- [ ] `git commit -m "Projeto completo"`

### Enviar Código
- [ ] `git remote add origin [URL]`
- [ ] `git branch -M main`
- [ ] Criei Personal Access Token no GitHub
- [ ] `git push -u origin main`
- [ ] Código apareceu no GitHub

---

## 🗄️ BANCO DE DADOS (PlanetScale)

### Criar Database
- [ ] Acessei https://planetscale.com
- [ ] Fiz login com GitHub
- [ ] Cliquei em "New database"
- [ ] Nome: `solidworks-cursos`
- [ ] Region: US East
- [ ] Plan: Hobby (Free)
- [ ] Cliquei em "Create database"

### Obter Connection String
- [ ] Cliquei na database criada
- [ ] Fui em "Connect"
- [ ] Selecionei "Node.js"
- [ ] Copiei a DATABASE_URL completa
- [ ] Salvei em local seguro

### Aplicar Migrações
- [ ] Abri o Console no PlanetScale
- [ ] Executei `0000_small_betty_ross.sql`
- [ ] Executei `0001_mute_thanos.sql`
- [ ] Executei `0002_sudden_goliath.sql`
- [ ] Executei `0003_add_mentorships_consultancies.sql`
- [ ] Todas executaram sem erro

---

## 🚀 RENDER

### Criar Conta
- [ ] Acessei https://render.com
- [ ] Cliquei em "Sign up with GitHub"
- [ ] Autorizei o Render

### Criar Web Service
- [ ] Cliquei em "New +" → "Web Service"
- [ ] Conectei o repositório `solidworks-cursos`
- [ ] Configurei Name: `solidworks-cursos`
- [ ] Configurei Region: Oregon
- [ ] Configurei Branch: `main`
- [ ] Configurei Runtime: Node
- [ ] Build Command: `pnpm install && pnpm build`
- [ ] Start Command: `pnpm start`
- [ ] Escolhi Instance Type (Free ou Starter)
- [ ] Cliquei em "Create Web Service"

### Configurar Variáveis de Ambiente
- [ ] Fui em "Environment"
- [ ] Adicionei `DATABASE_URL` (do PlanetScale)
- [ ] Adicionei `NODE_ENV` = `production`
- [ ] Obtive meu OpenID em https://manus.im
- [ ] Adicionei `OWNER_OPEN_ID` (meu OpenID)
- [ ] Gerei SESSION_SECRET em https://generate-secret.vercel.app/32
- [ ] Adicionei `SESSION_SECRET`
- [ ] Cliquei em "Save Changes"

### Aguardar Deploy
- [ ] Aguardei build completar
- [ ] Vi "Build successful"
- [ ] Vi "Deploy live"
- [ ] Copiei a URL do site

---

## 🧪 TESTES

### Testar Site Público
- [ ] Acessei a URL do Render
- [ ] Site carregou corretamente
- [ ] Navegação funciona
- [ ] Sem erros no console (F12)

### Testar Painel Admin
- [ ] Acessei `/admin`
- [ ] Fui redirecionado para login
- [ ] Fiz login com conta Manus
- [ ] Fui redirecionado de volta
- [ ] Vejo o painel admin
- [ ] Vejo menu com 7 itens:
  - [ ] Dashboard
  - [ ] Cursos
  - [ ] Depoimentos
  - [ ] Contatos
  - [ ] Alunos
  - [ ] Mentorias
  - [ ] Consultorias

### Testar Funcionalidades
- [ ] Cliquei em cada item do menu
- [ ] Todas as páginas carregam
- [ ] Não há erros
- [ ] Posso navegar entre páginas

---

## 🎯 CONFIGURAÇÕES OPCIONAIS

### AWS S3 (Upload de Arquivos)
- [ ] Criei bucket no S3
- [ ] Criei Access Key
- [ ] Adicionei variáveis no Render:
  - [ ] `AWS_ACCESS_KEY_ID`
  - [ ] `AWS_SECRET_ACCESS_KEY`
  - [ ] `AWS_REGION`
  - [ ] `AWS_S3_BUCKET`

### Stripe (Pagamentos)
- [ ] Criei conta no Stripe
- [ ] Obtive chaves de API
- [ ] Adicionei variáveis no Render:
  - [ ] `STRIPE_SECRET_KEY`
  - [ ] `STRIPE_WEBHOOK_SECRET`

### SMTP (Emails)
- [ ] Configurei conta de email
- [ ] Obtive credenciais SMTP
- [ ] Adicionei variáveis no Render:
  - [ ] `SMTP_HOST`
  - [ ] `SMTP_PORT`
  - [ ] `SMTP_USER`
  - [ ] `SMTP_PASS`

### Domínio Personalizado
- [ ] Comprei domínio
- [ ] Adicionei domínio no Render
- [ ] Configurei DNS no provedor
- [ ] Aguardei propagação
- [ ] SSL configurado automaticamente

---

## 📊 VERIFICAÇÃO FINAL

### Performance
- [ ] Site carrega em menos de 3 segundos
- [ ] Imagens otimizadas
- [ ] Sem erros no console

### Segurança
- [ ] HTTPS funcionando
- [ ] Variáveis de ambiente configuradas
- [ ] Apenas eu tenho acesso admin
- [ ] Senhas fortes configuradas

### Funcionalidade
- [ ] Todas as páginas funcionam
- [ ] Admin totalmente funcional
- [ ] Banco de dados conectado
- [ ] Migrações aplicadas

### Documentação
- [ ] Li o GUIA_PAINEL_ADMIN.md
- [ ] Sei como adicionar cursos
- [ ] Sei como gerenciar mentorias
- [ ] Sei como gerenciar consultorias

---

## 🎉 DEPLOY COMPLETO!

Data de conclusão: ___/___/______

URL do site: _________________________________

URL do admin: _________________________________

Notas:
_____________________________________________
_____________________________________________
_____________________________________________
_____________________________________________

---

## 📞 Suporte

Se algo não funcionou:

1. ✅ Verifiquei os logs no Render
2. ✅ Consultei TUTORIAL_GITHUB_RENDER.md
3. ✅ Verifiquei seção "Solução de Problemas"
4. ✅ Testei em navegador anônimo
5. ✅ Limpei cache e cookies

---

**Versão do Checklist:** 1.0.0  
**Data:** 03/11/2025  
**Status:** ✅ PRONTO PARA USO
