import { Link, useLocation } from '@/lib/router';

interface CollectionLinksProps {
  activeCollection?: 'sandalia' | 'tenis' | 'verao';
  onCollectionChange?: (collection: 'sandalia' | 'tenis' | 'verao') => void;
}

export function CollectionLinks({ activeCollection, onCollectionChange }: CollectionLinksProps) {
  const location = useLocation();
  
  const isTabMode = !!onCollectionChange;
  
  const isActive = (key: 'sandalia' | 'tenis' | 'verao') => {
    if (isTabMode) return activeCollection === key;
    return location.pathname === `/colecao/${key}`;
  };

  const baseClass = "block px-8 md:px-16 pt-8 md:pt-10 pb-2 md:pb-3 text-[11px] md:text-[13px] uppercase tracking-[0.12em] transition-all cursor-pointer whitespace-nowrap font-medium";
  const activeClass = "text-foreground font-bold border-b-2 border-foreground";
  const inactiveClass = "text-muted-foreground hover:text-foreground font-normal border-b-2 border-transparent hover:border-border";

  const collections: { key: 'sandalia' | 'tenis' | 'verao'; label: string }[] = [
    { key: 'sandalia', label: 'Sandália' },
    { key: 'tenis', label: 'Tênis' },
    { key: 'verao', label: 'Verão' },
  ];

  if (isTabMode) {
    return (
      <section className="bg-background border-b border-border">
        <ul className="flex items-center justify-center">
          {collections.map(({ key, label }) => (
            <li key={key}>
              <button
                onClick={() => onCollectionChange(key)}
                className={`${baseClass} ${isActive(key) ? activeClass : inactiveClass}`}
              >
                {label}
              </button>
            </li>
          ))}
        </ul>
      </section>
    );
  }

  return (
    <section className="bg-background border-b border-border">
      <ul className="flex items-center justify-center">
        {collections.map(({ key, label }) => (
          <li key={key}>
            <Link
              to={`/colecao/${key}`}
              className={`${baseClass} ${isActive(key) ? activeClass : inactiveClass}`}
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
