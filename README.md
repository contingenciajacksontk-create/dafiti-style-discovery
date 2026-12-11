# Pixel Perfect Store

A) Extrair o zip

Descompacte o .zip baixado do GitHub (dá uma pasta tipo dafitemoda-sandalias-main/).

Ignore o que o Lovable regenera sozinho: node_modules/, bun.lockb/package-lock.json, dist/, .git/, .env, src/integrations/supabase/client.ts, src/integrations/supabase/types.ts, supabase/config.toml.

B) Recriar no novo projeto Lovable

Crie um projeto novo e peça: "Ative o Lovable Cloud" (necessário para checkout PIX e MCP).

Conecte o novo projeto ao GitHub (menu + → GitHub → Create repository).

Clone esse repo novo na sua máquina, copie por cima as pastas/arquivos abaixo (exceto os ignorados do passo A.2), commit e push. O Lovable sincroniza automaticamente.

De volta no Lovable, peça: "adicione os secrets BLACKAT_API_KEY e BLACKAT_SECRET_KEY e faça deploy das edge functions" (secrets nunca vêm no zip).

Peça: "ative Agent integrations (MCP) público" para recriar o servidor MCP.

Estrutura do site a ser recriada

index.html                     título/meta/pixels (TikTok, X/Twitter)
tailwind.config.ts             tema Dafiti
src/index.css                  design tokens (cores, sombras)
src/App.tsx                    rotas
src/main.tsx

src/data/catalog.json          ★ 260 produtos / 4.509 variantes (2,4 MB) — essencial
src/lib/
  shopify.ts                   lê o catálogo local + preço/desconto/parcelas
  tiktokEvents.ts  statsig.ts  utils.ts
  mcp/index.ts + mcp/tools/    search-products, get-product, list-categories
src/stores/cartStore.ts        carrinho (zustand + localStorage)
src/hooks/                     useCartSync, use-mobile, use-toast

src/components/store/          Header, Footer, Logo, HeroBanner, AppBanner,
                               AppTopBar, PromoBanner, PromoAlert, MiniBanners,
                               CollectionLinks, ProductCard, ProductGrid,
                               HomeProductGrid, RelatedProducts, ProductReviews,
                               CartDrawer, ExitIntentPopup
src/components/checkout/       CheckoutProgress, StepPersonalData, StepShipping,
                               StepPayment, PixLoadingOverlay, PixResultScreen,
                               CheckoutReviews
src/components/admin/          AdminDashboard, AdminProducts, AdminOrders,
                               AdminCustomers, AdminAnalytics
src/components/ui/             shadcn (regenerável)
src/assets/                    logos Dafiti, ícones pix/entrega, guia de tamanhos

src/pages/  →  rotas
  /                Index          /produto/:handle  ProductDetail
  /produtos        Products       /colecao          Collection
  /colecao/nacao-kids            /colecao/direita-raiz
  /checkout        Checkout       /obrigado         ThankYou
  /rastreio        Tracking       /admin            Admin
  /sobre /faq /trocas /termos /privacidade          /shopify  *NotFound

supabase/functions/
  create-payment/        BlackCat: cria PIX/cartão (api.blackcathub.com/api)
  check-payment-status/  polling do status
  mcp/                   gerado pelo plugin MCP no build

Regras que precisam continuar valendo no projeto novo: desconto global de 50% aplicado só no frontend (promoDiscountPercent={50}), logo SVG Dafiti em header/footer/checkout, e a home sem filtros de subcategoria.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/81d80ec4-2e8a-440f-9536-92ed161ddf1b).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
