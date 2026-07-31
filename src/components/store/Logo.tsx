import newLogo from '@/assets/logo.svg';

export function Logo({ className = "" }: { className?: string }) {
  return (
    <img src={newLogo} alt="Logo" className={className} />
  );
}
