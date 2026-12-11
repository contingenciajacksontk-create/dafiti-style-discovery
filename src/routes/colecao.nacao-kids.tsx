import { createFileRoute } from "@tanstack/react-router";
import Page from "@/pages/NacaoKids";

export const Route = createFileRoute("/colecao/nacao-kids")({
  ssr: false,
  head: () => ({
    meta: [
      { title: "Coleção Nação Kids — Crocá" },
      { name: "description", content: "Calçados infantis da coleção Nação Kids com até 50% OFF na Crocá." },
      { property: "og:title", content: "Coleção Nação Kids — Crocá" },
      { property: "og:description", content: "Calçados infantis da coleção Nação Kids com até 50% OFF na Crocá." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});
