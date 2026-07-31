import { useEffect, useState, useMemo } from 'react';
import { ChevronLeft, ChevronRight, Loader2 } from 'lucide-react';
import { ShopifyProduct, fetchProducts, fetchCollectionProducts } from '@/lib/shopify';
import { ProductCard } from './ProductCard';
import { Button } from '@/components/ui/button';
import { CollectionLinks } from './CollectionLinks';

const PRODUCTS_PER_PAGE = 24;

interface HomeProductGridProps {
  collectionFilter?: 'sandalia' | 'tenis' | 'verao';
}

// Tags to exclude from subcategory pills (internal/system tags)
const EXCLUDED_TAGS = ['CAMISETA INFANTIL', 'BODY INFANTIL', 'FEATURED'];

export function HomeProductGrid({ collectionFilter: initialFilter = 'tenis' }: HomeProductGridProps) {
  const [products, setProducts] = useState<ShopifyProduct[]>([]);
  const [tenisProducts, setTenisProducts] = useState<ShopifyProduct[]>([]);
  const [femininoProducts, setFemininoProducts] = useState<ShopifyProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [activeCategory, setActiveCategory] = useState<string>('todos');
  const [collectionFilter, setCollectionFilter] = useState<'sandalia' | 'tenis' | 'verao'>(initialFilter);

  const showPills = false;

  useEffect(() => {
    async function loadProducts() {
      setLoading(true);
      // Load each category in parallel using product_type filter
      const [tenisData, sandaliaData, veraoData] = await Promise.all([
        fetchProducts(100, 'product_type:Tênis'),
        fetchProducts(100, 'product_type:Sandália'),
        fetchProducts(100, 'tag:Verão'),
      ]);
      setTenisProducts(tenisData);
      setFemininoProducts(sandaliaData);
      setProducts(veraoData);
      setLoading(false);
    }
    loadProducts();
  }, []);

  // Reset page and category when collection changes
  useEffect(() => {
    setCurrentPage(1);
    setActiveCategory('todos');
  }, [collectionFilter]);

  // Filter by collection
  const collectionProducts = useMemo(() => {
    if (collectionFilter === 'sandalia') return femininoProducts; // Sandália
    if (collectionFilter === 'tenis') return tenisProducts;       // Tênis
    return products;                                               // Verão
  }, [products, tenisProducts, femininoProducts, collectionFilter]);

  // Group tags by first word (case-insensitive dedup) — only show groups with 20+ products
  const subcategories = useMemo(() => {
    // Map normalized -> display name + count
    const firstWordMap = new Map<string, { display: string; count: number }>();
    collectionProducts.forEach(product => {
      const seenNormalized = new Set<string>();
      (product.node.tags || []).forEach(tag => {
        const upper = tag.toUpperCase();
        if (EXCLUDED_TAGS.includes(upper) || tag.trim().length === 0) return;
        const firstWord = tag.trim().split(/\s+/)[0];
        const normalized = firstWord.toLowerCase();
        if (!seenNormalized.has(normalized)) {
          seenNormalized.add(normalized);
          const existing = firstWordMap.get(normalized);
          if (existing) {
            firstWordMap.set(normalized, { display: existing.display, count: existing.count + 1 });
          } else {
            // Capitalize first letter for display
            const display = firstWord.charAt(0).toUpperCase() + firstWord.slice(1).toLowerCase();
            firstWordMap.set(normalized, { display, count: 1 });
          }
        }
      });
    });
    return Array.from(firstWordMap.entries())
      .filter(([, v]) => v.count > 20)
      .sort((a, b) => b[1].count - a[1].count || a[1].display.localeCompare(b[1].display))
      .map(([normalized, v]) => ({ normalized, display: v.display }));
  }, [collectionProducts]);

  // Filter by active subcategory
  const filteredProducts = useMemo(() => {
    if (activeCategory === 'todos') return collectionProducts;
    return collectionProducts.filter(product =>
      product.node.tags?.some(tag =>
        tag.trim().split(/\s+/)[0].toLowerCase() === activeCategory.toLowerCase()
      )
    );
  }, [collectionProducts, activeCategory]);

  // Sort products — Verão: cheapest first; Sandália: pin specific product to 2nd place
  const SANDALIA_PINNED_TITLE = 'Sandália Modare Plataforma Tiras Em Strass 7200.11';

  const sortedProducts = useMemo(() => {
    const sorted = [...filteredProducts];
    if (collectionFilter === 'verao') {
      sorted.sort((a, b) =>
        parseFloat(a.node.priceRange.minVariantPrice.amount) -
        parseFloat(b.node.priceRange.minVariantPrice.amount)
      );
    }
    if (collectionFilter === 'sandalia') {
      const pinnedIndex = sorted.findIndex(p =>
        p.node.title.toLowerCase().includes(SANDALIA_PINNED_TITLE.toLowerCase())
      );
      if (pinnedIndex > 1) {
        const [pinned] = sorted.splice(pinnedIndex, 1);
        sorted.splice(1, 0, pinned);
      }
    }
    return sorted;
  }, [filteredProducts, collectionFilter]);

  // Pagination
  const totalPages = Math.ceil(sortedProducts.length / PRODUCTS_PER_PAGE);
  const paginatedProducts = useMemo(() => {
    const startIndex = (currentPage - 1) * PRODUCTS_PER_PAGE;
    return sortedProducts.slice(startIndex, startIndex + PRODUCTS_PER_PAGE);
  }, [sortedProducts, currentPage]);

  return (
    <>
      {/* Collection tabs */}
      <CollectionLinks
        activeCollection={collectionFilter}
        onCollectionChange={(col) => {
          setCollectionFilter(col);
        }}
      />

      <section id="collection-grid" className="py-8 px-4 md:px-10 lg:px-20">
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <Loader2 className="w-6 h-6 animate-spin text-muted-foreground" />
          </div>
        ) : products.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <p className="text-lg text-muted-foreground mb-4">Nenhum produto encontrado</p>
          </div>
        ) : (
          <>
            {/* Subcategory pills — only for Sandália */}
            {showPills && subcategories.length > 0 && (
              <div className="flex items-center gap-2 flex-wrap mb-6">
                <button
                  onClick={() => setActiveCategory('todos')}
                  className={`px-4 py-1.5 rounded-full text-sm font-medium border transition-colors whitespace-nowrap ${
                    activeCategory === 'todos'
                      ? 'bg-foreground text-background border-foreground'
                      : 'bg-transparent text-foreground border-border hover:border-foreground'
                  }`}
                >
                  Todos
                </button>
                {subcategories.map(({ normalized, display }) => (
                  <button
                    key={normalized}
                    onClick={() => setActiveCategory(normalized)}
                    className={`px-4 py-1.5 rounded-full text-sm font-medium border transition-colors whitespace-nowrap ${
                      activeCategory === normalized
                        ? 'bg-foreground text-background border-foreground'
                        : 'bg-transparent text-foreground border-border hover:border-foreground'
                    }`}
                  >
                    {display}
                  </button>
                ))}
              </div>
            )}

            {activeCategory !== 'todos' && (
              <p className="text-sm text-muted-foreground mb-4">
                {sortedProducts.length} {sortedProducts.length === 1 ? 'produto' : 'produtos'} encontrados
              </p>
            )}

            {/* Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
              {paginatedProducts.map((product) => (
                <ProductCard key={product.node.id} product={product} hideBuyButton />
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex items-center justify-center gap-1 mt-8">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => {
                    setCurrentPage(p => Math.max(1, p - 1));
                    document.getElementById('collection-grid')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  disabled={currentPage === 1}
                  className="h-8 w-8"
                >
                  <ChevronLeft className="w-4 h-4" />
                </Button>
                
                <div className="flex items-center gap-1">
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                    <button
                      key={page}
                      onClick={() => {
                        setCurrentPage(page);
                        document.getElementById('collection-grid')?.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className={`h-8 w-8 text-sm font-medium rounded transition-colors ${
                        currentPage === page
                          ? 'bg-foreground text-background'
                          : 'text-foreground hover:bg-muted'
                      }`}
                    >
                      {page}
                    </button>
                  ))}
                </div>

                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => {
                    setCurrentPage(p => Math.min(totalPages, p + 1));
                    document.getElementById('collection-grid')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  disabled={currentPage === totalPages}
                  className="h-8 w-8"
                >
                  <ChevronRight className="w-4 h-4" />
                </Button>
              </div>
            )}
          </>
        )}
      </section>
    </>
  );
}
