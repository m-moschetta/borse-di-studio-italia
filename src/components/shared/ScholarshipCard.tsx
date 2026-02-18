import React, { useState } from 'react';
import { Link } from 'react-router';
import { NeobrutalistCard } from './NeobrutalistCard';
import { NeobrutalistButton } from './NeobrutalistButton';
import { Calendar, Euro, MapPin, GraduationCap, AlertCircle, ExternalLink, ChevronDown, ChevronUp } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

export interface Scholarship {
  id?: string;
  _id?: string;
  title: string;
  organization: string;
  description: string;
  educationLevel: string;
  amount?: string;
  deadline?: string;
  region: string;
  formattedAmount?: string;
  formattedDeadline?: string;
  isDeadlineSoon?: boolean;
  applicationUrl?: string;
  requirements?: string;
  iseeThreshold?: string;
  meritRequirement?: string;
  notes?: string;
}

interface ScholarshipCardProps {
  scholarship: Scholarship;
}

export function ScholarshipCard({ scholarship }: ScholarshipCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  const levelColors: Record<string, string> = {
    high_school: 'bg-[#FFED4E] text-black border-2 border-black',
    university: 'bg-[#00F5FF] text-black border-2 border-black',
    graduate: 'bg-[#FF006E] text-white border-2 border-black',
    other: 'bg-gray-200 text-black border-2 border-black',
  };

  const levelLabels: Record<string, string> = {
    elementary: 'Elementari',
    middle_school: 'Medie',
    high_school: 'Superiori',
    university: 'Università',
    graduate: 'Master/PhD',
    professional: 'Professionali',
  };

  const badgeColor = levelColors[scholarship.educationLevel] || levelColors.other;
  const levelLabel = levelLabels[scholarship.educationLevel] || scholarship.educationLevel;

  return (
    <NeobrutalistCard className="flex flex-col h-full transition-all hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[10px_10px_0px_0px_rgba(0,0,0,1)]">
      {/* Header */}
      <div className="mb-4">
        <div className="flex justify-between items-start gap-2 mb-2">
          <Badge className={cn("text-xs font-bold rounded-none px-2 py-1 pointer-events-none", badgeColor)}>
            {levelLabel}
          </Badge>
          {scholarship.isDeadlineSoon && (
            <Badge className="bg-black text-white border-2 border-black rounded-none animate-pulse">
              Scade Presto!
            </Badge>
          )}
        </div>
        <h3 className="text-xl md:text-2xl font-black leading-tight mb-1">{scholarship.title}</h3>
        <p className="font-bold text-gray-600 uppercase tracking-wide text-sm">{scholarship.organization}</p>
      </div>

      {/* Key Info Grid */}
      <div className="grid grid-cols-2 gap-3 mb-4 text-sm font-medium">
        <div className="flex items-center gap-2">
          <Euro className="w-5 h-5 stroke-[2.5px]" />
          <span>{scholarship.formattedAmount || scholarship.amount || 'N/A'}</span>
        </div>
        <div className="flex items-center gap-2">
          <Calendar className={cn("w-5 h-5 stroke-[2.5px]", scholarship.isDeadlineSoon ? "text-[#FF006E]" : "")} />
          <span className={scholarship.isDeadlineSoon ? "text-[#FF006E] font-bold" : ""}>
            {scholarship.formattedDeadline || scholarship.deadline || 'Aperta'}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <MapPin className="w-5 h-5 stroke-[2.5px]" />
          <span className="truncate">{scholarship.region === 'Nazionale' ? '🇮🇹 Nazionale' : scholarship.region}</span>
        </div>
        <div className="flex items-center gap-2">
          <GraduationCap className="w-5 h-5 stroke-[2.5px]" />
          <span className="truncate">{levelLabel}</span>
        </div>
      </div>

      {/* Description Snippet */}
      <p className="mb-6 text-gray-800 line-clamp-3 leading-relaxed border-t-2 border-dashed border-gray-300 pt-3">
        {scholarship.description}
      </p>

      {/* Expanded Details */}
      {isExpanded && (
        <div className="mt-2 mb-6 space-y-4 border-t-2 border-black pt-4 animate-in fade-in slide-in-from-top-2 duration-200">
          <div>
            <h4 className="font-bold uppercase mb-1 flex items-center gap-2">
              <AlertCircle size={16} /> Requisiti
            </h4>
            <p className="text-sm bg-[#F5F5F5] p-3 border-2 border-black">{scholarship.requirements}</p>
          </div>
          
          {scholarship.iseeThreshold && (
            <div>
              <h4 className="font-bold uppercase mb-1">Soglia ISEE</h4>
              <p className="text-sm">{scholarship.iseeThreshold}</p>
            </div>
          )}
          
          {scholarship.meritRequirement && (
            <div>
              <h4 className="font-bold uppercase mb-1">Requisiti di Merito</h4>
              <p className="text-sm">{scholarship.meritRequirement}</p>
            </div>
          )}

          {scholarship.notes && (
            <div>
              <h4 className="font-bold uppercase mb-1">Note</h4>
              <p className="text-sm italic">{scholarship.notes}</p>
            </div>
          )}
        </div>
      )}

      {/* Actions */}
      <div className="mt-auto flex flex-col gap-2">
        <NeobrutalistButton 
          variant="secondary" 
          onClick={() => setIsExpanded(!isExpanded)}
          className="w-full flex items-center justify-center gap-2"
        >
          {isExpanded ? (
            <>Meno Info <ChevronUp size={20} /></>
          ) : (
            <>Maggiori Info <ChevronDown size={20} /></>
          )}
        </NeobrutalistButton>
        
        {isExpanded && scholarship.applicationUrl && (
          <a href={scholarship.applicationUrl} target="_blank" rel="noopener noreferrer" className="block w-full">
            <NeobrutalistButton variant="primary" className="w-full flex items-center justify-center gap-2">
              Vai al Sito Ufficiale <ExternalLink size={20} />
            </NeobrutalistButton>
          </a>
        )}

        {isExpanded && scholarship.id && (
          <Link
            to={`/feedback?scholarshipId=${encodeURIComponent(scholarship.id)}&title=${encodeURIComponent(scholarship.title)}`}
            className="block w-full"
          >
            <NeobrutalistButton variant="secondary" className="w-full">
              Segnala errore / suggerisci modifica
            </NeobrutalistButton>
          </Link>
        )}
      </div>
    </NeobrutalistCard>
  );
}
