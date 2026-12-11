import { createServerFn } from "@tanstack/react-start";

export const createPaymentFn = createServerFn({ method: "POST" })
  .validator((data: Record<string, unknown>) => data)
  .handler(async ({ data }) => {
    const { createSale } = await import("./blackcat.server");
    return createSale(data);
  });

export const checkPaymentStatusFn = createServerFn({ method: "POST" })
  .validator((data: { saleId: string }) => {
    if (!data?.saleId) throw new Error("saleId is required");
    return data;
  })
  .handler(async ({ data }) => {
    const { readSaleStatus } = await import("./blackcat.server");
    return readSaleStatus(data.saleId);
  });
