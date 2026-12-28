# jeremieguillot.com

Site web freelance de Jérémie Guillot — développeur mobile & web.

Next.js (App Router, TypeScript) en export statique, hébergé sur **GitHub Pages**, domaine chez **OVH**, DNS chez **Cloudflare**.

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

DNS (Cloudflare) :

| Type  | Nom | Valeur                               |
|-------|-----|--------------------------------------|
| A     | @   | 185.199.108.153 / .109 / .110 / .111 |
| CNAME | www | justjerem.github.io.                 |

## i18n

Locales gérées via `i18n-config.ts` et `dictionaries/`.

## Mesure d'audience

Umami, sans cookie, commun à tous les sites : https://stats.jeremieguillot.com. La balise est dans
`components/audience.tsx`, avec le texte et le lien de refus affichés en bas de page. Le mode d'emploi, la liste des
sites et le script `mesure.js` sont dans le dossier `umami/` du dépôt `Butterfly`.

`app/page.tsx` renvoie vers `/fr` ou `/en` : il transmet la provenance et les paramètres de l'adresse, sinon perdus.

Pour ne pas compter ses propres visites : ouvrir https://www.jeremieguillot.com/?notrack une fois sur chaque appareil.

Le dépôt `jeremieguillot.com` contient l'ancien site, qui n'est plus en ligne.
