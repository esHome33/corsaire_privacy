<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

# Corsaire — site de politique de confidentialité

Site web Next.js présentant la politique de confidentialité de **Corsaire**, jeu Android de bataille navale. Le site est une page unique, informative, sans formulaire ni collecte de données.

- **Bilingue : français et anglais.** Toutes les données du site (textes, libellés, métadonnées) sont stockées sous la clé de l'un des deux langages prévus (`fr` / `en`). Aucun texte en dur hors de cette structure.

## Stack

- Next.js 16.5.1 (App Router, `app/`), React 19, TypeScript, Tailwind CSS 4
- Site statique : pas de données dynamiques, pas de backend

## Package manager : pnpm

Toujours utiliser pnpm (12.29.0, épinglé via `packageManager` dans `package.json`), jamais npm.

```bash
pnpm dev    # serveur de dev
pnpm build  # build de production (doit passer avant tout commit)
pnpm lint   # eslint
```

`pnpm-workspace.yaml` contient des overrides `:peer` qui élargissent la plage peer d'ESLint (`^9 || ^10`) pour les plugins d'`eslint-config-next`. Ne pas les supprimer : ils suppriment un faux positif de peer check (plugins à jour mais non déclarés compatibles ESLint 10).

## L'application Android « Corsaire » (faits de référence)

Toute affirmation de la page doit refléter exactement ce comportement :

- Éditeur : **esHome33**, contact **eshome.fr@gmail.com** (toute question, exercice des droits). Public visé : personnes de **5 ans et plus**.
- Bataille navale **entre deux appareils sur le même réseau local (LAN Wi-Fi)**. Aucun compte, aucun serveur Corsaire sur Internet.
- Pseudonyme généré par défaut, modifiable ; il est conseillé d'éviter d'y mettre un nom ou des infos personnelles.
- Pour découvrir un adversaire et jouer, circulent sur le LAN uniquement : le **nom réseau technique** (surnom du joueur + nombre aléatoire), le **surnom du joueur** (choisi ou nom par défaut de la première utilisation, sauvegardé localement) et l'**adresse IP locale**. **Échanges non chiffrés**, observables par d'autres personnes sur le réseau.
- Rien de ces éléments ne permet de cibler précisément une personne physique, sauf si l'utilisateur insère lui-même de tels éléments dans son surnom.
- **Aucune donnée n'est collectée ou transférée hors du téléphone par l'application** ; aucune vente ni partage de données.
- L'adversaire reçoit le pseudonyme et peut conserver les résultats sur son appareil.
- Stockage Android privé : pseudonyme, préférences, identifiant de joueur, résultats des parties, pseudonymes des adversaires. Les données de reprise peuvent contenir noms, identifiants et progression de la partie. Les autres applications n'y ont normalement pas accès.
- Résultats conservés **sans expiration automatique**. L'utilisateur peut à tout moment supprimer les données stockées sur son appareil via les paramètres : la suppression efface les résultats et les données de reprise, mais conserve le pseudonyme, les préférences et l'identifiant de découverte.
- Cette suppression est **locale à l'appareil** : elle n'efface pas les données que l'adversaire a pu conserver sur son propre appareil. Les échanges sur le réseau se limitent strictement aux données nécessaires au jeu, dont notamment la découverte des adversaires disponibles sur le LAN Wi-Fi et le déroulement d'une partie de jeu.
- Dates de la politique : applicable depuis le **13 décembre 2026** ; dernière mise à jour le **15 décembre 2026**.
- **Sauvegarde Android** (Android app Backup) et transfert standard des données **désactivés** pour Corsaire. Certains outils de migration peuvent fonctionner différemment ; les anciennes sauvegardes ne sont pas automatiquement supprimées.

## Règles

- Le contenu juridique (politique de confidentialité) doit rester fidèle aux faits ci-dessus. Ne pas inventer, minimiser ni amplifier. En cas de doute sur un comportement de l'app, demander à l'utilisateur.
- Toute production demandée par l'utilisateur (documents, brouillons, analyses) va dans `ai-tmp/` (versionné).
- `.idea/` est ignoré ; ne jamais le commiter.
