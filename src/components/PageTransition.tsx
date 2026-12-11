import { useEffect, useState } from 'react';
import { useLocation } from '@/lib/router';
import crocaLogo from '@/assets/croca-logo.png';

export function PageTransition() {
  const location = useLocation();
  const [phase, setPhase] = useState<'idle' | 'in' | 'hold' | 'out'>('idle');

  useEffect(() => {
    setPhase('in');

    // overlay fully in
    const holdTimer = setTimeout(() => setPhase('hold'), 300);

    // start exit
    const outTimer = setTimeout(() => setPhase('out'), 2700);

    // remove from DOM
    const idleTimer = setTimeout(() => setPhase('idle'), 3100);

    return () => {
      clearTimeout(holdTimer);
      clearTimeout(outTimer);
      clearTimeout(idleTimer);
    };
  }, [location.pathname]);

  if (phase === 'idle') return null;

  return (
    <>
      <style>{`
        @keyframes pt-slide-in {
          from { transform: translateY(100%); }
          to   { transform: translateY(0%); }
        }
        @keyframes pt-slide-out {
          from { transform: translateY(0%); }
          to   { transform: translateY(-100%); }
        }
        @keyframes pt-logo-pop {
          0%   { opacity: 0; transform: scale(0.85); }
          60%  { opacity: 1; transform: scale(1.04); }
          100% { opacity: 1; transform: scale(1); }
        }
        @keyframes pt-tiktok-spin {
          0%   { stroke-dashoffset: 220; }
          50%  { stroke-dashoffset: 55; }
          100% { stroke-dashoffset: 220; }
        }
        @keyframes pt-tiktok-rotate {
          from { transform: rotate(0deg); }
          to   { transform: rotate(360deg); }
        }

        .pt-overlay {
          animation: pt-slide-in 0.32s cubic-bezier(0.76, 0, 0.24, 1) forwards;
        }
        .pt-overlay.out {
          animation: pt-slide-out 0.38s cubic-bezier(0.76, 0, 0.24, 1) forwards;
        }
        .pt-logo {
          animation: pt-logo-pop 0.3s ease-out forwards;
        }
        .pt-spinner {
          transform-origin: center;
          animation: pt-tiktok-rotate 1.2s linear infinite;
        }
        .pt-arc {
          stroke-dasharray: 220;
          stroke-dashoffset: 220;
          animation: pt-tiktok-spin 1.2s ease-in-out infinite;
        }
      `}</style>

      <div
        className={`pt-overlay${phase === 'out' ? ' out' : ''} fixed inset-0 z-[99999] bg-white flex flex-col items-center justify-center gap-8`}
      >
        {(phase === 'hold' || phase === 'out') && (
          <>
            {/* Logo */}
            <img
              src={crocaLogo}
              alt="Crocá"
              className="pt-logo w-32 h-auto"
            />

            {/* TikTok-style circular spinner */}
            <svg
              className="pt-spinner"
              width="44"
              height="44"
              viewBox="0 0 44 44"
              fill="none"
            >
              {/* Track */}
              <circle
                cx="22"
                cy="22"
                r="18"
                stroke="#e5e7eb"
                strokeWidth="3.5"
              />
              {/* Animated arc */}
              <circle
                className="pt-arc"
                cx="22"
                cy="22"
                r="18"
                stroke="#111827"
                strokeWidth="3.5"
                strokeLinecap="round"
                transform="rotate(-90 22 22)"
              />
            </svg>
          </>
        )}
      </div>
    </>
  );
}
