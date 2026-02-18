import React from 'react';
import { Navigation } from '@/components/Navigation';
import { GuideSection } from '@/components/shared/GuideSection';
import { NeobrutalistButton } from '@/components/shared/NeobrutalistButton';
import { Link } from 'react-router';
import { ArrowLeft, ExternalLink, CheckSquare, AlertTriangle, FileText } from 'lucide-react';

export default function GuidaISEEPage() {
  return (
    <div className="min-h-screen bg-[#F5F5F5] font-sans text-black pb-20">
      <Navigation />
      
      <main className="pt-32 px-4 container mx-auto max-w-4xl">
        <div className="mb-10">
          <Link to="/" className="inline-flex items-center font-bold hover:underline mb-4">
            <ArrowLeft className="mr-2" /> Torna alla Home
          </Link>
          <h1 className="text-5xl md:text-7xl font-black uppercase mb-6 leading-[0.9]">
            Guida <span className="bg-[#FFED4E] px-4 box-decoration-clone">ISEE</span>
          </h1>
          <p className="text-xl md:text-2xl font-medium leading-relaxed">
            Tutto quello che devi sapere sull'Indicatore della Situazione Economica Equivalente. 
            Senza giri di parole.
          </p>
        </div>

        <GuideSection title="Cos'è l'ISEE?" color="white">
          <p className="text-lg mb-4">
            L'ISEE è la "carta d'identità economica" della tua famiglia. Serve a capire quanto sei "ricco" (o "povero") per lo Stato.
          </p>
          <p className="text-lg font-bold mb-4">
            Perché ti serve?
          </p>
          <ul className="list-disc pl-6 space-y-2 mb-4 text-lg">
            <li>Per pagare meno tasse universitarie (o non pagarle affatto).</li>
            <li>Per ottenere la borsa di studio regionale (soldi + mensa + alloggio).</li>
            <li>Per bonus trasporti, affitti e altre agevolazioni.</li>
          </ul>
          <div className="bg-[#FFED4E] border-2 border-black p-4 font-bold flex gap-4 items-center">
            <AlertTriangle size={32} />
            <p>Senza ISEE paghi il massimo delle tasse e perdi tutte le borse di studio. Fallo!</p>
          </div>
        </GuideSection>

        <GuideSection title="ISEE Ordinario vs Universitario" color="cyan">
          <p className="text-lg mb-4">
            Attenzione! Per l'università non basta l'ISEE "normale". Ti serve l'<strong>ISEE UNIVERSITARIO</strong>.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full border-2 border-black text-left mb-4">
              <thead>
                <tr className="bg-black text-white">
                  <th className="p-3 border-r-2 border-white">Tipo ISEE</th>
                  <th className="p-3">A cosa serve</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b-2 border-black">
                  <td className="p-3 border-r-2 border-black font-bold">Ordinario</td>
                  <td className="p-3">Bonus sociali, Assegno Unico, sconti bollette.</td>
                </tr>
                <tr>
                  <td className="p-3 border-r-2 border-black font-bold bg-[#FFED4E]">Universitario</td>
                  <td className="p-3 bg-[#FFED4E]">Borse di studio, riduzione tasse universitarie. <br/><span className="text-xs font-bold uppercase">(Richiede il codice fiscale dello studente nel calcolo)</span></td>
                </tr>
              </tbody>
            </table>
          </div>
        </GuideSection>

        <GuideSection title="Come Ottenerlo" color="white">
          <div className="space-y-6">
            <div className="flex gap-4">
              <div className="bg-black text-white w-10 h-10 flex items-center justify-center font-black text-xl shrink-0 rounded-full">1</div>
              <div>
                <h3 className="text-xl font-black uppercase mb-2">Raccogli i Documenti</h3>
                <p>Giacenza media e saldo conti correnti (al 31/12 di due anni fa), targhe auto/moto, contratti affitto, redditi, immobili.</p>
              </div>
            </div>
            
            <div className="flex gap-4">
              <div className="bg-black text-white w-10 h-10 flex items-center justify-center font-black text-xl shrink-0 rounded-full">2</div>
              <div>
                <h3 className="text-xl font-black uppercase mb-2">Vai al CAF o usa il Portale INPS</h3>
                <p>Puoi andare gratuitamente a un CAF (prenota prima!) oppure fare l'<strong>ISEE Precompilato</strong> sul sito INPS (più veloce se hai SPID).</p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="bg-black text-white w-10 h-10 flex items-center justify-center font-black text-xl shrink-0 rounded-full">3</div>
              <div>
                <h3 className="text-xl font-black uppercase mb-2">Attendi l'Attestazione</h3>
                <p>Ci vogliono circa 10-15 giorni lavorativi se vai al CAF. L'ISEE Precompilato è spesso immediato.</p>
              </div>
            </div>
          </div>
          
          <div className="mt-8">
            <a href="https://servizi2.inps.it/servizi/IseePrecompilato/home.aspx" target="_blank" rel="noreferrer">
              <NeobrutalistButton className="w-full md:w-auto">
                Vai all'ISEE Precompilato INPS <ExternalLink className="ml-2 w-4 h-4" />
              </NeobrutalistButton>
            </a>
          </div>
        </GuideSection>

        <GuideSection title="Documenti Necessari (Checklist)" color="pink">
          <ul className="space-y-3 text-lg">
            <li className="flex items-start gap-3">
              <CheckSquare className="shrink-0 mt-1" /> Documenti identità e codici fiscali di TUTTO il nucleo familiare.
            </li>
            <li className="flex items-start gap-3">
              <CheckSquare className="shrink-0 mt-1" /> Dichiarazione dei redditi (730 o Modello Unico) dell'anno precedente.
            </li>
            <li className="flex items-start gap-3">
              <CheckSquare className="shrink-0 mt-1" /> Saldo e Giacenza Media di conti/carte al 31/12 di <strong>due anni fa</strong>.
            </li>
            <li className="flex items-start gap-3">
              <CheckSquare className="shrink-0 mt-1" /> Targhe di auto e moto (sopra 500cc) intestate.
            </li>
            <li className="flex items-start gap-3">
              <CheckSquare className="shrink-0 mt-1" /> Contratto di affitto registrato (se in affitto).
            </li>
          </ul>
        </GuideSection>

        <GuideSection title="Scadenze" color="white">
          <p className="text-lg mb-4">
            L'ISEE scade il <strong>31 Dicembre</strong> di ogni anno.
          </p>
          <p className="text-lg">
            Per l'università, devi farlo <strong>PRIMA</strong> di compilare la domanda di borsa di studio (solitamente tra Luglio e Settembre). Se lo fai in ritardo, potresti finire in fascia massima e pagare di più, o pagare una mora.
          </p>
        </GuideSection>

        <GuideSection title="ISPE: L'Altro Indicatore" color="white">
          <p className="text-lg mb-4">
            Oltre all'ISEE, c'è l'<strong>ISPE</strong> (Indicatore della Situazione Patrimoniale Equivalente).
          </p>
          <p className="text-lg mb-4">
            Misura il patrimonio (case, conti in banca) diviso per un coefficiente.
          </p>
          <div className="bg-black text-white p-4 font-medium">
            <p>Molte borse di studio richiedono ENTRAMBI i requisiti:</p>
            <ul className="list-disc pl-6 mt-2">
              <li>ISEE sotto una certa soglia (es. 23.000€)</li>
              <li>ISPE sotto una certa soglia (es. 50.000€)</li>
            </ul>
          </div>
        </GuideSection>

      </main>
    </div>
  );
}
