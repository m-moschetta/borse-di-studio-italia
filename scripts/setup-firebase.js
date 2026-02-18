#!/usr/bin/env node

/**
 * Script di setup automatico Firebase
 * 
 * Prerequisiti:
 * 1. Installa Firebase CLI: npm install -g firebase-tools
 * 2. Login: firebase login
 * 3. Crea progetto su https://console.firebase.google.com (o usa questo script per crearlo)
 * 
 * Uso:
 *   node scripts/setup-firebase.js [project-id]
 * 
 * Esempio:
 *   node scripts/setup-firebase.js borse-di-studio-italia
 */

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');
const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function question(q) {
  return new Promise(resolve => rl.question(q, resolve));
}

function exec(command, options = {}) {
  console.log(`\n> ${command}`);
  try {
    return execSync(command, { 
      encoding: 'utf-8',
      stdio: 'inherit',
      ...options 
    });
  } catch (e) {
    console.error('❌ Errore:', e.message);
    process.exit(1);
  }
}

async function main() {
  console.log('🔥 Firebase Setup Automation\n');
  
  let projectId = process.argv[2];
  
  if (!projectId) {
    projectId = await question('Inserisci il Project ID di Firebase (o lascia vuoto per crearne uno nuovo): ');
  }
  
  // Se non c'è un project ID, ne creiamo uno
  if (!projectId) {
    console.log('\n📋 Creazione nuovo progetto Firebase...');
    const projectName = await question('Nome del progetto (es. Borse di Studio): ') || 'Borse di Studio';
    const projectIdSuggest = projectName.toLowerCase().replace(/\s+/g, '-') + '-' + Date.now().toString(36).slice(-4);
    projectId = await question(`Project ID [${projectIdSuggest}]: `) || projectIdSuggest;
    
    console.log(`\n🚀 Creazione progetto "${projectName}" con ID: ${projectId}`);
    exec(`firebase projects:create ${projectId} --display-name "${projectName}"`);
  }
  
  console.log(`\n✅ Usando progetto: ${projectId}`);
  
  // Inizializza Firebase nel progetto
  console.log('\n📦 Inizializzazione Firebase...');
  
  // Crea .firebaserc
  const firebaserc = {
    projects: {
      default: projectId
    }
  };
  fs.writeFileSync('.firebaserc', JSON.stringify(firebaserc, null, 2));
  console.log('✅ Creato .firebaserc');
  
  // Abilita Firestore
  console.log('\n🔥 Abilitazione Firestore...');
  try {
    exec(`firebase firestore:databases:create --project ${projectId} --location europe-west`, { stdio: 'pipe' });
  } catch (e) {
    console.log('⚠️ Firestore potrebbe essere già abilitato');
  }
  
  // Deploy delle security rules
  console.log('\n🔒 Deploy Security Rules...');
  exec(`firebase deploy --only firestore:rules --project ${projectId}`);
  
  // Abilita Auth
  console.log('\n👤 Configurazione Authentication...');
  console.log('⚠️ L\'abilitazione di Email/Password richiede la console web.');
  console.log(`   Vai su: https://console.firebase.google.com/project/${projectId}/authentication/providers`);
  console.log('   e abilita "Email/Password"');
  
  // Ottieni configurazione web
  console.log('\n📋 Ottenimento configurazione Web...');
  try {
    const config = execSync(`firebase apps:create WEB ${projectId} --project ${projectId} 2>&1 || true`, { encoding: 'utf-8' });
    console.log(config);
  } catch (e) {
    // Ignora errori
  }
  
  console.log('\n✅ Setup Firebase completato!');
  console.log('\n📋 Prossimi passi:');
  console.log('1. Vai su https://console.firebase.google.com/project/' + projectId);
  console.log('2. Authentication → Sign-in method → Abilita Email/Password');
  console.log('3. Project settings → General → Aggiungi app Web');
  console.log('4. Copia la configurazione in .env.local');
  console.log('5. Authentication → Users → Crea utente admin');
  console.log('6. Service accounts → Genera nuova chiave privata');
  console.log('7. npm run seed (per importare i dati)');
  
  rl.close();
}

main().catch(console.error);
