import { createFileRoute } from "@tanstack/react-router";
import Page from "@/pages/About";

export const Route = createFileRoute("/sobre")({
  ssr: false,
  head: () => ({
    meta: [
      { title: "Sobre a Dafiti — Quem Somos" },
      { name: "description", content: "Conheça a Dafiti: moda e calçados com curadoria, preço justo e entrega rápida." },
      { property: "og:title", content: "Sobre a Dafiti — Quem Somos" },
      { property: "og:description", content: "Conheça a Dafiti: moda e calçados com curadoria, preço justo e entrega rápida." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});
