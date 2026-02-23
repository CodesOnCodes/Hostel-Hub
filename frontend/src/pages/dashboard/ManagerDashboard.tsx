import { useState, useEffect } from "react";
import { dashboardService, type DashboardStats } from "@/services/dashboard";
import { StatsCard } from "@/components/shared/StatsCard";
import { LoadingState } from "@/components/shared/LoadingState";
import {
  BedDouble,
  CalendarCheck,
  TrendingUp,
  MessageSquareWarning,
} from "lucide-react";

export default function ManagerDashboard() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    dashboardService
      .getStats("manager")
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
        <h1 className="text-2xl font-bold text-foreground">Manager Dashboard</h1>
        <p className="text-sm text-muted-foreground">Manage your assigned hostel</p>
      </div>
      <div className="dashboard-grid">
        <StatsCard title="Total Rooms" value={stats?.total_rooms ?? 0} icon={BedDouble} />
        <StatsCard title="Active Bookings" value={stats?.total_bookings ?? 0} icon={CalendarCheck} />
        <StatsCard title="Occupancy Rate" value={`${stats?.occupancy_rate ?? 0}%`} icon={TrendingUp} />
        <StatsCard title="Open Complaints" value={stats?.pending_complaints ?? 0} icon={MessageSquareWarning} />
      </div>
    </div>
  );
}
