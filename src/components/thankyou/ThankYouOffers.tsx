import { useEffect, useState } from 'react';
import { Link, useNavigate } from '@/lib/router';
import { Flame, Clock, ShoppingBag, Check } from 'lucide-react';
import { ShopifyProduct, fetchProducts, formatPrice, calculateInstallments } from '@/lib/shopify';
import { useCartStore } from '@/stores/cartStore';

export function ThankYouOffers() {
  const [products, setProducts] = useState<ShopifyProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [addedIds, setAddedIds] = useState<Set<string>>(new Set());
  const { addItem } = useCartStore();
  const navigate = useNavigate();

  useEffect(() => {
    fetchProducts(20).then((data) => {
      const withImages = data.filter(p => p.node.images.edges[0]?.node.url);
      setProducts(withImages.slice(0, 4));
      setLoading(false);
    });
  }, []);

  const handleAddToCart = (product: ShopifyProduct) => {
    const variant = product.node.variants.edges[0]?.node;
    if (!variant) return;

    addItem({
      product,
      variantId: variant.id,
      variantTitle: variant.title,
      price: {
        amount: variant.price?.amount || product.node.priceRange.minVariantPrice.amount,
        currencyCode: variant.price?.currencyCode || product.node.priceRange.minVariantPrice.currencyCode,
      },
      quantity: 1,
      selectedOptions: variant.selectedOptions || [],
    });

    // Marca como adicionado e redireciona para o checkout
    setAddedIds(prev => new Set(prev).add(product.node.id));
    setTimeout(() => {
      navigate('/checkout');
    }, 800);
  };

  if (loading || products.length === 0) return null;

  return (
    <section className="bg-card rounded-lg p-4 sm:p-6 shadow-sm">
      <div className="flex items-center gap-2 mb-1">
        <Flame className="w-5 h-5 text-[hsl(var(--store-warning))]" />
        <h2 className="text-base font-bold text-foreground uppercase tracking-wide">
          Oferta Exclusiva — 35% OFF
        </h2>
      </div>
      <p className="text-xs text-muted-foreground mb-4 flex items-center gap-1">
        <Clock className="w-3 h-3" />
        Aproveite enquanto durar o estoque!
      </p>

      <div className="grid grid-cols-2 gap-3">
        {products.map((product) => {
          const { node } = product;
          const originalPrice = parseFloat(node.priceRange.minVariantPrice.amount);
          const discountedPrice = originalPrice * 0.65;
          const imageUrl = node.images.edges[0]?.node.url;
          const currencyCode = node.priceRange.minVariantPrice.currencyCode;
          const isAdded = addedIds.has(node.id);

          return (
            <div key={node.id} className="border border-border rounded overflow-hidden group">
              <Link to={`/produto/${node.handle}`} className="block">
                <div className="relative aspect-square overflow-hidden bg-muted">
                  <img
                    src={imageUrl}
                    alt={node.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    loading="lazy"
                  />
                  <span className="absolute top-2 left-2 bg-[hsl(var(--store-warning))] text-[hsl(var(--primary-foreground))] text-[10px] font-bold px-1.5 py-0.5 rounded">
                    -35%
                  </span>
                </div>
              </Link>
              <div className="p-2">
                <p className="text-xs font-medium text-foreground truncate mb-1">{node.title}</p>
                <div className="flex items-baseline gap-1 mb-1">
                  <span className="text-[10px] text-muted-foreground line-through">
                    {formatPrice(originalPrice.toString(), currencyCode)}
                  </span>
                  <span className="text-sm font-bold text-[hsl(var(--store-warning))]">
                    {formatPrice(discountedPrice.toFixed(2), currencyCode)}
                  </span>
                </div>
                <p className="text-[10px] text-muted-foreground mb-2">
                  3x de {calculateInstallments(discountedPrice.toString())} sem juros
                </p>
                <button
                  onClick={() => handleAddToCart(product)}
                  disabled={isAdded}
                  className={`w-full text-[11px] font-bold py-1.5 transition-colors rounded flex items-center justify-center gap-1 ${
                    isAdded
                      ? 'bg-[hsl(var(--store-success))] text-white cursor-default'
                      : 'bg-foreground text-background hover:bg-foreground/90'
                  }`}
                >
                  {isAdded ? (
                    <>
                      <Check className="w-3 h-3" />
                      Adicionado!
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="w-3 h-3" />
                      Comprar agora
                    </>
                  )}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
