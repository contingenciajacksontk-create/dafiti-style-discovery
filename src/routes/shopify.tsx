import { createFileRoute } from "@tanstack/react-router";
import Page from "@/pages/Shopify";

export const Route = createFileRoute("/shopify")({
  ssr: false,
  head: () => ({
    meta: [
      { title: "Integração Shopify — Crocá" },
      { name: "description", content: "Página interna de integração e diagnóstico do catálogo." },
      { property: "og:title", content: "Integração Shopify — Crocá" },
      { property: "og:description", content: "Página interna de integração e diagnóstico do catálogo." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});
