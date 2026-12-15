# Documentation du backend

Ce dossier contient la documentation technique détaillée du backend Pedigree.

## Documents

| Document | Contenu |
| --- | --- |
| [`architecture.md`](./architecture.md) | Architecture en couches, responsabilités, dépendances, conventions, barrels et flux d'une requête |
| [`README.md`](../README.md) | Présentation du projet, installation, configuration, scripts et référence API |

## En résumé

- **Runtime** : Node.js 22+, Express 5.
- **Persistance** : MongoDB avec Mongoose 9 ; seule la couche `repositories/` importe les modèles.
- **Validation** : Joi dans `validators/`.
- **Sécurité** : JWT pour l'authentification, Argon2id pour les mots de passe.
- **Organisation** : architecture en couches avec barrels `index.js` par dossier.
- **Erreurs** : format JSON homogène géré par les middlewares `error-normalizer` et `error-handler`.
