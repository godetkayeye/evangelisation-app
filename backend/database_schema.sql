-- ============================================
-- Script SQL pour le Département d'Évangélisation
-- Base de données: evangelisation_db
-- ============================================

-- Utiliser la base de données
USE evangelisation_db;

-- ============================================
-- Table: membres
-- ============================================
CREATE TABLE IF NOT EXISTS `membres` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `nom` VARCHAR(255) NOT NULL,
  `prenom` VARCHAR(255) NOT NULL,
  `email` VARCHAR(255) NOT NULL UNIQUE,
  `telephone` VARCHAR(20) DEFAULT NULL,
  `date_adhesion` DATE NOT NULL,
  `adresse` TEXT DEFAULT NULL,
  `statut` VARCHAR(50) NOT NULL DEFAULT 'actif',
  `notes` TEXT DEFAULT NULL,
  `created_at` DATETIME NOT NULL,
  `updated_at` DATETIME DEFAULT NULL,
  INDEX `idx_statut` (`statut`),
  INDEX `idx_email` (`email`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================
-- Table: evenements
-- ============================================
CREATE TABLE IF NOT EXISTS `evenements` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `titre` VARCHAR(255) NOT NULL,
  `description` TEXT DEFAULT NULL,
  `date_debut` DATETIME NOT NULL,
  `date_fin` DATETIME DEFAULT NULL,
  `lieu` VARCHAR(255) DEFAULT NULL,
  `nombre_participants` INT DEFAULT 0,
  `nombre_participants_attendus` INT DEFAULT 0,
  `statut` VARCHAR(50) NOT NULL DEFAULT 'planifie',
  `evaluation` TEXT DEFAULT NULL,
  `note_satisfaction` INT DEFAULT NULL,
  `retours` TEXT DEFAULT NULL,
  `created_at` DATETIME NOT NULL,
  `updated_at` DATETIME DEFAULT NULL,
  INDEX `idx_statut` (`statut`),
  INDEX `idx_date_debut` (`date_debut`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================
-- Table: formations
-- ============================================
CREATE TABLE IF NOT EXISTS `formations` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `titre` VARCHAR(255) NOT NULL,
  `description` TEXT DEFAULT NULL,
  `date_debut` DATETIME NOT NULL,
  `date_fin` DATETIME DEFAULT NULL,
  `formateur` VARCHAR(255) DEFAULT NULL,
  `nombre_participants` INT DEFAULT 0,
  `nombre_participants_max` INT DEFAULT NULL,
  `statut` VARCHAR(50) NOT NULL DEFAULT 'planifie',
  `feedback` TEXT DEFAULT NULL,
  `note_moyenne` DECIMAL(3,2) DEFAULT NULL,
  `created_at` DATETIME NOT NULL,
  `updated_at` DATETIME DEFAULT NULL,
  INDEX `idx_statut` (`statut`),
  INDEX `idx_date_debut` (`date_debut`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================
-- Table: budgets
-- ============================================
CREATE TABLE IF NOT EXISTS `budgets` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `libelle` VARCHAR(255) NOT NULL,
  `type` VARCHAR(50) NOT NULL,
  `montant` DECIMAL(10,2) NOT NULL,
  `montant_reel` DECIMAL(10,2) DEFAULT NULL,
  `date` DATE NOT NULL,
  `categorie` VARCHAR(255) DEFAULT NULL,
  `description` TEXT DEFAULT NULL,
  `campagne` VARCHAR(255) DEFAULT NULL,
  `created_at` DATETIME NOT NULL,
  `updated_at` DATETIME DEFAULT NULL,
  INDEX `idx_type` (`type`),
  INDEX `idx_date` (`date`),
  INDEX `idx_campagne` (`campagne`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================
-- Table: feedbacks
-- ============================================
CREATE TABLE IF NOT EXISTS `feedbacks` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `type` VARCHAR(255) NOT NULL,
  `titre` VARCHAR(255) DEFAULT NULL,
  `contenu` TEXT NOT NULL,
  `auteur` VARCHAR(255) DEFAULT NULL,
  `note_satisfaction` INT DEFAULT NULL,
  `recommandations` TEXT DEFAULT NULL,
  `created_at` DATETIME NOT NULL,
  `updated_at` DATETIME DEFAULT NULL,
  INDEX `idx_type` (`type`),
  INDEX `idx_note_satisfaction` (`note_satisfaction`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================
-- Table: swot
-- ============================================
CREATE TABLE IF NOT EXISTS `swot` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `categorie` VARCHAR(50) NOT NULL,
  `description` TEXT NOT NULL,
  `priorite` INT DEFAULT NULL,
  `actions` TEXT DEFAULT NULL,
  `created_at` DATETIME NOT NULL,
  `updated_at` DATETIME DEFAULT NULL,
  INDEX `idx_categorie` (`categorie`),
  INDEX `idx_priorite` (`priorite`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================
-- Table: engagements
-- ============================================
CREATE TABLE IF NOT EXISTS `engagements` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `type` VARCHAR(50) NOT NULL,
  `plateforme` VARCHAR(255) NOT NULL,
  `nombre_vues` INT DEFAULT 0,
  `nombre_interactions` INT DEFAULT 0,
  `nombre_invitations_envoyees` INT DEFAULT 0,
  `nombre_reponses` INT DEFAULT 0,
  `taux_reponse` DECIMAL(5,2) DEFAULT NULL,
  `date` DATE NOT NULL,
  `notes` TEXT DEFAULT NULL,
  `created_at` DATETIME NOT NULL,
  `updated_at` DATETIME DEFAULT NULL,
  INDEX `idx_type` (`type`),
  INDEX `idx_plateforme` (`plateforme`),
  INDEX `idx_date` (`date`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================
-- Table: ressources
-- ============================================
CREATE TABLE IF NOT EXISTS `ressources` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `titre` VARCHAR(255) NOT NULL,
  `description` TEXT DEFAULT NULL,
  `type` VARCHAR(50) NOT NULL,
  `fichier` VARCHAR(255) DEFAULT NULL,
  `lien` VARCHAR(255) DEFAULT NULL,
  `categorie` VARCHAR(255) DEFAULT NULL,
  `created_at` DATETIME NOT NULL,
  `updated_at` DATETIME DEFAULT NULL,
  INDEX `idx_type` (`type`),
  INDEX `idx_categorie` (`categorie`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================
-- Fin du script
-- ============================================

