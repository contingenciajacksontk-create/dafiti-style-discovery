import { createFileRoute } from "@tanstack/react-router";
import Page from "@/pages/DireitaRaiz";

export const Route = createFileRoute("/colecao/direita-raiz")({
  ssr: false,
  head: () => ({
    meta: [
      { title: "Coleção Crocá — Crocá" },
      { name: "description", content: "Coleção Crocá: modelos exclusivos com desconto na Crocá." },
      { property: "og:title", content: "Coleção Crocá — Crocá" },
      { property: "og:description", content: "Coleção Crocá: modelos exclusivos com desconto na Crocá." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});
