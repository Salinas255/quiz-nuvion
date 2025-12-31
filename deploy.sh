#!/bin/bash

# ============================================
# Script de Deploy para Vercel
# ============================================

echo "🚀 Iniciando deploy para Vercel..."
echo ""

# Verificar se está no diretório correto
if [ ! -f "package.json" ]; then
    echo "❌ Erro: package.json não encontrado. Execute este script na raiz do projeto."
    exit 1
fi

# Verificar se há mudanças não commitadas
if [ -n "$(git status --porcelain)" ]; then
    echo "⚠️  Aviso: Há mudanças não commitadas."
    read -p "Deseja fazer commit antes do deploy? (s/n) " -n 1 -r
    echo
    if [[ $REPLY =~ ^[Ss]$ ]]; then
        git add .
        git commit -m "chore: Deploy updates"
        git push origin main
        echo "✅ Mudanças commitadas e enviadas para GitHub"
    fi
fi

# Verificar se Vercel CLI está disponível
if ! command -v vercel &> /dev/null && ! command -v npx &> /dev/null; then
    echo "❌ Erro: Vercel CLI não encontrado. Instalando..."
    npm install -g vercel
fi

echo ""
echo "📦 Fazendo deploy para produção..."
echo ""

# Deploy usando npx (não requer instalação global)
npx vercel --prod --yes

echo ""
echo "✅ Deploy concluído!"
echo ""
echo "🌐 Seu site está disponível em: https://cursor191125.vercel.app"
echo ""
