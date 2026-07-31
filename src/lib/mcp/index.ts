import { defineMcp } from "@lovable.dev/mcp-js";
import searchProducts from "./tools/search-products";
import getProduct from "./tools/get-product";
import listCategories from "./tools/list-categories";

export default defineMcp({
  name: "dafiti-catalog-mcp",
  title: "Dafiti Catalog",
  version: "0.1.0",
  instructions:
    "Tools to browse the Dafiti-style shoe catalog: list categories, search products by keyword or category, and fetch full product details (images, variants, prices). All prices already include the store's 50% off promotional discount.",
  tools: [searchProducts, getProduct, listCategories],
});