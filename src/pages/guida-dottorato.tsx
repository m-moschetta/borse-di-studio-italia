import React from 'react';
import { Navigation } from '@/components/Navigation';
import { GuideSection } from '@/components/shared/GuideSection';
import { NeobrutalistButton } from '@/components/shared/NeobrutalistButton';
import { Link } from 'react-router';
import { ArrowLeft, ArrowRight, Microscope, Building, Euro } from 'lucide-react';

export default function GuidaDottoratoPage() {
  return (
    <div className="min-h-screen bg-[#F5F5F5] font-sans text-black pb-20">
      <Navigation />
      
      <main className="pt-32 px-4 container mx-auto max-w-4xl">
        <div className="mb-10">
          <Link to="/" className="inline-flex items-center font-bold hover:underline mb-4">
            <ArrowLeft className="mr-2" /> Torna alla Home
          </Link>
          <h1 className="text-4xl md:text-7xl font-black uppercase mb-6 leading-[0.9]">
            Guida <span className="bg-[#FF006E] text-white px-4 box-decoration-clone border-4 border-black shadow-[4px_4px_0px_0px_black]">Master & PhD</span>
          </h1>
          <p className="text-xl md:text-2xl font-medium leading-relaxed">
            Finanziare la ricerca e l'alta formazione. Dottorati, specializzazioni e fondazioni private.
          </p>
        </div>

        <GuideSection title="Il Dottorato di Ricerca (PhD)" color="white">
          <p className="text-lg mb-4">
            Il dottorato è il massimo grado di istruzione. In Italia dura 3 o 4 anni.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-black text-white p-6 border-4 border-[#FF006E]">
              <h3 className="text-xl font-black uppercase mb-2 text-[#FF006E]">Quanto si guadagna?</h3>
              <p className="text-lg">La borsa ministeriale standard è aumentata: ora è circa <strong>1.195€ netti al mese</strong> (per 12 mesi). Può essere maggiorata del 50% se vai all'estero.</p>
            </div>
            <div className="border-4 border-black p-6 bg-white">
              <h3 className="text-xl font-black uppercase mb-2">Budget Ricerca</h3>
              <p className="text-lg">Oltre allo stipendio, hai diritto a un budget (10% della borsa) per missioni, conferenze e materiali.</p>
            </div>
          </div>
        </GuideSection>

        <GuideSection title="Dottorati PNRR" color="cyan">
          <p className="text-lg mb-4">
            Grazie al PNRR ci sono migliaia di borse extra. Ma attenzione ai vincoli:
          </p>
          <ul className="list-disc pl-6 space-y-2 text-lg">
            <li><strong>Dottorati Innovativi:</strong> Devi passare da 6 a 18 mesi in azienda.</li>
            <li><strong>Pubblica Amministrazione:</strong> Temi legati alla riforma della PA.</li>
            <li><strong>Patrimonio Culturale:</strong> Focus su digitalizzazione e beni culturali.</li>
          </ul>
          <p className="mt-4 bg-[#FFED4E] p-2 inline-block font-bold border-2 border-black">
            Se rinunci o non rispetti i periodi all'estero/azienda, potresti dover restituire i soldi!
          </p>
        </GuideSection>

        <GuideSection title="Specializzazioni Non Mediche" color="white">
          <p className="text-lg mb-4">
            Fisici, Biologi, Chimici, Psicologi che fanno la scuola di specializzazione.
          </p>
          <p className="text-lg mb-4">
            Fino a poco fa non erano pagati. Dal 2025/2026 potrebbero esserci novità (fondi stanziati ma ancora pochi dettagli). Tieni d'occhio i bandi ministeriali.
          </p>
        </GuideSection>

        <GuideSection title="Fondazioni Private & Collegi" color="pink">
          <p className="text-lg mb-4">
            Non guardare solo all'università. Molte fondazioni offrono borse di eccellenza.
          </p>
          <div className="space-y-4">
            <div className="flex items-start gap-4 p-4 border-2 border-black bg-white">
              <Building className="shrink-0 mt-1" />
              <div>
                <h4 className="font-bold uppercase text-lg">Fondazione UniCredit</h4>
                <p>Offre borse pesanti per Master e PhD in economia/finanza all'estero (top universities).</p>
              </div>
            </div>
            <div className="flex items-start gap-4 p-4 border-2 border-black bg-white">
              <Building className="shrink-0 mt-1" />
              <div>
                <h4 className="font-bold uppercase text-lg">Fondazione Ennio Doris</h4>
                <p>Borse per studenti meritevoli (anche triennale/magistrale) con ISEE basso.</p>
              </div>
            </div>
            <div className="flex items-start gap-4 p-4 border-2 border-black bg-white">
              <Building className="shrink-0 mt-1" />
              <div>
                <h4 className="font-bold uppercase text-lg">CCUM (Collegi di Merito)</h4>
                <p>Rete di collegi che offrono vitto/alloggio a prezzi agevolati o gratis per studenti eccellenti.</p>
              </div>
            </div>
          </div>
        </GuideSection>

        <GuideSection title="Prestiti d'Onore" color="white">
          <div className="flex items-start gap-4">
            <Euro className="w-8 h-8 shrink-0 mt-1" />
            <div>
              <p className="text-lg mb-2">
                Se non vinci borse, c'è il <strong>Fondo Studio (Consap)</strong>.
              </p>
              <p className="text-lg">
                Lo Stato garantisce per te. Puoi chiedere un prestito fino a 50.000€ per pagarti gli studi, e inizi a restituirlo solo DOPO che hai finito e trovato lavoro (con interessi bassi).
              </p>
            </div>
          </div>
        </GuideSection>

        <div className="mt-12 text-center">
          <h3 className="text-2xl font-black uppercase mb-4">Cerca Borse Post-Laurea</h3>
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
