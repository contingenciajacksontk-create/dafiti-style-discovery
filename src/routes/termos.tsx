import { createFileRoute } from "@tanstack/react-router";
import Page from "@/pages/TermsOfUse";

export const Route = createFileRoute("/termos")({
  ssr: false,
  head: () => ({
    meta: [
      { title: "Termos de Uso — Dafiti" },
      { name: "description", content: "Termos e condições de uso da loja online Dafiti." },
      { property: "og:title", content: "Termos de Uso — Dafiti" },
      { property: "og:description", content: "Termos e condições de uso da loja online Dafiti." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});
