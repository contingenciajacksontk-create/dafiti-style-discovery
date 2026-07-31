import { createFileRoute } from "@tanstack/react-router";
import Page from "@/pages/ThankYou";

export const Route = createFileRoute("/obrigado")({
  ssr: false,
  head: () => ({
    meta: [
      { title: "Pedido Confirmado — Dafiti" },
      { name: "description", content: "Obrigado pela sua compra! Acompanhe os próximos passos do seu pedido." },
      { property: "og:title", content: "Pedido Confirmado — Dafiti" },
      { property: "og:description", content: "Obrigado pela sua compra! Acompanhe os próximos passos do seu pedido." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});
