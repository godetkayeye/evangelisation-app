# Application de Gestion du Département d'Évangélisation

Application complète pour gérer un département d'évangélisation avec Symfony (backend), MySQL, et React + Tailwind CSS (frontend).

## Structure du Projet

- `backend/` - Application Symfony avec API REST
- `frontend/` - Application React avec Tailwind CSS
- `docker-compose.yml` - Configuration Docker pour MySQL et phpMyAdmin

## Fonctionnalités

1. **Objectifs et KPI**
   - Nombre de nouveaux membres engagés
   - Taux de fidélisation des membres
   - Nombre d'événements organisés et participation

2. **Activités et Événements**
   - Calendrier des événements à venir
   - Évaluation des événements passés

3. **Engagement et Communication**
   - Statistiques sur l'engagement en ligne
   - Taux de réponse aux invitations

4. **Formation et Ressources**
   - Suivi des formations dispensées
   - Ressources disponibles

5. **Collecte de Fonds et Budget**
   - Budget prévu vs. dépenses réelles
   - Montants collectés lors des campagnes

6. **Satisfaction et Feedback**
   - Enquêtes de satisfaction
   - Témoignages et histoires de réussite

7. **Analyse SWOT**
   - Forces, Faiblesses, Opportunités et Menaces

## Installation

### Prérequis
- Docker et Docker Compose
- PHP 8.1+
- Composer
- Node.js 18+ et npm

### Démarrage

1. Démarrer MySQL et phpMyAdmin:
```bash
docker-compose up -d
```

2. Installer les dépendances Symfony:
```bash
cd backend
composer install
```

3. Créer la base de données:
```bash
php bin/console doctrine:database:create
php bin/console doctrine:migrations:migrate
```

4. Installer les dépendances React:
```bash
cd ../frontend
npm install
```

5. Démarrer le serveur Symfony:
```bash
cd ../backend
symfony server:start
```

6. Démarrer le serveur React:
```bash
cd ../frontend
npm run dev
```

## Accès

- Frontend: http://localhost:5173
- Backend API: http://localhost:8000/api
- phpMyAdmin: http://localhost:8080

