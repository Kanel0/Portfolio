# Portfolio — Jaosoa Donga Anelka

Portfolio personnel de **Jaosoa Donga Anelka**, développeur full-stack et intégrateur de systèmes. Le site présente les projets, expériences, compétences et parcours, avec un espace d'administration protégé par Firebase permettant de modifier le contenu sans redéployer.

## Aperçu

- **Frontend** : React 18, Vite 2, React Router, Tailwind CSS, Framer Motion, AOS
- **Backend / données** : Firebase Authentication et Realtime Database
- **Déploiement** : Netlify (configuration incluse) ou tout hébergeur statique
- **Formulaire de contact** : EmailJS

## Fonctionnalités

- Page d'accueil responsive : hero, projets, expériences, services, pile technique, formation et contact
- Contenu chargé en temps réel depuis Firebase (`/content`)
- Repli automatique sur le contenu local si la base est vide ou indisponible
- Authentification par email/mot de passe pour l'administration
- Dashboard `/dashboard` pour éditer chaque section du site (hero, profil, projets, expériences, compétences, parcours)
- Normalisation du contenu Firebase pour gérer les tableaux vides non stockés par Realtime Database
- Routes protégées via `RequireAuth`
- Page 404 personnalisée
- Métadonnées SEO, Open Graph et Content Security Policy dans `index.html`

## Routes

| Route | Description |
| --- | --- |
| `/` | Portfolio public |
| `/login` | Connexion administrateur |
| `/dashboard` | Édition du contenu (authentification requise) |
| `*` | Page d'erreur 404 |

## Démarrage

### Prérequis

- Node.js 18+ (20 recommandé, utilisé sur Netlify)
- Un compte Firebase avec Authentication (Email/Password) et Realtime Database

### Installation

```bash
npm install
```

### Développement

```bash
npm run dev
```

Le serveur Vite écoute par défaut sur le port **8050** (`vite.config.js`).

### Build de production

```bash
npm run build
npm run preview
```

Le build est généré dans `dist/`.

## Configuration Firebase

La configuration Firebase se trouve dans `src/lib/firebase.js`. Les clés web Firebase sont publiques par conception ; l'accès en écriture est protégé par les règles de la Realtime Database et Firebase Authentication.

Règles utilisées (`database.rules.json`) :

```json
{
  "rules": {
    "content": {
      ".read": true,
      ".write": "auth != null"
    }
  }
}
```

Le contenu est stocké sous le nœud `/content`. Le dashboard remplace l'intégralité de ce nœud à chaque sauvegarde. Les utilisateurs autorisés doivent être créés dans Firebase Authentication (Email/Password).

## Structure du projet

```text
src/
├── App.jsx                     # Routes et providers
├── index.jsx                   # Point d'entrée
├── components/                 # Composants réutilisables (Card, Grid, Buttons...)
├── constant/                   # Constantes
├── lib/
│   ├── auth-context.jsx        # Contexte d'authentification
│   ├── content-context.jsx     # Chargement temps réel du contenu Firebase
│   ├── defaultContent.js       # Contenu par défaut et normalisation
│   ├── firebase.js             # Initialisation Firebase
│   └── RequireAuth.jsx         # Protection des routes privées
└── pages/
    ├── Home/                   # Portfolio et sections (header, work, experience...)
    ├── Login/                  # Connexion admin
    ├── Dashboard/              # Éditeur de contenu
    └── Error/                  # Page 404
```

## Déploiement

### Netlify

Le fichier `netlify.toml` configure :

- la commande de build `npm run build`
- le dossier publié `dist`
- la redirection SPA `/*` vers `/index.html`
- les en-têtes de sécurité et de cache

### Firebase Database

```bash
firebase deploy --only database
```

## Scripts

| Commande | Action |
| --- | --- |
| `npm run dev` | Serveur de développement Vite |
| `npm run build` | Build de production |
| `npm run preview` | Prévisualisation du build |
| `npm test` | Tests unitaires (Vitest) |
| `npm run test:watch` | Tests en mode watch |
| `npm run storybook` | Lance Storybook |
| `npm run build-storybook` | Build Storybook |

## Auteur

**Jaosoa Donga Anelka** — [GitHub](https://github.com/Kanel0) · [LinkedIn](https://www.linkedin.com/in/anelka-donga-289b8122a/)

## Licence

Voir `LICENSE`.
