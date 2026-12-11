import { useEffect, useState, useCallback } from 'react';
import { useNavigate } from '@/lib/router';
import { X, Tag, ShoppingBag, Zap } from 'lucide-react';
import crocaLogoWhite from '@/assets/croca-logo-white.png';
import { useCartStore } from '@/stores/cartStore';

const COUPON_CODE = 'CROCA15';
const SESSION_KEY = 'exit_intent_shown';
const CART_SESSION_KEY = 'exit_intent_cart_shown';

export function ExitIntentPopup() {
  const [isVisible, setIsVisible] = useState(false);
  const [copied, setCopied] = useState(false);
  const navigate = useNavigate();

  const items = useCartStore((s) => s.items);
  const getTotalPrice = useCartStore((s) => s.getTotalPrice);
  const getTotalItems = useCartStore((s) => s.getTotalItems);

  const hasCartItems = items.length > 0;

  const show = useCallback(() => {
    if (hasCartItems) {
      if (sessionStorage.getItem(CART_SESSION_KEY)) return;
      setIsVisible(true);
      sessionStorage.setItem(CART_SESSION_KEY, '1');
    } else {
      if (sessionStorage.getItem(SESSION_KEY)) return;
      setIsVisible(true);
      sessionStorage.setItem(SESSION_KEY, '1');
    }
  }, [hasCartItems]);

  useEffect(() => {
    const handleMouseLeave = (e: MouseEvent) => {
      if (e.clientY <= 5) show();
    };

    const handleVisibility = () => {
      if (document.visibilityState === 'hidden') show();
    };

    let idleTimer: ReturnType<typeof setTimeout>;
    const resetIdle = () => {
      clearTimeout(idleTimer);
      idleTimer = setTimeout(show, hasCartItems ? 60000 : 45000);
    };

    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('visibilitychange', handleVisibility);
    document.addEventListener('mousemove', resetIdle);
    document.addEventListener('keydown', resetIdle);
    resetIdle();

    return () => {
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('visibilitychange', handleVisibility);
      document.removeEventListener('mousemove', resetIdle);
      document.removeEventListener('keydown', resetIdle);
      clearTimeout(idleTimer);
    };
  }, [show, hasCartItems]);

  const handleCopy = () => {
    navigator.clipboard.writeText(COUPON_CODE).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleClose = () => setIsVisible(false);

  const handleGoToCheckout = () => {
    setIsVisible(false);
    navigate('/checkout');
  };

  const totalPrice = getTotalPrice();
  const totalItems = getTotalItems();

  if (!isVisible) return null;

  // ── CART ABANDONMENT VERSION ──────────────────────────────
  if (hasCartItems) {
    return (
      <div
        className="fixed inset-0 z-[9999] flex items-end sm:items-center justify-center p-4"
        style={{ backgroundColor: 'rgba(0,0,0,0.65)' }}
        onClick={handleClose}
      >
        <div
          className="bg-white w-full max-w-sm rounded-2xl overflow-hidden shadow-2xl animate-in fade-in slide-in-from-bottom-6 duration-300"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Body */}
          <div className="px-6 pt-5 pb-6">
            {/* Close button */}
            <div className="flex justify-end mb-2">
              <button
                onClick={handleClose}
                className="p-1.5 rounded-full hover:bg-zinc-100 transition-colors"
              >
                <X className="w-4 h-4 text-zinc-500" />
              </button>
            </div>

            {/* Header */}
            <div className="flex items-center gap-3 mb-4">
              <div className="bg-zinc-900 rounded-xl p-2.5 flex-shrink-0">
                <ShoppingBag className="w-5 h-5 text-white" />
              </div>
              <div>
                <h2 className="text-base font-black text-zinc-900 leading-tight">
                  Você esqueceu seus itens! 😱
                </h2>
                <p className="text-xs text-zinc-500 mt-0.5">
                  {totalItems} {totalItems === 1 ? 'item' : 'itens'} esperando por você
                </p>
              </div>
            </div>

            {/* Cart items preview (max 2) */}
            <div className="bg-zinc-50 rounded-xl p-3 mb-4 space-y-2">
              {items.slice(0, 2).map((item) => (
                <div key={item.variantId} className="flex items-center gap-2.5">
                  <img
                    src={item.product.node.images?.edges?.[0]?.node?.url}
                    alt={item.product.node.title}
                    className="w-10 h-10 rounded-lg object-cover flex-shrink-0 bg-zinc-200"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold text-zinc-800 truncate">
                      {item.product.node.title}
                    </p>
                    <p className="text-xs text-zinc-500">{item.variantTitle} · Qtd: {item.quantity}</p>
                  </div>
                  <p className="text-xs font-bold text-zinc-900 flex-shrink-0">
                    R$ {(parseFloat(item.price.amount) * item.quantity).toFixed(2).replace('.', ',')}
                  </p>
                </div>
              ))}
              {items.length > 2 && (
                <p className="text-xs text-zinc-400 text-center pt-1">
                  +{items.length - 2} mais itens
                </p>
              )}
            </div>

            {/* Discount offer */}
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 mb-4">
              <div className="flex items-center gap-2 mb-2">
                <Zap className="w-4 h-4 text-amber-600" />
                <p className="text-xs font-bold text-amber-800">
                  Oferta especial para você não ir embora!
                </p>
              </div>
              <p className="text-xs text-amber-700 mb-2">
                Use o cupom abaixo e ganhe <strong>15% de desconto</strong> na sua compra de{' '}
                <strong>R$ {totalPrice.toFixed(2).replace('.', ',')}</strong>
              </p>
              <button
                onClick={handleCopy}
                className="w-full flex items-center justify-between gap-3 border-2 border-dashed border-amber-400 hover:border-amber-600 rounded-lg px-3 py-2 transition-all group bg-white"
              >
                <div className="flex items-center gap-2">
                  <Tag className="w-3.5 h-3.5 text-amber-500 group-hover:text-amber-700 transition-colors" />
                  <span className="text-sm font-black tracking-widest text-zinc-900">{COUPON_CODE}</span>
                </div>
                <span className={`text-xs font-semibold transition-colors ${copied ? 'text-emerald-600' : 'text-amber-500 group-hover:text-amber-700'}`}>
                  {copied ? '✓ Copiado!' : 'Copiar'}
                </span>
              </button>
            </div>

            {/* CTA */}
            <button
              onClick={handleGoToCheckout}
              className="w-full bg-zinc-900 hover:bg-zinc-700 active:scale-95 text-white font-black py-4 rounded-full transition-all text-sm shadow-lg shadow-zinc-900/20"
            >
              Finalizar minha compra agora →
            </button>

            <button
              onClick={handleClose}
              className="mt-3 w-full text-xs text-zinc-400 hover:text-zinc-600 underline transition-colors"
            >
              Não, prefiro perder o desconto
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ── GENERIC VERSION (no cart items) ──────────────────────
  return (
    <div
      className="fixed inset-0 z-[9999] flex items-end sm:items-center justify-center p-4"
      style={{ backgroundColor: 'rgba(0,0,0,0.55)' }}
      onClick={handleClose}
    >
      <div
        className="bg-white w-full max-w-sm rounded-2xl overflow-hidden shadow-2xl animate-in fade-in slide-in-from-bottom-6 duration-300 relative"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close */}
        <button
          onClick={handleClose}
          className="absolute top-3 right-3 z-10 p-1.5 rounded-full bg-black/5 hover:bg-black/10 transition-colors"
        >
          <X className="w-4 h-4 text-zinc-600" />
        </button>

        {/* Top dark band with logo */}
        <div className="relative bg-zinc-900 h-24 flex items-end justify-center pb-0">
          <div className="absolute -bottom-8 bg-black rounded-2xl p-3 shadow-lg border-2 border-white">
            <img src={crocaLogoWhite} alt="Crocá" className="h-9 w-auto" />
          </div>
        </div>

        {/* Body */}
        <div className="pt-14 pb-6 px-6 text-center">
          <h2 className="text-xl font-bold text-zinc-900 mb-3">
            Espera! Não vá ainda 🎁
          </h2>
          <p className="text-sm text-zinc-600 leading-relaxed mb-6">
            Que tal <strong className="text-zinc-900">15% de desconto</strong> na sua compra?
            Use o cupom abaixo e aproveite agora mesmo.
          </p>

          {/* Coupon box */}
          <button
            onClick={handleCopy}
            className="w-full flex items-center justify-between gap-3 border-2 border-dashed border-zinc-300 hover:border-zinc-900 rounded-xl px-4 py-3 transition-all group mb-4"
          >
            <div className="flex items-center gap-2">
              <Tag className="w-4 h-4 text-zinc-400 group-hover:text-zinc-900 transition-colors" />
              <span className="text-lg font-bold tracking-widest text-zinc-900">{COUPON_CODE}</span>
            </div>
            <span className={`text-xs font-semibold transition-colors ${copied ? 'text-emerald-600' : 'text-zinc-400 group-hover:text-zinc-900'}`}>
              {copied ? '✓ Copiado!' : 'Copiar'}
            </span>
          </button>

          {/* CTA */}
          <button
            onClick={handleClose}
            className="w-full bg-zinc-900 hover:bg-zinc-700 text-white font-semibold py-4 rounded-full transition-colors text-sm"
          >
            Usar meu desconto agora
          </button>

          <button
            onClick={handleClose}
            className="mt-4 text-xs text-zinc-400 hover:text-zinc-600 underline transition-colors"
          >
            Agora não
          </button>
        </div>
      </div>
    </div>
  );
}
