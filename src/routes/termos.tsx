import { createFileRoute } from "@tanstack/react-router";
import Page from "@/pages/TermsOfUse";

export const Route = createFileRoute("/termos")({
  ssr: false,
  head: () => ({
    meta: [
      { title: "Termos de Uso — Crocá" },
      { name: "description", content: "Termos e condições de uso da loja online Crocá." },
      { property: "og:title", content: "Termos de Uso — Crocá" },
      { property: "og:description", content: "Termos e condições de uso da loja online Crocá." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});
