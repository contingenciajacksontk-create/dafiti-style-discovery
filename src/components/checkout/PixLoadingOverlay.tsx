import { useEffect, useState } from 'react';
import crocaLogo from '@/assets/croca-logo.png';

interface PixLoadingOverlayProps {
  isVisible: boolean;
}

export function PixLoadingOverlay({ isVisible }: PixLoadingOverlayProps) {
  const [phase, setPhase] = useState<'idle' | 'in' | 'hold'>('idle');

  useEffect(() => {
    if (!isVisible) {
      setPhase('idle');
      return;
    }
    setPhase('in');
    const holdTimer = setTimeout(() => setPhase('hold'), 300);
    return () => clearTimeout(holdTimer);
  }, [isVisible]);

  if (!isVisible && phase === 'idle') return null;

  return (
    <>
      <style>{`
        @keyframes plo-slide-in {
          from { transform: translateY(100%); }
          to   { transform: translateY(0%); }
        }
        @keyframes plo-logo-pop {
          0%   { opacity: 0; transform: scale(0.85); }
          60%  { opacity: 1; transform: scale(1.04); }
          100% { opacity: 1; transform: scale(1); }
        }
        @keyframes plo-tiktok-spin {
          0%   { stroke-dashoffset: 220; }
          50%  { stroke-dashoffset: 55; }
          100% { stroke-dashoffset: 220; }
        }
        @keyframes plo-tiktok-rotate {
          from { transform: rotate(0deg); }
          to   { transform: rotate(360deg); }
        }

        .plo-overlay {
          animation: plo-slide-in 0.32s cubic-bezier(0.76, 0, 0.24, 1) forwards;
        }
        .plo-logo {
          animation: plo-logo-pop 0.3s ease-out forwards;
        }
        .plo-spinner {
          transform-origin: center;
          animation: plo-tiktok-rotate 1.2s linear infinite;
        }
        .plo-arc {
          stroke-dasharray: 220;
          stroke-dashoffset: 220;
          animation: plo-tiktok-spin 1.2s ease-in-out infinite;
        }
      `}</style>

      <div className="plo-overlay fixed inset-0 z-[99999] bg-white flex flex-col items-center justify-center gap-8">
        {phase === 'hold' && (
          <>
            <img
              src={crocaLogo}
              alt="Crocá"
              className="plo-logo w-32 h-auto"
            />

            <svg
              className="plo-spinner"
              width="44"
              height="44"
              viewBox="0 0 44 44"
              fill="none"
            >
              <circle cx="22" cy="22" r="18" stroke="#e5e7eb" strokeWidth="3.5" />
              <circle
                className="plo-arc"
                cx="22"
                cy="22"
                r="18"
                stroke="#111827"
                strokeWidth="3.5"
                strokeLinecap="round"
                transform="rotate(-90 22 22)"
              />
            </svg>

            <p className="text-sm text-muted-foreground font-medium tracking-wide animate-pulse">
              Gerando seu código PIX...
            </p>
          </>
        )}
      </div>
    </>
  );
}
