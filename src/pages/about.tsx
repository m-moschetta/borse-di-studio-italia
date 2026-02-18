import React from 'react';
import { Navigation } from '@/components/Navigation';
import { NeobrutalistButton } from '@/components/shared/NeobrutalistButton';
import { NeobrutalistCard } from '@/components/shared/NeobrutalistCard';
import { Github, Heart, Mail } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#F5F5F5] font-sans text-black pb-20">
      <Navigation />
      
      <main className="pt-32 px-4 container mx-auto max-w-4xl">
        <h1 className="text-5xl md:text-7xl font-black uppercase mb-10 leading-[0.9]">
          Chi <span className="bg-[#FFED4E] px-4 box-decoration-clone">Siamo</span>
        </h1>

        <div className="space-y-8 text-lg font-medium">
          <section>
            <h2 className="text-3xl font-black uppercase mb-4">La Missione</h2>
            <p className="mb-4">
              Trovare una borsa di studio in Italia è un incubo burocratico. Siti istituzionali anni '90, bandi nascosti in PDF illeggibili, scadenze che cambiano ogni anno.
            </p>
            <p className="mb-4">
              <strong>borsedistudio.org</strong> nasce per risolvere questo problema. Vogliamo centralizzare tutte le opportunità in un'unica piattaforma moderna, gratuita e facile da usare.
            </p>
          </section>

          <section>
            <h2 className="text-3xl font-black uppercase mb-4">Open Source</h2>
            <p className="mb-4">
              Questo progetto è <strong>100% Open Source</strong>. Non c'è nessuna azienda dietro, nessun paywall, nessuna pubblicità invasiva.
            </p>
            <p className="mb-4">
              Il codice è pubblico su GitHub. Chiunque può contribuire: sviluppatori (migliorando il sito), studenti (segnalando borse), avvocati (correggendo le guide).
            </p>
            
            <a href="https://github.com" target="_blank" rel="noreferrer" className="inline-block mt-2">
              <NeobrutalistButton className="flex items-center gap-2">
                <Github /> Contribuisci su GitHub
              </NeobrutalistButton>
            </a>
          </section>

          <section>
            <h2 className="text-3xl font-black uppercase mb-4">Disclaimer</h2>
            <NeobrutalistCard className="bg-white">
              <p className="mb-4">
                Noi facciamo il possibile per tenere i dati aggiornati, ma siamo volontari.
              </p>
              <p className="font-bold">
                L'unica fonte di verità legale è SEMPRE il bando ufficiale dell'ente erogatore.
              </p>
              <p>
                Prima di fare affidamento su una scadenza o un importo, clicca sul link "Vai al Sito Ufficiale" e controlla di persona. Non ci assumiamo responsabilità per errori o omissioni.
              </p>
            </NeobrutalistCard>
          </section>

          <section>
            <h2 className="text-3xl font-black uppercase mb-4">Contatti</h2>
            <div className="flex flex-col md:flex-row gap-4">
              <a href="mailto:info@borsedistudio.org">
                <NeobrutalistButton variant="secondary" className="flex items-center gap-2">
                  <Mail /> Scrivici una Email
                </NeobrutalistButton>
              </a>
            </div>
          </section>

          <section className="pt-10 border-t-4 border-black mt-10 text-center">
             <p className="flex items-center justify-center gap-2 text-xl font-bold">
               Fatto con <Heart className="fill-black" /> dagli studenti per gli studenti.
             </p>
          </section>
        </div>
      </main>
    </div>
  );
}
