# 🚀 Setup Completo - Borse di Studio

Questa guida ti accompagna passo dopo passo nel configurare il progetto per la produzione.

---

## ✅ Cosa è stato fatto

Il progetto è stato migrato da **Convex** a **Firebase Firestore + Firebase Auth**:

- ✅ Rimosse dipendenze Convex
- ✅ Installato Firebase SDK (Firestore + Auth)
- ✅ Creato service layer per operazioni CRUD
- ✅ Creato sistema di autenticazione completo
- ✅ Protette le route admin con login
- ✅ Aggiornate tutte le pagine React
- ✅ Creato script di importazione dati JSON
- ✅ Configurato per deploy Vercel

---

## 📋 Step 1: Crea progetto Firebase

1. Vai su [Firebase Console](https://console.firebase.google.com)
2. Clicca "Aggiungi progetto"
3. Dai un nome (es. `borse-di-studio`)
4. Disabilita Google Analytics (o abilitalo se preferisci)
5. Attendi la creazione

---

## 📋 Step 2: Configura Firestore Database

1. Dal menu laterale, clicca su **Firestore Database**
2. Clicca **Crea database**
3. Seleziona **Modalità produzione**
4. Scegli una regione (consigliato: `europe-west`)

---

## 📋 Step 3: Configura Firebase Authentication

1. Dal menu laterale, clicca su **Authentication**
2. Clicca **Inizia**
3. Seleziona **Email/Password** e abilitalo
4. Clicca **Salva**

### Crea il primo utente Admin

1. Nella sezione Authentication, vai su **Users**
2. Clicca **Aggiungi utente**
3. Inserisci email (es. `admin@tuaemail.com`) e password
4. Clicca **Aggiungi utente**

**Conserva queste credenziali!** Ti serviranno per accedere all'area admin.

---

## 📋 Step 4: Ottieni credenziali Firebase

### Per l'app (Client-side)

1. Vai su Impostazioni progetto → Generale
2. Scorri fino a "Le tue app" → clicca l'icona `</>` per Web
3. Dai un nickname all'app (es. `web-app`)
4. **Non** abilitare Firebase Hosting per ora
5. Copia la configurazione che ti viene mostrata

Crea il file `.env.local` nella root del progetto:

```bash
cp .env.example .env.local
```

Incolla i valori nel file `.env.local`:

```env
VITE_FIREBASE_API_KEY=AIzaSy...
VITE_FIREBASE_AUTH_DOMAIN=borse-di-studio.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=borse-di-studio
VITE_FIREBASE_STORAGE_BUCKET=borse-di-studio.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=123456789
VITE_FIREBASE_APP_ID=1:123456789:web:abcdef123456
```

### Per lo script di import (Server-side)

1. Vai su Impostazioni progetto → Account di servizio
2. Clicca **Genera nuova chiave privata**
3. Salva il file JSON scaricato
4. Non condividere mai questo file!

---

## 📋 Step 5: Configura Security Rules

Vai su Firestore Database → Regole e incolla:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    function isAuthenticated() {
      return request.auth != null;
    }

    match /scholarships/{scholarshipId} {
      // Lettura borse approvate per tutti
      allow get, list: if resource.data.status == 'active' && 
                         resource.data.moderationStatus == 'approved';
      
      // Lettura borse pending solo per admin autenticati
      allow get, list: if resource.data.moderationStatus == 'pending' && 
                         isAuthenticated();

      // Creazione da parte di utenti (va in pending)
      allow create: if request.resource.data.moderationStatus == 'pending' &&
                       request.resource.data.status == 'inactive' &&
                       request.resource.data.isUserSubmitted == true;

      // Modifica solo per admin autenticati
      allow update: if isAuthenticated();
      
      // Nessuna cancellazione
      allow delete: if false;
    }
  }
}
```

Clicca **Pubblica**.

---

## 📋 Step 6: Importa i dati iniziali

### Prepara il file JSON

Assicurati che il file esista nel percorso:
```
/Users/mariomoschetta/Documents/trae_projects/Download_borse_di_studio/borse_italiane_complete.json
```

Se è in un percorso diverso, modifica `scripts/seed-scholarships.ts` alla riga 17.

### Esegui lo script di importazione

```bash
# Esporta la service account key come variabile d'ambiente
export FIREBASE_SERVICE_ACCOUNT_KEY=$(cat /path/to/serviceAccountKey.json)

# Esegui lo script
npm run seed
```

Output atteso:
```
🚀 Inizio importazione borse di studio...
📖 Lettura file: /Users/mariomoschetta/...
📊 Trovate 4 borse in 2 fonti
🎯 4 borse da importare
✅ Importate 4/4 borse
📈 Risultato:
   ✅ Importate con successo: 4
   ❌ Fallite: 0
🎉 Importazione completata!
```

---

## 📋 Step 7: Test locale

```bash
npm run dev
```

Apri http://localhost:5173 e verifica che:
- [ ] La home mostra le borse
- [ ] La pagina "/borse" mostra la lista
- [ ] Il form "/segnala" invia dati (stato: pending)
- [ ] La pagina "/admin/login" mostra il form di login
- [ ] Con le credenziali admin, accedi a "/admin/moderazioni"
- [ ] Puoi approvare/rifiutare borse

---

## 📋 Step 8: Deploy su Vercel

### Opzione A: Vercel CLI

```bash
# Installa Vercel CLI globalmente
npm i -g vercel

# Login (apre browser)
vercel login

# Deploy (segui le istruzioni interattive)
vercel

# Per produzione
vercel --prod
```

### Opzione B: Git Integration (Consigliata)

1. Pusha il codice su GitHub:
```bash
git init
git add .
git commit -m "Migrazione a Firebase + Vercel + Auth"
git remote add origin https://github.com/tuo-username/borse-di-studio.git
git push -u origin main
```

2. Vai su [Vercel Dashboard](https://vercel.com)
3. Clicca **Add New...** → **Project**
4. Importa il repository GitHub
5. Nelle impostazioni, aggiungi le Environment Variables:
   - `VITE_FIREBASE_API_KEY`
   - `VITE_FIREBASE_AUTH_DOMAIN`
   - `VITE_FIREBASE_PROJECT_ID`
   - `VITE_FIREBASE_STORAGE_BUCKET`
   - `VITE_FIREBASE_MESSAGING_SENDER_ID`
   - `VITE_FIREBASE_APP_ID`
6. Clicca **Deploy**

---

## 🔐 Sicurezza

### Autenticazione

- L'area admin è protetta da Firebase Auth
- Solo utenti autenticati possono:
  - Vedere le borse in attesa di moderazione
  - Approvare/rifiutare borse
  - Caricare CSV
- Le borse approvate sono pubbliche e visibili a tutti

### Chi può fare cosa

| Azione | Utente Anonimo | Admin Loggato |
|--------|---------------|---------------|
| Vedere borse approvate | ✅ | ✅ |
| Segnalare nuova borsa | ✅ | ✅ |
| Vedere borse pending | ❌ | ✅ |
| Approvare/rifiutare | ❌ | ✅ |
| Caricare CSV | ❌ | ✅ |

---

## 📝 Struttura Dati

### Collezione: `scholarships`

| Campo | Tipo | Descrizione |
|-------|------|-------------|
| `title` | string | Titolo della borsa |
| `organization` | string | Ente erogatore |
| `description` | string | Descrizione completa |
| `educationLevel` | string | elementary/middle_school/high_school/university/graduate/professional |
| `amount` | string | Importo o "Non specificato" |
| `deadline` | string | Data scadenza o "Da definire" |
| `region` | string | Regione italiana |
| `iseeThreshold` | string\|null | Soglia ISEE |
| `applicationUrl` | string\|null | Link al bando |
| `requirements` | string | Requisiti principali |
| `status` | string | active/inactive |
| `moderationStatus` | string | pending/approved/rejected |
| `isUserSubmitted` | boolean | true se inviata da utente |
| `submitterEmail` | string\|null | Email del segnalatore |
| `createdAt` | timestamp | Data creazione |
| `updatedAt` | timestamp | Data ultima modifica |

---

## 🐛 Troubleshooting

### Errore: "Missing Firebase configuration"
Verifica che `.env.local` esista e contenga tutte le variabili.

### Errore: "Permission denied" su Firestore
Verifica che:
1. Le security rules siano pubblicate
2. L'utente sia autenticato per le operazioni admin
3. La collection sia `scholarships` (case sensitive)

### Non riesco a loggare come admin
1. Verifica che Firebase Auth sia abilitato
2. Verifica che l'utente esista in Firebase Console → Authentication → Users
3. Controlla che email e password siano corretti
4. Verifica che l'email sia verificata (se richiesto nelle impostazioni)

### Dati non visibili dopo import
- Verifica che lo script abbia completato con successo
- Controlla in Firebase Console → Firestore che i documenti esistano
- Verifica che `moderationStatus` sia `approved` e `status` sia `active`

### Build fallita
```bash
# Pulisci cache
rm -rf node_modules dist
npm install
npm run build
```

---

## 🎉 Fatto!

Il tuo progetto è pronto per la produzione con autenticazione!

### Accesso Admin
- URL: `https://tuo-dominio.vercel.app/admin/login`
- Crea utente in Firebase Console → Authentication
- Accedi con email e password

### Comandi utili
- **Sviluppo**: `npm run dev`
- **Build**: `npm run build`
- **Import dati**: `npm run seed`
- **Deploy**: `vercel --prod`

Per domande o problemi, controlla il README.md principale.
