import api from "./api";
import type { PaginatedResponse } from "./hostels";

export interface Complaint {
  id: string;
  student_name: string;
  hostel_name: string;
  room_number: string;
  category: "maintenance" | "noise" | "cleanliness" | "security" | "other";
  subject: string;
  description: string;
  priority: "low" | "medium" | "high" | "urgent";
  status: "open" | "in_progress" | "resolved" | "closed";
  created_at: string;
  resolved_at?: string;
}

export const complaintService = {
  list: (params?: Record<string, string | number>) =>
    api.get<PaginatedResponse<Complaint>>("/complaints", { params }),

  get: (id: string) => api.get<Complaint>(`/complaints/${id}`),

  create: (data: Partial<Complaint>) =>
    api.post<Complaint>("/complaints", data),

  update: (id: string, data: Partial<Complaint>) =>
    api.put<Complaint>(`/complaints/${id}`, data),

  resolve: (id: string) => api.post(`/complaints/${id}/resolve`),
};
