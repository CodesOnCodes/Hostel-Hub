import { useState, useEffect } from "react";
import { dashboardService, type DashboardStats } from "@/services/dashboard";
import { StatsCard } from "@/components/shared/StatsCard";
import { LoadingState } from "@/components/shared/LoadingState";
import {
  CalendarCheck,
  CreditCard,
  MessageSquareWarning,
  BedDouble,
} from "lucide-react";

export default function StudentDashboard() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    dashboardService
      .getStats("student")
      .then((res) => setStats(res.data))
      .catch(() =>
        setStats({
          total_hostels: 0, total_rooms: 0, total_students: 0,
          total_bookings: 0, occupancy_rate: 0, revenue_this_month: 0,
          pending_complaints: 0, pending_payments: 0,
        })
      )
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <LoadingState />;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Student Dashboard</h1>
        <p className="text-sm text-muted-foreground">Your hostel overview</p>
      </div>
      <div className="dashboard-grid">
        <StatsCard title="My Room" value={stats?.total_rooms ? "Assigned" : "None"} icon={BedDouble} />
        <StatsCard title="Bookings" value={stats?.total_bookings ?? 0} icon={CalendarCheck} />
        <StatsCard title="Pending Payments" value={stats?.pending_payments ?? 0} icon={CreditCard} />
        <StatsCard title="My Complaints" value={stats?.pending_complaints ?? 0} icon={MessageSquareWarning} />
      </div>
    </div>
  );
}
