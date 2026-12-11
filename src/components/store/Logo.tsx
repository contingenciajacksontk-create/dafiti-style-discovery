import crocaLogo from '@/assets/croca-logo.png';

export function Logo({ className = "" }: { className?: string }) {
  return (
    <img src={crocaLogo} alt="Crocá" className={className} />
  );
}
