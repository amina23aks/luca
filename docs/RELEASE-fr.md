# Préparer la publication dans le projet Vercel luca

La branche de revue est feat/catalog-auth-docker dans amina23aks/luca. Le projet Vercel existant est luca ; conserver ce projet et son domaine.

## Avant de publier

- Vérifier le dernier Preview, l’affichage sur téléphone et le parcours produit → panier → checkout.
- Garder visible le statut de prototype : aucun compte, commande, paiement ou message réel n’est activé.
- Vérifier que l’administration est clairement une démo locale publique, sans données confidentielles.
- Faire passer les tests, le build, l’audit et le test de démarrage Docker.
- Obtenir les photos et informations approuvées si le projet devient un véritable site de marque.

## Publication autorisée

La publication de cette version a été demandée explicitement par la propriétaire du dépôt. La commande de construction dans vercel.json est désormais :

```json
"buildCommand": "npm run build"
```

Les réglages Vite, le dossier de sortie build, les routes SPA et les en-têtes de sécurité sont conservés. Le projet reste une démonstration Front-end : la publication ne configure pas de commandes, paiements ou comptes réels.

Après validation des tests et du Preview, fusionner la PR dans main du dépôt amina23aks/luca. L’intégration Git du projet Vercel luca publie la branche Production main. Vérifier le SHA, l’état READY et le domaine existant luca-eight-phi.vercel.app. Ne pas créer un autre projet Vercel.

Pour les modifications suivantes, travailler sur une branche de revue puis publier depuis main après vérification.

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
