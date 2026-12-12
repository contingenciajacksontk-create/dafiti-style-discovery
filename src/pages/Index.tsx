import { Header } from '@/components/store/Header';
import { PromoAlert } from '@/components/store/PromoAlert';
import { AppTopBar } from '@/components/store/AppTopBar';
import { HomeProductGrid } from '@/components/store/HomeProductGrid';
import { Footer } from '@/components/store/Footer';
import { HeroBanner } from '@/components/store/HeroBanner';
import { AppBanner } from '@/components/store/AppBanner';

// Promo end date - 4 days from now
const promoEndDate = new Date();
promoEndDate.setDate(promoEndDate.getDate() + 4);

export default function Index() {
  return (
    <div className="min-h-screen bg-background">
      <AppTopBar />
      <Header />
      
      <PromoAlert 
        message="FRETE GRÁTIS A PARTIR DE 2 PEÇAS" 
        endDate={promoEndDate}
      />
      
      <main>
        <HeroBanner />
        <div id="vitrine" className="scroll-mt-20">
          <HomeProductGrid collectionFilter="sandalia" />
        </div>
      </main>

      <AppBanner />
      <Footer />
    </div>
  );
}
