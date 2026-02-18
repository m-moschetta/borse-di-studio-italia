import React, { useState, useEffect, useCallback } from 'react';
import { Navigation } from '@/components/Navigation';
import { FilterBar } from '@/components/shared/FilterBar';
import { ScholarshipCard, Scholarship } from '@/components/shared/ScholarshipCard';
import { NeobrutalistCard } from '@/components/shared/NeobrutalistCard';
import { SearchX } from 'lucide-react';
import { getApprovedScholarships, filterScholarships, ScholarshipFilters } from '@/services/scholarships';

export default function BorsePage() {
  const [scholarships, setScholarships] = useState<Scholarship[]>([]);
  const [allScholarships, setAllScholarships] = useState<Scholarship[]>([]);
  const [loading, setLoading] = useState(true);

  const loadScholarships = useCallback(async () => {
    setLoading(true);
    try {
      const data = await getApprovedScholarships();
      setAllScholarships(data);
      setScholarships(data);
    } catch (error) {
      console.error("Failed to load scholarships", error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadScholarships();
  }, [loadScholarships]);

  const handleSearch = useCallback(async (filters: ScholarshipFilters) => {
    setLoading(true);
    try {
      // Client-side filtering
      const filtered = filterScholarships(allScholarships, filters);
      setScholarships(filtered);
    } catch (error) {
      console.error("Failed to filter scholarships", error);
    } finally {
      setLoading(false);
    }
  }, [allScholarships]);

  return (
    <div className="min-h-screen bg-[#F5F5F5] font-sans text-black pb-20">
      <Navigation />
      
      <main className="pt-32 px-4 container mx-auto max-w-6xl">
        <h1 className="text-5xl md:text-6xl font-black uppercase mb-8">
          <span className="bg-[#FFED4E] px-4 box-decoration-clone border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
            Tutte le Borse
          </span>
        </h1>
        
        <FilterBar onSearch={handleSearch} isLoading={loading} />

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
             {[1, 2, 3, 4, 5, 6].map(i => (
               <div key={i} className="h-80 bg-gray-200 animate-pulse border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,0.1)]"></div>
             ))}
          </div>
        ) : scholarships.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {scholarships.map(scholarship => (
              <ScholarshipCard key={scholarship.id} scholarship={scholarship} />
            ))}
          </div>
        ) : (
          <NeobrutalistCard className="bg-white text-center py-16">
            <div className="flex justify-center mb-6">
              <SearchX size={64} className="text-gray-400" />
            </div>
            <h2 className="text-3xl font-black uppercase mb-4">Nessuna Borsa Trovata</h2>
            <p className="text-xl max-w-md mx-auto text-gray-600">
              Non abbiamo trovato borse di studio con questi filtri. Prova a rimuovere qualche filtro o cerca termini più generici.
            </p>
          </NeobrutalistCard>
        )}
      </main>
    </div>
  );
}
