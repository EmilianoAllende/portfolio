# Deployment Guide (Post-Reorganization)

After moving projects into `projects/henry/` and `projects/ai-clones/`, update the **Base Directory** (Netlify) or **Root Directory** (Vercel / Render) for each deployed service.

## Netlify Sites

| Site | New Base Directory | Build Command | Publish Directory |
| :--- | :--- | :--- | :--- |
| **Landing** (`portfolio-emiliano.netlify.app`) | `Landing` | `npm run build` | `dist` |
| **ProyMod1** (`proymod1.netlify.app`) | `projects/henry/ProyMod1` | _(leave empty — static)_ | `.` |
| **ProyMod2** (`proymod2.netlify.app`) | `projects/henry/ProyMod2/front` | `npx webpack --mode production` | `.` _(or Webpack output dir if changed)_ |
| **ProyMod3** (`proymod3.netlify.app`) | `projects/henry/ProyMod3/front` | `npm run build` | `dist` |
| **MailDash CRM** (`maildash-crm.netlify.app`) | `projects/ai-clones/MailDashCRM` | `CI=false npm run build` _(from `netlify.toml`)_ | `build` |
| **SmartbotAI** (`smartbot-eiel.netlify.app`) | `projects/ai-clones/SmartbotAI` | _(leave empty — static)_ | `.` |

> In Netlify: **Site configuration → Build & deploy → Continuous deployment → Build settings → Edit settings**.
> Note: if you set Base Directory to `projects/ai-clones/MailDashCRM`, Netlify automatically detects `projects/ai-clones/MailDashCRM/netlify.toml` (including SPA redirects and `CI=false npm run build`).

## Vercel Projects

| Project | New Root Directory | Framework Preset | Build Command / Output |
| :--- | :--- | :--- | :--- |
| **ProyMod4** (`proymod4.vercel.app`) | `projects/henry/ProyMod4/front` | Next.js | Default (`next build` / `.next`) |
| **ProyModFinal** (`proyectofinal-sigma-one.vercel.app`) | `projects/henry/ProyModFinal/front/front` | Next.js | Default (`next build` / `.next`) |

> In Vercel: **Project → Settings → General → Root Directory → Edit → Save**, then trigger a redeploy.

## Backend Services (e.g., Render, if deployed from this monorepo)

| Service | New Root Directory | Build Command | Start Command |
| :--- | :--- | :--- | :--- |
| **ProyModFinal API (`api_nivo`)** | `projects/henry/ProyModFinal/back` | `npm install && npm run build` | `npm run start:prod` |
| **ProyMod3 API** (if hosted) | `projects/henry/ProyMod3/back` | `npm install && npm run build` | `node dist/index.js` |
| **ProyMod4 API** (if hosted) | `projects/henry/ProyMod4/back` | `npm install` | `npm start` |
| **ProyMod2 API** (if hosted) | `projects/henry/ProyMod2/back` | `npm install` | `node index.js` |

> Ensure you **redeploy** each site/service after changing its directory setting and pushing the new commit to GitHub.
