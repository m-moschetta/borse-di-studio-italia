# 🚀 Guida Deploy Completo

Questa guida ti accompagna nel deploy del progetto su Firebase e Vercel.

---

## ⚠️ IMPORTANTE: Cosa devi fare manualmente

Purtroppo **non posso creare il progetto Firebase** automaticamente perché richiede:
- Accettazione termini di servizio Google
- Scelta del piano di fatturazione (Spark gratuito)
- Verifica umana

Ma ti preparo tutto per renderlo super veloce! ⏱️

---

## 📋 STEP 1: Crea Progetto Firebase (2 minuti)

### Opzione A: Script Automatico (consigliata)

```bash
# Installa Firebase CLI se non l'hai
curl -sL https://firebase.tools | bash
# oppure: npm install -g firebase-tools

# Login
firebase login

# Esegui lo script di setup
cd "/Users/mariomoschetta/Downloads/Borse di Studio"
node scripts/setup-firebase.js
```

Segui le istruzioni, ti creerà automaticamente il progetto.

### Opzione B: Manuale dalla Console

1. Vai su https://console.firebase.google.com
2. Clicca **"Aggiungi progetto"**
3. Dai nome: `borse-di-studio-it`
4. Disabilita Google Analytics (o abilitalo)
5. Clicca **Crea progetto**
6. Attendi la creazione

Copia il **Project ID** (es. `borse-di-studio-it`)

---

## 📋 STEP 2: Configura Firebase (3 minuti)

### Abilita Firestore

1. Nel progetto Firebase, clicca **"Firestore Database"** nel menu
2. Clicca **"Crea database"**
3. Seleziona **"Modalità produzione"**
4. Scegli regione: **europe-west**
5. Clicca **Abilita**

### Abilita Authentication

1. Vai su **"Authentication"** nel menu
2. Clicca **"Inizia"**
3. Abilita **"Email/Password"** → Attiva → Salva

### Ottieni Configurazione Web

1. Vai su **"Impostazioni progetto"** (ingranaggio ⚙️)
2. Scheda **"Generali"**
3. Scorri a **"Le tue app"**
4. Clicca icona **`</>`** (Web)
5. Dai nickname: `web-app`
6. **NON** spuntare "Firebase Hosting"
7. Clicca **Registra app**
8. **Copia l'oggetto firebaseConfig** 📋

### Crea File .env.local

```bash
cd "/Users/mariomoschetta/Downloads/Borse di Studio"
cp .env.example .env.local
nano .env.local  # o usa il tuo editor
```

Incolla i valori copiati:

```env
VITE_FIREBASE_API_KEY=AIzaSyYourActualKey
VITE_FIREBASE_AUTH_DOMAIN=borse-di-studio-it.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=borse-di-studio-it
VITE_FIREBASE_STORAGE_BUCKET=borse-di-studio-it.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=123456789
VITE_FIREBASE_APP_ID=1:123456789:web:abcdef123456
```

---

## 📋 STEP 3: Crea Utente Admin (1 minuto)

1. Firebase Console → **Authentication** → **Users**
2. Clicca **"Aggiungi utente"**
3. Email: `admin@borsedistudio.org` (o quella che preferisci)
4. Password: `ScegliUnaPasswordSicura123!`
5. Clicca **Aggiungi utente**

🔐 **Conserva queste credenziali!**

---

## 📋 STEP 4: Ottieni Service Account Key (1 minuto)

Serve per importare i dati JSON.

1. Firebase Console → ⚙️ **Impostazioni progetto**
2. Scheda **"Account di servizio"**
3. Clicca **"Genera nuova chiave privata"**
4. Clicca **"Genera chiave"**
5. Salva il file JSON scaricato (es. in `~/Downloads/`)

---

## 📋 STEP 5: Deploy Automatico 🚀

### Deploy Completo (Firebase + Vercel)

```bash
# 1. Installa Vercel CLI se non l'hai
npm install -g vercel

# 2. Login su Vercel
vercel login

# 3. Configura progetto Firebase nello script
export FIREBASE_PROJECT_ID="borse-di-studio-it"  # sostituisci con il tuo

# 4. Esegui deploy completo
./scripts/deploy-all.sh
```

### Deploy Manuale

#### Firebase (solo rules)
```bash
firebase deploy --only firestore:rules
```

#### Vercel
```bash
vercel --prod
```

Al primo deploy, Vercel ti chiederà:
- Link a progetto esistente? → `N` (nuovo)
- Nome progetto? → premi Invio o scegli nome
- Directory? → `./` (current)

---

## 📋 STEP 6: Configura Vercel Env Variables (1 minuto)

1. Vai su https://vercel.com/dashboard
2. Clicca il progetto appena creato
3. Vai su **"Settings"** → **"Environment Variables"**
4. Aggiungi tutte le variabili da `.env.local`:
   - `VITE_FIREBASE_API_KEY`
   - `VITE_FIREBASE_AUTH_DOMAIN`
   - `VITE_FIREBASE_PROJECT_ID`
   - `VITE_FIREBASE_STORAGE_BUCKET`
   - `VITE_FIREBASE_MESSAGING_SENDER_ID`
   - `VITE_FIREBASE_APP_ID`

5. Clicca **Save**
6. Vai su **"Deployments"** → Clicca i tre puntini → **"Redeploy"**

---

## 📋 STEP 7: Importa Dati JSON (1 minuto)

```bash
# Esporta la service account key
export FIREBASE_SERVICE_ACCOUNT_KEY=$(cat ~/Downloads/borse-di-studio-it-firebase-adminsdk-*.json)

# O il percorso corretto del file scaricato:
# export FIREBASE_SERVICE_ACCOUNT_KEY=$(cat /percorso/completo/serviceAccountKey.json)

# Esegui importazione
npm run seed
```

Dovresti vedere:
```
🚀 Inizio importazione borse di studio...
📖 Lettura file: /Users/mariomoschetta/...
📊 Trovate 4 borse in 2 fonti
🎯 4 borse da importare
✅ Importate 4/4 borse
🎉 Importazione completata!
```

---

## ✅ Verifica Deploy

### Controlla che tutto funzioni:

1. **Homepage**: `https://tuo-progetto.vercel.app`
   - [ ] Visualizza borse di studio
   - [ ] Filtra per regione/livello

2. **Segnalazione**: `https://tuo-progetto.vercel.app/segnala`
   - [ ] Invia form
   - [ ] Ricevi conferma

3. **Login Admin**: `https://tuo-progetto.vercel.app/admin/login`
   - [ ] Accedi con credenziali admin
   - [ ] Vedi link Admin nella navigation

4. **Moderazione**: `https://tuo-progetto.vercel.app/admin/moderazioni`
   - [ ] Vedi borse pending (se ne hai inviate)
   - [ ] Approva/rifiuta borse

5. **Logout**: 
   - [ ] Logout funziona
   - [ ] Redirect a login se provi ad accedere a /admin senza login

---

## 🔄 Aggiornamenti Futuri

### Modificare codice e redeploy

```bash
# Dopo aver modificato il codice:
npm run build

# Deploy solo su Vercel
vercel --prod

# Deploy Firebase rules (se modificate)
firebase deploy --only firestore:rules
```

### Aggiungere nuove borse via CSV

1. Vai su `/admin/carica-csv`
2. Carica file CSV
3. Importa

---

## 🐛 Troubleshooting

### "Permission denied" su Firestore
```bash
# Riadatta le rules
firebase deploy --only firestore:rules
```

### "Invalid API key" su Vercel
Verifica che le Environment Variables siano impostate correttamente nel dashboard Vercel.

### "Authentication failed"
Verifica che Email/Password sia abilitato in Firebase Console.

### Dati non importati
```bash
# Verifica che la service account key sia corretta
echo $FIREBASE_SERVICE_ACCOUNT_KEY | head -c 100

# Dovresti vedere l'inizio di un JSON: {"type":"service_account",...
```

---

## 📞 Comandi Utili

```bash
# Login servizi
firebase login
vercel login

# Stato
firebase projects:list
vercel whoami

# Logs
vercel logs --all

# Deploy specifico
firebase deploy --only firestore:rules
vercel --prod
```

---

## 🎉 Fatto!

Il tuo progetto è ora online!

**URL da condividere:**
- Sito pubblico: `https://tuo-progetto.vercel.app`
- Area admin: `https://tuo-progetto.vercel.app/admin/login`

**Prossimi passi consigliati:**
1. Aggiungi dominio personalizzato su Vercel (Settings → Domains)
2. Aggiungi altri admin in Firebase Console
3. Configura Google Analytics su Firebase (opzionale)

Buona fortuna! 🚀
