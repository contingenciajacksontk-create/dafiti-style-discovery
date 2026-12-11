import { useState } from 'react';
import { X } from 'lucide-react';
import crocaLogoWhite from '@/assets/croca-logo-white.png';

export function AppTopBar() {
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  return (
    <div className="w-full bg-[#F5F5F5] border-b border-[#E0E0E0] px-3 py-2 flex items-center gap-3">
      <button
        onClick={() => setVisible(false)}
        className="text-[#9E9E9E] hover:text-[#616161] transition-colors shrink-0"
        aria-label="Fechar"
      >
        <X className="w-4 h-4" />
      </button>

      <div className="w-10 h-10 rounded-lg bg-[#1a1a2e] flex items-center justify-center shrink-0 overflow-hidden">
        <img src={crocaLogoWhite} alt="Crocá" className="w-8 h-8 object-contain" />
      </div>

      <p className="text-xs text-[#424242] flex-1 leading-tight">
        Baixe o App e ganhe descontos exclusivos
      </p>

      <a
        href="https://app.dfrfrr.com"
        target="_blank"
        rel="noopener noreferrer"
        className="shrink-0 bg-[#4CAF50] hover:bg-[#43A047] text-white text-xs font-semibold px-4 py-2 rounded-full transition-colors whitespace-nowrap"
      >
        Ver no app
      </a>
    </div>
  );
}