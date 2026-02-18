import React from 'react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { NeobrutalistButton } from "./NeobrutalistButton";
import { Search } from 'lucide-react';
import { ScholarshipFilters } from '@/services/scholarships';

interface FilterBarProps {
  onSearch: (filters: ScholarshipFilters) => void;
  isLoading?: boolean;
}

export function FilterBar({ onSearch, isLoading }: FilterBarProps) {
  const [searchTerm, setSearchTerm] = React.useState('');
  const [level, setLevel] = React.useState('all');
  const [region, setRegion] = React.useState('all');

  const handleSearch = () => {
    onSearch({
      searchTerm: searchTerm || undefined,
      educationLevel: level === 'all' ? undefined : level,
      region: region === 'all' ? undefined : region
    });
  };

  const regions = [
    "Abruzzo", "Basilicata", "Calabria", "Campania", "Emilia-Romagna", 
    "Friuli-Venezia Giulia", "Lazio", "Liguria", "Lombardia", "Marche", 
    "Molise", "Piemonte", "Puglia", "Sardegna", "Sicilia", "Toscana", 
    "Trentino-Alto Adige", "Umbria", "Valle d'Aosta", "Veneto", "Nazionale"
  ];

  return (
    <div className="bg-white border-4 border-black p-4 md:p-6 mb-8 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
        {/* Search Input */}
        <div className="md:col-span-5">
          <label className="font-bold text-sm uppercase mb-1 block">Cerca</label>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
            <Input 
              placeholder="Titolo, ente, parole chiave..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  handleSearch();
                }
              }}
              className="pl-10 h-12 border-2 border-black rounded-none focus-visible:ring-0 focus-visible:ring-offset-0 focus:border-[#FFED4E] focus:border-4 font-medium text-lg"
            />
          </div>
        </div>

        {/* Level Select */}
        <div className="md:col-span-3">
          <label className="font-bold text-sm uppercase mb-1 block">Livello</label>
          <Select value={level} onValueChange={setLevel}>
            <SelectTrigger className="h-12 border-2 border-black rounded-none font-medium focus:ring-0">
              <SelectValue placeholder="Tutti i livelli" />
            </SelectTrigger>
            <SelectContent className="border-2 border-black rounded-none">
              <SelectItem value="all">Tutti i livelli</SelectItem>
              <SelectItem value="high_school">Superiori</SelectItem>
              <SelectItem value="university">Università</SelectItem>
              <SelectItem value="graduate">Master/PhD</SelectItem>
              <SelectItem value="professional">Corsi Professionali</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Region Select */}
        <div className="md:col-span-2">
          <label className="font-bold text-sm uppercase mb-1 block">Regione</label>
          <Select value={region} onValueChange={setRegion}>
            <SelectTrigger className="h-12 border-2 border-black rounded-none font-medium focus:ring-0">
              <SelectValue placeholder="Tutte" />
            </SelectTrigger>
            <SelectContent className="border-2 border-black rounded-none max-h-[300px]">
              <SelectItem value="all">Tutte le regioni</SelectItem>
              {regions.map(r => (
                <SelectItem key={r} value={r}>{r}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Submit Button */}
        <div className="md:col-span-2 flex items-end">
          <NeobrutalistButton 
            onClick={handleSearch} 
            disabled={isLoading}
            className="w-full h-12"
          >
            {isLoading ? '...' : <><Search className="mr-2 w-4 h-4" /> Cerca</>}
          </NeobrutalistButton>
        </div>
      </div>
    </div>
  );
}
