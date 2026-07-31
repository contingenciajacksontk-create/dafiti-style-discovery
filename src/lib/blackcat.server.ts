const BLACKCAT_API_URL = "https://api.blackcathub.com/api";

function apiKey(): string {
  const key = process.env.BLACKAT_API_KEY;
  if (!key) throw new Error("BLACKAT_API_KEY not configured");
  return key;
}

type CreateSaleInput = Record<string, any>;

export async function createSale(body: CreateSaleInput) {
  const {
    amount,
    paymentMethod,
    items,
    customer,
    shipping,
    externalRef,
    card,
    device,
    postbackUrl,
  } = body ?? {};

  if (!amount || !paymentMethod || !items || !customer) {
    return {
      success: false,
      message: "Missing required fields: amount, paymentMethod, items, customer",
    };
  }

  const payload: Record<string, unknown> = {
    amount,
    currency: "BRL",
    paymentMethod,
    items: (items as any[]).map((item) => ({
      title: item.title,
      unitPrice: item.unitPrice,
      quantity: item.quantity,
      tangible: true,
    })),
    customer: {
      name: customer.name,
      email: customer.email,
      phone: customer.phone,
      document: { number: customer.document, type: "cpf" },
    },
    externalRef: externalRef || `ORDER-${Date.now()}`,
  };

  if (shipping) {
    payload.shipping = {
      name: customer.name,
      street: shipping.street,
      number: shipping.number,
      complement: shipping.complement || "",
      neighborhood: shipping.neighborhood,
      city: shipping.city,
      state: shipping.state,
      zipCode: shipping.zipCode,
    };
  }

  if (paymentMethod === "pix") {
    payload.pix = { expiresInDays: 1 };
  }

  if (paymentMethod === "credit_card" && card) {
    payload.card = {
      number: card.number,
      holderName: card.holderName,
      expiryMonth: card.expirationMonth,
      expiryYear: card.expirationYear,
      cvv: card.cvv,
      installments: card.installments || 1,
    };
    if (device) payload.device = device;
  }

  if (postbackUrl) payload.postbackUrl = postbackUrl;

  const response = await fetch(`${BLACKCAT_API_URL}/sales/create-sale`, {
    method: "POST",
    headers: { "Content-Type": "application/json", "X-API-Key": apiKey() },
    body: JSON.stringify(payload),
  });

  const data = await response.json().catch(() => null);
  if (!response.ok) {
    console.error(`[BlackCat] create-sale failed [${response.status}]`, data);
  }
  return data ?? { success: false, message: `BlackCat error ${response.status}` };
}

export async function readSaleStatus(saleId: string) {
  const response = await fetch(`${BLACKCAT_API_URL}/sales/${saleId}/status`, {
    method: "GET",
    headers: { "X-API-Key": apiKey() },
  });

  const data: any = await response.json().catch(() => null);
  if (!response.ok) {
    console.error(`[BlackCat] status failed [${response.status}]`, data);
  }
  if (data?.data?.status) {
    data.data.status = String(data.data.status).toLowerCase();
  }
  return data ?? { success: false, message: `BlackCat error ${response.status}` };
}