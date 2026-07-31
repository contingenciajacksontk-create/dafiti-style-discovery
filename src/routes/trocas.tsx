import { createFileRoute } from "@tanstack/react-router";
import Page from "@/pages/ExchangesReturns";

export const Route = createFileRoute("/trocas")({
  ssr: false,
  head: () => ({
    meta: [
      { title: "Trocas e Devoluções — Dafiti" },
      { name: "description", content: "Saiba como solicitar troca ou devolução do seu pedido na Dafiti." },
      { property: "og:title", content: "Trocas e Devoluções — Dafiti" },
      { property: "og:description", content: "Saiba como solicitar troca ou devolução do seu pedido na Dafiti." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});
