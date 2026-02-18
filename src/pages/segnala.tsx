import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useNavigate } from 'react-router';
import { Navigation } from '@/components/Navigation';
import { NeobrutalistCard } from '@/components/shared/NeobrutalistCard';
import { NeobrutalistButton } from '@/components/shared/NeobrutalistButton';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { CheckCircle } from 'lucide-react';
import { createScholarship } from '@/services/scholarships';

const formSchema = z.object({
  title: z.string().min(5, "Il titolo deve essere di almeno 5 caratteri"),
  organization: z.string().min(2, "L'organizzazione è richiesta"),
  description: z.string().min(20, "Inserisci una descrizione di almeno 20 caratteri"),
  educationLevel: z.string().min(1, "Seleziona un livello di istruzione"),
  region: z.string().min(1, "Seleziona una regione"),
  requirements: z.string().min(10, "Inserisci i requisiti principali"),
  amount: z.string().optional(),
  deadline: z.string().optional(),
  iseeThreshold: z.string().optional(),
  meritRequirement: z.string().optional(),
  applicationUrl: z.string().url("Inserisci un URL valido").optional().or(z.literal('')),
  submitterEmail: z.string().email("Email non valida").optional().or(z.literal('')),
  notes: z.string().optional(),
});

export default function SegnalaPage() {
  const navigate = useNavigate();
  const [isSuccess, setIsSuccess] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: "",
      organization: "",
      description: "",
      educationLevel: "",
      region: "",
      requirements: "",
      amount: "",
      deadline: "",
      iseeThreshold: "",
      meritRequirement: "",
      applicationUrl: "",
      submitterEmail: "",
      notes: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsSubmitting(true);
    setError(null);
    try {
      await createScholarship(values);
      setIsSuccess(true);
      window.scrollTo(0, 0);
    } catch (err) {
      console.error("Submission failed", err);
      setError("Errore durante l'invio. Riprova più tardi.");
    } finally {
      setIsSubmitting(false);
    }
  }

  if (isSuccess) {
    return (
      <div className="min-h-screen bg-[#F5F5F5] font-sans text-black pb-20">
        <Navigation />
        <main className="pt-32 px-4 container mx-auto max-w-2xl text-center">
          <NeobrutalistCard className="bg-[#FFED4E] py-16">
            <CheckCircle className="w-24 h-24 mx-auto mb-6" />
            <h1 className="text-4xl md:text-5xl font-black uppercase mb-6">Grazie!</h1>
            <p className="text-xl font-medium mb-8">
              La tua segnalazione è stata inviata con successo. La esamineremo al più presto per aggiungerla al database.
            </p>
            <div className="flex flex-col md:flex-row gap-4 justify-center">
              <NeobrutalistButton onClick={() => navigate('/borse')} variant="secondary">
                Vedi le Borse
              </NeobrutalistButton>
              <NeobrutalistButton onClick={() => window.location.reload()} variant="primary" className="bg-white hover:bg-white border-black">
                Segnalane un'altra
              </NeobrutalistButton>
            </div>
          </NeobrutalistCard>
        </main>
      </div>
    );
  }

  const regions = [
    "Abruzzo", "Basilicata", "Calabria", "Campania", "Emilia-Romagna", 
    "Friuli-Venezia Giulia", "Lazio", "Liguria", "Lombardia", "Marche", 
    "Molise", "Piemonte", "Puglia", "Sardegna", "Sicilia", "Toscana", 
    "Trentino-Alto Adige", "Umbria", "Valle d'Aosta", "Veneto", "Nazionale"
  ];

  const levels = [
    { value: "elementary", label: "Elementari" },
    { value: "middle_school", label: "Medie" },
    { value: "high_school", label: "Superiori" },
    { value: "university", label: "Università" },
    { value: "graduate", label: "Master/PhD" },
    { value: "professional", label: "Professionali" },
  ];

  return (
    <div className="min-h-screen bg-[#F5F5F5] font-sans text-black pb-20">
      <Navigation />
      
      <main className="pt-32 px-4 container mx-auto max-w-4xl">
        <div className="mb-10 text-center">
          <h1 className="text-4xl md:text-6xl font-black uppercase mb-4">Segnala una Borsa</h1>
          <p className="text-xl font-medium max-w-2xl mx-auto">
            Hai trovato una borsa di studio che manca? Aiuta la community compilando il form qui sotto.
          </p>
        </div>

        {error && (
          <NeobrutalistCard className="bg-red-100 border-red-500 mb-6">
            <p className="text-red-700 font-bold">{error}</p>
          </NeobrutalistCard>
        )}

        <NeobrutalistCard className="bg-white">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              
              {/* Required Section */}
              <div className="space-y-6">
                <div className="bg-black text-white p-2 font-bold uppercase inline-block text-lg transform -rotate-1">
                  Info Essenziali
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name="title"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="font-bold text-base uppercase">Titolo Borsa *</FormLabel>
                        <FormControl>
                          <Input className="border-2 border-black rounded-none h-12 text-lg focus:border-4 focus:border-[#FFED4E] focus-visible:ring-0" placeholder="Es. Borsa di Studio Merito 2025" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="organization"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="font-bold text-base uppercase">Ente Erogatore *</FormLabel>
                        <FormControl>
                          <Input className="border-2 border-black rounded-none h-12 text-lg focus:border-4 focus:border-[#FFED4E] focus-visible:ring-0" placeholder="Es. Regione Lombardia, INPS..." {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name="educationLevel"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="font-bold text-base uppercase">Livello *</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger className="border-2 border-black rounded-none h-12 text-lg focus:ring-0">
                              <SelectValue placeholder="Seleziona..." />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent className="border-2 border-black rounded-none">
                            {levels.map(l => <SelectItem key={l.value} value={l.value}>{l.label}</SelectItem>)}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="region"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="font-bold text-base uppercase">Regione *</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger className="border-2 border-black rounded-none h-12 text-lg focus:ring-0">
                              <SelectValue placeholder="Seleziona..." />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent className="border-2 border-black rounded-none h-[300px]">
                            {regions.map(r => <SelectItem key={r} value={r}>{r}</SelectItem>)}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="description"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="font-bold text-base uppercase">Descrizione *</FormLabel>
                      <FormControl>
                        <Textarea className="border-2 border-black rounded-none min-h-[120px] text-lg focus:border-4 focus:border-[#FFED4E] focus-visible:ring-0" placeholder="Breve descrizione della borsa..." {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="requirements"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="font-bold text-base uppercase">Requisiti *</FormLabel>
                      <FormControl>
                        <Textarea className="border-2 border-black rounded-none min-h-[100px] text-lg focus:border-4 focus:border-[#FFED4E] focus-visible:ring-0" placeholder="Elenco dei requisiti principali..." {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              {/* Optional Section */}
              <div className="space-y-6 pt-6 border-t-4 border-black border-dashed">
                <div className="bg-white border-2 border-black px-2 font-bold uppercase inline-block text-lg transform rotate-1">
                  Dettagli (Opzionale)
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name="amount"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="font-bold text-sm uppercase">Importo</FormLabel>
                        <FormControl>
                          <Input className="border-2 border-black rounded-none focus:border-4 focus:border-[#FFED4E] focus-visible:ring-0" placeholder="Es. 500€, Copertura totale..." {...field} />
                        </FormControl>
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="deadline"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="font-bold text-sm uppercase">Scadenza</FormLabel>
                        <FormControl>
                          <Input className="border-2 border-black rounded-none focus:border-4 focus:border-[#FFED4E] focus-visible:ring-0" placeholder="Es. 31/10/2025" {...field} />
                        </FormControl>
                      </FormItem>
                    )}
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name="iseeThreshold"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="font-bold text-sm uppercase">Soglia ISEE</FormLabel>
                        <FormControl>
                          <Input className="border-2 border-black rounded-none focus:border-4 focus:border-[#FFED4E] focus-visible:ring-0" placeholder="Es. 23.000€" {...field} />
                        </FormControl>
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="applicationUrl"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="font-bold text-sm uppercase">Link Bando</FormLabel>
                        <FormControl>
                          <Input className="border-2 border-black rounded-none focus:border-4 focus:border-[#FFED4E] focus-visible:ring-0" placeholder="https://..." {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="notes"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="font-bold text-sm uppercase">Note Aggiuntive</FormLabel>
                      <FormControl>
                        <Textarea className="border-2 border-black rounded-none min-h-[80px] focus:border-4 focus:border-[#FFED4E] focus-visible:ring-0" placeholder="Altre info utili..." {...field} />
                      </FormControl>
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="submitterEmail"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="font-bold text-sm uppercase">La tua Email (non pubblicata)</FormLabel>
                      <FormControl>
                        <Input className="border-2 border-black rounded-none focus:border-4 focus:border-[#FFED4E] focus-visible:ring-0" placeholder="Per eventuali contatti..." {...field} />
                      </FormControl>
                      <FormDescription>Usata solo se dobbiamo chiederti chiarimenti.</FormDescription>
                    </FormItem>
                  )}
                />
              </div>

              <div className="pt-6">
                <NeobrutalistButton 
                  type="submit" 
                  variant="primary" 
                  className="w-full text-xl py-6 h-auto"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? 'Invio in corso...' : 'Invia Segnalazione'}
                </NeobrutalistButton>
              </div>
            </form>
          </Form>
        </NeobrutalistCard>
      </main>
    </div>
  );
}
