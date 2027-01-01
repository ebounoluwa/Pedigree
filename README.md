# 🧬 Pedigree — Backend

API REST de gestion et de visualisation d'arbres généalogiques familiaux. Le projet
permet de centraliser les informations d'une famille, de rattacher des utilisateurs à
des membres et de reconstituer les liens de parenté.

Le dépôt contient le backend **Express / MongoDB** et le client **React / Vite** dans
le dossier [`client/`](./client).

## 🗂 Sommaire

- [Présentation](#-présentation)
- [Auteurs](#-auteurs)
- [Contexte](#-contexte)
- [Objectifs](#-objectifs)
- [Fonctionnalités](#-fonctionnalités)
- [Modèle métier](#-modèle-métier)
- [Stack technique](#-stack-technique)
- [Architecture](#-architecture)
- [Arborescence](#-arborescence)
- [Prérequis](#-prérequis)
- [Installation](#-installation)
- [Configuration](#-configuration)
- [Démarrage](#-démarrage)
- [Scripts disponibles](#-scripts-disponibles)
- [API](#-api)
- [Sécurité](#-sécurité)
- [Documentation](#-documentation)
- [Workflow de contribution](#-workflow-de-contribution)
- [État actuel et pistes d'amélioration](#-état-actuel-et-pistes-damélioration)
- [Licence](#-licence)

## 🧭 Présentation

**Pedigree** est une application web dédiée à la mémoire familiale et à la généalogie.
Elle permet à une famille de disposer d'un espace numérique commun pour :

- enregistrer ses membres et leurs informations d'identité ;
- décrire les relations de parenté et d'alliance ;
- consulter la liste des membres et l'arbre généalogique ;
- distinguer les droits d'un administrateur de ceux d'un utilisateur simple.

Le backend expose une API REST consommée par le client React. Il gère l'authentification,
les autorisations, les règles métier, la persistance MongoDB et la construction de l'arbre
généalogique.

## 👥 Auteurs

Projet réalisé en binôme par **Aristide GBOHAÏDA** et **Cyr KOTY** dans le cadre d'un stage académique en 2024.

Ce dépôt est publié à titre de démonstration et de portfolio. Le code est fourni en consultation uniquement : **tous droits réservés**. Toute réutilisation, modification, distribution ou exploitation commerciale nécessite l'autorisation écrite préalable des auteurs. Voir [`NOTICE`](./NOTICE).

## 🌍 Contexte

La transmission orale et les documents dispersés rendent parfois difficile la conservation
des informations familiales : filiations, alliances, dates, lieux d'origine et données
culturelles. Pedigree répond au besoin de regrouper ces informations dans une application
unique, accessible aux membres d'une même famille.

Le projet s'inscrit également dans une démarche de modernisation technique. Le backend
initial concentrait dans ses contrôleurs l'accès HTTP, les règles métier et les requêtes
Mongoose. Il a progressivement été réorganisé en couches afin de :

- réduire la duplication, notamment dans les flux d'ajout de membres ;
- isoler la logique métier de la couche HTTP ;
- centraliser l'accès aux données ;
- conserver les URL et les formats de réponse attendus par le client existant.

## 🎯 Objectifs

### ✅ Objectifs fonctionnels

- Permettre à un utilisateur de créer un compte et de se connecter.
- Créer ou rejoindre une famille existante.
- Ajouter et consulter les membres d'une famille.
- Décrire les liens entre un utilisateur et un membre.
- Gérer les droits selon les rôles `ADMIN` et `USER`.
- Générer l'arbre généalogique d'une famille.
- Conserver les informations complémentaires utiles à la généalogie : lieux d'origine,
  statut matrimonial, profession, religion, groupe sanguin, électrophorèse et signe du fa.

### 🛠 Objectifs techniques

- Fournir une API REST claire et stable pour le client.
- Séparer les responsabilités selon une architecture en couches.
- N'autoriser Mongoose que dans la couche `repositories`.
- Valider systématiquement les entrées avec Joi.
- Normaliser les erreurs et les codes HTTP.
- Protéger les mots de passe avec Argon2id et les échanges avec des jetons JWT.
- Faciliter la maintenance, les tests et l'ajout de nouveaux domaines métier.

## ✨ Fonctionnalités

### 🔐 Authentification et comptes

- Inscription avec création ou rattachement à une famille.
- Connexion par email et mot de passe.
- Génération d'un jeton JWT valable 12 heures.
- Hachage et vérification des mots de passe avec Argon2id.
- Distinction des rôles `ADMIN` et `USER`.
- Première inscription sur une famille sans propriétaire : l'utilisateur devient
  administrateur de cette famille. Les suivants sont utilisateurs simples.

### 👪 Familles

- Création d'une famille avec nom, ethnie, pays et village.
- Détection d'une famille déjà existante à partir de ses attributs.
- Liste des familles enregistrées.
- Rattachement automatique du premier propriétaire.

### 👥 Membres

- Ajout d'un membre par un administrateur.
- Ajout de l'utilisateur courant comme membre de sa famille.
- Détection des doublons avant création.
- Consultation de la liste des membres d'une famille.
- Filtrage des membres par sexe.
- Consultation des détails d'un membre : identité, parents, conjoint et signe du fa selon
  les droits.
- Modification d'un membre par un administrateur.
- Modification du profil membre de l'utilisateur courant.

### 🌳 Liens et arbre généalogique

- Création d'un lien entre un membre et un utilisateur.
- Mise à jour du type de lien.
- Catalogue de types de liens : père, mère, frère, sœur, conjoint, oncle, tante, cousin,
  grand-parent, neveu, nièce, etc.
- Agrégation MongoDB pour reconstituer les parents, le conjoint, l'utilisateur associé et
  le lien de chaque membre.

### 🛡 Rôles et permissions

- Catalogue des rôles et permissions exposé par l'API.
- `ADMIN` : ajout de membres, modification, consultation détaillée, liste et arbre.
- `USER` : inscription comme membre, consultation de la liste et de l'arbre.

## 🧩 Modèle métier

Le backend s'appuie sur quatre modèles Mongoose principaux.

| Modèle | Rôle | Champs principaux |
| --- | --- | --- |
| `User` | Compte utilisateur | `nom`, `prenom`, `email`, `role`, `mot_de_passe`, `id_famille`, `id_membre` |
| `Family` | Famille | `family_name`, `ethnicity`, `country`, `village`, `id_creator` |
| `Membre` | Personne de l'arbre | `nom`, `prenom`, `sexe`, `date_de_naissance`, `id_pere`, `id_mere`, `id_conjoint`, `id_famille` |
| `Lien` | Relation membre ↔ utilisateur | `type_de_lien`, `id_user`, `id_membre` |

Le modèle `Membre` contient également des informations facultatives : statut matrimonial,
profession, religion, confession, groupe sanguin, électrophorèse, signe du fa et arbre
d'appartenance.

## 🧰 Stack technique

### 🖥 Backend

| Technologie | Usage |
| --- | --- |
| Node.js 22+ | Runtime JavaScript |
| Express 5 | Serveur HTTP et routage |
| MongoDB | Base de données documentaire |
| Mongoose 9 | Modélisation et accès à MongoDB |
| Joi | Validation des requêtes |
| JSON Web Token | Authentification stateless |
| Argon2id | Hachage des mots de passe |
| Prettier | Formatage du code |
| Nodemon | Rechargement en développement |
| Concurrently | Lancement simultané du serveur et du client |

### 💻 Client

| Technologie | Usage |
| --- | --- |
| React 18 | Interface utilisateur |
| Vite | Serveur de développement et build |
| React Router 7 | Navigation |
| Axios | Appels HTTP |
| MUI / React Bootstrap | Composants d'interface |
| GoJS | Visualisation de l'arbre généalogique |

## 🏗 Architecture

Le backend suit une **architecture en couches**. Les dépendances vont toujours de la
présentation vers les données :

```text
routes
  └── middlewares
        └── controllers
              └── services
                    ├── helpers
                    ├── builders
                    ├── rules
                    └── repositories
                          └── models
```

### 📋 Responsabilités des couches

| Dossier | Responsabilité |
| --- | --- |
| `src/routes/` | Déclaration des endpoints et enchaînement des middlewares |
| `src/middlewares/` | Authentification, autorisation, validation, erreurs, wrapper async |
| `src/controllers/` | Lecture de la requête, appel du service, écriture de la réponse |
| `src/services/` | Orchestration linéaire des cas d'usage |
| `src/helpers/` | Enchaînements métier réutilisables et explicites |
| `src/builders/` | Assemblage pur des payloads et des réponses |
| `src/rules/` | Vérifications métier pures qui lèvent des erreurs typées |
| `src/views/` | Projections Mongoose autorisées pour chaque cas d'usage |
| `src/repositories/` | Seule couche autorisée à interroger Mongoose |
| `src/models/` | Schémas Mongoose |
| `src/validators/` | Schémas Joi de validation des entrées |
| `src/errors/` | `AppError` et fabriques d'erreurs métier |
| `src/constants/` | Rôles, statuts, types de liens, messages et codes HTTP |
| `src/config/` | Validation de l'environnement et connexion MongoDB |
| `src/utils/` | JWT, mots de passe et utilitaires de chaînes |

### 📌 Principes respectés

- Aucun contrôleur n'importe directement un modèle Mongoose.
- Aucun service ne manipule `req` ou `res`.
- Les règles métier restent indépendantes des accès réseau et base de données.
- Les repositories ne contiennent pas de logique de décision métier.
- Les barrels `index.js` exposent chaque couche sans faire fuiter ses fichiers internes.
- Les erreurs asynchrones sont transmises au middleware central via `asyncHandler`.
- Les réponses d'erreur suivent un format unique.

### 🔄 Cycle d'une requête

Exemple pour une inscription :

1. `routes/auth.routes.js` valide le corps avec Joi.
2. `controllers/auth.controller.js` appelle `services.registerUser`.
3. `services/auth.service.js` orchestre la préparation, la création et la finalisation.
4. `helpers/auth.helper.js` normalise les données, choisit le rôle et hache le mot de passe.
5. `repositories/user.repository.js` crée l'utilisateur dans MongoDB.
6. Le contrôleur renvoie le statut HTTP et le JSON attendus.

## 📁 Arborescence

```text
Pedigree/
├── client/                 # Front React / Vite
├── docs/                   # Documentation technique
├── src/
│   ├── app.js              # Configuration Express, sans écoute du port
│   ├── builders/           # Assemblage des payloads
│   ├── config/             # Environnement et connexion MongoDB
│   ├── constants/          # Rôles, messages, types de liens, statuts
│   ├── controllers/        # Adaptateurs HTTP
│   ├── errors/             # Erreurs applicatives
│   ├── helpers/            # Logique métier réutilisable
│   ├── integrations/       # Emplacement réservé aux intégrations externes
│   ├── middlewares/        # Auth, validation, erreurs, asyncHandler
│   ├── models/             # Schémas Mongoose
│   ├── repositories/       # Accès MongoDB
│   ├── routes/             # Endpoints REST
│   ├── rules/              # Règles métier pures
│   ├── services/           # Cas d'usage
│   ├── utils/              # JWT, hash, chaînes
│   ├── validators/         # Schémas Joi
│   └── views/              # Projections Mongoose
├── api_doc                 # Exemples historiques de requêtes et réponses
├── server.js               # Bootstrap : env, MongoDB, écoute HTTP
├── package.json
└── README.md
```

## 📦 Prérequis

- **Node.js 22 ou supérieur** : requis par `concurrently` 10 ; Mongoose 9 exige au minimum
  Node 20.19.
- **npm**.
- Une instance **MongoDB** accessible, locale ou distante.

Vérifier les versions :

```bash
node --version
npm --version
```

## 🚀 Installation

Depuis la racine du dépôt :

```bash
# Installer le backend et le client
npm run install:all

# Ou installer uniquement le backend
npm install
```

## 🔧 Configuration

Créer un fichier `.env` à la racine :

```env
NODE_ENV=development
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/pedigree
JWT_SECRET=remplacer-par-un-secret-long-et-aleatoire
```

Les variables sont validées par Joi au démarrage dans `src/config/env.js`. Une variable
obligatoire absente ou invalide empêche le serveur de démarrer.

| Variable | Obligatoire | Valeur par défaut | Description |
| --- | --- | --- | --- |
| `NODE_ENV` | Non | `development` | `development`, `test` ou `production` |
| `PORT` | Non | `5000` | Port HTTP du serveur |
| `MONGO_URI` | Oui | — | Chaîne de connexion MongoDB |
| `JWT_SECRET` | Oui | — | Clé de signature des jetons JWT |

Le fichier `.env` est ignoré par Git. Ne jamais versionner de secret.

## 🚦 Démarrage

```bash
# Serveur + client en développement
npm run dev

# Serveur uniquement, avec rechargement automatique
npm run dev:server

# Serveur + client
npm run start

# Serveur uniquement
npm run start:server
```

Le serveur écoute par défaut sur `http://localhost:5000`. Les routes sont préfixées par
`/api/v1`.

## 📜 Scripts disponibles

| Commande | Description |
| --- | --- |
| `npm run install:all` | Installe les dépendances du backend et du client |
| `npm run dev` | Lance le serveur et le client en développement |
| `npm run dev:server` | Lance le serveur avec `nodemon` |
| `npm run dev:client` | Lance le client Vite |
| `npm run start` | Lance le serveur et le client |
| `npm run start:server` | Lance le serveur avec `node` |
| `npm run start:client` | Lance le client |
| `npm run build` | Compile le client |
| `npm run format` | Formate le backend avec Prettier |
| `npm run format:check` | Vérifie le formatage sans modifier les fichiers |
| `npm run test` | Emplacement réservé aux tests automatisés |

## 🔌 API

### 📏 Convention générale

- URL de base : `http://localhost:5000/api/v1`
- Format : JSON
- Routes protégées : en-tête `Authorization: Bearer <token>`
- Jeton obtenu via `POST /api/v1/auth/connexion`
- Durée de validité du jeton : **12 heures**

### 🔑 Authentification et familles

| Méthode | Route | Accès | Description |
| --- | --- | --- | --- |
| `POST` | `/api/v1/auth/create` | Public | Créer une famille ou retrouver une famille existante |
| `POST` | `/api/v1/auth/enregistrer` | Public | Inscrire un utilisateur et le rattacher à une famille |
| `POST` | `/api/v1/auth/connexion` | Public | Se connecter et obtenir un jeton |
| `GET` | `/api/v1/utils/familyList` | Authentifié | Lister les familles |

### 👤 Utilisateurs, liens et rôles

| Méthode | Route | Accès | Description |
| --- | --- | --- | --- |
| `GET` | `/api/v1/utils/profile` | Authentifié | Profil public de l'utilisateur connecté |
| `GET` | `/api/v1/utils/infos` | Authentifié | Propriétaire de la famille de l'utilisateur |
| `GET` | `/api/v1/utils/All-accounts` | Authentifié | Lister les utilisateurs sans mot de passe |
| `PUT` | `/api/v1/utils/modifier/:email` | Authentifié | Modifier un utilisateur par email |
| `GET` | `/api/v1/utils/typesDeLien` | Authentifié | Lister les types de lien disponibles |
| `GET` | `/api/v1/utils/All-Permision` | Authentifié | Lister les rôles et permissions |
| `GET` | `/api/v1/utils/recuperer/:sexe` | Authentifié | Membres de la famille filtrés par sexe |
| `GET` | `/api/v1/tree/generation` | Authentifié | Arbre généalogique de la famille |

### 👥 Membres

| Méthode | Route | Accès | Description |
| --- | --- | --- | --- |
| `POST` | `/api/v1/user/member/new-member` | Authentifié | Ajouter l'utilisateur courant comme membre |
| `GET` | `/api/v1/user/member/user-info` | Authentifié | Informations du membre de l'utilisateur courant |
| `PUT` | `/api/v1/user/member/modify-profile` | Authentifié | Modifier le profil membre de l'utilisateur |
| `GET` | `/api/v1/user/member/tous` | Authentifié | Lister les membres de la famille |
| `POST` | `/api/v1/admin/member/ajouter` | Admin | Ajouter un membre à la famille |
| `POST` | `/api/v1/admin/member/new-member` | Admin | Ajouter l'administrateur comme membre |
| `PUT` | `/api/v1/admin/member/modifier/:id` | Admin | Modifier un membre par identifiant |
| `PUT` | `/api/v1/admin/member/modify-profile-admin` | Admin | Modifier le profil membre de l'admin |
| `GET` | `/api/v1/admin/member/details/:id` | Admin | Détails d'un membre par identifiant |

### 🏡 Exemple : créer une famille

```http
POST /api/v1/auth/create
Content-Type: application/json
```

```json
{
  "family_name": "Doe",
  "ethnicity": "Bete",
  "country": "Côte d'Ivoire",
  "village": "Abidjan"
}
```

Si la famille n'existe pas, la réponse contient `fam_exist: false` et l'objet `newFamille`.
Si elle existe déjà, la réponse contient `fam_exist: true` et `idFamille`.

### 📝 Exemple : inscrire un utilisateur dans une nouvelle famille

```http
POST /api/v1/auth/enregistrer
Content-Type: application/json
```

```json
{
  "nom": "Doe",
  "prenom": "John",
  "email": "john@example.com",
  "sexe": "Masculin",
  "date_de_naissance": "1990-01-01",
  "mot_de_passe": "secret1",
  "newFamille": {
    "_id": "identifiant-retourne-par-auth-create",
    "family_name": "Doe",
    "ethnicity": "Bete",
    "country": "Côte d'Ivoire",
    "village": "Abidjan"
  }
}
```

Pour rejoindre une famille existante, envoyer `idFamille` à la place de `newFamille` :

```json
{
  "nom": "Doe",
  "prenom": "Jane",
  "email": "jane@example.com",
  "sexe": "Feminin",
  "date_de_naissance": "1992-05-12",
  "mot_de_passe": "secret1",
  "idFamille": "identifiant-de-la-famille"
}
```

Le serveur relit la famille en base et détermine lui-même si l'utilisateur devient
propriétaire. Le champ `fam_exist` reste accepté pour compatibilité mais n'est pas utilisé
pour décider du rôle.

### 🔓 Exemple : connexion

```http
POST /api/v1/auth/connexion
Content-Type: application/json
```

```json
{
  "email": "john@example.com",
  "mot_de_passe": "secret1"
}
```

La réponse contient le jeton et les informations publiques de l'utilisateur. Utiliser
ensuite :

```http
GET /api/v1/utils/profile
Authorization: Bearer <token>
```

### ❗ Format des erreurs

Les erreurs sont normalisées par le middleware central :

```json
{
  "success": false,
  "statusCode": 404,
  "message": "Ressource introuvable",
  "data": null
}
```

Principaux codes utilisés : `200`, `201`, `400`, `401`, `403`, `404`, `409` et `500`.

## 🔒 Sécurité

- Mots de passe hachés avec **Argon2id**.
- Mots de passe jamais exposés par les projections publiques.
- Authentification par **JWT** signé avec `JWT_SECRET`.
- Autorisation par rôle sur les routes administrateur.
- Validation des entrées avec **Joi** avant tout traitement métier.
- Gestion centralisée des erreurs asynchrones via `asyncHandler`.
- Erreurs internes masquées derrière un message générique.
- Variables sensibles stockées dans `.env`, ignoré par Git.
- Dépendances vérifiables avec `npm audit`.

## 📚 Documentation

| Document | Contenu |
| --- | --- |
| [`docs/README.md`](./docs/README.md) | Index de la documentation technique |
| [`docs/architecture.md`](./docs/architecture.md) | Architecture en couches, conventions, barrels et flux d'une requête |
| [`api_doc`](./api_doc) | Exemples de requêtes et réponses HTTP |

## 🤝 Workflow de contribution

Le projet suit un Gitflow simplifié :

```text
main
└── staging
    └── develop
        └── refactor/<domaine>
```

Règles recommandées :

1. Créer une branche par sujet depuis `develop`.
2. Garder un commit par sujet cohérent.
3. Respecter les frontières entre couches.
4. Ne pas modifier les URL ni les formats de réponse sans mise à jour du client.
5. Lancer `npm run format:check` avant de committer.
6. Vérifier `npm audit` après toute modification de dépendances.
7. Documenter les changements d'API dans ce README ou dans `api_doc`.

## 🗺 État actuel et pistes d'amélioration

Le backend est fonctionnel et organisé en couches. Les URL publiques et les formats de
réponse du client existant sont conservés.

Pistes envisagées :

- ajouter des tests automatisés unitaires et d'intégration ;
- compléter la documentation OpenAPI / Swagger ;
- ajouter une limitation de débit sur les routes d'authentification ;
- mettre en place une pagination sur les listes ;
- renforcer la gestion des conflits lors de la première inscription à une famille ;
- ajouter une journalisation structurée et un suivi des erreurs en production.

## 📄 Licence et utilisation

Projet réalisé en binôme par **Aristide GBOHAÏDA** et **Cyr KOTY** dans le cadre d'un stage académique en 2024.

Ce dépôt est publié à titre de démonstration et de portfolio. Le code est fourni en consultation uniquement : **tous droits réservés**. Toute réutilisation, modification, distribution ou exploitation commerciale nécessite l'autorisation écrite préalable des auteurs. Voir [`NOTICE`](./NOTICE).
