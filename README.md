# Borse di Studio Italia

Piattaforma open source per scoprire borse di studio italiane, inviare nuove segnalazioni e proporre correzioni.

## Features
- Ricerca e filtri borse (`/borse`)
- Segnalazione nuova borsa (`/segnala`)
- Feedback autenticato su errori/modifiche (`/feedback`)
- Area admin:
- Moderazione borse (`/admin/moderazioni`)
- Import CSV (`/admin/carica-csv`)
- Gestione segnalazioni utenti (`/admin/segnalazioni`)
- Gestione utenti e promozione admin (`/admin/utenti`)

## Stack
- React + TypeScript + Vite
- Firebase Firestore + Firebase Auth
- Tailwind CSS

## Setup rapido
```bash
npm install
cp .env.example .env.local
npm run dev
```

Compila `.env.local` con le variabili Firebase:
- `VITE_FIREBASE_API_KEY`
- `VITE_FIREBASE_AUTH_DOMAIN`
- `VITE_FIREBASE_PROJECT_ID`
- `VITE_FIREBASE_STORAGE_BUCKET`
- `VITE_FIREBASE_MESSAGING_SENDER_ID`
- `VITE_FIREBASE_APP_ID`

## Primo admin
La registrazione crea utenti con ruolo `user`.  
Per il primo admin, aggiorna manualmente Firestore:
- collection: `users`
- documento: `<uid>`
- campo: `role = "admin"`

Da quel momento un admin può nominare altri admin da `/admin/utenti`.

## Comandi utili
```bash
npm run dev
npm run typecheck
npm run build
npm run seed
```

## Deploy
- Firebase Hosting + Rules: `firebase deploy --only firestore:rules,hosting`
- Vercel Prod: `vercel --prod --yes`

## Open Source
- Licenza: `MIT` (`LICENSE`)
- Guida contributi: `CONTRIBUTING.md`
- Codice di condotta: `CODE_OF_CONDUCT.md`
- Security policy: `SECURITY.md`

## CI/CD GitHub Actions
- PR verso `main`: esegue CI (`typecheck + build`) e deploy preview Vercel.
- Push su `main` (tipicamente merge PR): deploy produzione su Firebase + Vercel.

### Secrets richiesti su GitHub
- `FIREBASE_PROJECT_ID` (es. `borse-studio-app`)
- `FIREBASE_TOKEN` (da `firebase login:ci`)
- `VERCEL_TOKEN`
- `VERCEL_ORG_ID`
- `VERCEL_PROJECT_ID`
