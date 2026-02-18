import React from 'react';
import { Navigation } from '@/components/Navigation';
import { GuideSection } from '@/components/shared/GuideSection';
import { NeobrutalistButton } from '@/components/shared/NeobrutalistButton';
import { Link } from 'react-router';
import { ArrowLeft, GraduationCap, Percent, Home, Calendar, ArrowRight } from 'lucide-react';

export default function GuidaUniversitaPage() {
  return (
    <div className="min-h-screen bg-[#F5F5F5] font-sans text-black pb-20">
      <Navigation />
      
      <main className="pt-32 px-4 container mx-auto max-w-4xl">
        <div className="mb-10">
          <Link to="/" className="inline-flex items-center font-bold hover:underline mb-4">
            <ArrowLeft className="mr-2" /> Torna alla Home
          </Link>
          <h1 className="text-4xl md:text-7xl font-black uppercase mb-6 leading-[0.9]">
            Guida <span className="bg-white px-4 box-decoration-clone border-4 border-black shadow-[4px_4px_0px_0px_black]">Università</span>
          </h1>
          <p className="text-xl md:text-2xl font-medium leading-relaxed">
            Il Diritto allo Studio Universitario (DSU) spiegato semplice. 
            Come studiare "gratis" e farsi pagare per farlo.
          </p>
        </div>

        <GuideSection title="Le 2 Regole d'Oro" color="yellow">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-2xl font-black uppercase mb-2">1. No Tax Area</h3>
              <p className="text-lg">Se hai un ISEE basso (solitamente sotto 22.000€ - 26.000€ a seconda dell'ateneo), <strong>NON PAGHI LE TASSE</strong> universitarie. Paghi solo la tassa regionale (circa 140€) e il bollo (16€).</p>
            </div>
            <div>
              <h3 className="text-2xl font-black uppercase mb-2">2. Borsa DSU</h3>
              <p className="text-lg">È la borsa regionale. Ti dà soldi contanti, pasti gratuiti in mensa e (se sei fuori sede) un posto letto o contributo affitto.</p>
            </div>
          </div>
        </GuideSection>

        <GuideSection title="Borsa di Studio Regionale (DSU)" color="white">
          <p className="text-lg mb-4">
            Ogni regione ha un ente (es. ER.GO, LazioDiSco, EDISU, ALISEO) che gestisce queste borse.
          </p>
          <p className="text-lg font-bold mb-2">Cosa ti spetta?</p>
          <p className="mb-4">Dipende dal tuo status:</p>
          
          <div className="space-y-4">
            <div className="border-l-8 border-black pl-4 bg-white py-2">
              <h4 className="font-bold uppercase text-lg flex items-center gap-2"><Home size={20} /> In Sede</h4>
              <p>Abiti nel comune dell'università (o vicino). Importo borsa: circa <strong>2.000€ - 3.000€</strong> all'anno + pasti.</p>
            </div>
            <div className="border-l-8 border-black pl-4 bg-white py-2">
              <h4 className="font-bold uppercase text-lg flex items-center gap-2"><Home size={20} /> Pendolare</h4>
              <p>Abiti tra 40-80 minuti dall'università. Importo borsa: circa <strong>3.000€ - 4.000€</strong> all'anno + pasti.</p>
            </div>
            <div className="border-l-8 border-[#FF006E] pl-4 bg-white py-2">
              <h4 className="font-bold uppercase text-lg flex items-center gap-2 text-[#FF006E]"><Home size={20} /> Fuori Sede</h4>
              <p>Abiti lontano e prendi casa in affitto vicino all'università. Importo borsa: circa <strong>6.000€ - 7.000€</strong> all'anno + pasti + posto letto (se disponibile).</p>
            </div>
          </div>
        </GuideSection>

        <GuideSection title="Requisiti: Economico + Merito" color="white">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xl font-black uppercase mb-2 flex items-center gap-2"><Percent /> Requisito Economico</h3>
              <p>Devi avere l'ISEE Universitario e l'ISPE sotto le soglie del bando (es. ISEE &lt; 25.000€, ISPE &lt; 50.000€).</p>
              <p className="bg-gray-100 p-2 mt-2 text-sm border border-black">Serve ogni anno.</p>
            </div>
            <div>
              <h3 className="text-xl font-black uppercase mb-2 flex items-center gap-2"><GraduationCap /> Requisito di Merito</h3>
              <p>Al primo anno basta il voto di maturità (o test d'ingresso). Dal secondo anno devi fare un tot di <strong>CFU (Crediti)</strong> entro il 10 agosto.</p>
              <p className="bg-gray-100 p-2 mt-2 text-sm border border-black">Se non fai i CFU, devi restituire i soldi!</p>
            </div>
          </div>
        </GuideSection>

        <GuideSection title="Timeline e Scadenze" color="cyan">
          <div className="relative border-l-4 border-black ml-4 pl-8 space-y-8 my-4">
            <div className="relative">
              <span className="absolute -left-[42px] top-0 bg-black text-white w-6 h-6 rounded-full"></span>
              <h4 className="font-black text-lg uppercase">Luglio - Agosto</h4>
              <p>Escono i bandi DSU. Fai subito l'ISEE Universitario!</p>
            </div>
            <div className="relative">
              <span className="absolute -left-[42px] top-0 bg-black text-white w-6 h-6 rounded-full"></span>
              <h4 className="font-black text-lg uppercase">Agosto - Settembre</h4>
              <p>Fai domanda online sul sito dell'ente regionale. Scadenza solita: inizio Settembre.</p>
            </div>
            <div className="relative">
              <span className="absolute -left-[42px] top-0 bg-black text-white w-6 h-6 rounded-full"></span>
              <h4 className="font-black text-lg uppercase">Dicembre</h4>
              <p>Escono le graduatorie definitive. Viene erogata la prima rata (50%).</p>
            </div>
            <div className="relative">
              <span className="absolute -left-[42px] top-0 bg-black text-white w-6 h-6 rounded-full"></span>
              <h4 className="font-black text-lg uppercase">Giugno (anno dopo)</h4>
              <p>Seconda rata (saldo), se hai fatto i CFU richiesti.</p>
            </div>
          </div>
        </GuideSection>

        <GuideSection title="Medicina 2025: Il Semestre Filtro" color="pink">
          <p className="text-lg mb-4 font-bold">
            Novità importante per chi vuole fare Medicina:
          </p>
          <p className="text-lg">
            Con la riforma (semestre filtro), l'accesso al secondo semestre dipende dagli esami passati. Le borse di studio potrebbero seguire regole speciali per matricole di medicina. 
            Controlla attentamente i bandi specifici appena escono.
          </p>
        </GuideSection>

        <div className="mt-12 text-center">
          <h3 className="text-2xl font-black uppercase mb-4">Cerca Borse Universitarie</h3>
          <Link to="/borse">
            <NeobrutalistButton className="text-xl px-8 py-4 h-auto">
              Vai alle Borse <ArrowRight className="ml-2" />
            </NeobrutalistButton>
          </Link>
        </div>

      </main>
    </div>
  );
}
