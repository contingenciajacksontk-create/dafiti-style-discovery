import { useState } from 'react';
import { Link } from '@/lib/router';
import { ShoppingBag, Loader2 } from 'lucide-react';
import { ShopifyProduct, formatPrice, calculateDiscount, calculateInstallments } from '@/lib/shopify';
import { useCartStore } from '@/stores/cartStore';

function simpleHash(str: string): number {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = ((hash << 5) - hash) + str.charCodeAt(i);
    hash |= 0;
  }
  return Math.abs(hash);
}

// Decide if this product should show a discount tag (~40% of products)
function shouldShowDiscount(handle: string): boolean {
  const hash = simpleHash(handle);
  return (hash % 10) < 4; // ~40%
}

// Cap discount to realistic values (max 30%) and vary it
function getRealisticDiscount(handle: string, realDiscount: number): number {
  if (realDiscount <= 0) return 0;
  const hash = simpleHash(handle);
  const caps = [10, 15, 20, 25, 30];
  const cap = caps[hash % caps.length];
  return Math.min(realDiscount, cap);
}

interface ProductCardProps {
  product: ShopifyProduct;
  hideBuyButton?: boolean;
}

export function ProductCard({ product, hideBuyButton = false }: ProductCardProps) {
  const { node } = product;
  const firstVariant = node.variants.edges[0]?.node;
  const originalPrice = parseFloat(node.priceRange.minVariantPrice.amount);
  const price = Math.round(originalPrice * 0.75 * 100) / 100; // -25% no preço exibido
  const compareAtPrice = firstVariant?.compareAtPrice ? parseFloat(firstVariant.compareAtPrice.amount) : null;
  const rawDiscount = compareAtPrice ? calculateDiscount(compareAtPrice.toString(), price.toString()) : 0;
  
  // Only ~40% of products show discount tags, with realistic capped values
  const showDiscount = shouldShowDiscount(node.handle) && rawDiscount > 0;
  const discount = showDiscount ? getRealisticDiscount(node.handle, rawDiscount) : 0;
  const displayCompareAtPrice = discount > 0 
    ? Math.round(price / (1 - discount / 100) * 100) / 100 
    : null;

  const imageUrl = node.images.edges[0]?.node.url;
  const currencyCode = node.priceRange.minVariantPrice.currencyCode;

  const addItem = useCartStore(state => state.addItem);
  const setOpen = useCartStore(state => state.setOpen);
  const [adding, setAdding] = useState(false);

  const handleAddToCart = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!firstVariant || adding) return;

    setAdding(true);
    addItem({
      product,
      variantId: firstVariant.id,
      variantTitle: firstVariant.title,
      price: { amount: price.toString(), currencyCode: firstVariant.price.currencyCode },
      quantity: 1,
      selectedOptions: firstVariant.selectedOptions || [],
    });

    setTimeout(() => {
      setAdding(false);
      setOpen(true);
    }, 400);
  };

  return (
    <Link to={`/produto/${node.handle}`} className="product-card group flex flex-col">
      {/* Image container */}
      <div className="product-card-image relative">
        {imageUrl ? (
          <img src={imageUrl} alt={node.images.edges[0]?.node.altText || node.title} loading="lazy" />
        ) : (
          <div className="w-full h-full bg-muted flex items-center justify-center text-muted-foreground">
            Sem imagem
          </div>
        )}

        {/* Discount badge */}
        {discount > 0 && (
          <span className="absolute top-2 left-2 bg-red-500 text-white text-xs font-semibold px-2 py-0.5 tracking-widest uppercase shadow-sm">
            -{discount}%
          </span>
        )}
      </div>

      {/* Info */}
      <div className="product-card-info flex flex-col flex-1">
        <h3 className="product-card-title">{node.title}</h3>

        <div className="product-card-prices">
        {displayCompareAtPrice && discount > 0 && (
            <span className="product-card-original-price">
              {formatPrice(displayCompareAtPrice.toString(), currencyCode)}
            </span>
          )}
          <span className="product-card-price">
            {displayCompareAtPrice && discount > 0 ? '| ' : ''}
            {formatPrice(price.toString(), currencyCode)}
          </span>
        </div>

        <p className="product-card-installments">
          3x de {calculateInstallments(price.toString())} sem juros
        </p>

        {/* Buy Button */}
        {!hideBuyButton && (
        <button
          onClick={handleAddToCart}
          disabled={adding || !firstVariant?.availableForSale}
          className="mt-3 w-full flex items-center justify-center gap-2 bg-foreground text-background text-sm font-semibold py-2.5 rounded-none transition-all hover:opacity-80 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {adding ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            <>
              <ShoppingBag className="w-4 h-4" />
              {firstVariant?.availableForSale === false ? 'Indisponível' : 'Comprar'}
            </>
          )}
        </button>
        )}
      </div>
    </Link>
  );
}
