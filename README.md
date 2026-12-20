# Lucas Castello — prototype indépendant

React 18, Vite, Redux Toolkit, React Router. Projet de démonstration : aucun paiement, aucune commande ni affiliation officielle. La navigation publique fonctionne sans backend. Les comptes et les commentaires sont désactivés tant que Supabase n’est pas configuré.

## Lancer dans VS Code

Node.js 24 requis.

```sh
npm ci
npm run dev
```

Ouvrir l’adresse affichée par Vite. Pour vérifier :

```sh
npm test
npm run build
npm run preview
```

Vercel : framework **Vite**, commande `npm run build`, sortie `build`, Node.js 24. Les règles SPA et les en-têtes sont dans `vercel.json`. Le projet n’exige pas Docker pour Vercel.

## Apprendre et poursuivre

- [Guide Docker en arabe](docs/DOCKER-ar.md)
- [État du projet, sécurité et backend](docs/REVIEW-ar.md)
- [Configurer Auth et commentaires](docs/BACKEND.md)
- [Images et données du catalogue](docs/ASSETS.md)

Le code source est configuré et testé localement. La vérification d’un vrai compte et des permissions Postgres doit être faite dans votre projet Supabase avant activation. Le workflow GitHub vérifie également la construction et le démarrage du conteneur.

## Branche de revue dans le projet Vercel existant

Cette branche `feat/catalog-auth-docker` part de `amina23aks/luca:main`, dont les fichiers sont identiques à la base originale de `amina23aks/lucas`. Elle reprend les corrections vérifiées, en conservant les images et les styles d'origine.

Le build Vercel exige `VERCEL_ENV=preview`. Une tentative de déploiement Production de cette branche échoue avant la construction. Ne pas fusionner cette branche avant la revue et une décision explicite sur la publication ; le garde Preview devra alors être traité séparément.
