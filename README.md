# Pedigree — Backend

API REST de gestion d'arbres généalogiques familiaux. Le serveur est construit avec
**Express 5**, **MongoDB / Mongoose**, **JWT** et **Argon2id**. Le client React/Vite se
trouve dans le dossier [`client/`](./client).

## Prérequis

- **Node.js 22+** (requis par `concurrently` 10 ; Mongoose 9 demande au minimum Node 20.19)
- **npm**
- Une instance **MongoDB** accessible (locale ou distante)

## Installation

```bash
# Backend + client
npm run install:all

# Backend uniquement
npm install
```

## Configuration

Créer un fichier `.env` à la racine du projet :

```env
NODE_ENV=development
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/pedigree
JWT_SECRET=remplacer-par-un-secret-fort
```

Les variables sont validées avec Joi au démarrage (`src/config/env.js`) :

| Variable | Obligatoire | Défaut | Rôle |
| --- | --- | --- | --- |
| `NODE_ENV` | Non | `development` | `development`, `test` ou `production` |
| `PORT` | Non | `5000` | Port HTTP du serveur |
| `MONGO_URI` | Oui | — | URL de connexion MongoDB |
| `JWT_SECRET` | Oui | — | Clé de signature des jetons JWT |

Le fichier `.env` est ignoré par Git.

## Lancer le projet

| Commande | Description |
| --- | --- |
| `npm run dev` | Lance le serveur et le client en développement |
| `npm run dev:server` | Lance uniquement le serveur avec `nodemon` |
| `npm run start` | Lance le serveur et le client |
| `npm run start:server` | Lance uniquement le serveur avec `node` |
| `npm run build` | Compile le client |
| `npm run format` | Formate le backend avec Prettier |
| `npm run format:check` | Vérifie le formatage du backend |
| `npm run test` | Script de test à compléter (aucun test automatisé pour l'instant) |

Le serveur écoute par défaut sur `http://localhost:5000`.

## Architecture

Le backend suit une architecture en couches, avec des dépendances dirigées vers le bas :

```text
routes → middlewares → controllers → services → helpers / builders / rules
                                           └────────→ repositories → models
```

- `src/models/` : schémas Mongoose (`Family`, `Membre`, `Lien`, `User`) ;
- `src/repositories/` : seule couche autorisée à importer Mongoose ;
- `src/services/` : orchestration des cas d'usage, sans logique technique ;
- `src/helpers/`, `src/builders/`, `src/rules/`, `src/views/` : logique métier, assemblage de payloads, règles pures et projections ;
- `src/validators/` : schémas Joi de validation des requêtes ;
- `src/middlewares/` : authentification, autorisation, validation, gestion centralisée des erreurs asynchrones ;
- `src/controllers/` : adaptation HTTP, sans accès direct aux modèles ;
- `src/routes/` : déclaration des endpoints et de leurs middlewares ;
- `src/config/`, `src/constants/`, `src/errors/`, `src/utils/` : configuration, constantes, erreurs applicatives et utilitaires.

La documentation détaillée se trouve dans [`docs/README.md`](./docs/README.md) et
[`docs/02-architecture-cible.md`](./docs/02-architecture-cible.md).

## API

Toutes les routes sont préfixées par `/api`. Les routes protégées attendent l'en-tête :

```http
Authorization: Bearer <token>
```

Le jeton est obtenu via `POST /api/auth/connexion` et expire au bout de 12 heures.

### Authentification et familles

| Méthode | Route | Accès | Description |
| --- | --- | --- | --- |
| `POST` | `/api/auth/enregistrer` | Public | Inscrire un utilisateur et le rattacher à une famille |
| `POST` | `/api/auth/connexion` | Public | Se connecter et recevoir un jeton |
| `POST` | `/api/auth/create` | Public | Créer une famille ou récupérer une famille existante |
| `GET` | `/api/utils/familyList` | Authentifié | Lister les familles |

### Utilisateurs, liens et rôles

| Méthode | Route | Accès | Description |
| --- | --- | --- | --- |
| `GET` | `/api/utils/profile` | Authentifié | Profil public de l'utilisateur connecté |
| `GET` | `/api/utils/infos` | Authentifié | Propriétaire de la famille de l'utilisateur |
| `GET` | `/api/utils/All-accounts` | Authentifié | Lister les utilisateurs sans mot de passe |
| `PUT` | `/api/utils/modifier/:email` | Authentifié | Modifier un utilisateur par email |
| `GET` | `/api/utils/typesDeLien` | Authentifié | Lister les types de lien disponibles |
| `GET` | `/api/utils/All-Permision` | Authentifié | Lister les rôles et permissions |
| `GET` | `/api/utils/recuperer/:sexe` | Authentifié | Membres de la famille filtrés par sexe |
| `GET` | `/api/tree/generation` | Authentifié | Arbre généalogique de la famille |

### Membres

| Méthode | Route | Accès | Description |
| --- | --- | --- | --- |
| `POST` | `/api/user/member/new-member` | Authentifié | Ajouter l'utilisateur courant comme membre |
| `GET` | `/api/user/member/user-info` | Authentifié | Informations du membre de l'utilisateur courant |
| `PUT` | `/api/user/member/modify-profile` | Authentifié | Modifier le profil membre de l'utilisateur |
| `GET` | `/api/user/member/tous` | Authentifié | Lister les membres de la famille |
| `POST` | `/api/admin/member/ajouter` | Admin | Ajouter un membre à la famille |
| `POST` | `/api/admin/member/new-member` | Admin | Ajouter l'administrateur comme membre |
| `PUT` | `/api/admin/member/modifier/:id` | Admin | Modifier un membre par identifiant |
| `PUT` | `/api/admin/member/modify-profile-admin` | Admin | Modifier le profil membre de l'admin |
| `GET` | `/api/admin/member/details/:id` | Admin | Détails d'un membre par identifiant |

Des exemples de requêtes et de réponses figurent dans [`api_doc`](./api_doc).

### Format des erreurs

Les erreurs sont normalisées par le middleware central :

```json
{
  "success": false,
  "statusCode": 404,
  "message": "Ressource introuvable",
  "data": null
}
```

## Sécurité

- Mots de passe hachés avec **Argon2id** et jamais renvoyés par les projections publiques ;
- Authentification par **JWT** signé avec `JWT_SECRET` ;
- Validation des entrées avec **Joi** ;
- Contrôle des rôles pour les routes administrateur ;
- Gestion centralisée des erreurs asynchrones via `asyncHandler` ;
- Vérifier les dépendances avec `npm audit`.
