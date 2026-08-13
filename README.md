# LOST — Eastchester

Cinematic hospitality site for LOST — Steak · Seafood · Sushi.

## Local development

```bash
npm install
npm run dev
```

## Production validation

```bash
npx tsc --noEmit
npm run lint
npm run build
```

All brand, contact, reservation, navigation, and media settings live in
`lib/siteConfig.ts`. Add final restaurant media under `public/media/` and enable
each supplied asset in the config.
