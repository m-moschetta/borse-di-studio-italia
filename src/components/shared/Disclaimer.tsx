import React from 'react';
import { AlertTriangle } from 'lucide-react';
import { cn } from '@/lib/utils';

export function Disclaimer({ className }: { className?: string }) {
  return (
    <div className={cn("bg-[#FFED4E] border-4 border-black p-4 md:p-6 flex items-start gap-4 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]", className)}>
      <div className="bg-black text-white p-2 shrink-0">
        <AlertTriangle size={32} />
      </div>
      <div>
        <h3 className="text-xl font-black uppercase mb-1">Importante</h3>
        <p className="font-medium text-lg leading-tight">
          I contenuti di questo sito potrebbero non essere sempre aggiornati. Verifica sempre scadenze, importi e requisiti sui siti ufficiali degli enti erogatori.
        </p>
      </div>
    </div>
  );
}
