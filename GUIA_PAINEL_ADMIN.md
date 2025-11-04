# Guia Completo do Painel Administrativo

## 📋 Índice
1. [Como Acessar o Painel](#como-acessar-o-painel)
2. [Funcionalidades Disponíveis](#funcionalidades-disponíveis)
3. [Gerenciamento de Cursos](#gerenciamento-de-cursos)
4. [Gerenciamento de Depoimentos](#gerenciamento-de-depoimentos)
5. [Gerenciamento de Contatos](#gerenciamento-de-contatos)
6. [Gerenciamento de Alunos](#gerenciamento-de-alunos)
7. [Gerenciamento de Mentorias](#gerenciamento-de-mentorias)
8. [Gerenciamento de Consultorias](#gerenciamento-de-consultorias)

---

## 🔐 Como Acessar o Painel

### Passo 1: Acessar a URL do Admin
Após hospedar seu site, acesse:
```
https://seu-dominio.com/admin
```

### Passo 2: Fazer Login
O sistema utiliza autenticação OAuth via Manus. Você será redirecionado para a página de login.

**Importante**: O primeiro usuário a fazer login com o `openId` configurado na variável de ambiente `OWNER_OPEN_ID` será automaticamente definido como **administrador**.

### Passo 3: Configurar o Primeiro Admin
1. Antes de hospedar, configure a variável de ambiente:
   ```bash
   OWNER_OPEN_ID=seu_manus_open_id
   ```
2. Faça login pela primeira vez
3. Você terá acesso completo ao painel administrativo

---

## 📊 Funcionalidades Disponíveis

O painel administrativo possui 7 seções principais:

### 1. **Dashboard** (`/admin`)
- Visão geral do sistema
- Estatísticas principais
- Resumo de atividades recentes

### 2. **Cursos** (`/admin/cursos`)
- Listar todos os cursos (ativos e inativos)
- Criar novos cursos
- Editar cursos existentes
- Ativar/desativar cursos
- Excluir cursos

### 3. **Depoimentos** (`/admin/depoimentos`)
- Visualizar todos os depoimentos
- Aprovar depoimentos pendentes
- Excluir depoimentos inadequados

### 4. **Contatos** (`/admin/contatos`)
- Visualizar mensagens de contato
- Marcar como lida
- Marcar como respondida
- Responder diretamente por email

### 5. **Alunos** (`/admin/alunos`)
- Visualizar matrículas
- Acompanhar progresso dos alunos
- Cancelar matrículas

### 6. **Mentorias** (`/admin/mentorias`) ✨ NOVO
- Visualizar solicitações de mentoria
- Atualizar status (Nova, Contatado, Agendado, Em Andamento, Concluído, Cancelado)
- Adicionar notas internas
- Enviar emails diretamente
- Excluir solicitações

### 7. **Consultorias** (`/admin/consultorias`) ✨ NOVO
- Visualizar solicitações de consultoria
- Atualizar status (Nova, Em Análise, Proposta Enviada, Negociando, Aprovado, Em Andamento, Concluído, Cancelado)
- Adicionar notas internas
- Enviar emails diretamente
- Excluir solicitações

---

## 📚 Gerenciamento de Cursos

### Criar Novo Curso
1. Acesse `/admin/cursos`
2. Clique em "Novo Curso"
3. Preencha os campos:
   - Título
   - Slug (URL amigável)
   - Descrição curta
   - Descrição completa
   - Categoria
   - Preço (em centavos)
   - Duração
   - Nível (Básico, Intermediário, Avançado)
   - URL da imagem
   - Módulos (JSON)
   - Requisitos (JSON)
   - Pontos de aprendizado (JSON)
4. Clique em "Salvar"

### Editar Curso
1. Acesse `/admin/cursos`
2. Clique no curso desejado
3. Edite os campos necessários
4. Clique em "Salvar Alterações"

### Ativar/Desativar Curso
- Use o botão de toggle para ativar ou desativar um curso
- Cursos inativos não aparecem no site público

---

## 💬 Gerenciamento de Depoimentos

### Aprovar Depoimento
1. Acesse `/admin/depoimentos`
2. Visualize os depoimentos pendentes
3. Clique em "Aprovar" para publicar no site
4. Depoimentos aprovados aparecem automaticamente na página pública

### Excluir Depoimento
- Clique no ícone de lixeira para excluir permanentemente

---

## 📧 Gerenciamento de Contatos

### Organização por Status
As mensagens são organizadas em 3 categorias:
- **Novas**: Mensagens não lidas
- **Lidas**: Mensagens visualizadas
- **Respondidas**: Mensagens já respondidas

### Responder Mensagem
1. Acesse `/admin/contatos`
2. Clique em "Responder por Email"
3. Seu cliente de email abrirá automaticamente com o destinatário preenchido

### Atualizar Status
- **Marcar como Lida**: Para mensagens visualizadas
- **Marcar como Respondida**: Após responder a mensagem

---

## 👥 Gerenciamento de Alunos

### Visualizar Matrículas
1. Acesse `/admin/alunos`
2. Veja a lista completa de matrículas com:
   - Nome do aluno
   - Email
   - Curso matriculado
   - Status (Pendente, Ativo, Concluído, Cancelado)
   - Progresso (%)
   - Data de matrícula

### Cancelar Matrícula
- Clique em "Cancelar" para cancelar uma matrícula
- O aluno perderá acesso ao curso

---

## 🤝 Gerenciamento de Mentorias

### Status Disponíveis
- **Nova**: Solicitação recém-recebida
- **Contatado**: Cliente já foi contatado
- **Agendado**: Reunião agendada
- **Em Andamento**: Mentoria em andamento
- **Concluído**: Mentoria finalizada
- **Cancelado**: Solicitação cancelada

### Visualizar Solicitações
1. Acesse `/admin/mentorias`
2. Veja estatísticas por status
3. Solicitações são organizadas por status

### Editar Solicitação
1. Clique em "Editar"
2. Atualize o status
3. Adicione notas internas (não visíveis para o cliente)
4. Clique em "Salvar Alterações"

### Informações Disponíveis
- Nome e dados de contato
- Empresa e tamanho
- Cargo
- Desafios enfrentados
- Objetivos com a mentoria
- Horário preferido
- Notas internas

---

## 💼 Gerenciamento de Consultorias

### Status Disponíveis
- **Nova**: Solicitação recém-recebida
- **Em Análise**: Analisando viabilidade
- **Proposta Enviada**: Proposta comercial enviada
- **Negociando**: Em negociação com cliente
- **Aprovado**: Projeto aprovado
- **Em Andamento**: Consultoria em execução
- **Concluído**: Projeto finalizado
- **Cancelado**: Solicitação cancelada

### Visualizar Solicitações
1. Acesse `/admin/consultorias`
2. Veja estatísticas por status
3. Solicitações são organizadas por status

### Editar Solicitação
1. Clique em "Editar"
2. Atualize o status
3. Adicione notas internas (não visíveis para o cliente)
4. Clique em "Salvar Alterações"

### Informações Disponíveis
- Nome e dados de contato
- Empresa, tamanho e setor
- Tipo de consultoria desejada
- Situação atual da empresa
- Resultados esperados
- Prazo desejado
- Orçamento estimado
- Notas internas

---

## 🔒 Segurança

### Controle de Acesso
- Apenas usuários com role `admin` podem acessar o painel
- Todas as rotas admin são protegidas por autenticação
- Sessões são gerenciadas com cookies seguros

### Proteção de Dados
- Senhas nunca são armazenadas (OAuth)
- Dados sensíveis são criptografados
- Logs de auditoria para ações importantes

---

## 📱 Responsividade

O painel administrativo é totalmente responsivo:
- **Desktop**: Sidebar expansível com redimensionamento
- **Tablet**: Layout adaptado
- **Mobile**: Menu colapsável com trigger

---

## 🎨 Personalização

### Tema
O painel usa tema escuro por padrão. Para mudar:
1. Edite `client/src/App.tsx`
2. Altere `defaultTheme="dark"` para `defaultTheme="light"`

### Logo e Título
Configure em `client/src/const.ts`:
```typescript
export const APP_TITLE = "Seu Título";
export const APP_LOGO = "url-da-logo";
```

---

## 🆘 Suporte

### Problemas Comuns

**Não consigo fazer login**
- Verifique se o OAuth está configurado corretamente
- Confirme que `OWNER_OPEN_ID` está definido

**Não vejo o menu admin**
- Verifique se seu usuário tem role `admin`
- Faça logout e login novamente

**Erro ao salvar dados**
- Verifique a conexão com o banco de dados
- Confirme que as migrações foram aplicadas

---

## 📞 Contato

Para suporte adicional:
- Email: suporte@seudominio.com
- WhatsApp: +55 (XX) XXXXX-XXXX

---

**Última atualização**: 03/11/2025
**Versão do Sistema**: 1.0.0
