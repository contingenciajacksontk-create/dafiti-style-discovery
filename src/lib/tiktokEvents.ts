import { supabase } from '@/integrations/supabase/client';

const PIXEL_IDS = ['D6Q2F5JC77U91GKNLUSG', 'D6S4JIBC77U3V2TBU6RG', 'D6NNSNJC77U6132TP370', 'D6T9L7RC77U5JNGTHCGG', 'D6T9H2RC77U3TDO68ESG', 'D6NNJGRC77UCBL6SJA1G', 'D6TG273C77U5DHRLBK70', 'D6QN6DRC77U2OTKER3N0', 'D6SVT6BC77U46ATPU040', 'D70HQMBC77U1H2EM8AB0', 'D7JT8NBC77U8847EOQ30', 'D7JTJ93C77U23SHA74L0'];

const getVisitorId = () => localStorage.getItem('shopify_visitor_id') || 'unknown';

async function sendServerEvent(
  eventName: string,
  properties?: Record<string, unknown>,
  userProps?: Record<string, unknown>
) {
  try {
    await Promise.all(
      PIXEL_IDS.map((pixelId) =>
        supabase.functions.invoke('tiktok-events', {
          body: {
            pixel_id: pixelId,
            event_name: eventName,
            event_id: `${eventName}_${Date.now()}`,
            user: {
              visitor_id: getVisitorId(),
              page_url: window.location.href,
              referrer: document.referrer,
              user_agent: navigator.userAgent,
              ...userProps,
            },
            properties,
          },
        })
      )
    );
  } catch (err) {
    console.error('[TikTok Server Event] Failed:', err);
  }
}

/** Fire a client-side event on ALL pixel instances */
function fireClientEvent(eventName: string, params: Record<string, unknown>) {
  if (typeof window === 'undefined' || !(window as any).ttq) return;

  // Fire on each specific pixel instance
  PIXEL_IDS.forEach((pixelId) => {
    try {
      (window as any).ttq.instance(pixelId).track(eventName, params);
    } catch (_) {
      // silently ignore if instance not available
    }
  });

  // Also fire on global ttq as safety net
  try {
    (window as any).ttq.track(eventName, params);
  } catch (_) {
    // ignore
  }
}

// ─── Page View ───────────────────────────────────────────────────────────────
export function trackTikTokPageView() {
  if ((window as any).ttq) {
    (window as any).ttq.page();
  }
  sendServerEvent('PageView');
}

// ─── View Content ─────────────────────────────────────────────────────────────
export function trackTikTokViewContent(
  productId: string,
  productTitle: string,
  price: string
) {
  const value = parseFloat(price);
  fireClientEvent('ViewContent', {
    value,
    currency: 'BRL',
    contents: [{ content_id: productId, content_name: productTitle, quantity: 1, price: value }],
  });
  sendServerEvent('ViewContent', {
    value,
    currency: 'BRL',
    content_id: productId,
    content_name: productTitle,
    quantity: 1,
    contents: [{ content_id: productId, content_name: productTitle, quantity: 1, price: value }],
  });
}

// ─── Add to Cart ──────────────────────────────────────────────────────────────
export function trackTikTokAddToCart(
  variantId: string,
  productTitle: string,
  price: string,
  quantity: number
) {
  const value = parseFloat(price) * quantity;
  fireClientEvent('AddToCart', {
    value,
    currency: 'BRL',
    contents: [{ content_id: variantId, content_name: productTitle, quantity, price: parseFloat(price) }],
  });
  sendServerEvent('AddToCart', {
    value,
    currency: 'BRL',
    content_id: variantId,
    content_name: productTitle,
    quantity,
    contents: [{ content_id: variantId, content_name: productTitle, quantity, price: parseFloat(price) }],
  });
  console.log('[TikTok] AddToCart fired — variant:', variantId, 'value:', value);
}

// ─── Initiate Checkout ────────────────────────────────────────────────────────
export function trackTikTokInitiateCheckout(
  totalValue: number,
  itemCount: number,
  contents?: Array<{ content_id: string; content_name: string; quantity: number; price: number }>
) {
  fireClientEvent('InitiateCheckout', {
    value: totalValue,
    currency: 'BRL',
    num_items: itemCount,
    contents: contents || [],
  });
  sendServerEvent('InitiateCheckout', {
    value: totalValue,
    currency: 'BRL',
    quantity: itemCount,
    contents: contents || [],
  });
  console.log('[TikTok] InitiateCheckout fired — value:', totalValue, 'items:', itemCount);
}

// ─── Add Payment Info ─────────────────────────────────────────────────────────
export function trackTikTokAddPaymentInfo(
  totalValue: number,
  paymentMethod: string,
  contents?: Array<{ content_id: string; content_name: string; quantity: number; price: number }>
) {
  fireClientEvent('AddPaymentInfo', {
    value: totalValue,
    currency: 'BRL',
    contents: contents || [],
  });
  sendServerEvent('AddPaymentInfo', {
    value: totalValue,
    currency: 'BRL',
    payment_method: paymentMethod,
    contents: contents || [],
  });
  console.log('[TikTok] AddPaymentInfo fired — value:', totalValue, 'method:', paymentMethod);
}

// ─── Complete Payment ─────────────────────────────────────────────────────────
export function trackTikTokCompletePayment(
  orderId: string,
  total: number,
  items: Array<{ variantId?: string; title: string; quantity: number; price: string }>,
  userEmail?: string,
  userPhone?: string
) {
  const contents = items.map((item) => ({
    content_id: item.variantId || item.title,
    content_name: item.title,
    quantity: item.quantity,
    price: parseFloat(item.price),
  }));

  fireClientEvent('CompletePayment', {
    value: total,
    currency: 'BRL',
    order_id: orderId,
    contents,
  });
  sendServerEvent(
    'CompletePayment',
    {
      value: total,
      currency: 'BRL',
      order_id: orderId,
      contents,
    },
    { email: userEmail, phone: userPhone }
  );
  console.log('[TikTok] CompletePayment fired — orderId:', orderId, 'total:', total);
}

// ─── Purchase / Place An Order ────────────────────────────────────────────────
export function trackTikTokPurchase(
  orderId: string,
  total: number,
  items: Array<{ variantId?: string; title: string; quantity: number; price: string }>,
  userEmail?: string,
  userPhone?: string
) {
  const contents = items.map((item) => ({
    content_id: item.variantId || item.title,
    content_name: item.title,
    quantity: item.quantity,
    price: parseFloat(item.price),
  }));

  fireClientEvent('PlaceAnOrder', {
    value: total,
    currency: 'BRL',
    order_id: orderId,
    contents,
  });
  sendServerEvent(
    'PlaceAnOrder',
    { value: total, currency: 'BRL', order_id: orderId, contents },
    { email: userEmail, phone: userPhone }
  );
  console.log('[TikTok] PlaceAnOrder fired — orderId:', orderId, 'total:', total);
}
