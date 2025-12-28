# Guide de Migration - Base de Données

## Prérequis
- Base de données `evangelisation_db` créée dans phpMyAdmin
- MySQL en cours d'exécution
- Composer installé

## Étapes pour créer et exécuter les migrations

### 1. Installer les dépendances Symfony (si pas déjà fait)
```bash
cd backend
composer install
```

### 2. Vérifier la connexion à la base de données
Le fichier `.env` doit contenir :
```
DATABASE_URL="mysql://root@localhost:3306/evangelisation_db?serverVersion=8.0&charset=utf8mb4"
```

Si votre utilisateur MySQL a un mot de passe, utilisez :
```
DATABASE_URL="mysql://root:VOTRE_MOT_DE_PASSE@localhost:3306/evangelisation_db?serverVersion=8.0&charset=utf8mb4"
```

### 3. Générer les migrations
```bash
php bin/console doctrine:migrations:diff
```

Cette commande va créer un fichier de migration dans le dossier `migrations/` qui contiendra toutes les tables nécessaires basées sur vos entités.

### 4. Exécuter les migrations
```bash
php bin/console doctrine:migrations:migrate
```

Cette commande va créer toutes les tables dans votre base de données `evangelisation_db`.

### 5. Vérifier dans phpMyAdmin
Connectez-vous à phpMyAdmin (http://localhost:8080) et vérifiez que les tables suivantes ont été créées :
- `membres`
- `evenements`
- `formations`
- `budgets`
- `feedbacks`
- `swot`
- `engagements`
- `ressources`
- `doctrine_migration_versions` (table de suivi des migrations)

## Commandes utiles

### Voir le statut des migrations
```bash
php bin/console doctrine:migrations:status
```

### Voir le SQL qui sera exécuté (sans l'exécuter)
```bash
php bin/console doctrine:migrations:migrate --dry-run
```

### Annuler la dernière migration
```bash
php bin/console doctrine:migrations:migrate prev
```

## Structure des tables créées

### Membres
- Gestion des membres du département

### Événements
- Calendrier et suivi des événements

### Formations
- Suivi des formations dispensées

### Budgets
- Budget prévu vs dépenses réelles, campagnes de financement

### Feedbacks
- Enquêtes de satisfaction, témoignages, histoires de réussite

### SWOT
- Analyse SWOT (Forces, Faiblesses, Opportunités, Menaces)

### Engagements
- Statistiques d'engagement en ligne, réseaux sociaux, newsletters

### Ressources
- Documents et outils disponibles pour le département

