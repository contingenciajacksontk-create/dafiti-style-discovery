import { createFileRoute } from "@tanstack/react-router";
import Page from "@/pages/Products";

export const Route = createFileRoute("/produtos")({
  ssr: false,
  head: () => ({
    meta: [
      { title: "Todos os Produtos — Dafiti" },
      { name: "description", content: "Explore o catálogo completo de sandálias, papetes e tênis com até 50% OFF." },
      { property: "og:title", content: "Todos os Produtos — Dafiti" },
      { property: "og:description", content: "Explore o catálogo completo de sandálias, papetes e tênis com até 50% OFF." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});
