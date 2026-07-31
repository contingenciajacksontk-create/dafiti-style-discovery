import { defineTool } from "@lovable.dev/mcp-js";
import catalog from "../../../data/catalog.json" with { type: "json" };

export default defineTool({
  name: "list_categories",
  title: "List categories",
  description:
    "List all product categories (productType) available in the catalog with the number of products in each.",
  inputSchema: {},
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: () => {
    const counts = new Map<string, number>();
    for (const entry of catalog as any[]) {
      const type = entry?.node?.productType ?? "Outros";
      counts.set(type, (counts.get(type) ?? 0) + 1);
    }
    const categories = [...counts.entries()]
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count);
    return {
      content: [{ type: "text", text: JSON.stringify({ categories }, null, 2) }],
      structuredContent: { categories },
    };
  },
});