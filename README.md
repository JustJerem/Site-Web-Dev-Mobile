# jeremieguillot.com

Site web freelance de Jérémie Guillot — développeur mobile & web.

Next.js (App Router, TypeScript) en export statique, hébergé sur **GitHub Pages**, domaine chez **OVH**.

## Développement

```bash
npm install
npm run dev
```

http://localhost:3000

## Build

```bash
npm run build   # génère out/ (output: "export")
```

## Déploiement

Automatique via GitHub Actions (`.github/workflows/`) à chaque push sur `main`.

Le domaine personnalisé est défini par `public/CNAME` (`www.jeremieguillot.com`).
Ne pas le supprimer : sans lui, chaque déploiement réinitialise le custom domain
dans Settings → Pages et le certificat HTTPS n'est jamais émis.

DNS OVH :

| Type  | Nom | Valeur                               |
|-------|-----|--------------------------------------|
| A     | @   | 185.199.108.153 / .109 / .110 / .111 |
| CNAME | www | justjerem.github.io.                 |

## i18n

Locales gérées via `i18n-config.ts` et `dictionaries/`.
