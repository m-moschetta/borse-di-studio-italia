#!/bin/bash

# Script di deploy completo
# Deploya su Firebase (Firestore rules) e Vercel (frontend)

set -e

echo "🚀 Deploy completo Borse di Studio"
echo "=================================="
echo ""

# Colori
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Verifica prerequisiti
echo "📋 Verifica prerequisiti..."

if ! command -v firebase &> /dev/null; then
    echo -e "${RED}❌ Firebase CLI non trovato${NC}"
    echo "Installa con: npm install -g firebase-tools"
    exit 1
fi

if ! command -v vercel &> /dev/null; then
    echo -e "${RED}❌ Vercel CLI non trovato${NC}"
    echo "Installa con: npm install -g vercel"
    exit 1
fi

echo -e "${GREEN}✅ Firebase CLI trovato${NC}"
echo -e "${GREEN}✅ Vercel CLI trovato${NC}"
echo ""

# Verifica login
echo "🔑 Verifica autenticazione..."

if ! firebase projects:list > /dev/null 2>&1; then
    echo -e "${YELLOW}⚠️  Non sei loggato su Firebase${NC}"
    echo "Esegui: firebase login"
    exit 1
fi

if ! vercel whoami > /dev/null 2>&1; then
    echo -e "${YELLOW}⚠️  Non sei loggato su Vercel${NC}"
    echo "Esegui: vercel login"
    exit 1
fi

echo -e "${GREEN}✅ Autenticazione OK${NC}"
echo ""

# Build
echo "🔨 Build del progetto..."
npm run build
echo -e "${GREEN}✅ Build completata${NC}"
echo ""

# Deploy Firebase (solo rules)
echo "🔥 Deploy Firebase Security Rules..."
firebase deploy --only firestore:rules
echo -e "${GREEN}✅ Firebase Rules deployate${NC}"
echo ""

# Deploy Vercel
echo "▲ Deploy su Vercel..."
echo -e "${YELLOW}Se è la prima volta, verrà richiesto di configurare il progetto${NC}"
vercel --prod
echo -e "${GREEN}✅ Deploy Vercel completato${NC}"
echo ""

# Riassunto
echo "=================================="
echo -e "${GREEN}🎉 Deploy completato!${NC}"
echo ""
echo "📋 Verifica:"  
echo "   - Frontend: https://tuo-progetto.vercel.app"
echo "   - Admin: https://tuo-progetto.vercel.app/admin/login"
echo "   - Firebase Console: https://console.firebase.google.com"
echo ""
echo "⚠️  Ricorda di:"  
echo "   1. Configurare le variabili d'ambiente su Vercel"
echo "   2. Abilitare Email/Password su Firebase Auth"
echo "   3. Creare un utente admin"
echo "   4. Importare i dati con: npm run seed"
