import React, { useState } from 'react';
import { useSearchParams } from 'react-router';
import { Navigation } from '@/components/Navigation';
import { NeobrutalistCard } from '@/components/shared/NeobrutalistCard';
import { NeobrutalistButton } from '@/components/shared/NeobrutalistButton';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { AlertCircle, Bug, Loader2, Sparkles } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { createScholarshipFeedback, FeedbackType } from '@/services/feedback';
import { toast } from 'sonner';

export default function FeedbackPage() {
  const [searchParams] = useSearchParams();
  const { user } = useAuth();

  const [type, setType] = useState<FeedbackType>('error');
  const [message, setMessage] = useState('');
  const [proposedChange, setProposedChange] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const scholarshipId = searchParams.get('scholarshipId') || '';
  const scholarshipTitle = searchParams.get('title') || '';

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError(null);
    if (!user?.email) {
      setError('Devi essere autenticato per inviare una segnalazione.');
      return;
    }
    if (message.trim().length < 10) {
      setError('Inserisci almeno 10 caratteri nella descrizione.');
      return;
    }

    setIsSubmitting(true);
    try {
      await createScholarshipFeedback({
        scholarshipId: scholarshipId || undefined,
        scholarshipTitle: scholarshipTitle || undefined,
        type,
        message: message.trim(),
        proposedChange: proposedChange.trim() || undefined,
        reporterUid: user.uid,
        reporterEmail: user.email,
      });
      setMessage('');
      setProposedChange('');
      setType('error');
      toast.success('Segnalazione inviata. Grazie per il contributo!');
    } catch (submitError) {
      console.error('Feedback submit error:', submitError);
      setError('Errore durante l’invio della segnalazione.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F5F5] font-sans text-black pb-20">
      <Navigation />
      <main className="pt-32 px-4 container mx-auto max-w-3xl">
        <div className="mb-8">
          <h1 className="text-4xl md:text-5xl font-black uppercase mb-3">Segnala errore o modifica</h1>
          <p className="text-lg font-medium">
            Aiutaci a mantenere le borse aggiornate: puoi segnalare errori o proporre correzioni.
          </p>
        </div>

        <NeobrutalistCard className="bg-white">
          <form onSubmit={handleSubmit} className="space-y-6">
            {error && (
              <div className="bg-red-100 border-l-4 border-red-500 p-4 flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                <p className="text-red-700 font-bold text-sm">{error}</p>
              </div>
            )}

            <div className="space-y-2">
              <Label className="font-bold uppercase">Tipo segnalazione</Label>
              <Select value={type} onValueChange={(value: FeedbackType) => setType(value)}>
                <SelectTrigger className="border-2 border-black rounded-none h-12 text-base">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="border-2 border-black rounded-none">
                  <SelectItem value="error">
                    <span className="flex items-center gap-2"><Bug className="w-4 h-4" /> Errore</span>
                  </SelectItem>
                  <SelectItem value="suggestion">
                    <span className="flex items-center gap-2"><Sparkles className="w-4 h-4" /> Suggerimento modifica</span>
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="scholarship-title" className="font-bold uppercase">Borsa (opzionale)</Label>
              <Input
                id="scholarship-title"
                value={scholarshipTitle}
                readOnly
                placeholder="Compilato automaticamente dalla scheda borsa"
                className="border-2 border-black rounded-none h-12 text-base bg-gray-50"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="message" className="font-bold uppercase">Descrizione *</Label>
              <Textarea
                id="message"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="border-2 border-black rounded-none min-h-[120px] text-base"
                placeholder="Spiega cosa non torna o cosa dovrebbe essere aggiornato..."
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="change" className="font-bold uppercase">Proposta dettagliata (opzionale)</Label>
              <Textarea
                id="change"
                value={proposedChange}
                onChange={(e) => setProposedChange(e.target.value)}
                className="border-2 border-black rounded-none min-h-[100px] text-base"
                placeholder="Inserisci il testo corretto, nuovo link, nuova data, ecc."
              />
            </div>

            <NeobrutalistButton
              type="submit"
              variant="primary"
              className="w-full py-6 text-lg flex items-center justify-center gap-2"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Invio in corso...
                </>
              ) : (
                'Invia segnalazione'
              )}
            </NeobrutalistButton>
          </form>
        </NeobrutalistCard>
      </main>
    </div>
  );
}
