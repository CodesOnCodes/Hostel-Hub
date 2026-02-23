import { useState, useEffect } from "react";
import { bookingService, type Booking } from "@/services/bookings";
import { LoadingState } from "@/components/shared/LoadingState";
import { EmptyState } from "@/components/shared/EmptyState";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { TableFilters } from "@/components/shared/TableFilters";
import { PaginationControls } from "@/components/shared/PaginationControls";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";
import { Plus, CalendarCheck } from "lucide-react";

export default function BookingsPage() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    setLoading(true);
    const params: Record<string, string | number> = { page, search };
    if (statusFilter !== "all") params.status = statusFilter;
    bookingService
      .list(params)
      .then((res) => {
        setBookings(res.data.results);
        setTotalPages(Math.ceil(res.data.count / 10));
      })
      .catch(() => setBookings([]))
      .finally(() => setLoading(false));
  }, [page, search, statusFilter]);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Bookings</h1>
          <p className="text-sm text-muted-foreground">Manage student bookings and reservations</p>
        </div>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          New Booking
        </Button>
      </div>

      <Card className="border-border">
        <div className="p-4">
          <TableFilters
            searchPlaceholder="Search bookings..."
            searchValue={search}
            onSearchChange={setSearch}
            filters={[
              {
                label: "Status",
                value: statusFilter,
                onChange: setStatusFilter,
                options: [
                  { label: "Pending", value: "pending" },
                  { label: "Confirmed", value: "confirmed" },
                  { label: "Checked In", value: "checked_in" },
                  { label: "Cancelled", value: "cancelled" },
                ],
              },
            ]}
          />
        </div>

        {loading ? (
          <LoadingState />
        ) : bookings.length === 0 ? (
          <EmptyState
            title="No bookings found"
            description="Bookings will appear here once created."
            icon={<CalendarCheck className="h-8 w-8 text-muted-foreground" />}
          />
        ) : (
          <>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Student</TableHead>
                  <TableHead>Hostel</TableHead>
                  <TableHead>Room</TableHead>
                  <TableHead>Check-in</TableHead>
                  <TableHead>Check-out</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {bookings.map((b) => (
                  <TableRow key={b.id}>
                    <TableCell className="font-medium">{b.student_name}</TableCell>
                    <TableCell>{b.hostel_name}</TableCell>
                    <TableCell>{b.room_number}</TableCell>
                    <TableCell className="text-muted-foreground">{b.check_in}</TableCell>
                    <TableCell className="text-muted-foreground">{b.check_out}</TableCell>
                    <TableCell>${b.total_amount}</TableCell>
                    <TableCell><StatusBadge status={b.status} /></TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
            <PaginationControls currentPage={page} totalPages={totalPages} onPageChange={setPage} />
          </>
        )}
      </Card>
    </div>
  );
}
