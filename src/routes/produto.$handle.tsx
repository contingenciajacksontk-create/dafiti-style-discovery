import { createFileRoute } from "@tanstack/react-router";
import Page from "@/pages/ProductDetail";

export const Route = createFileRoute("/produto/$handle")({
  ssr: false,
  head: () => ({
    meta: [
      { title: "Produto — Crocá" },
      { name: "description", content: "Veja detalhes, tamanhos e fotos deste calçado com desconto exclusivo na Crocá." },
      { property: "og:title", content: "Produto — Crocá" },
      { property: "og:description", content: "Veja detalhes, tamanhos e fotos deste calçado com desconto exclusivo na Crocá." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});
