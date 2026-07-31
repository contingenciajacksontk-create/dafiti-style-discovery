import { createFileRoute } from "@tanstack/react-router";
import Page from "@/pages/Index";

export const Route = createFileRoute("/")({
  ssr: false,
  head: () => ({
    meta: [
      { title: "Dafiti — Sandálias e Calçados com até 50% OFF" },
      { name: "description", content: "Sandálias, papetes e tênis com até 50% OFF na Dafiti. Frete grátis a partir de 2 peças e pagamento via PIX." },
      { property: "og:title", content: "Dafiti — Sandálias e Calçados com até 50% OFF" },
      { property: "og:description", content: "Sandálias, papetes e tênis com até 50% OFF na Dafiti. Frete grátis a partir de 2 peças e pagamento via PIX." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});
