import React, { useEffect, useState, useCallback } from 'react';
import { Navigation } from '@/components/Navigation';
import { AdminNav } from '@/components/admin/AdminNav';
import { NeobrutalistCard } from '@/components/shared/NeobrutalistCard';
import { NeobrutalistButton } from '@/components/shared/NeobrutalistButton';
import { toast } from 'sonner';
import { 
  Shield, 
  CheckCircle, 
  XCircle, 
  Calendar, 
  MapPin, 
  GraduationCap, 
  Building2, 
  Mail, 
  ExternalLink,
  PartyPopper
} from 'lucide-react';
import { 
  getPendingScholarships, 
  approveScholarship, 
  rejectScholarship,
  Scholarship 
} from '@/services/scholarships';

interface PendingScholarship extends Scholarship {
  id: string;
}

export default function ModerazionePage() {
  const [scholarships, setScholarships] = useState<PendingScholarship[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchScholarships = useCallback(async () => {
    setIsLoading(true);
    try {
      const data = await getPendingScholarships();
      setScholarships(data as PendingScholarship[]);
    } catch (error) {
      console.error('Error fetching scholarships:', error);
      toast.error('Errore nel caricamento delle borse di studio');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchScholarships();
  }, [fetchScholarships]);

  const handleApprove = async (id: string) => {
    try {
      await approveScholarship(id);
      toast.success('Borsa di studio approvata con successo');
      fetchScholarships();
    } catch (error) {
      console.error('Error approving:', error);
      toast.error('Errore durante l\'approvazione');
    }
  };

  const handleReject = async (id: string) => {
    try {
      await rejectScholarship(id);
      toast.success('Borsa di studio respinta');
      fetchScholarships();
    } catch (error) {
      console.error('Error rejecting:', error);
      toast.error('Errore durante il rifiuto');
    }
  };

  return (
    <div className="min-h-screen bg-[#F0F0F0]">
      <Navigation />
      
      <main className="container mx-auto px-4 py-8">
        <div className="flex items-center gap-3 mb-8">
          <Shield className="w-8 h-8 md:w-10 md:h-10 border-2 border-black rounded-full p-1 bg-white" />
          <h1 className="text-3xl md:text-5xl font-black uppercase tracking-tighter">
            Moderazione Borse
          </h1>
          <span className="bg-black text-white px-3 py-1 font-bold text-sm transform -rotate-2">
            ADMIN
          </span>
        </div>

        <AdminNav />

        {isLoading ? (
            // Skeleton loading state
            <div className="grid gap-6">
                {[1, 2, 3].map((i) => (
                    <div key={i} className="h-64 bg-gray-200 animate-pulse border-4 border-gray-300" />
                ))}
            </div>
        ) : scholarships.length === 0 ? (
            // Empty state
            <div className="flex flex-col items-center justify-center py-20 text-center">
                <div className="bg-[#4ADE80] p-6 rounded-full border-4 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] mb-6">
                    <PartyPopper className="w-12 h-12 text-black" />
                </div>
                <h2 className="text-3xl font-black mb-2">Tutto pulito!</h2>
                <p className="text-xl text-gray-600 font-bold">
                    Non ci sono borse di studio in attesa di revisione.
                </p>
            </div>
        ) : (
            // List of pending scholarships
            <div className="grid gap-8">
                {scholarships.map((scholarship) => (
                    <NeobrutalistCard key={scholarship.id} className="relative">
                        <div className="flex flex-col md:flex-row gap-6">
                            <div className="flex-1 space-y-4">
                                <div>
                                    <div className="flex flex-wrap gap-2 mb-3">
                                        <span className="px-3 py-1 bg-[#FFED4E] border-2 border-black font-bold text-sm flex items-center gap-2">
                                            <GraduationCap className="w-4 h-4" />
                                            {scholarship.educationLevel}
                                        </span>
                                        <span className="px-3 py-1 bg-[#A3E635] border-2 border-black font-bold text-sm flex items-center gap-2">
                                            <MapPin className="w-4 h-4" />
                                            {scholarship.region}
                                        </span>
                                        <span className="px-3 py-1 bg-white border-2 border-black font-bold text-sm text-gray-500">
                                            Inviato il: {scholarship.createdAt ? new Date(scholarship.createdAt.toMillis()).toLocaleDateString() : 'N/A'}
                                        </span>
                                    </div>
                                    
                                    <h2 className="text-2xl md:text-3xl font-black mb-2 leading-tight">
                                        {scholarship.title}
                                    </h2>
                                    
                                    <div className="flex items-center gap-2 text-lg font-bold text-gray-700 mb-4">
                                        <Building2 className="w-5 h-5" />
                                        {scholarship.organization}
                                    </div>
                                </div>

                                <div className="grid md:grid-cols-2 gap-4 bg-gray-50 p-4 border-2 border-black">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 bg-black text-white flex items-center justify-center font-bold text-xl rounded-full">€</div>
                                        <div>
                                            <p className="text-sm font-bold text-gray-500 uppercase">Valore</p>
                                            <p className="font-bold text-lg">{scholarship.amount || 'Non specificato'}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <Calendar className="w-10 h-10" />
                                        <div>
                                            <p className="text-sm font-bold text-gray-500 uppercase">Scadenza</p>
                                            <p className="font-bold text-lg">{scholarship.deadline || 'Non specificata'}</p>
                                        </div>
                                    </div>
                                </div>

                                <div className="space-y-4">
                                    <div>
                                        <h3 className="font-black text-lg mb-2 uppercase border-b-2 border-black inline-block">Descrizione</h3>
                                        <p className="whitespace-pre-wrap">{scholarship.description}</p>
                                    </div>
                                    
                                    <div>
                                        <h3 className="font-black text-lg mb-2 uppercase border-b-2 border-black inline-block">Requisiti</h3>
                                        <p className="whitespace-pre-wrap">{scholarship.requirements}</p>
                                    </div>

                                    {scholarship.submitterEmail && (
                                        <div className="flex items-center gap-2 text-sm font-bold bg-gray-100 p-2 border-2 border-black inline-flex">
                                            <Mail className="w-4 h-4" />
                                            Inviato da: {scholarship.submitterEmail}
                                        </div>
                                    )}
                                </div>
                            </div>

                            <div className="flex md:flex-col gap-4 justify-start min-w-[200px]">
                                <NeobrutalistButton
                                    onClick={() => handleApprove(scholarship.id)}
                                    className="flex-1 bg-[#4ADE80] hover:bg-[#4ADE80] text-black w-full flex items-center justify-center gap-2 py-6 text-lg"
                                >
                                    <CheckCircle className="w-6 h-6" />
                                    Approva
                                </NeobrutalistButton>

                                <NeobrutalistButton
                                    onClick={() => handleReject(scholarship.id)}
                                    className="flex-1 bg-[#F87171] hover:bg-[#F87171] text-black w-full flex items-center justify-center gap-2 py-6 text-lg"
                                >
                                    <XCircle className="w-6 h-6" />
                                    Rifiuta
                                </NeobrutalistButton>

                                {scholarship.applicationUrl && (
                                    <a 
                                        href={scholarship.applicationUrl} 
                                        target="_blank" 
                                        rel="noopener noreferrer"
                                        className="w-full"
                                    >
                                        <NeobrutalistButton variant="secondary" className="w-full flex items-center justify-center gap-2">
                                            <ExternalLink className="w-4 h-4" />
                                            Verifica Link
                                        </NeobrutalistButton>
                                    </a>
                                )}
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
