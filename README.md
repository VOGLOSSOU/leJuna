# Juna Discover

Landing page de présentation de Juna Eats, centrée sur le **Juna** (le pass repas), avec les activités autour : bons plans, plats vedettes, découverte des plats africains et Juna QResto.

Application React + Vite + TypeScript, sans backend. Contenu tiré de la *Présentation officielle de Juna Eats - Décembre 2026* ; identité visuelle selon `charte-grahique/`.

## Lancer

```bash
npm install
npm run dev      # développement, http://localhost:5173
npm run build    # version de production dans dist/
npm run preview  # tester la version de production
```

`dist/` est un site statique : il se dépose tel quel sur n'importe quel hébergeur (Netlify, Vercel, Railway, un serveur Nginx...).

## Où modifier quoi

| Fichier | Contenu |
| --- | --- |
| `src/data.ts` | Liens (Play Store, site, QResto), plats du simulateur, étapes, comparatif, avant/après, FAQ |
| `src/App.tsx` | Ordre des sections et textes des sections |
| `src/components/Hero.tsx` | Premier écran et carte Juna animée |
| `src/components/Simulator.tsx` | Simulateur « Essaie un Juna » |
| `src/components/HowItWorks.tsx` | Parcours client avec le téléphone qui suit le défilement |
| `src/components/Interactive.tsx` | Texte qui s'allume au défilement, compteur 95 %, avant/après, boutons de téléchargement |
| `src/styles.css` | Tous les styles (tokens de la charte en haut du fichier) |
| `public/` | Logo, icônes, photos des plats (converties en WebP) |

Les prix, plats et restaurants affichés sont des exemples illustratifs, signalés comme tels sur la page.

## Crédits photos

Trois photos viennent de Wikimedia Commons, sous licence Creative Commons. L'attribution est affichée en bas de la page et doit y rester :

- `attieke-poulet.webp` : « Attieke and chicken », Prillytee, CC BY-SA 4.0
- `riz-au-gras.webp` : « Jollof rice with boiled egg and fried chicken », daSupremo, CC BY-SA 4.0
- `kedjenou.webp` : « Kedjenou », Serein, CC BY-SA 3.0
