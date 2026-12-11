import { createFileRoute } from "@tanstack/react-router";
import Page from "@/pages/Collection";

export const Route = createFileRoute("/colecao/")({
  ssr: false,
  head: () => ({
    meta: [
      { title: "Coleções — Crocá" },
      { name: "description", content: "Confira as coleções da Crocá com preços promocionais e entrega para todo o Brasil." },
      { property: "og:title", content: "Coleções — Crocá" },
      { property: "og:description", content: "Confira as coleções da Crocá com preços promocionais e entrega para todo o Brasil." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});
