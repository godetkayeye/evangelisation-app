# Instructions pour Créer les Tables Manuellement

## 📋 Fichier SQL fourni

Un fichier `database_schema.sql` a été créé avec tous les scripts CREATE TABLE nécessaires.

## 🚀 Méthode 1 : Via phpMyAdmin (Recommandé)

1. **Ouvrez phpMyAdmin** (http://localhost:8080 ou votre URL)

2. **Sélectionnez la base de données** `evangelisation_db` dans le menu de gauche

3. **Cliquez sur l'onglet "SQL"** en haut

4. **Copiez-collez le contenu** du fichier `database_schema.sql` dans la zone de texte

5. **Cliquez sur "Exécuter"** ou appuyez sur `Ctrl+Enter`

6. **Vérifiez** que toutes les tables ont été créées (elles devraient apparaître dans le menu de gauche)

## 🚀 Méthode 2 : Via la ligne de commande MySQL

```bash
mysql -u root -p evangelisation_db < /home/godefroid-kay/evangelisation-app/backend/database_schema.sql
```

## 📊 Tables qui seront créées

1. ✅ **membres** - Gestion des membres du département
2. ✅ **evenements** - Calendrier et suivi des événements
3. ✅ **formations** - Formations dispensées
4. ✅ **budgets** - Budget prévu vs dépenses réelles, campagnes
5. ✅ **feedbacks** - Enquêtes de satisfaction, témoignages
6. ✅ **swot** - Analyse SWOT (Forces, Faiblesses, Opportunités, Menaces)
7. ✅ **engagements** - Statistiques d'engagement en ligne
8. ✅ **ressources** - Documents et outils disponibles

## 🔍 Vérification

Après l'exécution, vous devriez voir 8 tables dans phpMyAdmin :
- membres
- evenements
- formations
- budgets
- feedbacks
- swot
- engagements
- ressources

## ⚠️ Si vous obtenez une erreur

### Erreur "Table already exists"
Si une table existe déjà, vous pouvez :
- La supprimer d'abord : `DROP TABLE IF EXISTS nom_table;`
- Ou modifier le script pour utiliser `CREATE TABLE IF NOT EXISTS` (déjà inclus)

### Erreur de syntaxe
Vérifiez que vous avez bien copié tout le contenu du fichier SQL.

### Erreur de permissions
Assurez-vous d'avoir les droits de création de tables sur la base `evangelisation_db`.

## 📝 Notes importantes

- Toutes les tables utilisent le charset `utf8mb4` pour supporter les caractères spéciaux
- Les index ont été ajoutés sur les colonnes fréquemment utilisées pour améliorer les performances
- Les valeurs par défaut sont définies selon les entités PHP

