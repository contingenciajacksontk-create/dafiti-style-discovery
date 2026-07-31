import { createFileRoute } from "@tanstack/react-router";
import Page from "@/pages/DireitaRaiz";

export const Route = createFileRoute("/colecao/direita-raiz")({
  ssr: false,
  head: () => ({
    meta: [
      { title: "Coleção Direita Raiz — Dafiti" },
      { name: "description", content: "Coleção Direita Raiz: modelos exclusivos com desconto na Dafiti." },
      { property: "og:title", content: "Coleção Direita Raiz — Dafiti" },
      { property: "og:description", content: "Coleção Direita Raiz: modelos exclusivos com desconto na Dafiti." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});
