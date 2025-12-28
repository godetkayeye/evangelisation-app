# 🚀 Guide de Démarrage - Application d'Évangélisation

## ✅ Prérequis vérifiés

- ✅ Base de données `evangelisation_db` créée
- ✅ Tables créées (8 tables)
- ✅ Dépendances Symfony installées
- ✅ Configuration `.env` prête

## 🚀 Démarrage Rapide

### Option 1 : Script automatique (Recommandé)

```bash
cd /home/godefroid-kay/evangelisation-app
./start.sh
```

### Option 2 : Démarrage manuel

#### Terminal 1 - Backend Symfony

```bash
cd /home/godefroid-kay/evangelisation-app/backend
php -S localhost:8000 -t public
```

#### Terminal 2 - Frontend React

```bash
cd /home/godefroid-kay/evangelisation-app/frontend
npm install  # Si pas encore fait
npm run dev
```

## 🌐 Accès à l'application

Une fois les serveurs démarrés :

- **Frontend (Interface utilisateur)** : http://localhost:5173
- **Backend API** : http://localhost:8000/api
- **phpMyAdmin** : http://localhost:8080 (si Docker est lancé)

## 📋 Endpoints API disponibles

- `GET /api` - Liste des endpoints
- `GET /api/membres` - Liste des membres
- `GET /api/evenements` - Liste des événements
- `GET /api/formations` - Liste des formations
- `GET /api/budgets` - Liste des budgets
- `GET /api/feedbacks` - Liste des feedbacks
- `GET /api/swot` - Analyse SWOT
- `GET /api/engagements` - Statistiques d'engagement
- `GET /api/ressources` - Ressources disponibles
- `GET /api/kpi` - Tableau de bord avec KPI

## 🔧 Vérification de la connexion

Pour tester si l'API fonctionne :

```bash
curl http://localhost:8000/api
```

Vous devriez voir la liste des endpoints disponibles.

## ⚠️ Dépannage

### Erreur "Port already in use"

Si le port 8000 ou 5173 est déjà utilisé :

**Backend** : Changez le port dans la commande
```bash
php -S localhost:8001 -t public
```

**Frontend** : Modifiez `vite.config.js`
```js
server: {
  port: 5174,
}
```

### Erreur de connexion à la base de données

Vérifiez le fichier `.env` dans `backend/` :
```env
DATABASE_URL="mysql://root@localhost:3306/evangelisation_db?serverVersion=8.0&charset=utf8mb4"
```

Si votre MySQL a un mot de passe :
```env
DATABASE_URL="mysql://root:VOTRE_MOT_DE_PASSE@localhost:3306/evangelisation_db?serverVersion=8.0&charset=utf8mb4"
```

### Erreur "npm: command not found"

Installez Node.js :
```bash
sudo apt install nodejs npm
```

### Erreur CORS

Vérifiez que le fichier `backend/config/packages/nelmio_cors.yaml` contient :
```yaml
allow_origin: ['http://localhost:3000', 'http://localhost:5173']
```

## 📱 Pages disponibles dans le frontend

1. **Dashboard** (`/`) - Vue d'ensemble avec KPI
2. **Membres** (`/membres`) - Gestion des membres
3. **Événements** (`/evenements`) - Calendrier et événements
4. **Formations** (`/formations`) - Formations dispensées
5. **Budgets** (`/budgets`) - Budget et finances
6. **Feedbacks** (`/feedbacks`) - Enquêtes et témoignages
7. **Engagements** (`/engagements`) - Statistiques d'engagement
8. **Ressources** (`/ressources`) - Documents et outils
9. **Analyse SWOT** (`/swot`) - Forces, Faiblesses, Opportunités, Menaces

## 🛑 Arrêter les serveurs

Appuyez sur `Ctrl+C` dans chaque terminal où les serveurs tournent.

Ou utilisez :
```bash
pkill -f "php -S localhost:8000"
pkill -f "vite"
```

## 🎉 C'est parti !

Votre application est prête à être utilisée. Commencez par ajouter quelques données de test via l'interface web !

