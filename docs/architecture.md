# Architecture du backend

Le backend suit une **architecture en couches** (*layered architecture*, *package-by-layer*),
inspirée du **Service Layer pattern** de Martin Fowler et du découpage
`rules / helpers / builders / views`.

> Ce projet n'est **pas** de la Clean, Onion ou Hexagonal Architecture au sens strict :
> il n'y a pas d'inversion de dépendances par ports/interfaces. La dépendance
> `service → repository` pointe directement vers la couche concrète. C'est du *layered*
> classique, volontairement simple et lisible.

## Adaptations à la stack réelle

- **Mongoose / MongoDB** à la place de Prisma. Les `repositories/` sont la seule couche
  qui importe un modèle Mongoose ; les `views/` sont des objets de projection `select`
  passés en argument aux repositories.
- **Joi** pour les `validators/`. Yup a été retiré du projet.
- **Express 5** pour le serveur HTTP, avec `asyncHandler` pour propager les erreurs des
  contrôleurs asynchrones au middleware d'erreur.
- L'entrée applicative est séparée :
  - `src/app.js` configure Express et reste exportable/testable sans écouter de port ;
  - `server.js` charge l'environnement, connecte MongoDB puis écoute le port.
- `dotenv/config` charge le fichier `.env` sans journal au démarrage, et `src/config/env.js`
  valide les variables avec Joi.

## Couches et responsabilités

| Dossier | Responsabilité unique | Ce qu'on y met |
| --- | --- | --- |
| `config/` | Charger et valider la configuration technique. | Environnement validé par Joi, connexion Mongoose. Pas de logique métier. |
| `routes/` | Déclarer le contrat HTTP. | Méthode + chemin → middlewares + contrôleur. Aucune décision métier. |
| `middlewares/` | Traiter une préoccupation transversale du cycle HTTP. | Authentification, autorisation, validation, `asyncHandler`, 404, erreurs. |
| `validators/` | Vérifier la **forme** des entrées HTTP. | Schémas Joi pour body, params et query. Pas de règle métier, pas de BDD. |
| `controllers/` | Adapter HTTP ↔ cas d'usage. | Lire `req`, appeler un service, écrire `res`. Pas de logique métier, pas de BDD. |
| `services/` | Orchestrer un cas d'usage. | Enchaîner `rules`, `helpers`, `builders`, `repositories` et `views`. Aucun `req`/`res` ni modèle. |
| `repositories/` | Accéder à la base de données. | Requêtes et mutations via **Mongoose**. Aucune règle métier, aucune connaissance de HTTP. |
| `models/` | Définir les schémas Mongoose. | `User`, `Family`, `Membre`, `Lien`. Importés uniquement par les repositories. |
| `rules/` | Vérifier une règle métier pure. | Fonctions qui examinent les données et lèvent une erreur typée si la règle échoue. Pas d'I/O. |
| `helpers/` | Porter une opération métier réutilisable. | Calculs, normalisation, sélection de données, logique conditionnelle métier. Peut appeler `rules`, `builders`, `repositories`, `utils`, `views`. |
| `builders/` | Assembler des données déjà déterminées. | Construire l'objet final (ex. payload Mongoose). Ne choisit rien, ne lit rien, ne lève aucune erreur métier. |
| `views/` | Définir les projections de lecture. | Objets `select` Mongoose (`{ champ: 0 }` / `{ champ: 1 }`) décrivant les champs à renvoyer. |
| `utils/` | Fournir des fonctions techniques génériques. | Hash Argon2id, JWT, manipulation de chaînes. Indépendant du métier et de l'I/O. |
| `errors/` | Définir les erreurs applicatives. | `AppError`, codes stables, fabriques par domaine. |
| `constants/` | Centraliser les valeurs partagées. | Statuts HTTP, rôles, enums, messages stables, types de liens, permissions. |
| `integrations/` | Encapsuler un système externe. | Emplacement réservé (email, paiement, stockage…). Vide pour le moment. |

## Sens des dépendances

Le flux descend toujours, sans cycle :

```text
HTTP
 ↓
routes → middlewares (auth, authorize, validate, asyncHandler)
 ↓
controllers → services
                 ├── helpers ──→ rules / builders / repositories / views / utils
                 ├── rules
                 └── repositories → models Mongoose → MongoDB
```

Règles :

- `routes` et `controllers` appellent les `services`.
- Un `service` orchestre `rules`, `helpers`, `builders`, `repositories`, `utils` et `views`.
- Un `helper` peut appeler `rules`, `builders`, `repositories`, `utils` et `views`.
- `utils` est une couche technique sans métier, utilisable par les couches situées au-dessus.
- Un `builder` n'appelle **personne**.
- Une `rule` n'appelle **personne** et n'a **aucune I/O**.
- Un `repository` n'appelle **aucune couche métier** ; il peut déléguer à `integrations`.
- Une `view` est un descripteur de projection passé en argument aux repositories ; la couche
  appelante (`service` ou `helper`) choisit la projection à appliquer.
- Seul un `repository` importe un **modèle Mongoose**. Aucune autre couche ne le fait.
- Les `constants`, `errors` et `utils` peuvent être importés par les couches qui en ont
  besoin sans créer de dépendance métier inverse.

## Frontières entre couches métier

- **`rules/`** répond à « *cette opération respecte-t-elle la règle ?* ». Une règle échouée
  lève une erreur métier typée ; elle ne construit jamais de réponse HTTP.
- **`helpers/`** répond à « *quelles données retenir, et quel traitement métier réutilisable
  appliquer ?* ». Il porte la logique conditionnelle, délègue les vérifications aux `rules`,
  l'accès aux données aux `repositories` et l'assemblage aux `builders`.
- **`builders/`** répond uniquement à « *comment mettre ces données dans la forme attendue ?* ».
  Aucun choix, aucune condition, aucune I/O.
- **`services/`** répond à « *dans quel ordre appeler les opérations de ce cas d'usage ?* ».
  Orchestration linéaire uniquement.

> **Convention du projet** : par choix pédagogique, un `service` ne contient ni `if`,
> ni `switch`, ni calcul, ni assemblage. Toute décision conditionnelle vit dans une `rule`
> ou un `helper`. Ce n'est pas un standard universel : c'est une contrainte assumée pour
> rendre chaque couche immédiatement identifiable.

## Flux d'une erreur

```text
rule / helper / repository / middleware
   ↓ lève une AppError (ou une erreur technique Mongoose/JWT)
asyncHandler (contrôleurs async) ou Express (contrôleurs sync)
   ↓ next(err)
middleware errorNormalizer
   ↓ traduit les erreurs techniques connues en AppError
middleware errorHandler
   ↓
réponse JSON { success: false, statusCode, message, data: null }
```

- Les couches métier **lèvent** des erreurs ; elles ne construisent jamais de réponse HTTP.
- Seul `middlewares/errorHandler` **traduit** une erreur en réponse HTTP.
- `middlewares/errorNormalizer` convertit notamment :
  - `E11000` sur `email` → conflit d'email (`409`) ;
  - `ValidationError` Mongoose → erreur de validation (`400`) ;
  - `CastError` → erreur de validation (`400`) ;
  - `JsonWebTokenError` / `TokenExpiredError` → jeton invalide (`401`).
- Une erreur non reconnue est renvoyée avec un message générique
  (`Erreur interne du serveur`) pour ne pas exposer de détail technique.

## Configuration et démarrage

- `server.js` exécute `require('dotenv/config')`, importe `app` et la configuration, puis
  appelle `connectDB()` avant `app.listen(...)`.
- `src/config/env.js` valide `NODE_ENV`, `PORT`, `MONGO_URI` et `JWT_SECRET` avec Joi, puis
  expose `env`.
- `src/config/db.js` expose `connectDB`, qui ouvre la connexion Mongoose.
- `src/config/index.js` est le barrel du dossier : il agrège les exports de `env.js` et
  `db.js` par spread, comme les autres barrels.

## Convention de nommage

| Élément | Convention | Exemple |
| --- | --- | --- |
| Fichier de couche | `<domaine>.<couche>.js` | `auth.service.js`, `user.repository.js` |
| Contrôleur | `<domaine>.controller.js` | `auth.controller.js` |
| Service | `<domaine>.service.js` | `auth.service.js` |
| Repository | `<domaine>.repository.js` | `user.repository.js` |
| Rule | `<domaine>.<règle>.rule.js` | `auth.userExists.rule.js` |
| Helper | `<domaine>.helper.js` | `auth.helper.js` |
| Builder | `<domaine>.builder.js` | `user.builder.js` |
| Vue | `<domaine>.view.js` | `user.view.js` |
| Validator | `<domaine>.validator.js` | `auth.validator.js` |
| Middleware | `<nom>.middleware.js` | `async-handler.middleware.js` |
| Route | `<domaine>.routes.js` | `auth.routes.js` |
| Modèle | `<domaine>.model.js` | `user.model.js` |

> Un seul fichier par domaine et par couche : il regroupe toutes les fonctions du domaine
> pour cette couche (`auth.service.js` contient `registerUser`, `loginUser`, etc.).
> Seule exception : `rules/`, où une règle = un fichier. Comme les barrels agrègent
> plusieurs domaines par spread, les fonctions génériques sont qualifiées par domaine
> (`createUser`, `findUserByEmail`, `buildUserCreatePayload`) pour éviter les collisions.

### Barrels de couche

Chaque dossier de couche expose un `index.js` qui réexporte ses modules et sert de point
d'entrée unique : `config`, `constants`, `errors`, `middlewares`, `models`, `validators`,
`controllers`, `services`, `rules`, `helpers`, `builders`, `views`, `repositories`, `utils`.
`routes/index.js` monte quant à lui les routeurs de domaine sous `/api/v1`.

```js
// src/services/auth.service.js
const { MESSAGES } = require('../constants');
const helpers = require('../helpers');
const repositories = require('../repositories');
const rules = require('../rules');
const utils = require('../utils');
const views = require('../views');

/**
 * Inscrit un utilisateur et renvoie le propriétaire de famille éventuel.
 */
exports.registerUser = async (data) => {
    const plan = await helpers.prepareRegistration(data);
    const user = await repositories.createUser(plan.userPayload, views.USER_PUBLIC_VIEW);

    await helpers.finalizeRegistration(plan, user);

    return {
        message: MESSAGES.AUTH.REGISTERED,
        fam_owner: plan.fam_owner,
        new_user: user,
    };
};
```

- Le barrel agrège ses modules par spread : `module.exports = { ...authService };`.
- Une couche importe une autre couche via son barrel, jamais un fichier interne
  (`../repositories`, pas `../repositories/user.repository`).
- En principe, seul le barrel importe les fichiers de sa propre couche. Exception : un module
  interne peut importer un autre module de sa couche directement si passer par le barrel
  créerait un cycle (ex. `db.js` importe `./env`, `error-handler` importe
  `error-normalizer`).

## Convention de documentation du code (JSDoc)

Chaque fonction exportée porte un court commentaire JSDoc décrivant **ce qu'elle fait**
(son intention), pas sa signature.

- **Une description uniquement** : pas de `@param`, pas de `@returns`, pas de types.
- Une ou deux phrases en français, à l'infinitif ou au présent, centrées sur la responsabilité.
- Le JSDoc ne duplique pas la logique : il ne détaille pas les étapes internes.

```js
/**
 * Crée un utilisateur puis le relit avec la projection fournie.
 */
exports.createUser = async (data, select = {}) => {
    const created = await User.create(data);

    return User.findById(created._id).select(select).lean();
};
```

## Critère de décision

Avant d'ajouter une couche ou un fichier : **« quel est son unique motif de changement ? »**

- Une règle métier change → `rules/`.
- La façon d'assembler un objet change → `builders/`.
- La façon d'accéder aux données change → `repositories/`.
- L'ordre des étapes d'un cas d'usage change → `services/`.
- La forme d'une entrée HTTP change → `validators/`.

Si une réponse touche plusieurs couches, un fichier mélange probablement des responsabilités.

## Arborescence du serveur

```text
Pedigree-backend/
├── client/                         # Front React / Vite
├── docs/
│   ├── README.md                   # Index de la documentation
│   └── architecture.md             # Ce document
├── src/
│   ├── app.js                      # Configuration Express, sans listen
│   ├── config/                     # env.js, db.js, barrel index.js
│   ├── constants/                  # HTTP, rôles, messages, enums, permissions
│   ├── controllers/                # Adaptateurs HTTP par domaine
│   ├── errors/                     # AppError et fabriques d'erreurs
│   ├── helpers/                    # Logique métier réutilisable par domaine
│   ├── integrations/               # Réservé aux systèmes externes (vide)
│   ├── middlewares/                # Auth, rôles, validation, erreurs, asyncHandler
│   ├── models/                     # Schémas Mongoose
│   ├── repositories/               # Accès MongoDB par domaine
│   ├── routes/                     # Endpoints REST et montage /api/v1
│   ├── rules/                      # Une règle pure par fichier
│   ├── services/                   # Cas d'usage par domaine
│   ├── utils/                      # JWT, mots de passe, chaînes
│   ├── validators/                 # Schémas Joi
│   └── views/                      # Projections Mongoose
├── api_doc                         # Exemples historiques de requêtes/réponses
├── server.js                       # Bootstrap : env + MongoDB + listen
├── package.json
└── README.md
```

## Flux d'une requête (exemple : inscription)

```text
POST /api/v1/auth/enregistrer
   │
   ▼
auth.routes.js
   ├─ validate(registerSchema)          // Joi
   └─ asyncHandler(controllers.register)
        │
        ▼
auth.controller.js  register(req, res)
   │
   ▼
auth.service.js  registerUser(data)
   ├─ helpers.prepareRegistration(data)
   │    ├─ repositories.findFamilyById(id, FAMILY_PUBLIC_VIEW)
   │    ├─ rules.ensureFamilyFound(family)
   │    ├─ utils.hash(mot_de_passe)
   │    └─ builders.buildUserCreatePayload(...)
   ├─ repositories.createUser(payload, USER_PUBLIC_VIEW)
   └─ helpers.finalizeRegistration(plan, user)
        └─ repositories.setFamilyCreator(familyId, userId) si fam_owner
   │
   ▼
models Mongoose → MongoDB
```

Le rôle et `fam_owner` sont déterminés à partir de la famille relue en base :
`fam_owner = !family.id_creator`. Le premier utilisateur rattaché à une famille sans
propriétaire devient `ADMIN` ; les suivants sont `USER`.
