#!/bin/bash

# ============================================
# DEPLOY 100% AUTOMÁTICO - APENAS TOKENS
# ============================================

set -e

echo "🚀 DEPLOY AUTOMÁTICO"
echo ""

# 1. GitHub Token
read -p "📤 GitHub Personal Access Token (https://github.com/settings/tokens): " GITHUB_TOKEN
if [ -z "$GITHUB_TOKEN" ]; then
    echo "❌ Token GitHub necessário"
    exit 1
fi

# 2. Push para GitHub
echo "📤 Fazendo push..."
git remote set-url origin https://${GITHUB_TOKEN}@github.com/nitroco28/quizznuvionprotocol-v2.git
git push origin main

# 3. Vercel Token
read -p "🚀 Vercel Token (https://vercel.com/account/tokens): " VERCEL_TOKEN
if [ -z "$VERCEL_TOKEN" ]; then
    echo "❌ Token Vercel necessário"
    exit 1
fi

# 4. Deploy na Vercel
echo "🚀 Fazendo deploy..."
npx vercel --prod --yes --token=$VERCEL_TOKEN

echo ""
echo "✅ DEPLOY CONCLUÍDO!"
echo "📝 Verifique a URL no output acima"





