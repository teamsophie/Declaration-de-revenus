-- =============================================
-- Script de création de la base de données
-- Déclaration de Revenus - Revenu Québec
-- =============================================

USE master;
GO

-- Créer la base de données si elle n'existe pas
IF NOT EXISTS (SELECT * FROM sys.databases WHERE name = 'DeclarationRevenusDB')
BEGIN
    CREATE DATABASE DeclarationRevenusDB;
    PRINT 'Base de données DeclarationRevenusDB créée avec succès.';
END
ELSE
BEGIN
    PRINT 'La base de données DeclarationRevenusDB existe déjà.';
END
GO

USE DeclarationRevenusDB;
GO

-- =============================================
-- Table: Users
-- =============================================
IF NOT EXISTS (SELECT * FROM sys.objects WHERE object_id = OBJECT_ID(N'[dbo].[Users]') AND type in (N'U'))
BEGIN
    CREATE TABLE [dbo].[Users] (
        [Id] INT IDENTITY(1,1) NOT NULL,
        [Prenom] NVARCHAR(255) NOT NULL,
        [Nom] NVARCHAR(255) NOT NULL,
        [NAS] NVARCHAR(9) NOT NULL,
        [DateNaissance] DATETIME2 NOT NULL,
        [Courriel] NVARCHAR(255) NOT NULL,
        [PasswordHash] NVARCHAR(MAX) NOT NULL,
        [Adresse] NVARCHAR(MAX) NOT NULL,
        [Ville] NVARCHAR(255) NOT NULL,
        [CodePostal] NVARCHAR(10) NOT NULL,
        [Telephone] NVARCHAR(20) NULL,
        [Citoyennete] NVARCHAR(50) NOT NULL,
        [DateInscription] DATETIME2 NOT NULL DEFAULT GETUTCDATE(),
        CONSTRAINT [PK_Users] PRIMARY KEY CLUSTERED ([Id] ASC)
    );
    PRINT 'Table Users créée avec succès.';
END
ELSE
BEGIN
    PRINT 'La table Users existe déjà.';
END
GO

-- Index unique sur Courriel
IF NOT EXISTS (SELECT * FROM sys.indexes WHERE name = 'IX_Users_Courriel' AND object_id = OBJECT_ID('dbo.Users'))
BEGIN
    CREATE UNIQUE NONCLUSTERED INDEX [IX_Users_Courriel] ON [dbo].[Users] ([Courriel] ASC);
    PRINT 'Index IX_Users_Courriel créé avec succès.';
END
GO

-- Index unique sur NAS
IF NOT EXISTS (SELECT * FROM sys.indexes WHERE name = 'IX_Users_NAS' AND object_id = OBJECT_ID('dbo.Users'))
BEGIN
    CREATE UNIQUE NONCLUSTERED INDEX [IX_Users_NAS] ON [dbo].[Users] ([NAS] ASC);
    PRINT 'Index IX_Users_NAS créé avec succès.';
END
GO

-- =============================================
-- Table: Declarations
-- =============================================
IF NOT EXISTS (SELECT * FROM sys.objects WHERE object_id = OBJECT_ID(N'[dbo].[Declarations]') AND type in (N'U'))
BEGIN
    CREATE TABLE [dbo].[Declarations] (
        [Id] INT IDENTITY(1,1) NOT NULL,
        [UserId] INT NOT NULL,
        [Prenom] NVARCHAR(255) NOT NULL,
        [Nom] NVARCHAR(255) NOT NULL,
        [NAS] NVARCHAR(9) NOT NULL,
        [DateNaissance] DATETIME2 NOT NULL,
        [Adresse] NVARCHAR(MAX) NOT NULL,
        [Ville] NVARCHAR(255) NOT NULL,
        [CodePostal] NVARCHAR(10) NOT NULL,
        [Telephone] NVARCHAR(20) NULL,
        [Courriel] NVARCHAR(255) NOT NULL,
        [Citoyennete] NVARCHAR(50) NOT NULL,
        [RevenusEmploi] DECIMAL(18,2) NOT NULL DEFAULT 0,
        [ImpotRetenu] DECIMAL(18,2) NOT NULL DEFAULT 0,
        [RevenusInvestissement] DECIMAL(18,2) NOT NULL DEFAULT 0,
        [RevenusAutres] DECIMAL(18,2) NOT NULL DEFAULT 0,
        [RPA] DECIMAL(18,2) NOT NULL DEFAULT 0,
        [FraisMedicaux] DECIMAL(18,2) NOT NULL DEFAULT 0,
        [Dons] DECIMAL(18,2) NOT NULL DEFAULT 0,
        [AutresDepenses] DECIMAL(18,2) NOT NULL DEFAULT 0,
        [Statut] NVARCHAR(50) NOT NULL DEFAULT 'brouillon',
        [EtatTraitement] NVARCHAR(50) NOT NULL DEFAULT 'brouillon',
        [DateCreation] DATETIME2 NOT NULL DEFAULT GETUTCDATE(),
        [DateModification] DATETIME2 NOT NULL DEFAULT GETUTCDATE(),
        [DateSoumission] DATETIME2 NULL,
        CONSTRAINT [PK_Declarations] PRIMARY KEY CLUSTERED ([Id] ASC)
    );
    PRINT 'Table Declarations créée avec succès.';
END
ELSE
BEGIN
    PRINT 'La table Declarations existe déjà.';
END
GO

-- Clé étrangère vers Users
IF NOT EXISTS (SELECT * FROM sys.foreign_keys WHERE name = 'FK_Declarations_Users_UserId')
BEGIN
    ALTER TABLE [dbo].[Declarations]
    ADD CONSTRAINT [FK_Declarations_Users_UserId] 
    FOREIGN KEY ([UserId]) REFERENCES [dbo].[Users] ([Id]) ON DELETE CASCADE;
    PRINT 'Contrainte de clé étrangère FK_Declarations_Users_UserId créée avec succès.';
END
GO

-- =============================================
-- Table: AvisCotisations
-- =============================================
IF NOT EXISTS (SELECT * FROM sys.objects WHERE object_id = OBJECT_ID(N'[dbo].[AvisCotisations]') AND type in (N'U'))
BEGIN
    CREATE TABLE [dbo].[AvisCotisations] (
        [Id] INT IDENTITY(1,1) NOT NULL,
        [DeclarationId] INT NOT NULL,
        [Annee] INT NOT NULL,
        [Type] NVARCHAR(50) NOT NULL,
        [Statut] NVARCHAR(50) NOT NULL,
        [NumeroReference] NVARCHAR(50) NOT NULL,
        [RevenusTotal] DECIMAL(18,2) NOT NULL,
        [ImpotsCalcules] DECIMAL(18,2) NOT NULL,
        [MontantAPayer] DECIMAL(18,2) NOT NULL DEFAULT 0,
        [Remboursement] DECIMAL(18,2) NOT NULL DEFAULT 0,
        [Description] NVARCHAR(MAX) NOT NULL,
        [SectionExplicative] NVARCHAR(MAX) NULL,
        [Motifs] NVARCHAR(MAX) NULL, -- Stocké comme JSON ou chaîne séparée par des virgules
        [Date] DATETIME2 NOT NULL DEFAULT GETUTCDATE(),
        CONSTRAINT [PK_AvisCotisations] PRIMARY KEY CLUSTERED ([Id] ASC)
    );
    PRINT 'Table AvisCotisations créée avec succès.';
END
ELSE
BEGIN
    PRINT 'La table AvisCotisations existe déjà.';
END
GO

-- Index unique sur NumeroReference
IF NOT EXISTS (SELECT * FROM sys.indexes WHERE name = 'IX_AvisCotisations_NumeroReference' AND object_id = OBJECT_ID('dbo.AvisCotisations'))
BEGIN
    CREATE UNIQUE NONCLUSTERED INDEX [IX_AvisCotisations_NumeroReference] ON [dbo].[AvisCotisations] ([NumeroReference] ASC);
    PRINT 'Index IX_AvisCotisations_NumeroReference créé avec succès.';
END
GO

-- Clé étrangère vers Declarations
IF NOT EXISTS (SELECT * FROM sys.foreign_keys WHERE name = 'FK_AvisCotisations_Declarations_DeclarationId')
BEGIN
    ALTER TABLE [dbo].[AvisCotisations]
    ADD CONSTRAINT [FK_AvisCotisations_Declarations_DeclarationId] 
    FOREIGN KEY ([DeclarationId]) REFERENCES [dbo].[Declarations] ([Id]) ON DELETE CASCADE;
    PRINT 'Contrainte de clé étrangère FK_AvisCotisations_Declarations_DeclarationId créée avec succès.';
END
GO

-- =============================================
-- Table: PiecesJustificatives
-- =============================================
IF NOT EXISTS (SELECT * FROM sys.objects WHERE object_id = OBJECT_ID(N'[dbo].[PiecesJustificatives]') AND type in (N'U'))
BEGIN
    CREATE TABLE [dbo].[PiecesJustificatives] (
        [Id] INT IDENTITY(1,1) NOT NULL,
        [DeclarationId] INT NOT NULL,
        [NomFichier] NVARCHAR(255) NOT NULL,
        [TypeFichier] NVARCHAR(50) NOT NULL,
        [TailleFichier] BIGINT NOT NULL,
        [CheminFichier] NVARCHAR(MAX) NOT NULL,
        [Description] NVARCHAR(MAX) NULL,
        [DateAjout] DATETIME2 NOT NULL DEFAULT GETUTCDATE(),
        CONSTRAINT [PK_PiecesJustificatives] PRIMARY KEY CLUSTERED ([Id] ASC)
    );
    PRINT 'Table PiecesJustificatives créée avec succès.';
END
ELSE
BEGIN
    PRINT 'La table PiecesJustificatives existe déjà.';
END
GO

-- Clé étrangère vers Declarations
IF NOT EXISTS (SELECT * FROM sys.foreign_keys WHERE name = 'FK_PiecesJustificatives_Declarations_DeclarationId')
BEGIN
    ALTER TABLE [dbo].[PiecesJustificatives]
    ADD CONSTRAINT [FK_PiecesJustificatives_Declarations_DeclarationId] 
    FOREIGN KEY ([DeclarationId]) REFERENCES [dbo].[Declarations] ([Id]) ON DELETE CASCADE;
    PRINT 'Contrainte de clé étrangère FK_PiecesJustificatives_Declarations_DeclarationId créée avec succès.';
END
GO

