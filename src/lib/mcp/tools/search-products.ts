import { defineTool } from "@lovable.dev/mcp-js";
import { z } from "zod";
import catalog from "../../../data/catalog.json" with { type: "json" };

const PROMO_DISCOUNT = 0.5; // 50% off applied on the storefront

function toSummary(node: any) {
  const base = Number(node?.priceRange?.minVariantPrice?.amount ?? 0);
  const finalPrice = +(base * (1 - PROMO_DISCOUNT)).toFixed(2);
  return {
    handle: node.handle,
    title: node.title,
    productType: node.productType ?? null,
    tags: node.tags ?? [],
    originalPrice: base,
    finalPrice,
    currency: node?.priceRange?.minVariantPrice?.currencyCode ?? "BRL",
    image: node?.images?.edges?.[0]?.node?.url ?? null,
  };
}

export default defineTool({
  name: "search_products",
  title: "Search products",
  description:
    "Search the shoe catalog by free-text query and/or category. Returns product summaries with the current promotional price applied.",
  inputSchema: {
    query: z
      .string()
      .optional()
      .describe("Free-text query matched against title, description, tags and category."),
    category: z
      .string()
      .optional()
      .describe("Filter by category / productType, e.g. 'Sandália', 'Papete', 'Tênis'."),
    limit: z
      .number()
      .int()
      .optional()
      .describe("Max number of products to return. Defaults to 20."),
  },
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: ({ query, category, limit }) => {
    const q = (query ?? "").trim().toLowerCase();
    const cat = (category ?? "").trim().toLowerCase();
    const cap = Math.max(1, Math.min(limit ?? 20, 100));

    const results = (catalog as any[])
      .map((entry) => entry?.node)
      .filter((node) => {
        if (!node) return false;
        if (cat && (node.productType ?? "").toLowerCase() !== cat) return false;
        if (!q) return true;
        const haystack = [
          node.title,
          node.description,
          node.productType,
          ...(node.tags ?? []),
        ]
          .filter(Boolean)
          .join(" ")
          .toLowerCase();
        return haystack.includes(q);
      })
      .slice(0, cap)
      .map(toSummary);

    return {
      content: [{ type: "text", text: JSON.stringify({ count: results.length, results }, null, 2) }],
      structuredContent: { count: results.length, results },
    };
  },
});