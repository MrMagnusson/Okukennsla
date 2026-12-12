# Vefur Kristínar Stefaníu ökukennara

Next.js + [Payload CMS](https://payloadcms.com) 3, Postgres (Neon), myndir í Vercel Blob og hýsing á Vercel.
Allt efni vefsins er sett inn og því breytt í vefstjórninni á `/admin`.

## Efnisuppbygging

- **Síður**: hver síða hefur „Efst á síðu“ (hero) og „Efni síðunnar“, sem er listi af köflum:
  Skref í ferli · Valkostir hlið við hlið · Verðskrá · Um kennarann · Algengar spurningar ·
  Hvatning (grænn borði) · Texti · Mynd · Eyðublað. Forsíðan hefur slóðina `home`.
- **Upplýsingar um fyrirtækið**: nafn, símanúmer, netfang, þjónustusvæði og samfélagsmiðlar.
- **Valmynd** og **Fótur**: tenglar efst og neðst á öllum síðum.
- **Eyðublöð / Innsend skilaboð**: sambandsformið og allt sem sent hefur verið í gegnum það.

Síður eru vistaðar sem drög og birtast ekki fyrr en smellt er á „Gefa út“. Augað efst í
ritlinum opnar lifandi forskoðun.

## Keyra á eigin tölvu

Þarf Node 24.22 eða nýrra.

```bash
cp .env.example .env    # fylla inn DATABASE_URL og leyndarmál
npm install
npx payload migrate     # býr til töflur og setur inn upphafsefni
npm run dev             # http://localhost:3000 og http://localhost:3000/admin
```

Fyrsta heimsókn á `/admin` biður þig um að búa til notanda.

## Uppsetning á Vercel

1. Tengja GitHub-geymsluna við nýtt Vercel-verkefni (Root Directory: `website`).
2. Build Command: `npm run ci` (keyrir gagnagrunnsflutninga og svo smíði).
3. Setja `PAYLOAD_SECRET`, `PREVIEW_SECRET` og `CRON_SECRET` undir Settings → Environment Variables.
4. Storage → **Neon** (gagnagrunnur) og Storage → **Blob** (myndir), tengja bæði við verkefnið.
   Vercel setur `DATABASE_URL` og `BLOB_READ_WRITE_TOKEN` sjálfkrafa.
5. Redeploy.

## Breytingar á efnislíkani

Þegar reitum eða köflum er breytt í kóðanum:

```bash
npx payload migrate:create lysing-a-breytingu
npm run generate:types
```
