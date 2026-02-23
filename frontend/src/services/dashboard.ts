import api from "./api";

export interface DashboardStats {
  total_hostels: number;
  total_rooms: number;
  total_students: number;
  total_bookings: number;
  occupancy_rate: number;
  revenue_this_month: number;
  pending_complaints: number;
  pending_payments: number;
}

export interface RecentActivity {
  id: string;
  type: "booking" | "payment" | "complaint" | "check_in" | "check_out";
  description: string;
  timestamp: string;
}

export const dashboardService = {
  getStats: (role?: string) =>
    api.get<DashboardStats>("/dashboard/stats", { params: { role } }),

  getRecentActivity: () =>
    api.get<RecentActivity[]>("/dashboard/activity"),
};
