import { createPaymentFn, checkPaymentStatusFn } from "./payments.functions";

type Result = { data: any; error: Error | null };

export async function createPayment(body: Record<string, unknown>): Promise<Result> {
  try {
    return { data: await createPaymentFn({ data: body }), error: null };
  } catch (error) {
    console.error("createPayment failed", error);
    return { data: null, error: error as Error };
  }
}

export async function checkPaymentStatus(saleId: string): Promise<Result> {
  try {
    return { data: await checkPaymentStatusFn({ data: { saleId } }), error: null };
  } catch (error) {
    console.error("checkPaymentStatus failed", error);
    return { data: null, error: error as Error };
  }
}