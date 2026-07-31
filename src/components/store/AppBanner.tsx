import bannerApp from '@/assets/banner-app.jpeg';

export function AppBanner() {
  return (
    <section className="w-full">
      <img
        src={bannerApp}
        alt="Baixe o app Dafiti"
        className="w-full h-auto block"
      />
    </section>
  );
}
