import api from "./api";
import type { PaginatedResponse } from "./hostels";

export interface Booking {
  id: string;
  student_name: string;
  student_email: string;
  hostel_name: string;
  room_number: string;
  bed_number: string;
  check_in: string;
  check_out: string;
  status: "pending" | "confirmed" | "checked_in" | "checked_out" | "cancelled";
  total_amount: number;
  created_at: string;
}

export const bookingService = {
  list: (params?: Record<string, string | number>) =>
    api.get<PaginatedResponse<Booking>>("/bookings", { params }),

  get: (id: string) => api.get<Booking>(`/bookings/${id}`),

  create: (data: Partial<Booking>) => api.post<Booking>("/bookings", data),

  update: (id: string, data: Partial<Booking>) =>
    api.put<Booking>(`/bookings/${id}`, data),

  cancel: (id: string) => api.post(`/bookings/${id}/cancel`),

  approve: (id: string) => api.post(`/bookings/${id}/approve`),
};
