/**
 * Script per importare borse di studio dal file JSON in Firestore
 * 
 * Uso:
 * 1. Configura le variabili d'ambiente in .env.local:
 *    - VITE_FIREBASE_PROJECT_ID
 *    - FIREBASE_SERVICE_ACCOUNT_KEY (JSON del service account)
 * 
 * 2. Esegui: npx tsx scripts/seed-scholarships.ts
 */

import { initializeApp, cert, ServiceAccount } from 'firebase-admin/app';
import { getFirestore, Timestamp } from 'firebase-admin/firestore';
import { readFileSync } from 'fs';
import { resolve } from 'path';

// Configurazione
const JSONL_PATH = resolve(__dirname, '../seed/scholarships.jsonl');

// Interfacce per il JSON
interface JsonScholarship {
  titolo: string;
  ente_erogatore: string;
  regione: string;
  anno_accademico?: string;
  tipo: string;
  data_scadenza: string | null;
  scadenze_dettagliate: string[];
  importo_massimo: string | null;
  requisiti_economici: {
    isee_massimo: string | null;
    ispe_massimo: string | null;
  };
  target_studenti: string[];
  link_bando: string | null;
  link_pdf: string | null;
  descrizione_sintetica: string;
}

interface JsonSource {
  source_id: string;
  source_name: string;
  source_url: string;
  query: string;
  scholarships_count: number;
  scholarships: JsonScholarship[];
}

interface JsonData {
  metadata: {
    timestamp: string;
    model: string;
    total_sources: number;
    successful_sources: number;
    failed_sources: number;
    total_scholarships: number;
    is_partial: boolean;
  };
  statistics: {
    by_region: Record<string, number>;
    by_type: Record<string, number>;
  };
  results: JsonSource[];
}

// Mappatura tipo -> educationLevel
function mapTypeToEducationLevel(tipo: string): string {
  const mapping: Record<string, string> = {
    'DSU Regionale': 'university',
    'Altro': 'university',
    'INPS': 'university',
    'Regionale': 'university',
    'Nazionale': 'university',
    'Scuola': 'high_school',
    'Superiori': 'high_school',
    'Master': 'graduate',
    'Dottorato': 'graduate',
  };
  
  for (const [key, value] of Object.entries(mapping)) {
    if (tipo.toLowerCase().includes(key.toLowerCase())) {
      return value;
    }
  }
  
  return 'university'; // Default
}

// Trasforma JSON -> Schema Firestore
function transformScholarship(json: JsonScholarship): {
  title: string;
  organization: string;
  description: string;
  educationLevel: string;
  amount: string;
  deadline: string;
  region: string;
  iseeThreshold: string | null;
  meritRequirement: string | null;
  applicationUrl: string | null;
  requirements: string;
  status: 'active';
  moderationStatus: 'approved';
  isUserSubmitted: false;
  submitterEmail: null;
  notes: string | null;
} {
  // Costruisci requisiti dai target_studenti e requisiti economici
  const requirementsParts: string[] = [];
  
  if (json.target_studenti && json.target_studenti.length > 0) {
    requirementsParts.push(`Target: ${json.target_studenti.join(', ')}`);
  }
  
  if (json.requisiti_economici?.isee_massimo) {
    requirementsParts.push(`ISEE massimo: ${json.requisiti_economici.isee_massimo}`);
  }
  
  if (json.requisiti_economici?.ispe_massimo) {
    requirementsParts.push(`ISPE massimo: ${json.requisiti_economici.ispe_massimo}`);
  }
  
  const requirements = requirementsParts.length > 0 
    ? requirementsParts.join('. ')
    : 'Verifica i requisiti sul sito ufficiale';

  return {
    title: json.titolo || 'Borsa di studio',
    organization: json.ente_erogatore || 'Ente non specificato',
    description: json.descrizione_sintetica || 'Nessuna descrizione disponibile',
    educationLevel: mapTypeToEducationLevel(json.tipo),
    amount: json.importo_massimo || 'Non specificato',
    deadline: json.data_scadenza || 'Da definire',
    region: json.regione || 'Nazionale',
    iseeThreshold: json.requisiti_economici?.isee_massimo || null,
    meritRequirement: null,
    applicationUrl: json.link_bando,
    requirements,
    status: 'active',
    moderationStatus: 'approved',
    isUserSubmitted: false,
    submitterEmail: null,
    notes: json.anno_accademico ? `Anno accademico: ${json.anno_accademico}` : null,
  };
}

async function seedDatabase() {
  console.log('🚀 Inizio importazione borse di studio...');
  
  // Inizializza Firebase Admin
  const serviceAccountKey = process.env.FIREBASE_SERVICE_ACCOUNT_KEY;
  
  if (!serviceAccountKey) {
    console.error('❌ Errore: FIREBASE_SERVICE_ACCOUNT_KEY non impostata');
    console.log('Per ottenere la service account key:');
    console.log('1. Vai su https://console.firebase.google.com');
    console.log('2. Impostazioni progetto -> Account di servizio');
    console.log('3. Genera nuova chiave privata');
    console.log('4. Esporta la variabile: export FIREBASE_SERVICE_ACCOUNT_KEY=$(cat path/to/serviceAccountKey.json)');
    process.exit(1);
  }
  
  let serviceAccount: ServiceAccount;
  try {
    serviceAccount = JSON.parse(serviceAccountKey);
  } catch (e) {
    console.error('❌ Errore: FIREBASE_SERVICE_ACCOUNT_KEY non è un JSON valido');
    process.exit(1);
  }
  
  initializeApp({
    credential: cert(serviceAccount),
  });
  
  const db = getFirestore();
  
  // Leggi il file JSONL (una borsa per riga, già nel formato Firestore)
  console.log(`📖 Lettura file: ${JSONL_PATH}`);
  let transformedScholarships: Record<string, unknown>[];
  try {
    const fileContent = readFileSync(JSONL_PATH, 'utf-8');
    transformedScholarships = fileContent
      .split('\n')
      .filter(line => line.trim())
      .map(line => JSON.parse(line));
  } catch (e) {
    console.error(`❌ Errore nella lettura del file JSONL: ${e}`);
    process.exit(1);
  }

  console.log(`🎯 ${transformedScholarships.length} borse da importare`);
  
  // Batch write (Firestore ha limite di 500 operazioni per batch)
  const BATCH_SIZE = 450;
  let imported = 0;
  let failed = 0;
  
  for (let i = 0; i < transformedScholarships.length; i += BATCH_SIZE) {
    const batch = db.batch();
    const chunk = transformedScholarships.slice(i, i + BATCH_SIZE);
    
    for (const scholarship of chunk) {
      const docRef = db.collection('scholarships').doc();
      batch.set(docRef, {
        ...scholarship,
        createdAt: Timestamp.now(),
        updatedAt: Timestamp.now(),
      });
    }
    
    try {
      await batch.commit();
      imported += chunk.length;
      console.log(`✅ Importate ${imported}/${transformedScholarships.length} borse`);
    } catch (e) {
      console.error(`❌ Errore nel batch ${i / BATCH_SIZE + 1}:`, e);
      failed += chunk.length;
    }
  }
  
  console.log('\n📈 Risultato:');
  console.log(`   ✅ Importate con successo: ${imported}`);
  console.log(`   ❌ Fallite: ${failed}`);
  console.log('\n🎉 Importazione completata!');
  
  process.exit(0);
}

// Esegui se chiamato direttamente
if (require.main === module) {
  seedDatabase().catch((e) => {
    console.error('❌ Errore fatale:', e);
    process.exit(1);
  });
}
