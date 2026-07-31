import { defineTool } from "@lovable.dev/mcp-js";
import { z } from "zod";
import catalog from "../../../data/catalog.json" with { type: "json" };

const PROMO_DISCOUNT = 0.5;

export default defineTool({
  name: "get_product",
  title: "Get product",
  description:
    "Fetch the full detail of a product by its handle: description, images, variants (color/size), prices with promo applied and availability.",
  inputSchema: {
    handle: z
      .string()
      .min(1)
      .describe("Product handle, e.g. 'papete-vizzano-detalhe-fivela-6510-130'."),
  },
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: ({ handle }) => {
    const entry = (catalog as any[]).find((e) => e?.node?.handle === handle);
    if (!entry) {
      return {
        content: [{ type: "text", text: `No product found for handle "${handle}"` }],
        isError: true,
      };
    }
    const node = entry.node;
    const applyPromo = (amount: string | number | undefined) => {
      const n = Number(amount ?? 0);
      return +(n * (1 - PROMO_DISCOUNT)).toFixed(2);
    };
    const product = {
      handle: node.handle,
      title: node.title,
      description: node.description,
      productType: node.productType,
      tags: node.tags ?? [],
      currency: node?.priceRange?.minVariantPrice?.currencyCode ?? "BRL",
      originalPrice: Number(node?.priceRange?.minVariantPrice?.amount ?? 0),
      finalPrice: applyPromo(node?.priceRange?.minVariantPrice?.amount),
      images: (node?.images?.edges ?? []).map((e: any) => e?.node?.url).filter(Boolean),
      options: node?.options ?? [],
      variants: (node?.variants?.edges ?? []).map((e: any) => ({
        id: e?.node?.id,
        title: e?.node?.title,
        selectedOptions: e?.node?.selectedOptions ?? [],
        originalPrice: Number(e?.node?.price?.amount ?? 0),
        finalPrice: applyPromo(e?.node?.price?.amount),
        availableForSale: !!e?.node?.availableForSale,
      })),
    };
    return {
      content: [{ type: "text", text: JSON.stringify(product, null, 2) }],
      structuredContent: { product },
    };
  },
});