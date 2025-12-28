#!/bin/bash

echo "=== Configuration du projet Symfony ==="
echo ""

# Vérifier si composer est installé
if ! command -v composer &> /dev/null; then
    echo "❌ Composer n'est pas installé. Veuillez l'installer d'abord."
    exit 1
fi

# Installer les dépendances
echo "📦 Installation des dépendances Composer..."
composer install

# Vérifier si la base de données est accessible
echo ""
echo "🔍 Vérification de la connexion à la base de données..."
php -r "
try {
    \$pdo = new PDO('mysql:host=localhost;dbname=evangelisation_db', 'root', '');
    echo '✅ Connexion à la base de données réussie\n';
} catch (PDOException \$e) {
    echo '❌ Erreur de connexion: ' . \$e->getMessage() . '\n';
    echo '⚠️  Vérifiez votre configuration dans .env\n';
    exit(1);
}
"

if [ $? -ne 0 ]; then
    echo ""
    echo "⚠️  Veuillez vérifier votre configuration DATABASE_URL dans le fichier .env"
    echo "   Format: mysql://root:MOT_DE_PASSE@localhost:3306/evangelisation_db?serverVersion=8.0&charset=utf8mb4"
    exit 1
fi

# Créer le répertoire migrations s'il n'existe pas
mkdir -p migrations

# Générer les migrations
echo ""
echo "🔄 Génération des migrations..."
php bin/console doctrine:migrations:diff

if [ $? -eq 0 ]; then
    echo ""
    echo "✅ Migration générée avec succès!"
    echo ""
    echo "📋 Pour exécuter la migration, utilisez:"
    echo "   php bin/console doctrine:migrations:migrate"
    echo ""
    echo "⚠️  Vous serez invité à confirmer. Tapez 'yes' pour continuer."
else
    echo ""
    echo "❌ Erreur lors de la génération de la migration"
    exit 1
fi

