import api from "./api";
import type { PaginatedResponse } from "./hostels";

export interface Payment {
  id: string;
  booking_id: string;
  student_name: string;
  amount: number;
  method: "card" | "bank_transfer" | "cash" | "mobile_money";
  status: "pending" | "completed" | "failed" | "refunded";
  reference: string;
  created_at: string;
}

export const paymentService = {
  list: (params?: Record<string, string | number>) =>
    api.get<PaginatedResponse<Payment>>("/payments", { params }),

  get: (id: string) => api.get<Payment>(`/payments/${id}`),

  create: (data: Partial<Payment>) => api.post<Payment>("/payments", data),

  refund: (id: string) => api.post(`/payments/${id}/refund`),
};
