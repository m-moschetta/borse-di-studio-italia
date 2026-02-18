import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Navigation } from '@/components/Navigation';
import { AdminNav } from '@/components/admin/AdminNav';
import { NeobrutalistCard } from '@/components/shared/NeobrutalistCard';
import { NeobrutalistButton } from '@/components/shared/NeobrutalistButton';
import { MessageSquareWarning, CheckCircle, XCircle } from 'lucide-react';
import {
  getScholarshipFeedback,
  ScholarshipFeedback,
  updateScholarshipFeedbackStatus,
} from '@/services/feedback';
import { toast } from 'sonner';

type FeedbackTab = 'pending' | 'all';

export default function AdminSegnalazioniPage() {
  const [feedbackItems, setFeedbackItems] = useState<ScholarshipFeedback[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [tab, setTab] = useState<FeedbackTab>('pending');

  const loadFeedback = useCallback(async () => {
    setIsLoading(true);
    try {
      const items = await getScholarshipFeedback();
      setFeedbackItems(items);
    } catch (error) {
      console.error('Error loading feedback:', error);
      toast.error('Errore nel caricamento delle segnalazioni');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadFeedback();
  }, [loadFeedback]);

  const visibleItems = useMemo(() => {
    if (tab === 'all') return feedbackItems;
    return feedbackItems.filter((item) => item.status === 'pending');
  }, [feedbackItems, tab]);

  const updateStatus = async (
    id: string,
    status: ScholarshipFeedback['status'],
    successMessage: string
  ) => {
    try {
      await updateScholarshipFeedbackStatus(id, status);
      toast.success(successMessage);
      await loadFeedback();
    } catch (error) {
      console.error('Error updating feedback status:', error);
      toast.error('Errore nell’aggiornamento della segnalazione');
    }
  };

  return (
    <div className="min-h-screen bg-[#F0F0F0]">
      <Navigation />

      <main className="container mx-auto px-4 py-8">
        <div className="flex items-center gap-3 mb-8">
          <MessageSquareWarning className="w-8 h-8 md:w-10 md:h-10 border-2 border-black rounded-full p-1 bg-white" />
          <h1 className="text-3xl md:text-5xl font-black uppercase tracking-tighter">
            Segnalazioni Utenti
          </h1>
          <span className="bg-black text-white px-3 py-1 font-bold text-sm transform -rotate-2">
            ADMIN
          </span>
        </div>

        <AdminNav />

        <div className="mb-6 flex gap-3">
          <NeobrutalistButton
            variant="secondary"
            className={tab === 'pending' ? 'bg-[#FFED4E] hover:bg-[#FFED4E]' : ''}
            onClick={() => setTab('pending')}
          >
            Solo pending
          </NeobrutalistButton>
          <NeobrutalistButton
            variant="secondary"
            className={tab === 'all' ? 'bg-[#FFED4E] hover:bg-[#FFED4E]' : ''}
            onClick={() => setTab('all')}
          >
            Tutte
          </NeobrutalistButton>
        </div>

        {isLoading ? (
          <div className="grid gap-6">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-56 bg-gray-200 animate-pulse border-4 border-gray-300" />
            ))}
          </div>
        ) : visibleItems.length === 0 ? (
          <NeobrutalistCard className="bg-white text-center py-16">
            <h2 className="text-3xl font-black mb-2">Nessuna segnalazione</h2>
            <p className="text-lg text-gray-600 font-bold">
              Non ci sono segnalazioni per il filtro selezionato.
            </p>
          </NeobrutalistCard>
        ) : (
          <div className="grid gap-6">
            {visibleItems.map((item) => (
              <NeobrutalistCard key={item.id} className="bg-white">
                <div className="flex flex-col md:flex-row gap-6">
                  <div className="flex-1 space-y-3">
                    <div className="flex flex-wrap gap-2">
                      <span className="px-3 py-1 bg-[#FFED4E] border-2 border-black font-bold text-sm">
                        {item.type === 'error' ? 'Errore' : 'Suggerimento'}
                      </span>
                      <span className="px-3 py-1 bg-white border-2 border-black font-bold text-sm">
                        Stato: {item.status}
                      </span>
                      <span className="px-3 py-1 bg-white border-2 border-black font-bold text-sm text-gray-500">
                        {item.createdAt ? new Date(item.createdAt.toMillis()).toLocaleString() : 'Data non disponibile'}
                      </span>
                    </div>

                    <h2 className="text-2xl font-black leading-tight">
                      {item.scholarshipTitle || 'Segnalazione generale'}
                    </h2>

                    <p className="font-bold text-gray-700">Da: {item.reporterEmail}</p>

                    <div>
                      <h3 className="font-black uppercase mb-1">Dettaglio</h3>
                      <p className="whitespace-pre-wrap">{item.message}</p>
                    </div>

                    {item.proposedChange && (
                      <div>
                        <h3 className="font-black uppercase mb-1">Proposta modifica</h3>
                        <p className="whitespace-pre-wrap">{item.proposedChange}</p>
                      </div>
                    )}
                  </div>

                  <div className="min-w-[220px] flex md:flex-col gap-3">
                    <NeobrutalistButton
                      onClick={() => updateStatus(item.id, 'resolved', 'Segnalazione segnata come risolta')}
                      className="flex-1 bg-[#4ADE80] hover:bg-[#4ADE80] text-black"
                    >
                      <CheckCircle className="w-5 h-5 mr-2" />
                      Risolta
                    </NeobrutalistButton>
                    <NeobrutalistButton
                      onClick={() => updateStatus(item.id, 'rejected', 'Segnalazione archiviata')}
                      className="flex-1 bg-[#F87171] hover:bg-[#F87171] text-black"
                    >
                      <XCircle className="w-5 h-5 mr-2" />
                      Archivia
                    </NeobrutalistButton>
                  </div>
                </div>
              </NeobrutalistCard>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
