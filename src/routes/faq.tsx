import { createFileRoute } from "@tanstack/react-router";
import Page from "@/pages/FAQ";

export const Route = createFileRoute("/faq")({
  ssr: false,
  head: () => ({
    meta: [
      { title: "Perguntas Frequentes — Dafiti" },
      { name: "description", content: "Dúvidas sobre pedidos, pagamento, prazos de entrega, trocas e devoluções." },
      { property: "og:title", content: "Perguntas Frequentes — Dafiti" },
      { property: "og:description", content: "Dúvidas sobre pedidos, pagamento, prazos de entrega, trocas e devoluções." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});
