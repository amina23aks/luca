# Auth et commentaires : activation facultative

Pour le portfolio, garder le mode vitrine sans compte est suffisant. Pour de vrais commentaires publics, il faut un backend. Le code utilise le SDK Supabase officiel ; il n’invente aucune session et ne valide pas un mot de passe dans le navigateur.

1. Dans un projet Supabase que vous contrôlez, activer email/password et **Confirm email**. Régler la longueur minimale serveur à **15 caractères**. Les validations navigateur ne remplacent pas cette configuration serveur.
2. Configurer le Site URL et les redirections `/login` pour localhost et le domaine Vercel exact. Éviter les redirections wildcard en production.
3. Configurer un fournisseur SMTP, les limites d’envoi/tentatives et la protection anti-abus du fournisseur. Cette application n’ajoute pas de CAPTCHA tant qu’aucun fournisseur n’a été configuré.
4. Appliquer une seule fois `supabase/migrations/202612200001_product_comments.sql` dans SQL Editor, après revue. Elle crée une liste d’IDs produits autorisés et la table de commentaires avec RLS.
5. Copier `.env.example` vers `.env.local`. Renseigner l’URL et la **publishable/anon key publique**. Jamais de secret, service_role, mot de passe Postgres ou clé privée dans `VITE_*`.
6. Pour Vercel, renseigner les mêmes variables et reconstruire. Pour Docker, fournir ces valeurs publiques au build via Compose ; les variables Vite sont intégrées lors de la construction, pas au démarrage de Nginx.

## Règles de publication

- Lecture publique : commentaires `approved` seulement, sans identifiants privés d’auteur.
- Écriture : utilisateur authentifié, e-mail confirmé côté serveur.
- Un commentaire par utilisateur et par produit, 10 à 1 000 caractères ; nom de 1 à 60 caractères.
- Le navigateur n’a pas le droit de choisir `user_id`, `status`, la date ou l’ID ; Postgres les attribue.
- Tous les nouveaux commentaires sont `pending`. Pas de modification/suppression/modération depuis le navigateur.
- Modérer dans le tableau de bord Supabase, avec un compte administrateur : passer `status` à `approved` ou `rejected`. Ne jamais exposer une clé privilégiée pour une interface admin front-end.
- Le texte est rendu comme du texte React, sans HTML utilisateur.

## Vérifications obligatoires avant ouverture

Avec deux comptes de test et le client anonyme : inscription puis confirmation, mauvais mot de passe, bonne connexion, restauration de session, déconnexion, commentaire pending invisible publiquement, tentative d’usurpation user_id/status rejetée, deuxième commentaire sur le même produit rejeté, compte non confirmé refusé, approbation admin visible. Vérifier aussi les permissions dans SQL Editor en rôle `anon` et `authenticated`.

Ces intégrations réelles ne sont pas exécutées sans votre service. Les tests automatisés simulent le fournisseur pour vérifier le comportement de l’interface ; ils ne prouvent pas la configuration de votre instance.

Limites : pas de récupération de mot de passe ni de gestion de compte dans cette version ; pas d’API de commandes, stocks, paiement ou back-office. Une boutique réelle demande un catalogue et des prix validés côté serveur, la gestion d’accès admin, l’anti-abus et un traitement fiable des commandes.

Sources officielles :

- https://supabase.com/docs/reference/javascript/auth-signinwithpassword
- https://supabase.com/docs/reference/javascript/auth-onauthstatechange
- https://supabase.com/docs/guides/database/postgres/row-level-security
- https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html
