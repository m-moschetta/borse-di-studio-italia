import React from 'react';
import { Navigation } from '@/components/Navigation';
import { GuideSection } from '@/components/shared/GuideSection';
import { NeobrutalistButton } from '@/components/shared/NeobrutalistButton';
import { Link } from 'react-router';
import { ArrowLeft, Book, Globe, Map } from 'lucide-react';

export default function GuidaSuperioriPage() {
  return (
    <div className="min-h-screen bg-[#F5F5F5] font-sans text-black pb-20">
      <Navigation />
      
      <main className="pt-32 px-4 container mx-auto max-w-4xl">
        <div className="mb-10">
          <Link to="/" className="inline-flex items-center font-bold hover:underline mb-4">
            <ArrowLeft className="mr-2" /> Torna alla Home
          </Link>
          <h1 className="text-4xl md:text-6xl font-black uppercase mb-6 leading-[0.9]">
            Guida <span className="bg-[#00F5FF] px-4 box-decoration-clone">Superiori</span>
          </h1>
          <p className="text-xl md:text-2xl font-medium leading-relaxed">
            Non solo università. Ecco come ottenere borse di studio, rimborsi libri e voucher mentre sei ancora alle superiori.
          </p>
        </div>

        <GuideSection title="Tipi di Agevolazioni" color="white">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="border-2 border-black p-4 bg-[#F0F0F0]">
              <h3 className="font-black text-xl mb-2">Voucher "IoStudio"</h3>
              <p>Erogato dal Ministero (MIM). È una borsa di studio nazionale per studenti con ISEE basso (solitamente sotto 15.748,78€).</p>
            </div>
            <div className="border-2 border-black p-4 bg-[#F0F0F0]">
              <h3 className="font-black text-xl mb-2">Rimborso Libri</h3>
              <p>Gestito dai Comuni/Regioni. Ti rimborsano (totalmente o parzialmente) la spesa per i libri di testo scolastici.</p>
            </div>
            <div className="border-2 border-black p-4 bg-[#F0F0F0]">
              <h3 className="font-black text-xl mb-2">Borse INPS</h3>
              <p>Come "SuperMedia", per figli di dipendenti pubblici. Basata sui voti scolastici.</p>
            </div>
            <div className="border-2 border-black p-4 bg-[#F0F0F0]">
              <h3 className="font-black text-xl mb-2">Programma ITACA</h3>
              <p>Borsa INPS per fare un anno (o un trimestre) di scuola all'estero. Copre gran parte delle spese.</p>
            </div>
          </div>
        </GuideSection>

        <GuideSection title="Carta dello Studente (IoStudio)" color="cyan">
          <p className="text-lg mb-4">
            La Carta <strong>IoStudio</strong> attesta il tuo status di studente. Oltre agli sconti (cinema, musei, libri), serve per incassare la borsa di studio statale se ne hai diritto.
          </p>
          <p className="text-lg font-bold mb-2">Come si ottiene?</p>
          <p className="mb-4">Dovrebbe essere distribuita automaticamente dalla segreteria scolastica al primo anno delle superiori. Se non l'hai ricevuta, chiedi in segreteria!</p>
          <a href="https://iostudio.pubblica.istruzione.it/" target="_blank" rel="noreferrer">
            <NeobrutalistButton variant="secondary" className="w-full md:w-auto">
              Vai al portale IoStudio <Globe className="ml-2 w-4 h-4" />
            </NeobrutalistButton>
          </a>
        </GuideSection>

        <GuideSection title="Voucher Regionali" color="white">
          <p className="text-lg mb-4">
            Ogni regione ha bandi specifici (es. "Dote Scuola" in Lombardia, "Pacchetto Scuola" in Toscana).
          </p>
          <div className="bg-white border-2 border-black p-4">
            <div className="flex items-start gap-4 mb-4">
              <Map className="shrink-0 mt-1" />
              <div>
                <h4 className="font-bold text-lg uppercase">Dove cercare?</h4>
                <p>Non esiste un sito unico. Devi guardare il sito della tua <strong>Regione</strong> (sezione Istruzione) o del tuo <strong>Comune</strong> di residenza.</p>
              </div>
            </div>
            <div className="bg-[#FFED4E] p-3 text-sm font-bold border-2 border-black">
              Consiglio: Cerca su Google "Borsa di studio scuole superiori [Tua Regione] 2025" o "Rimborso libri [Tuo Comune] 2025".
            </div>
          </div>
        </GuideSection>

        <GuideSection title="Rimborso Libri di Testo" color="pink">
          <p className="text-lg mb-4">
            Le scadenze sono spesso a <strong>inizio anno scolastico (Settembre/Ottobre)</strong> o poco dopo.
          </p>
          <p className="text-lg mb-4">
            <strong>Cosa serve?</strong>
          </p>
          <ul className="list-disc pl-6 space-y-2 mb-4">
            <li>ISEE in corso di validità (spesso sotto 10.000€ o 15.000€).</li>
            <li>Scontrini/Fatture dei libri acquistati (NON buttarli mai!).</li>
            <li>Modulo di domanda del Comune/Scuola.</li>
          </ul>
        </GuideSection>

        <div className="mt-12 text-center">
          <h3 className="text-2xl font-black uppercase mb-4">Cerca Borse per Superiori</h3>
          <Link to="/borse">
            <NeobrutalistButton className="text-xl px-8 py-4 h-auto">
              Vai alle Borse <Book className="ml-2" />
            </NeobrutalistButton>
          </Link>
        </div>

      </main>
    </div>
  );
}
