import papeteChoc from '@/assets/images/papete_croca_choc_main_1797015228947.jpg';
import modareCamel from '@/assets/images/modare_croca_camel_main_1797015509468.jpg';
import papeteCream from '@/assets/images/papete_croca_cream_main_1797015232246.jpg';

const goToVitrine = (e: React.MouseEvent<HTMLAnchorElement>) => {
  const el = document.getElementById('vitrine');
  if (el) {
    e.preventDefault();
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
};

export function HeroBanner() {
  return (
    <section
      aria-label="Coleção Crocá com até 50% OFF"
      className="relative w-full overflow-hidden bg-[#F3ECE2] text-[#2B1E16]"
    >
      {/* fundo: formas suaves nos tons da marca */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 -top-24 h-[420px] w-[420px] rounded-full bg-[#E4D3BE] md:h-[620px] md:w-[620px]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-32 left-[38%] h-[260px] w-[260px] rounded-full bg-[#EADCC9] opacity-70"
      />

      <div className="relative mx-auto grid max-w-[1280px] grid-cols-1 items-center gap-6 px-5 pb-9 pt-6 md:grid-cols-[1.05fr_1fr] md:gap-6 md:px-10 md:py-12 lg:py-14">
        {/* texto */}
        <div className="order-2 flex flex-col items-start md:order-1">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#2B1E16]/15 bg-white/60 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#7A5233]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#B07A4F]" />
            nova coleção
          </span>

          <h1 className="mt-4 text-[34px] font-extrabold leading-[1.02] tracking-[-0.03em] md:text-[52px] lg:text-[60px]">
            conforto que
            <br />
            vai com você<span className="text-[#B07A4F]">.</span>
          </h1>

          <p className="mt-4 max-w-[420px] text-[15px] leading-relaxed text-[#2B1E16]/75 md:text-base">
            Sandálias e papetes crocá com solado macio, acabamento dourado e
            o estilo que combina com o seu dia.
          </p>

          <div className="mt-6 hidden items-end gap-3 md:flex">
            <span className="text-sm font-medium uppercase tracking-widest text-[#2B1E16]/60">
              até
            </span>
            <span className="text-[56px] font-extrabold leading-[0.85] tracking-[-0.04em] md:text-[72px]">
              50%
            </span>
            <span className="mb-1 rounded-full bg-[#2B1E16] px-3 py-1 text-xs font-bold uppercase tracking-widest text-white">
              off
            </span>
          </div>

          <div className="mt-7 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center">
            <a
              href="#vitrine"
              onClick={goToVitrine}
              className="inline-flex h-12 items-center justify-center rounded-full bg-[#111] px-8 text-sm font-semibold tracking-wide text-white transition hover:bg-[#2B1E16] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B07A4F] focus-visible:ring-offset-2"
            >
              comprar agora
            </a>
            <span className="text-center text-xs font-medium text-[#2B1E16]/70 sm:text-left">
              frete grátis a partir de 2 peças
            </span>
          </div>
        </div>

        {/* fotos dos produtos */}
        <div className="order-1 md:order-2">
          <div className="relative mx-auto aspect-[5/4] w-full max-w-[360px] md:max-w-[560px]">
            <figure className="absolute left-0 top-[6%] w-[58%] -rotate-3 overflow-hidden rounded-[28px] bg-white shadow-[0_24px_50px_-20px_rgba(43,30,22,0.45)]">
              <img
                src={papeteChoc}
                alt="Papete crocá chocolate com fivela dourada"
                className="aspect-square w-full object-cover"
                fetchPriority="high"
              />
            </figure>
            <figure className="absolute right-0 top-0 w-[46%] rotate-3 overflow-hidden rounded-[24px] bg-white shadow-[0_24px_50px_-20px_rgba(43,30,22,0.45)]">
              <img
                src={modareCamel}
                alt="Chinelo plataforma crocá caramelo com brilho"
                className="aspect-square w-full object-cover"
              />
            </figure>
            <figure className="absolute bottom-0 right-[8%] w-[40%] -rotate-2 overflow-hidden rounded-[22px] border-4 border-[#F3ECE2] bg-white shadow-[0_24px_50px_-20px_rgba(43,30,22,0.45)]">
              <img
                src={papeteCream}
                alt="Papete crocá off-white com fivela dourada"
                className="aspect-square w-full object-cover"
              />
            </figure>
            <div className="absolute bottom-[10%] left-[4%] flex h-20 w-20 md:hidden rotate-[-8deg] flex-col items-center justify-center rounded-full bg-[#B07A4F] text-white shadow-lg md:h-24 md:w-24">
              <span className="text-[10px] font-semibold uppercase tracking-widest">até</span>
              <span className="text-2xl font-extrabold leading-none md:text-3xl">50%</span>
              <span className="text-[10px] font-semibold uppercase tracking-widest">off</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
