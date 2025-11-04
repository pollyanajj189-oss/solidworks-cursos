#!/bin/bash

# Script para facilitar o setup do GitHub
# Execute: bash scripts/setup-github.sh

echo "🚀 Setup do GitHub - SolidWorks Cursos"
echo "======================================"
echo ""

# Verificar se está na pasta correta
if [ ! -f "package.json" ]; then
    echo "❌ Erro: Execute este script na raiz do projeto!"
    exit 1
fi

# Verificar se Git está instalado
if ! command -v git &> /dev/null; then
    echo "❌ Git não está instalado!"
    echo "Instale com: sudo apt install git"
    exit 1
fi

echo "📝 Configuração do Git"
echo "====================="
echo ""

# Pedir nome do usuário
read -p "Digite seu nome completo: " git_name
git config --global user.name "$git_name"

# Pedir email
read -p "Digite seu email: " git_email
git config --global user.email "$git_email"

echo ""
echo "✅ Git configurado!"
echo ""

# Inicializar Git se necessário
if [ ! -d ".git" ]; then
    echo "📦 Inicializando repositório Git..."
    git init
    echo "✅ Git inicializado!"
else
    echo "✅ Git já está inicializado!"
fi

echo ""
echo "📝 Configuração do Repositório GitHub"
echo "====================================="
echo ""

# Pedir URL do repositório
echo "Vá em https://github.com e crie um novo repositório"
echo "Depois, copie a URL do repositório (exemplo: https://github.com/usuario/repo.git)"
echo ""
read -p "Cole a URL do repositório: " repo_url

# Verificar se já tem remote
if git remote | grep -q "origin"; then
    echo "⚠️  Remote 'origin' já existe. Removendo..."
    git remote remove origin
fi

# Adicionar remote
git remote add origin "$repo_url"
echo "✅ Repositório conectado!"

echo ""
echo "📦 Adicionando arquivos..."
git add .

echo ""
echo "💾 Criando commit..."
git commit -m "Projeto completo - Sistema de cursos com mentorias e consultorias"

echo ""
echo "🔄 Preparando branch main..."
git branch -M main

echo ""
echo "🚀 Enviando para o GitHub..."
echo ""
echo "⚠️  ATENÇÃO: Você precisará autenticar!"
echo "Username: seu usuário do GitHub"
echo "Password: use um Personal Access Token (não a senha)"
echo ""
echo "Como criar token: https://github.com/settings/tokens"
echo ""

git push -u origin main

if [ $? -eq 0 ]; then
    echo ""
    echo "✅ Código enviado com sucesso!"
    echo ""
    echo "🎉 Próximos passos:"
    echo "1. Acesse seu repositório no GitHub"
    echo "2. Siga o tutorial TUTORIAL_GITHUB_RENDER.md"
    echo "3. Configure o Render para fazer deploy"
    echo ""
else
    echo ""
    echo "❌ Erro ao enviar código!"
    echo "Verifique suas credenciais e tente novamente"
    echo ""
fi
