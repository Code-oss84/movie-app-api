# Movie-app-api

Une application Next.js qui affiche un annuaire de films basé sur l'API TMDB (The Movie Database). Le projet propose une page d'accueil avec les films les mieux notés, un filtre par genre, une recherche de films, une pagination et une page de détails pour chaque film.

## Fonctionnalités

- Affichage des films les mieux notés
- Recherche par titre / mot-clé
- Filtre par genre
- Pagination
- Page détaillée pour chaque film avec synopsis, note, durée et genres
- Intégration TMDB via `NEXT_PUBLIC_TMDB_API_KEY`
- Design moderne avec Tailwind CSS et composants Next.js

## Technologies

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS v4
- TMDB API
- Lucide React

## Installation

1. Cloner le dépôt ou copier le projet
2. Ouvrir le dossier du projet
3. Installer les dépendances :

```bash
npm install
```

## Configuration

Créer un fichier `.env.local` à la racine du projet avec la variable suivante :

```env
NEXT_PUBLIC_TMDB_API_KEY=your_tmdb_api_key_here
```

Remplacez `your_tmdb_api_key_here` par votre clé TMDB.

## Exécution

Démarrer le serveur de développement :

```bash
npm run dev
```

Puis ouvrir :

```text
http://localhost:3000
```

## Scripts disponibles

- `npm run dev` : démarre l’application en mode développement
- `npm run build` : génère la version de production
- `npm run start` : démarre le serveur de production après build
- `npm run lint` : lance ESLint

## Structure du projet

- `app/` : pages et layout Next.js
- `components/` : composants réutilisables (SearchBar, GenreFilter, Pagination, Footer, ShareButton)
- `lib/` : logique d’accès à l’API TMDB
- `public/` : ressources publiques
- `next.config.ts` : configuration Next.js

## Notes

- L’application utilise l’API TMDB pour récupérer les films et les détails.
- Le projet nécessite une clé TMDB valide pour fonctionner.
- Les images distantes proviennent de `https://image.tmdb.org` et sont autorisées via `next.config.ts`.

## Auteur

Projet créé sur la base d’un exemple d’annuaire de films Next.js.
