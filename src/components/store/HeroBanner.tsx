import heroBanner from '@/assets/hero-banner.jpeg';

export function HeroBanner() {
  return (
    <section className="relative w-full overflow-hidden bg-black">
      <img
        src={heroBanner}
        alt="Banner principal"
        className="w-full h-auto block"
      />
    </section>
  );
}
