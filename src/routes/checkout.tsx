import { createFileRoute } from "@tanstack/react-router";
import Page from "@/pages/Checkout";

export const Route = createFileRoute("/checkout")({
  ssr: false,
  head: () => ({
    meta: [
      { title: "Finalizar Compra — Dafiti" },
      { name: "description", content: "Finalize seu pedido com pagamento via PIX ou cartão de crédito em até 12x." },
      { property: "og:title", content: "Finalizar Compra — Dafiti" },
      { property: "og:description", content: "Finalize seu pedido com pagamento via PIX ou cartão de crédito em até 12x." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});
