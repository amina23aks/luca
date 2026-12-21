# Administration Front-end locale

La page /admin-demo est un atelier de démonstration accessible sans compte. Elle ne représente pas un accès administrateur sécurisé à un commerce. Aucun client, commande, paiement ou secret serveur n’y est stocké.

## Fonctions

- Ajouter un produit, son prix, sa catégorie, sa description et une photo.
- Modifier les produits existants sans réécrire les données sources.
- Créer une catégorie et saisir une famille / collection pour regrouper des saveurs.
- Masquer puis restaurer un produit. Cette suppression de l’affichage est réversible.
- Rechercher les articles, filtrer leur visibilité et parcourir le catalogue par pages.
- Exporter et importer une sauvegarde locale JSON, photos comprises.
- Réinitialiser les essais après une confirmation explicite.

Les changements apparaissent dans Menu et les pages de produits. Le panier et les favoris utilisent le nouveau nom, la nouvelle photo et le nouveau prix ; un produit masqué est retiré de la sélection active. Restaurer un article ne l’ajoute pas automatiquement au panier.

La sélection Home conserve ses produits prioritaires ; un produit ajouté est disponible dans Menu. Lorsqu’un produit prioritaire est masqué, un autre produit visible complète la sélection Home.

## Photos et stockage

Le navigateur lit les fichiers JPG, PNG et WebP de 1 Mo maximum et vérifie leur signature de format. SVG et fichiers de type incompatible sont refusés. L’import ne génère pas une photo et ne détoure pas automatiquement son fond.

Les changements sont conservés sous la clé locale luca.catalog-demo.v1. Aucun fichier n’est envoyé à un serveur. Le navigateur dispose d’un quota limité ; les gros fichiers peuvent le remplir rapidement. L’application signale un échec d’écriture et conserve la version précédente.

Le stockage est propre à une origine : localhost:5173, localhost:8080 et les différentes URLs Vercel ne partagent pas les essais. Fermer un conteneur Docker n’efface pas ce stockage navigateur. Effacer les données du site ou utiliser un autre profil peut le perdre : exporter d’abord.

## Sauvegarde

Exporter produit un fichier luca-catalogue-demo.json. Importer valide sa version, ses identifiants et ses champs, puis fusionne les entrées par identifiant. Les données déjà présentes mais absentes du fichier importé restent conservées. Une sauvegarde non reconnue ne remplace pas le catalogue.

Les champs privilégiés ou les sources prétendument officielles ne sont pas importés. Un produit modifié localement est toujours étiqueté « Tarif démo local · non confirmé ». Une modification de visibilité seule ne transforme pas le prix publié du produit en prix local.

Le bouton Réinitialiser restaure les données initiales et retire les ajouts locaux après confirmation. Exporter ses essais avant de l’utiliser.

## Limites assumées

Ce n’est pas un back-office partagé : un autre visiteur ne voit pas vos changements. Ils ne sont ni committés dans GitHub ni déployés par Vercel. Il n’y a pas de gestion d’administrateurs, de stock réel, de commande ou de droits serveur.

Une vraie administration demanderait une authentification et des autorisations vérifiées côté serveur, du stockage de fichiers avec contrôle d’accès, un catalogue de référence et une gestion fiable des commandes. Ces services restent hors du périmètre de cette version de portfolio.
