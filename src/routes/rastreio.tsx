import { createFileRoute } from "@tanstack/react-router";
import Page from "@/pages/Tracking";

export const Route = createFileRoute("/rastreio")({
  ssr: false,
  head: () => ({
    meta: [
      { title: "Rastrear Pedido — Dafiti" },
      { name: "description", content: "Acompanhe a entrega do seu pedido informando CPF e código do pedido." },
      { property: "og:title", content: "Rastrear Pedido — Dafiti" },
      { property: "og:description", content: "Acompanhe a entrega do seu pedido informando CPF e código do pedido." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});
