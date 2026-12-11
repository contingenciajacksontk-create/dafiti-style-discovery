import { createFileRoute } from "@tanstack/react-router";
import Page from "@/pages/Admin";

export const Route = createFileRoute("/admin")({
  ssr: false,
  head: () => ({
    meta: [
      { title: "Painel Administrativo — Crocá" },
      { name: "description", content: "Painel interno de pedidos, produtos e clientes da loja." },
      { property: "og:title", content: "Painel Administrativo — Crocá" },
      { property: "og:description", content: "Painel interno de pedidos, produtos e clientes da loja." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});
