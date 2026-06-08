# 🛍️ BoutiqueTech — Site de vente en ligne

Une boutique e-commerce full-stack construite avec **Next.js (App Router)**, **TypeScript**, **Prisma** et **SQLite**, stylée avec **Tailwind CSS**.

## Fonctionnalités

- 🏠 **Catalogue** avec filtres par catégorie
- 📦 **Pages produit** détaillées (description, stock, prix)
- 🛒 **Panier** persistant (localStorage) — ajout, suppression, quantités
- 💳 **Tunnel de commande** avec validation côté serveur (Server Action) et enregistrement en base
- 🎉 **Page de confirmation** de commande
- 🔧 **Espace admin** (`/admin`) listant les commandes et le chiffre d'affaires
- 🔌 **API REST** : `GET /api/products`

## Stack technique

| Couche       | Technologie                     |
| ------------ | ------------------------------- |
| Framework    | Next.js 16 (App Router, RSC)    |
| Langage      | TypeScript                      |
| Style        | Tailwind CSS v4                 |
| Base données | SQLite via Prisma ORM           |
| État panier  | `useSyncExternalStore` + localStorage |

## Démarrage

```bash
# 1. Installer les dépendances
npm install

# 2. Créer la base et appliquer les migrations
npm run db:push   # ou: npx prisma migrate deploy

# 3. Insérer les données de démo (10 produits)
npm run db:seed

# 4. Lancer le serveur de développement
npm run dev
```

L'application est disponible sur [http://localhost:3000](http://localhost:3000).

> La variable `DATABASE_URL` est définie dans `.env` (`file:./dev.db`). Un fichier `.env.example` est fourni.

## Scripts utiles

| Script             | Description                              |
| ------------------ | ---------------------------------------- |
| `npm run dev`      | Serveur de développement                 |
| `npm run build`    | Build de production (génère Prisma + Next)|
| `npm run start`    | Démarre le build de production           |
| `npm run lint`     | Lint ESLint                              |
| `npm run db:push`  | Synchronise le schéma Prisma → SQLite    |
| `npm run db:seed`  | Insère les produits de démonstration     |
| `npm run db:reset` | Réinitialise la base (⚠️ supprime tout)  |

## Structure

```
prisma/
  schema.prisma        # Modèles Product, Order, OrderItem
  seed.ts              # Données de démo
src/
  app/
    page.tsx           # Catalogue (home)
    produit/[slug]/    # Page produit
    panier/            # Panier
    commande/          # Checkout + confirmation
    admin/             # Tableau de bord commandes
    api/products/      # API REST produits
    actions.ts         # Server Action createOrder
  components/          # Navbar, ProductCard, AddToCartButton
  context/             # Hook useCart
  lib/                 # prisma client, store panier, helpers
```

## Note sur le déploiement

SQLite convient parfaitement au développement local. Pour un déploiement sur une
plateforme serverless (ex. Vercel), le système de fichiers est éphémère :
remplacez SQLite par une base persistante (PostgreSQL, Turso/libSQL, etc.) en
adaptant le `datasource` dans `prisma/schema.prisma`.
