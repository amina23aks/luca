# Préparer la publication dans le projet Vercel luca

La branche de revue est feat/catalog-auth-docker dans amina23aks/luca. Le projet Vercel existant est luca ; conserver ce projet et son domaine.

## Avant de publier

- Vérifier le dernier Preview, l’affichage sur téléphone et le parcours produit → panier → checkout.
- Garder visible le statut de prototype : aucun compte, commande, paiement ou message réel n’est activé.
- Vérifier que l’administration est clairement une démo locale publique, sans données confidentielles.
- Faire passer les tests, le build, l’audit et le test de démarrage Docker.
- Obtenir les photos et informations approuvées si le projet devient un véritable site de marque.

## Garde de Preview

vercel.json utilise actuellement la commande :

```sh
node scripts/vercel-preview-only.mjs && npm run build
```

Le script refuse un build lorsque VERCEL_ENV n’est pas preview. Il évite une publication Production accidentelle pendant la revue.

**Lors de la décision explicite de publier**, préparer un commit de publication qui remplace uniquement buildCommand dans vercel.json par :

```json
"buildCommand": "npm run build"
```

Conserver framework, outputDirectory, les règles SPA et les en-têtes de sécurité. Ne pas seulement supprimer vercel.json. Garder la sortie build, pas dist, et Node.js 24.

Relire ce commit et le Preview, puis fusionner la PR dans main du dépôt amina23aks/luca. Si le projet Vercel luca est configuré avec main comme branche Production, son intégration Git déclenchera la publication. Vérifier le SHA et l’état READY dans ce même projet.

Ce document explique l’étape future ; les changements de cette revue ne retirent pas le garde et ne publient pas sur Production.

## Récupérer le code sur le PC

Le nom du dossier local peut être lucas. Ce qui compte est le dépôt origin et la branche.

```sh
git remote -v
git status
```

Origin doit pointer vers https://github.com/amina23aks/luca.git. Si ce n’est pas le cas, vérifier le dossier avant de modifier son remote.

Avec un dossier propre et le bon origin, récupérer la branche de revue existante :

```sh
git fetch origin
git switch feat/catalog-auth-docker
git pull --ff-only
```

Si Git signale des changements locaux ou une divergence, arrêter avant tout reset forcé ; enregistrer ou comparer le travail d’abord. Après la publication, récupérer main selon le même principe.

Pour essayer la copie obtenue :

```sh
docker compose up --build -d
```

Ouvrir http://localhost:8080. Docker ne remplace ni git pull ni la décision de publication Vercel.
