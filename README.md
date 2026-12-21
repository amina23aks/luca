# Lucas Castello · Pâtisserie Front-end

Un prototype de catalogue pâtissier et de parcours e-commerce, développé avec React, Vite et Redux Toolkit. Le projet met l’accent sur la présentation des produits, le choix des saveurs, le panier et une administration locale de démonstration.

**Projet indépendant de portfolio. Aucune affiliation officielle avec la marque. Aucun paiement, commande ou message n’est envoyé par cette version.**

[![Build, tests et Docker](https://github.com/amina23aks/luca/actions/workflows/checks.yml/badge.svg?branch=feat%2Fcatalog-auth-docker)](https://github.com/amina23aks/luca/actions/workflows/checks.yml)

[Prévisualisation Vercel](https://luca-git-feat-catalog-auth-docker-amina23aks-projects.vercel.app/home) · [Administration démo](https://luca-git-feat-catalog-auth-docker-amina23aks-projects.vercel.app/admin-demo) · [Guide Docker en arabe](docs/DOCKER-ar.md)

> Ces liens suivent la branche de revue feat/catalog-auth-docker. L’accès Vercel peut demander une connexion. Le domaine Production peut présenter une version antérieure tant que la revue n’a pas été fusionnée.

## Ce que l’on peut essayer

- Parcourir les catégories, rechercher un produit et filtrer par famille de saveurs.
- Choisir une variante et retrouver ensemble sa photo, son nom, son prix et son contenu dans le panier.
- Gérer les quantités, les favoris et une sélection conservée dans le navigateur.
- Consulter un récapitulatif de commande avec photos, sous-total et wilaya algérienne. Les frais de livraison restent « À confirmer ».
- Découvrir huit produits sur Home, des photos sourcées et de courts extraits d’avis publics avec leur source.
- Utiliser une administration locale : ajouter ou modifier un produit, importer sa photo, créer une catégorie, organiser une collection, masquer ou restaurer un article.
- Exporter puis importer les essais du catalogue sous forme de sauvegarde JSON.
- Utiliser l’interface avec des mises en page adaptées aux différentes largeurs et une prise en compte de la réduction des animations.

## État fonctionnel

| Fonction                              | État de cette version                                                                         |
| ------------------------------------- | --------------------------------------------------------------------------------------------- |
| Catalogue, variantes, panier, favoris | Fonctionnels dans le navigateur                                                               |
| Administration                        | Démo locale ouverte, sans rôle ni authentification administrateur                             |
| Photos importées                      | Conservées dans le navigateur ; aucun upload serveur                                          |
| Catalogue modifié                     | Local à cette adresse et à ce navigateur ; ni GitHub ni les autres visiteurs ne sont modifiés |
| Login / Register                      | Intégration Supabase préparée mais désactivée sans configuration                              |
| Commentaires publics                  | Nécessitent un backend et des règles de modération                                            |
| Checkout                              | Simulation sans commande ni paiement réel                                                     |
| Contact                               | Formulaire de démonstration sans envoi                                                        |

Les prix publiés, estimés, prototypes et modifiés dans la démo sont explicitement distingués. La boutique doit confirmer ses tarifs, formats, disponibilités et conditions de livraison avant tout usage commercial.

## Technologies

| Partie                  | Outils                                                                           |
| ----------------------- | -------------------------------------------------------------------------------- |
| Interface               | React 18, JavaScript, HTML, CSS, Bootstrap / Reactstrap, utilitaires Tailwind    |
| Navigation et état      | React Router, Redux Toolkit                                                      |
| Construction            | Vite, Node.js 24, npm et package-lock                                            |
| Tests                   | Vitest, Testing Library, jsdom                                                   |
| Exécution du build      | Docker Compose, construction multi-stage Node → Nginx non privilégié             |
| Intégration continue    | GitHub Actions : tests, build, audit des dépendances et test de démarrage Docker |
| Hébergement de revue    | Vercel Preview                                                                   |
| Intégration facultative | SDK Supabase officiel ; aucun service privilégié dans le navigateur              |

## Démarrage local

Prérequis : Git et **Node.js 24** pour le développement local. Docker Desktop peut construire et servir le site sans installer Node séparément sur l’hôte.

Pour une nouvelle copie de cette branche :

```sh
git clone --single-branch --branch feat/catalog-auth-docker https://github.com/amina23aks/luca.git
cd luca
npm ci
npm run dev
```

Ouvrir l’adresse indiquée par Vite, généralement http://localhost:5173. L’administration se trouve sur /admin-demo, également accessible depuis le Footer.

Si le projet est déjà sur votre ordinateur, vérifier d’abord le dépôt et les changements locaux :

```sh
git remote -v
git status
```

Le dépôt actif de cette version est **amina23aks/luca**. Le nom du dossier local peut rester lucas ou luca. Ne pas remplacer des changements locaux non enregistrés pour mettre à jour une copie.

## Essayer l’administration

1. Ouvrir /admin-demo. Cette page est volontairement une démo publique, sans fausse protection par mot de passe.
2. Choisir « Nouveau produit » ou « Modifier » un article existant.
3. Importer une photo JPG, PNG ou WebP de **1 Mo maximum**, puis renseigner le nom, le prix et la catégorie. Le fond de l’image n’est pas supprimé automatiquement.
4. Enregistrer, puis ouvrir Menu. Le prix d’une modification locale porte la mention « Tarif démo local · non confirmé ».
5. Masquer un article le retire du menu et de la sélection active. Le bouton Restaurer le rend à nouveau disponible ; il ne remet pas automatiquement un ancien article dans le panier.
6. Exporter la sauvegarde avant de changer de navigateur ou d’adresse. L’import fusionne les essais par identifiant.
7. « Réinitialiser la démo » restaure les données d’origine après confirmation et efface les ajouts et photos locaux.

Les données utilisent localStorage. La capacité est limitée ; une erreur de quota conserve l’état précédent et affiche un message. localhost:5173, localhost:8080 et chaque URL de déploiement sont des espaces de stockage distincts. Ce comportement est expliqué dans [le guide de la démo](docs/ADMIN-DEMO.md).

## Exécuter avec Docker

Depuis le dossier contenant Dockerfile et compose.yaml, avec Docker Desktop démarré :

```sh
docker compose up --build -d
docker compose ps
```

Ouvrir http://localhost:8080 ou http://localhost:8080/admin-demo.

```sh
docker compose logs -f web
docker compose down
```

Le Dockerfile construit le site avec Node.js 24, puis copie le dossier **build** dans Nginx. La configuration SPA sert aussi les liens directs comme /foods/09 et /admin-demo. Le conteneur n’ajoute ni backend ni base de données.

Cette configuration sert un build statique : après une modification du code, relancer la commande avec --build. Pour l’édition avec mise à jour immédiate, utiliser npm run dev. Le guide [Docker en arabe](docs/DOCKER-ar.md) détaille chaque commande et le travail en équipe.

## Vérification

```sh
npm test
npm run build
npm run preview
```

La sortie de Vite se trouve dans **build**, pas dist. Le workflow [checks.yml](.github/workflows/checks.yml) exécute les tests, construit le projet, vérifie les dépendances de production et démarre le conteneur pour tester les routes et ses en-têtes.

Les tests couvrent notamment l’identité des variantes, les totaux du panier, les estimations, l’état des comptes non configurés, le défilement des avis et les modifications locales de l’administration. Ils ne prouvent pas la configuration d’un vrai service Supabase.

## Organisation

| Emplacement                      | Rôle                                                 |
| -------------------------------- | ---------------------------------------------------- |
| src/pages                        | Pages de la boutique et administration démo          |
| src/components                   | Navigation, Footer et composants d’interface         |
| src/lib/catalog.js               | Catalogue normalisé et collections                   |
| src/lib/catalog-demo.js          | Changements locaux validés, sauvegarde et visibilité |
| src/lib/product-image.js         | Lecture et validation des fichiers photo             |
| src/store                        | Panier et favoris synchronisés avec le catalogue     |
| src/assets/data                  | Produits initiaux, prix sourcés et extraits d’avis   |
| public/images                    | Visuels du projet                                    |
| docker, Dockerfile, compose.yaml | Construction et service du site                      |
| docs                             | Sources, limites, Docker et étapes de publication    |

## Données, images et transparence

Les produits initiaux sont préservés dans les fichiers sources. Les changements de la démo sont superposés localement. Les photos et extraits d’avis conservent leurs sources ; certaines découpes produit ont été réalisées avec une assistance IA. Les photos actuelles du Hero et du bloc Témoignages proviennent de la fiche Lucas Castello sur Restos.dz.

Les photos distantes dépendent de leur hébergeur et disposent d’images de repli. Pour une livraison commerciale, obtenir les fichiers et informations approuvés par la marque.

- [Sources du menu et des prix](docs/MENU-SOURCES.md)
- [Avis publics et photographies](docs/PUBLIC-REVIEWS-AND-PHOTOS.md)
- [Règles de la démo d’administration](docs/ADMIN-DEMO.md)
- [Activation éventuelle du backend](docs/BACKEND.md)

## Publication

Cette branche conserve un garde **Vercel Preview uniquement**. Une construction Vercel Production est refusée intentionnellement avant la compilation.

Le projet Vercel existant s’appelle **luca**. Aucune création d’un deuxième projet n’est nécessaire. Pour préparer une publication, suivre [RELEASE-fr.md](docs/RELEASE-fr.md) : revue de la démo, décision de publication, adaptation explicite du build puis fusion. Docker ne pousse pas le code sur GitHub et ne publie pas automatiquement sur Vercel.

## Crédits

Projet initial : **Amina et Abdelhak**. Évolutions de l’interface et de la démo réalisées avec une assistance IA, puis vérifiées par des tests et une revue visuelle. La marque, ses produits et ses visuels appartiennent à leurs ayants droit ; ce projet ne se présente pas comme son site officiel.
