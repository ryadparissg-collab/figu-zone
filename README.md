# FIGU ZONE — Boutique de figurines anime

Boutique e-commerce indépendante pour **FIGU ZONE** (5 figurines anime de 20 cm avec boîte, livraison France & Europe, paiement Stripe & PayPal).

## Structure du projet
- `frontend/` : Pages HTML/CSS/JS responsives (accueil, boutique, fiche produit, panier, commande, contact).
- `backend/` : Emplacements des fonctions serveur (Cloudflare Workers) pour Stripe, PayPal et l'administration.
- `database/` : Scripts SQL pour Supabase (`products.sql`, `orders.sql`, `customers.sql`).

## Déploiement rapide
1. Uploade ce dossier sur ton dépôt GitHub `figu-zone`.
2. Connecte le dépôt à **Cloudflare Pages** (dossier de sortie : `frontend`).
3. Exécute les scripts SQL dans **Supabase**.
4. Configure tes clés secrètes Stripe et PayPal dans les variables d'environnement de ton hébergement (jamais dans le code).
