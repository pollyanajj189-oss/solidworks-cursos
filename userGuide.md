# M Projetos - Cursos de SolidWorks

**Propósito:** Plataforma completa para venda e gerenciamento de cursos profissionais de SolidWorks, com área pública para visitantes e painel administrativo para gestão de conteúdo.

**Acesso:** Site público acessível a todos. Painel administrativo requer autenticação (apenas administradores).

---

## Powered by Manus

Este site foi desenvolvido com tecnologias modernas e escaláveis:

**Frontend:** React 19 + TypeScript + Tailwind CSS 4 + shadcn/ui para interface responsiva e moderna

**Backend:** Node.js + Express 4 + tRPC 11 para API type-safe com validação automática

**Banco de Dados:** MySQL/TiDB com Drizzle ORM para gerenciamento eficiente de dados

**Autenticação:** Manus OAuth integrado para login seguro e gerenciamento de usuários

**Deployment:** Auto-scaling infrastructure com global CDN para performance máxima

---

## Usando Seu Website

### Para Visitantes

**Explorar Cursos:** Acesse "Cursos" no menu principal para ver o catálogo completo. Use a barra de busca para encontrar cursos específicos ou filtre por nível (Básico, Intermediário, Avançado). Clique em "Ver Detalhes" para informações completas sobre cada curso.

**Ver Depoimentos:** Clique em "Depoimentos" para ler avaliações reais de alunos que transformaram suas carreiras. Todos os depoimentos são verificados e aprovados pela equipe.

**Entrar em Contato:** Acesse "Contato" e preencha o formulário com seu nome, email, assunto e mensagem. Clique em "Enviar Mensagem" para que a equipe receba sua solicitação. Você também pode usar o botão flutuante do WhatsApp no canto inferior direito para contato direto.

### Para Administradores

**Acessar Painel Admin:** Faça login através do sistema Manus OAuth e acesse `/admin` para ver o dashboard com estatísticas gerais (total de cursos, depoimentos, contatos não lidos e matrículas).

**Gerenciar Cursos:** No menu lateral, clique em "Cursos" para ver todos os cursos cadastrados. Use os ícones de ação para ativar/desativar cursos (ícone de olho) ou excluir cursos (ícone de lixeira). Cursos inativos não aparecem no site público.

**Aprovar Depoimentos:** Clique em "Depoimentos" no menu lateral. Depoimentos pendentes aparecem primeiro com botões "Aprovar" e "Rejeitar". Apenas depoimentos aprovados são exibidos no site público.

**Gerenciar Contatos:** Acesse "Contatos" para ver todas as mensagens recebidas. Clique em "Marcar como Lida" ou "Marcar como Respondida" para organizar. Use "Responder por Email" para abrir seu cliente de email com resposta pré-formatada.

---

## Gerenciando Seu Website

**Configurações Gerais:** Acesse Settings → General no Management UI para alterar nome do site (VITE_APP_TITLE) e logo (VITE_APP_LOGO).

**Banco de Dados:** Use o painel Database no Management UI para visualizar e editar dados diretamente. Conexão completa disponível em Settings (ative SSL para produção).

**Domínio Personalizado:** Acesse Settings → Domains para modificar o prefixo do domínio (.manus.space) ou conectar seu próprio domínio customizado.

**Publicação:** Após fazer alterações, clique no botão "Publish" no header do Management UI para publicar a versão mais recente do site.

---

## Next Steps

Converse com a IA Manus a qualquer momento para solicitar alterações ou adicionar funcionalidades. Por exemplo, você pode pedir para:

- Adicionar sistema de pagamento integrado para vendas online
- Criar área de membros para alunos acessarem conteúdo dos cursos
- Implementar sistema de certificados automáticos
- Adicionar blog para SEO e marketing de conteúdo
- Integrar com plataformas de email marketing

O site está pronto para receber visitantes e começar a gerar leads. Configure seu domínio personalizado e publique para colocar no ar!
