import { useState, useEffect } from "react";
import { dashboardService, type DashboardStats } from "@/services/dashboard";
import { StatsCard } from "@/components/shared/StatsCard";
import { LoadingState } from "@/components/shared/LoadingState";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Building2,
  BedDouble,
  Users,
  CalendarCheck,
  TrendingUp,
  DollarSign,
  MessageSquareWarning,
  CreditCard,
} from "lucide-react";

export default function AdminDashboard() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    dashboardService
      .getStats("admin")
      .then((res) => setStats(res.data))
      .catch(() =>
        setStats({
          total_hostels: 0,
          total_rooms: 0,
          total_students: 0,
          total_bookings: 0,
          occupancy_rate: 0,
          revenue_this_month: 0,
          pending_complaints: 0,
          pending_payments: 0,
        })
      )
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <LoadingState />;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Admin Dashboard</h1>
        <p className="text-sm text-muted-foreground">
          Overview of your hostel management system
        </p>
      </div>

      <div className="dashboard-grid">
        <StatsCard
          title="Total Hostels"
          value={stats?.total_hostels ?? 0}
          icon={Building2}
        />
        <StatsCard
          title="Total Rooms"
          value={stats?.total_rooms ?? 0}
          icon={BedDouble}
        />
        <StatsCard
          title="Total Students"
          value={stats?.total_students ?? 0}
          icon={Users}
        />
        <StatsCard
          title="Active Bookings"
          value={stats?.total_bookings ?? 0}
          icon={CalendarCheck}
        />
        <StatsCard
          title="Occupancy Rate"
          value={`${stats?.occupancy_rate ?? 0}%`}
          icon={TrendingUp}
        />
        <StatsCard
          title="Revenue (Month)"
          value={`$${(stats?.revenue_this_month ?? 0).toLocaleString()}`}
          icon={DollarSign}
        />
        <StatsCard
          title="Pending Complaints"
          value={stats?.pending_complaints ?? 0}
          icon={MessageSquareWarning}
        />
        <StatsCard
          title="Pending Payments"
          value={stats?.pending_payments ?? 0}
          icon={CreditCard}
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Recent Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              Activity feed will load from the API.
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm text-muted-foreground">
            <p>• Manage hostels and rooms</p>
            <p>• Review pending bookings</p>
            <p>• Process payments</p>
            <p>• Handle complaints</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
