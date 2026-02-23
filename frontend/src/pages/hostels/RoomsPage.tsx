import { useState, useEffect } from "react";
import { hostelService, type Room } from "@/services/hostels";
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
import { Plus, BedDouble } from "lucide-react";

export default function RoomsPage() {
  const [rooms, setRooms] = useState<Room[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    setLoading(true);
    const params: Record<string, string | number> = { page, search };
    if (statusFilter !== "all") params.status = statusFilter;
    hostelService
      .listRooms(undefined, params)
      .then((res) => {
        setRooms(res.data.results);
        setTotalPages(Math.ceil(res.data.count / 10));
      })
      .catch(() => setRooms([]))
      .finally(() => setLoading(false));
  }, [page, search, statusFilter]);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Rooms & Beds</h1>
          <p className="text-sm text-muted-foreground">Manage room allocations and bed assignments</p>
        </div>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          Add Room
        </Button>
      </div>

      <Card className="border-border">
        <div className="p-4">
          <TableFilters
            searchPlaceholder="Search rooms..."
            searchValue={search}
            onSearchChange={setSearch}
            filters={[
              {
                label: "Status",
                value: statusFilter,
                onChange: setStatusFilter,
                options: [
                  { label: "Available", value: "available" },
                  { label: "Full", value: "full" },
                  { label: "Maintenance", value: "maintenance" },
                ],
              },
            ]}
          />
        </div>

        {loading ? (
          <LoadingState />
        ) : rooms.length === 0 ? (
          <EmptyState
            title="No rooms found"
            description="Add rooms to your hostels."
            actionLabel="Add Room"
            onAction={() => {}}
            icon={<BedDouble className="h-8 w-8 text-muted-foreground" />}
          />
        ) : (
          <>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Room #</TableHead>
                  <TableHead>Floor</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Capacity</TableHead>
                  <TableHead>Occupied</TableHead>
                  <TableHead>Price/Bed</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {rooms.map((r) => (
                  <TableRow key={r.id}>
                    <TableCell className="font-medium">{r.room_number}</TableCell>
                    <TableCell>{r.floor}</TableCell>
                    <TableCell className="capitalize">{r.type}</TableCell>
                    <TableCell>{r.capacity}</TableCell>
                    <TableCell>{r.occupied}/{r.capacity}</TableCell>
                    <TableCell>${r.price_per_bed}</TableCell>
                    <TableCell><StatusBadge status={r.status} /></TableCell>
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
