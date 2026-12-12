import papeteBlack from '@/assets/images/papete_croca_black_main_1797015229980.jpg';
import modareCamel from '@/assets/images/modare_croca_camel_main_1797015509468.jpg';

export function AppBanner() {
  return (
    <section
      aria-label="Crocá — essenciais"
      className="w-full bg-[#1C1714] text-[#F5F1EB]"
    >
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 md:grid-cols-2">
        {/* imagens */}
        <div className="grid grid-cols-2 gap-px bg-[#1C1714]">
          <img
            src={papeteBlack}
            alt="Papete crocá preta com fivela dourada"
            className="aspect-[3/4] h-full w-full object-cover object-[20%_center] md:aspect-auto md:min-h-[560px]"
            loading="lazy"
          />
          <img
            src={modareCamel}
            alt="Chinelo plataforma crocá caramelo"
            className="aspect-[3/4] h-full w-full object-cover md:aspect-auto md:min-h-[560px]"
            loading="lazy"
          />
        </div>

        {/* texto editorial */}
        <div className="flex flex-col justify-center px-8 py-16 md:px-16 lg:px-24">
          <p className="text-[10px] font-medium uppercase tracking-[0.45em] text-[#F5F1EB]/50 md:text-[11px]">
            crocá · essenciais
          </p>

          <h2 className="mt-6 text-[34px] font-extralight leading-[1.08] tracking-[-0.02em] md:mt-8 md:text-[48px] lg:text-[56px]">
            Leveza em
            <br />
            cada passo.
          </h2>

          <span aria-hidden className="mt-8 block h-px w-14 bg-[#C9A36B] md:mt-10" />

          <p className="mt-8 max-w-[360px] text-[13px] font-light leading-[1.9] tracking-wide text-[#F5F1EB]/65 md:mt-10 md:text-sm">
            Do preto clássico ao caramelo, cada modelo crocá nasce para
            acompanhar você com elegância, do primeiro ao último passo do dia.
          </p>
        </div>
      </div>
    </section>
  );
}
