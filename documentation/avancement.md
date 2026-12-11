# Avancement du projet MYNITY

## État général

Projet : MYNITY
Créateurs : Martin et Ylan

## Fondations techniques

| Élément | Statut |
|---|---|
| Frontend React / TypeScript / Vite | Terminé |
| Backend Express / TypeScript | Testé et validé |
| Connexion PostgreSQL | Testée et validée |
| Configuration des variables d'environnement | En cours |
| Proxy API frontend / backend | Testé et validé |

## Base de données

| Élément | Statut |
|---|---|
| 9 migrations SQL | Exécutées |
| 33 tables | Créées et vérifiées |
| Relations entre les tables | Présentes, à auditer |
| Permissions avancées | À développer |
| Politiques de sécurité des données | À développer |

## Authentification

| Fonctionnalité | Statut |
|---|---|
| Inscription | Testée et validée |
| Hachage des mots de passe avec Argon2id | Testé et validé |
| Connexion par email ou pseudo | Testée et validée |
| Création de sessions | Testée et validée |
| Vérification de session avec /api/auth/me | Testée et validée |
| Déconnexion | Testée et validée |
| Révocation des anciennes sessions | Testée et validée |
| Protection CSRF | À développer |
| Limitation des tentatives de connexion | À développer |
| Gestion complète des sessions côté frontend | À développer |

## Prochaines étapes

1. Renforcer la sécurité de l'authentification.
2. Ajouter la gestion de connexion côté frontend.
3. Relier les profils à la base de données.
4. Vérifier les permissions et les accès privés.
5. Ajouter les tests automatisés.

## Dernière mise à jour

9 décembre 2026.

Les fonctionnalités indiquées comme testées ont été vérifiées dans l'environnement de développement. Elles ne sont pas déclarées prêtes pour la production.
