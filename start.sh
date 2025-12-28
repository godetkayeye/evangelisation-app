#!/bin/bash

echo "🚀 Démarrage de l'application d'Évangélisation"
echo ""

# Couleurs
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Fonction pour vérifier si un port est utilisé
check_port() {
    if lsof -Pi :$1 -sTCP:LISTEN -t >/dev/null 2>&1 ; then
        return 0
    else
        return 1
    fi
}

# Vérifier les ports
echo -e "${YELLOW}Vérification des ports...${NC}"
if check_port 8000; then
    echo -e "${YELLOW}⚠️  Le port 8000 est déjà utilisé${NC}"
fi
if check_port 5173; then
    echo -e "${YELLOW}⚠️  Le port 5173 est déjà utilisé${NC}"
fi

echo ""
echo -e "${BLUE}📦 Backend Symfony${NC}"
echo "   URL: http://localhost:8000"
echo "   API: http://localhost:8000/api"
echo ""
echo -e "${BLUE}🎨 Frontend React${NC}"
echo "   URL: http://localhost:5173"
echo ""
echo -e "${GREEN}✅ Les serveurs vont démarrer dans des terminaux séparés${NC}"
echo ""

# Démarrer le backend
echo -e "${GREEN}Démarrage du backend Symfony...${NC}"
cd backend
php -S localhost:8000 -t public > /dev/null 2>&1 &
BACKEND_PID=$!
echo "Backend démarré (PID: $BACKEND_PID)"

# Attendre un peu
sleep 2

# Démarrer le frontend
echo -e "${GREEN}Démarrage du frontend React...${NC}"
cd ../frontend
if [ ! -d "node_modules" ]; then
    echo "Installation des dépendances npm..."
    npm install
fi
npm run dev > /dev/null 2>&1 &
FRONTEND_PID=$!
echo "Frontend démarré (PID: $FRONTEND_PID)"

echo ""
echo -e "${GREEN}✅ Application démarrée avec succès!${NC}"
echo ""
echo "Pour arrêter les serveurs, utilisez:"
echo "  kill $BACKEND_PID $FRONTEND_PID"
echo ""
echo "Ou appuyez sur Ctrl+C dans ce terminal"

# Attendre
wait


