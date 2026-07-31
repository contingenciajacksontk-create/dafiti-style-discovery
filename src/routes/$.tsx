import { createFileRoute } from "@tanstack/react-router";
import NotFound from "@/pages/NotFound";

export const Route = createFileRoute("/$")({
  ssr: false,
  head: () => ({
    meta: [
      { title: "Página não encontrada — Dafiti" },
      { name: "description", content: "A página que você procura não existe ou foi movida." },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: NotFound,
});
