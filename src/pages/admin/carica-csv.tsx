import React, { useState, useRef } from 'react';
import { Navigation } from '../../components/Navigation';
import { AdminNav } from '@/components/admin/AdminNav';
import { NeobrutalistCard } from '../../components/shared/NeobrutalistCard';
import { NeobrutalistButton } from '../../components/shared/NeobrutalistButton';
import { toast } from 'sonner';
import Papa from 'papaparse';
import { 
  Upload, 
  FileText, 
  CheckCircle, 
  AlertCircle, 
  Loader2, 
  X
} from 'lucide-react';
import { bulkImportScholarships } from '@/services/scholarships';

// Define the shape of the parsed CSV row
interface CsvRow {
  titolo?: string;
  ente?: string;
  regione?: string;
  importo?: string;
  scadenza?: string;
  requisiti?: string;
  requisiti_isee?: string;
  requisiti_merito?: string;
  destinatari?: string;
  link?: string;
  fonte?: string;
  [key: string]: any;
}

// Define the shape of the mapped scholarship data expected by backend
interface ScholarshipData {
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
  notes: string | null;
}

export default function CaricaCsvPage() {
  const [file, setFile] = useState<File | null>(null);
  const [parsedData, setParsedData] = useState<ScholarshipData[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const [isParsing, setIsParsing] = useState(false);
  const [isImporting, setIsImporting] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    
    const droppedFile = e.dataTransfer.files[0];
    if (droppedFile && droppedFile.type === 'text/csv') {
      handleFile(droppedFile);
    } else {
      toast.error('Per favore carica solo file CSV');
    }
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      handleFile(selectedFile);
    }
  };

  const inferEducationLevel = (destinatari: string = ''): string => {
    const lower = destinatari.toLowerCase();
    if (lower.includes('universitari') || lower.includes('università') || lower.includes('laurea')) return 'university';
    if (lower.includes('superiori') || lower.includes('scuola superiore') || lower.includes('diploma')) return 'high_school';
    if (lower.includes('dottorato') || lower.includes('master') || lower.includes('post-laurea')) return 'graduate';
    return 'university'; // Default
  };

  const handleFile = (file: File) => {
    setFile(file);
    setIsParsing(true);
    setParsedData([]);

    Papa.parse<CsvRow>(file, {
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        try {
          const mappedData: ScholarshipData[] = results.data.map((row) => {
            // Build description from multiple fields
            const descParts = [];
            if (row.requisiti) descParts.push(`Requisiti: ${row.requisiti}`);
            if (row.requisiti_isee) descParts.push(`ISEE: ${row.requisiti_isee}`);
            if (row.requisiti_merito) descParts.push(`Merito: ${row.requisiti_merito}`);
            if (row.destinatari) descParts.push(`Destinatari: ${row.destinatari}`);
            
            const description = descParts.join('\n\n') || 'Nessuna descrizione disponibile';

            return {
              title: row.titolo?.trim() || '',
              organization: row.ente?.trim() || '',
              description: description,
              educationLevel: inferEducationLevel(row.destinatari),
              amount: row.importo || 'Non specificato',
              deadline: row.scadenza || 'Da definire',
              region: row.regione?.trim() || '',
              iseeThreshold: row.requisiti_isee || null,
              meritRequirement: row.requisiti_merito || null,
              applicationUrl: row.link || null,
              requirements: row.requisiti || 'Verifica i requisiti sul sito ufficiale',
              notes: row.fonte || null
            };
          });

          // Filter out completely empty rows if any (based on title/org/region)
          const validData = mappedData.filter(d => d.title || d.organization || d.region);
          
          setParsedData(validData);
          if (validData.length === 0) {
            toast.warning('Nessun dato valido trovato nel CSV');
          } else {
            toast.success(`${validData.length} righe analizzate con successo`);
          }
        } catch (err) {
          console.error('Error parsing data:', err);
          toast.error('Errore durante l\'analisi dei dati');
        } finally {
          setIsParsing(false);
        }
      },
      error: (err) => {
        console.error('CSV Error:', err);
        toast.error('Errore nella lettura del file CSV');
        setIsParsing(false);
      }
    });
  };

  const clearFile = () => {
    setFile(null);
    setParsedData([]);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleImport = async () => {
    if (parsedData.length === 0) return;

    setIsImporting(true);
    try {
      // Transform data for Firebase
      const scholarshipsForImport = parsedData.map(data => ({
        ...data,
        status: 'active' as const,
        moderationStatus: 'approved' as const,
        isUserSubmitted: false,
        submitterEmail: null,
      }));

      const result = await bulkImportScholarships(scholarshipsForImport);
      
      if (result.error === 0) {
        toast.success(`✅ ${result.success} borse di studio importate con successo!`);
        clearFile();
      } else {
        toast.warning(`⚠️ Importazione parziale: ${result.success} successo, ${result.error} errori`);
      }
    } catch (error) {
      console.error('Import error:', error);
      toast.error(`❌ Errore durante l'importazione: ${error instanceof Error ? error.message : 'Errore sconosciuto'}`);
    } finally {
      setIsImporting(false);
    }
  };

  // Validation check
  const hasValidationErrors = parsedData.some(d => !d.title || !d.organization || !d.region);

  return (
    <div className="min-h-screen bg-[#F0F0F0]">
      <Navigation />
      
      <main className="container mx-auto px-4 py-8">
        <div className="flex items-center gap-3 mb-8">
          <Upload className="w-8 h-8 md:w-10 md:h-10 border-2 border-black rounded-full p-1 bg-white" />
          <h1 className="text-3xl md:text-5xl font-black uppercase tracking-tighter">
            Carica Borse CSV
          </h1>
          <span className="bg-black text-white px-3 py-1 font-bold text-sm transform -rotate-2">
            ADMIN
          </span>
        </div>

        <AdminNav />

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Upload Section */}
          <div className="space-y-6">
            <NeobrutalistCard className="bg-white">
              <h2 className="text-2xl font-black mb-4 uppercase">Upload File</h2>
              <div className="mb-4 text-sm font-bold text-gray-500">
                Colonne richieste: titolo, ente, regione, importo, scadenza, requisiti, requisiti_isee, requisiti_merito, destinatari, link, fonte
              </div>

              {!file ? (
                <div 
                  onClick={() => fileInputRef.current?.click()}
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  onDrop={handleDrop}
                  className={`
                    border-4 border-dashed border-black min-h-[300px] flex flex-col items-center justify-center p-8 cursor-pointer transition-colors
                    ${isDragging ? 'bg-gray-100' : 'bg-white'}
                  `}
                >
                  <Upload className="w-16 h-16 mb-4 text-gray-400" />
                  <p className="text-xl font-bold mb-2">Trascina qui il tuo CSV</p>
                  <p className="text-gray-500 font-bold mb-6">oppure clicca per selezionare</p>
                  <NeobrutalistButton variant="secondary">
                    Seleziona File
                  </NeobrutalistButton>
                  <input 
                    type="file" 
                    ref={fileInputRef}
                    onChange={handleFileInput}
                    accept=".csv" 
                    className="hidden" 
                  />
                </div>
              ) : (
                <div className="border-4 border-black p-6 bg-gray-50">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <FileText className="w-10 h-10" />
                      <div>
                        <p className="font-black text-lg">{file.name}</p>
                        <p className="text-sm font-bold text-gray-500">{(file.size / 1024).toFixed(2)} KB</p>
                      </div>
                    </div>
                    <button onClick={clearFile} className="p-2 hover:bg-gray-200 rounded-full border-2 border-transparent hover:border-black transition-all">
                      <X className="w-6 h-6" />
                    </button>
                  </div>
                  
                  {isParsing ? (
                    <div className="flex items-center gap-2 font-bold text-gray-500">
                      <Loader2 className="w-5 h-5 animate-spin" />
                      Analisi del file in corso...
                    </div>
                  ) : (
                    <div className="flex items-center gap-2 font-bold text-green-600">
                      <CheckCircle className="w-5 h-5" />
                      File pronto per l'importazione
                    </div>
                  )}
                </div>
              )}
            </NeobrutalistCard>

            {parsedData.length > 0 && (
              <NeobrutalistButton
                onClick={handleImport}
                disabled={isImporting || hasValidationErrors}
                className={`w-full py-6 text-xl flex items-center justify-center gap-3 ${
                  hasValidationErrors ? 'bg-gray-400 cursor-not-allowed' : 'bg-[#4ADE80] hover:bg-[#4ADE80]'
                }`}
              >
                {isImporting ? (
                  <>
                    <Loader2 className="w-6 h-6 animate-spin" />
                    Importazione in corso...
                  </>
                ) : (
                  <>
                    <Upload className="w-6 h-6" />
                    Importa {parsedData.length} Borse di Studio
                  </>
                )}
              </NeobrutalistButton>
            )}

            {hasValidationErrors && (
              <div className="bg-red-100 border-l-4 border-red-500 p-4 font-bold text-red-700 flex items-start gap-3">
                <AlertCircle className="w-6 h-6 flex-shrink-0" />
                <p>Alcune righe mancano di dati obbligatori (Titolo, Ente o Regione). Controlla l'anteprima e il file CSV.</p>
              </div>
            )}
          </div>

          {/* Preview Section */}
          <div className="space-y-6">
            <h2 className="text-2xl font-black uppercase flex items-center justify-between">
              Anteprima Dati
              {parsedData.length > 0 && (
                <span className="text-lg bg-black text-white px-3 py-1 rounded-full">
                  {parsedData.length} Elementi
                </span>
              )}
            </h2>

            {parsedData.length === 0 ? (
              <div className="border-4 border-black p-8 text-center bg-white opacity-50">
                <p className="font-bold text-gray-500">Carica un file CSV per vedere l'anteprima</p>
              </div>
            ) : (
              <div className="space-y-4 max-h-[800px] overflow-y-auto pr-2 custom-scrollbar">
                {parsedData.slice(0, 5).map((item, index) => (
                  <NeobrutalistCard key={index} className="bg-white relative">
                    <div className="absolute top-2 right-2 text-xs font-bold text-gray-400">#{index + 1}</div>
                    
                    <div className="mb-2">
                      <h3 className="font-black text-lg leading-tight">{item.title || <span className="text-red-500">Titolo Mancante</span>}</h3>
                      <p className="font-bold text-gray-500">{item.organization || <span className="text-red-500">Ente Mancante</span>}</p>
                    </div>

                    <div className="grid grid-cols-2 gap-2 text-sm font-bold mb-2">
                      <div className="bg-gray-100 p-1 px-2 rounded border border-black truncate">
                        {item.region || <span className="text-red-500">Regione Mancante</span>}
                      </div>
                      <div className="bg-[#FFED4E] p-1 px-2 rounded border border-black truncate">
                        {item.educationLevel}
                      </div>
                    </div>

                    <div className="text-xs text-gray-500 font-bold truncate">
                      Scadenza: {item.deadline} | Importo: {item.amount}
                    </div>
                  </NeobrutalistCard>
                ))}
                
                {parsedData.length > 5 && (
                  <div className="text-center font-bold text-gray-500 p-4">
                    ...e altri {parsedData.length - 5} elementi
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
