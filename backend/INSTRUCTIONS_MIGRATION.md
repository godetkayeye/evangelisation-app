# Instructions pour les Migrations

## ✅ Étape 1 : Installer les dépendances (si pas déjà fait)

```bash
cd /home/godefroid-kay/evangelisation-app/backend
composer install
```

## ✅ Étape 2 : Vérifier la configuration de la base de données

Le fichier `.env` doit contenir votre configuration MySQL. 

**Si votre utilisateur root MySQL n'a PAS de mot de passe :**
```
DATABASE_URL="mysql://root@localhost:3306/evangelisation_db?serverVersion=8.0&charset=utf8mb4"
```

**Si votre utilisateur root MySQL a un mot de passe :**
```
DATABASE_URL="mysql://root:VOTRE_MOT_DE_PASSE@localhost:3306/evangelisation_db?serverVersion=8.0&charset=utf8mb4"
```

## ✅ Étape 3 : Générer les migrations

Cette commande va analyser vos entités et créer un fichier de migration avec toutes les tables :

```bash
php bin/console doctrine:migrations:diff
```

Cette commande va créer un fichier dans `migrations/` avec un nom comme :
`Version20241203160000.php`

## ✅ Étape 4 : Exécuter les migrations

Pour créer toutes les tables dans votre base de données :

```bash
php bin/console doctrine:migrations:migrate
```

Vous serez invité à confirmer. Tapez `yes` pour continuer.

## 🚀 Alternative : Utiliser le script automatique

Vous pouvez aussi utiliser le script que j'ai créé :

```bash
cd /home/godefroid-kay/evangelisation-app/backend
./setup.sh
```

Ce script va :
1. Installer les dépendances (si nécessaire)
2. Vérifier la connexion à la base de données
3. Générer les migrations
4. Vous donner les instructions pour les exécuter

## 📊 Tables qui seront créées

Une fois les migrations exécutées, vous aurez ces tables dans `evangelisation_db` :

- ✅ `membres` - Gestion des membres
- ✅ `evenements` - Calendrier et événements
- ✅ `formations` - Formations dispensées
- ✅ `budgets` - Budget et finances
- ✅ `feedbacks` - Enquêtes et témoignages
- ✅ `swot` - Analyse SWOT
- ✅ `engagements` - Statistiques d'engagement
- ✅ `ressources` - Documents et outils
- ✅ `doctrine_migration_versions` - Suivi des migrations

## 🔍 Vérifier dans phpMyAdmin

1. Ouvrez http://localhost:8080 (phpMyAdmin)
2. Sélectionnez la base de données `evangelisation_db`
3. Vérifiez que toutes les tables sont présentes

## ⚠️ En cas d'erreur

### Erreur de connexion à la base de données
- Vérifiez que MySQL est démarré
- Vérifiez le mot de passe dans `.env`
- Vérifiez que la base `evangelisation_db` existe

### Erreur "bin/console not found"
- Exécutez d'abord `composer install`

### Erreur lors de la génération de migration
- Vérifiez que toutes les entités sont dans `src/Entity/`
- Vérifiez la syntaxe PHP des entités

