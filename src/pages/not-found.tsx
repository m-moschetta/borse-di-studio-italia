import { Link } from "react-router";
import { ArrowLeft, AlertOctagon } from "lucide-react";
import { NeobrutalistButton } from "@/components/shared/NeobrutalistButton";

export default function NotFound() {
  return (
    <div className="h-screen w-full flex flex-col items-center justify-center bg-[#FFED4E] p-4 text-center">
      <div className="bg-white border-4 border-black p-8 md:p-12 shadow-[12px_12px_0px_0px_black] max-w-lg">
        <AlertOctagon size={80} className="mx-auto mb-6 stroke-[3px]" />
        
        <h1 className="text-8xl font-black mb-2">404</h1>
        <h2 className="text-3xl font-black uppercase mb-6">Pagina Non Trovata</h2>
        
        <p className="text-xl font-medium mb-8">
          Ops! Sembra che questa pagina non esista o sia stata spostata.
        </p>
        
        <Link to="/">
          <NeobrutalistButton className="w-full justify-center text-xl py-6 h-auto">
            <ArrowLeft className="mr-2" /> Torna alla Home
          </NeobrutalistButton>
        </Link>
      </div>
    </div>
  );
}
