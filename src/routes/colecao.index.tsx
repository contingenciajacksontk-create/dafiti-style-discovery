import { createFileRoute } from "@tanstack/react-router";
import Page from "@/pages/Collection";

export const Route = createFileRoute("/colecao/")({
  ssr: false,
  head: () => ({
    meta: [
      { title: "Coleções — Dafiti" },
      { name: "description", content: "Confira as coleções da Dafiti com preços promocionais e entrega para todo o Brasil." },
      { property: "og:title", content: "Coleções — Dafiti" },
      { property: "og:description", content: "Confira as coleções da Dafiti com preços promocionais e entrega para todo o Brasil." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});
