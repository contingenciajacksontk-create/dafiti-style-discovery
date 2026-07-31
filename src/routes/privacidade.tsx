import { createFileRoute } from "@tanstack/react-router";
import Page from "@/pages/PrivacyPolicy";

export const Route = createFileRoute("/privacidade")({
  ssr: false,
  head: () => ({
    meta: [
      { title: "Política de Privacidade — Dafiti" },
      { name: "description", content: "Como tratamos e protegemos seus dados pessoais na loja Dafiti." },
      { property: "og:title", content: "Política de Privacidade — Dafiti" },
      { property: "og:description", content: "Como tratamos e protegemos seus dados pessoais na loja Dafiti." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});
