import papeteChoc from '@/assets/images/papete_croca_choc_main_1797015228947.jpg';
import papeteCream from '@/assets/images/papete_croca_cream_main_1797015232246.jpg';

export function HeroBanner() {
  return (
    <section
      aria-label="Crocá — nova coleção"
      className="relative w-full bg-[#F5F1EB] text-[#1C1714]"
    >
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 md:grid-cols-2">
        {/* texto editorial */}
        <div className="order-2 flex flex-col justify-center px-8 py-14 md:order-1 md:px-16 md:py-0 lg:px-24">
          <p className="text-[10px] font-medium uppercase tracking-[0.45em] text-[#1C1714]/55 md:text-[11px]">
            crocá · nova coleção
          </p>

          <h1 className="mt-6 text-[38px] font-extralight leading-[1.05] tracking-[-0.02em] md:mt-8 md:text-[56px] lg:text-[68px]">
            A arte de
            <br />
            caminhar bem.
          </h1>

          <span aria-hidden className="mt-8 block h-px w-14 bg-[#1C1714]/40 md:mt-10" />

          <p className="mt-8 max-w-[360px] text-[13px] font-light leading-[1.9] tracking-wide text-[#1C1714]/65 md:mt-10 md:text-sm">
            Toque macio, detalhes em dourado e um solado pensado para o seu
            dia. Peças essenciais, para usar sempre.
          </p>
        </div>

        {/* imagens */}
        <div className="relative order-1 grid grid-cols-[1fr] md:order-2 md:min-h-[620px] lg:min-h-[700px]">
          <img
            src={papeteChoc}
            alt="Papete crocá chocolate com fivela dourada"
            className="h-[460px] w-full object-cover md:h-full"
            fetchPriority="high"
          />
          <div className="absolute bottom-6 left-6 hidden w-[34%] border-[6px] border-[#F5F1EB] md:block lg:bottom-10 lg:left-10">
            <img
              src={papeteCream}
              alt="Papete crocá off-white com fivela dourada"
              className="aspect-[4/5] w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
