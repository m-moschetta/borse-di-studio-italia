import React, { useEffect, useState } from 'react';
import { Link } from 'react-router';
import { Navigation } from '@/components/Navigation';
import { NeobrutalistButton } from '@/components/shared/NeobrutalistButton';
import { NeobrutalistCard } from '@/components/shared/NeobrutalistCard';
import { Disclaimer } from '@/components/shared/Disclaimer';
import { ScholarshipCard } from '@/components/shared/ScholarshipCard';
import { ArrowRight, BookOpen, GraduationCap, School, Users } from 'lucide-react';
import { getApprovedScholarships, Scholarship } from '@/services/scholarships';

function parseDeadline(value?: string): number {
  if (!value) return Number.POSITIVE_INFINITY;
  const trimmed = value.trim();
  if (!trimmed) return Number.POSITIVE_INFINITY;

  const ddmmyyyy = /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/;
  const match = trimmed.match(ddmmyyyy);
  if (match) {
    const [, dd, mm, yyyy] = match;
    const timestamp = new Date(Number(yyyy), Number(mm) - 1, Number(dd)).getTime();
    return Number.isNaN(timestamp) ? Number.POSITIVE_INFINITY : timestamp;
  }

  const parsed = new Date(trimmed).getTime();
  return Number.isNaN(parsed) ? Number.POSITIVE_INFINITY : parsed;
}

export default function HomePage() {
  const [featuredScholarships, setFeaturedScholarships] = useState<Scholarship[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const result = await getApprovedScholarships();
        const now = new Date();
        now.setHours(0, 0, 0, 0);
        const today = now.getTime();

        const sortedByDeadline = [...result].sort(
          (a, b) => parseDeadline(a.deadline) - parseDeadline(b.deadline)
        );

        const upcoming = sortedByDeadline.filter(
          (item) => parseDeadline(item.deadline) >= today
        );

        // Prefer upcoming deadlines; fallback to closest known deadlines.
        setFeaturedScholarships((upcoming.length ? upcoming : sortedByDeadline).slice(0, 3));
      } catch (error) {
        console.error("Failed to fetch scholarships", error);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  return (
    <div className="min-h-screen bg-[#F5F5F5] font-sans text-black pb-20">
      <Navigation />
      
      {/* Hero Section */}
      <header className="pt-32 pb-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="border-4 border-black bg-white p-8 md:p-12 shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] text-center relative overflow-hidden">
            {/* Decorative background element */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#FFED4E] rounded-full blur-3xl opacity-50 -z-10 translate-x-1/2 -translate-y-1/2"></div>
            
            <h1 className="text-5xl md:text-7xl font-black uppercase leading-[0.9] mb-6 tracking-tighter">
              Trova la Tua <br/>
              <span className="bg-[#FFED4E] px-4 box-decoration-clone">Borsa di Studio</span>
            </h1>
            
            <p className="text-xl md:text-2xl font-medium mb-10 max-w-3xl mx-auto leading-relaxed">
              Tutte le borse di studio italiane in un unico posto. 
              <span className="font-black"> Gratis. Open Source.</span> Aggiornato dalla community.
            </p>
            
            <div className="flex flex-col md:flex-row gap-4 justify-center items-center">
              <Link to="/borse">
                <NeobrutalistButton variant="primary" className="text-xl px-8 py-6 h-auto">
                  Esplora Borse <ArrowRight className="ml-2 w-6 h-6" />
                </NeobrutalistButton>
              </Link>
              <Link to="/guida-isee">
                <NeobrutalistButton variant="secondary" className="text-xl px-8 py-6 h-auto">
                  Leggi le Guide <BookOpen className="ml-2 w-6 h-6" />
                </NeobrutalistButton>
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Disclaimer */}
      <div className="container mx-auto max-w-6xl px-4 mb-20">
        <Disclaimer />
      </div>

      {/* Education Levels */}
      <section className="container mx-auto max-w-6xl px-4 mb-20">
        <div className="flex items-center gap-4 mb-8">
          <div className="bg-black text-white p-2">
            <School size={24} />
          </div>
          <h2 className="text-4xl font-black uppercase">Scegli il Tuo Percorso</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Link to="/guida-superiori" className="group">
            <NeobrutalistCard className="h-full bg-[#00F5FF] group-hover:bg-[#FFED4E] transition-colors">
              <School className="w-12 h-12 mb-4 stroke-[2.5px]" />
              <h3 className="text-2xl font-black uppercase mb-2">Superiori</h3>
              <p className="font-bold border-t-2 border-black pt-2">Guida completa per studenti delle scuole secondarie</p>
            </NeobrutalistCard>
          </Link>
          
          <Link to="/guida-universita" className="group">
            <NeobrutalistCard className="h-full bg-white group-hover:bg-[#FFED4E] transition-colors">
              <GraduationCap className="w-12 h-12 mb-4 stroke-[2.5px]" />
              <h3 className="text-2xl font-black uppercase mb-2">Università</h3>
              <p className="font-bold border-t-2 border-black pt-2">Borse DSU, No Tax Area e benefici per universitari</p>
            </NeobrutalistCard>
          </Link>
          
          <Link to="/guida-dottorato" className="group">
            <NeobrutalistCard className="h-full bg-[#FF006E] text-white group-hover:bg-[#FFED4E] group-hover:text-black transition-colors">
              <Users className="w-12 h-12 mb-4 stroke-[2.5px]" />
              <h3 className="text-2xl font-black uppercase mb-2">Master & PhD</h3>
              <p className="font-bold border-t-2 border-white group-hover:border-black pt-2">Opportunità per dottorato e alta formazione</p>
            </NeobrutalistCard>
          </Link>
          
          <Link to="/guida-isee" className="group">
            <NeobrutalistCard className="h-full bg-white group-hover:bg-[#FFED4E] transition-colors">
              <BookOpen className="w-12 h-12 mb-4 stroke-[2.5px]" />
              <h3 className="text-2xl font-black uppercase mb-2">Guida ISEE</h3>
              <p className="font-bold border-t-2 border-black pt-2">Tutto quello che devi sapere sull'ISEE Universitario</p>
            </NeobrutalistCard>
          </Link>
        </div>
      </section>

      {/* Featured Scholarships */}
      <section className="container mx-auto max-w-6xl px-4 mb-20">
        <div className="flex justify-between items-end mb-8">
          <div className="flex items-center gap-4">
            <div className="bg-[#FFED4E] border-2 border-black p-2">
              <School size={24} />
            </div>
            <h2 className="text-4xl font-black uppercase">Borse in Scadenza</h2>
          </div>
          <Link to="/borse" className="hidden md:block">
            <NeobrutalistButton variant="secondary">Vedi Tutte <ArrowRight className="ml-2 w-4 h-4" /></NeobrutalistButton>
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
             {[1, 2, 3].map(i => (
               <div key={i} className="h-64 bg-gray-200 animate-pulse border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,0.2)]"></div>
             ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredScholarships.map(scholarship => (
              <ScholarshipCard key={scholarship.id} scholarship={scholarship} />
            ))}
          </div>
        )}
        
        <div className="mt-8 md:hidden text-center">
          <Link to="/borse">
            <NeobrutalistButton variant="secondary" className="w-full">Vedi Tutte le Borse</NeobrutalistButton>
          </Link>
        </div>
      </section>

      {/* Community Section */}
      <section className="container mx-auto max-w-6xl px-4">
        <div className="bg-black text-white border-4 border-black p-8 md:p-12 shadow-[12px_12px_0px_0px_#FFED4E]">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="max-w-2xl">
              <h2 className="text-3xl md:text-5xl font-black uppercase mb-4 text-[#FFED4E]">Progetto Open Source</h2>
              <p className="text-lg md:text-xl font-medium opacity-90">
                borsedistudio.org è gratuito e open source. Crediamo che l'istruzione debba essere accessibile a tutti. 
                Contribuisci segnalando nuove borse di studio o migliorando il codice!
              </p>
            </div>
            <div className="shrink-0">
              <Link to="/segnala">
                <NeobrutalistButton variant="primary" className="text-xl px-8 py-6 h-auto border-white text-black hover:border-[#FFED4E]">
                  Segnala una Borsa
                </NeobrutalistButton>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-20 border-t-4 border-black bg-white pt-12 pb-8 px-4">
        <div className="container mx-auto max-w-6xl text-center">
          <Link to="/" className="text-3xl font-black uppercase tracking-tighter block mb-6">
            borsedistudio.org
          </Link>
          <div className="flex flex-wrap justify-center gap-6 mb-8 font-bold text-lg">
            <Link to="/borse" className="hover:underline decoration-4 decoration-[#FFED4E] underline-offset-4">Borse</Link>
            <Link to="/guida-isee" className="hover:underline decoration-4 decoration-[#FFED4E] underline-offset-4">Guide</Link>
            <Link to="/segnala" className="hover:underline decoration-4 decoration-[#FFED4E] underline-offset-4">Segnala</Link>
            <Link to="/about" className="hover:underline decoration-4 decoration-[#FFED4E] underline-offset-4">Chi Siamo</Link>
          </div>
          <p className="text-gray-500 font-medium">
            &copy; {new Date().getFullYear()} borsedistudio.org. Open Source Project.
          </p>
        </div>
      </footer>
    </div>
  );
}
