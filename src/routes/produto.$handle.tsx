import { createFileRoute } from "@tanstack/react-router";
import Page from "@/pages/ProductDetail";

export const Route = createFileRoute("/produto/$handle")({
  ssr: false,
  head: () => ({
    meta: [
      { title: "Produto — Dafiti" },
      { name: "description", content: "Veja detalhes, tamanhos e fotos deste calçado com desconto exclusivo na Dafiti." },
      { property: "og:title", content: "Produto — Dafiti" },
      { property: "og:description", content: "Veja detalhes, tamanhos e fotos deste calçado com desconto exclusivo na Dafiti." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});
