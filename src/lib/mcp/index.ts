import { defineMcp } from "@lovable.dev/mcp-js";
import searchProducts from "./tools/search-products";
import getProduct from "./tools/get-product";
import listCategories from "./tools/list-categories";

export default defineMcp({
  name: "croca-catalog-mcp",
  title: "Crocá Catalog",
  version: "0.1.0",
  instructions:
    "Tools to browse the Crocá shoe catalog: list categories, search products by keyword or category, and fetch full product details (images, variants, prices). All prices already include the store's 50% off promotional discount.",
  tools: [searchProducts, getProduct, listCategories],
});