# Déclaration de Revenus - Revenu Québec

Application web complète pour la gestion des déclarations de revenus en ligne, développée avec une architecture moderne et scalable.

## 📋 Description

Cette application permet aux contribuables de :
- S'inscrire et se connecter à leur compte
- Créer et gérer leurs déclarations de revenus
- Sauvegarder des déclarations en brouillon
- Soumettre leurs déclarations pour traitement
- Consulter l'historique de leurs déclarations
- Télécharger leurs avis de cotisation en PDF

## 🏗️ Architecture

### Backend (.NET 8.0)
- **Architecture** : Clean Architecture (Onion Architecture)
- **Framework** : ASP.NET Core Web API
- **ORM** : Entity Framework Core 8.0
- **Base de données** : SQL Server
- **Authentification** : JWT (JSON Web Tokens)
- **Mapping** : AutoMapper

### Frontend (React)
- **Framework** : React 18.2
- **Build Tool** : Vite 5.0
- **Architecture** : MVVM (Model-View-ViewModel) avec MobX
- **State Management** : MobX
- **HTTP Client** : Axios
- **PDF Generation** : jsPDF

## 📦 Prérequis

### Backend
- [.NET 8.0 SDK](https://dotnet.microsoft.com/download/dotnet/8.0)
- [SQL Server](https://www.microsoft.com/sql-server/sql-server-downloads) (Express ou supérieur)
- [SQL Server Management Studio (SSMS)](https://docs.microsoft.com/sql/ssms/download-sql-server-management-studio-ssms) (optionnel, pour la gestion de la BD)

### Frontend
- [Node.js](https://nodejs.org/) (version 16 ou supérieure)
- npm (généralement inclus avec Node.js)

## 🚀 Installation

### 1. Cloner le projet

```bash
git clone <url-du-repo>
cd declaration-revenus-main
```

### 2. Configuration de la base de données

#### Option A : Utiliser le script SQL (Recommandé)

1. Ouvrez SQL Server Management Studio (SSMS)
2. Connectez-vous à votre instance SQL Server
3. Ouvrez le fichier `DeclarationRevenus.Backend/Scripts/CreateDatabase.sql`
4. Exécutez le script (F5)

#### Option B : Utiliser Entity Framework Core Migrations

```bash
cd DeclarationRevenus.Backend/DeclarationRevenus.WebAPI
dotnet ef database update --project ../DeclarationRevenus.Infrastructure
```

### 3. Configuration du Backend

1. Vérifiez la chaîne de connexion dans `DeclarationRevenus.Backend/DeclarationRevenus.WebAPI/appsettings.json` :

```json
{
  "ConnectionStrings": {
    "DefaultConnection": "Server=.;Database=DeclarationRevenusDB;Trusted_Connection=True;TrustServerCertificate=True;"
  }
}
```

2. Ajustez la chaîne de connexion selon votre configuration SQL Server si nécessaire.

### 4. Installation des dépendances Frontend

```bash
npm install
```

## ▶️ Exécution

### Backend

1. Ouvrez un terminal dans le dossier `DeclarationRevenus.Backend/DeclarationRevenus.WebAPI`
2. Exécutez :

```bash
dotnet run
```

Le serveur API démarrera sur `http://localhost:5000` (ou le port configuré).

**Documentation API (Swagger)** : `http://localhost:5000/swagger`

### Frontend

1. Ouvrez un terminal à la racine du projet
2. Exécutez :

```bash
npm run dev
```

Le serveur de développement démarrera  sur `http://localhost:5174`.

**Note** : Assurez-vous que le backend est en cours d'exécution avant de lancer le frontend.

### Configuration de l'URL de l'API (Optionnel)

Par défaut, le frontend se connecte à `http://localhost:5000`. Pour changer cette URL :

1. Créez un fichier `.env` à la racine du projet frontend
2. Ajoutez :

```env
VITE_API_URL=http://localhost:5000
```

## 📁 Structure du projet

```
declaration-revenus-main/
├── DeclarationRevenus.Backend/          # Backend .NET
│   ├── DeclarationRevenus.Core/        # Couche Domain (entités, interfaces, services)
│   ├── DeclarationRevenus.Infrastructure/  # Couche Infrastructure (repositories, EF Core)
│   ├── DeclarationRevenus.SharedKernel/    # Couche Shared Kernel (base classes, exceptions)
│   ├── DeclarationRevenus.WebAPI/      # Couche Presentation (controllers, DTOs, middleware)
│   ├── Scripts/                        # Scripts SQL
│   │   └── CreateDatabase.sql          # Script de création de la BD
│   └── DeclarationRevenus.sln         # Solution Visual Studio
│
└── src/                                # Frontend React
    ├── components/                     # Composants React
    ├── models/                         # Modèles MobX (AuthModel, DeclarationModel)
    ├── viewmodels/                     # ViewModels (AuthViewModel, DeclarationViewModel)
    ├── providers/                      # Providers React (AuthProvider, DeclarationProvider)
    ├── services/                       # Services API (authService, declarationService)
    └── api_config.js                   # Configuration Axios
```

## 🗄️ Base de données

### Tables principales

- **Users** : Utilisateurs du système
- **Declarations** : Déclarations de revenus
- **AvisCotisations** : Avis de cotisation générés
- **PiecesJustificatives** : Pièces justificatives attachées aux déclarations

### Relations

- `Users` 1 → N `Declarations`
- `Declarations` 1 → N `AvisCotisations`
- `Declarations` 1 → N `PiecesJustificatives`

## 🔐 Authentification

L'application utilise JWT (JSON Web Tokens) pour l'authentification :

- Les tokens sont stockés dans `localStorage` côté frontend
- Le token est automatiquement inclus dans les en-têtes des requêtes API
- Les tokens expirent après 24 heures

## 🛠️ Technologies utilisées

### Backend
- .NET 8.0
- ASP.NET Core Web API
- Entity Framework Core 8.0
- AutoMapper
- JWT Authentication
- Swagger/OpenAPI

### Frontend
- React 18.2
- Vite 5.0
- MobX 6.12
- Axios 1.6
- jsPDF 2.5

## 📝 Fonctionnalités

### Utilisateur
- ✅ Inscription avec validation
- ✅ Connexion/Déconnexion
- ✅ Gestion de profil

### Déclarations
- ✅ Création de déclarations
- ✅ Sauvegarde en brouillon
- ✅ Soumission de déclarations
- ✅ Consultation de l'historique
- ✅ Visualisation détaillée
- ✅ Modification des déclarations en brouillon
- ✅ Suppression de déclarations

### Avis de cotisation
- ✅ Génération automatique après soumission
- ✅ Consultation de l'historique
- ✅ Téléchargement en PDF
- ✅ Affichage des détails de calcul

### Pièces justificatives
- ✅ Ajout de fichiers (PDF, JPG, PNG, DOC, DOCX)
- ✅ Validation de taille (max 5MB)
- ✅ Gestion des pièces attachées

## 🧪 Tests de l'API

### Utiliser Swagger

1. Lancez le backend
2. Accédez à `http://localhost:5000/swagger`
3. Utilisez l'interface Swagger pour tester les endpoints

### Utiliser le fichier HTTP

Un fichier `test-api.http` est disponible dans `DeclarationRevenus.Backend/DeclarationRevenus.WebAPI/` pour tester les endpoints avec des outils comme REST Client (VS Code).

## 🏗️ Build pour la production

### Frontend

```bash
npm run build
```

Les fichiers optimisés seront générés dans le dossier `dist/`.

### Backend

```bash
cd DeclarationRevenus.Backend/DeclarationRevenus.WebAPI
dotnet publish -c Release
```

## 📚 Documentation API

La documentation complète de l'API est disponible via Swagger lorsque le backend est en cours d'exécution :

`http://localhost:5000/swagger`

## ⚠️ Notes importantes

- Le backend doit être en cours d'exécution avant de lancer le frontend
- Assurez-vous que SQL Server est démarré et accessible
- La base de données doit être créée avant le premier lancement
- Les requêtes SQL ne sont pas affichées dans la console (logging configuré sur "Warning")

## 🤝 Contribution

Ce projet est développé dans le cadre d'un travail académique.

## 📄 Licence

Ce projet est un travail académique.

