import { useState, useEffect } from "react";
import { hostelService, type Hostel } from "@/services/hostels";
import { LoadingState } from "@/components/shared/LoadingState";
import { EmptyState } from "@/components/shared/EmptyState";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { TableFilters } from "@/components/shared/TableFilters";
import { PaginationControls } from "@/components/shared/PaginationControls";
import { ConfirmDialog } from "@/components/shared/ConfirmDialog";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Plus, Pencil, Trash2, Building2 } from "lucide-react";
import { toast } from "sonner";

export default function HostelsPage() {
  const [hostels, setHostels] = useState<Hostel[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const fetchHostels = () => {
    setLoading(true);
    const params: Record<string, string | number> = { page, search };
    if (statusFilter !== "all") params.status = statusFilter;
    hostelService
      .list(params)
      .then((res) => {
        setHostels(res.data.results);
        setTotalPages(Math.ceil(res.data.count / 10));
      })
      .catch(() => setHostels([]))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchHostels();
  }, [page, search, statusFilter]);

  const handleDelete = () => {
    if (!deleteId) return;
    hostelService
      .delete(deleteId)
      .then(() => {
        toast.success("Hostel deleted");
        fetchHostels();
      })
      .catch(() => toast.error("Failed to delete"))
      .finally(() => setDeleteId(null));
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Hostels</h1>
          <p className="text-sm text-muted-foreground">Manage all registered hostels</p>
        </div>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          Add Hostel
        </Button>
      </div>

      <Card className="border-border">
        <div className="p-4">
          <TableFilters
            searchPlaceholder="Search hostels..."
            searchValue={search}
            onSearchChange={setSearch}
            filters={[
              {
                label: "Status",
                value: statusFilter,
                onChange: setStatusFilter,
                options: [
                  { label: "Active", value: "active" },
                  { label: "Inactive", value: "inactive" },
                ],
              },
            ]}
          />
        </div>

        {loading ? (
          <LoadingState />
        ) : hostels.length === 0 ? (
          <EmptyState
            title="No hostels found"
            description="Add your first hostel to get started."
            actionLabel="Add Hostel"
            onAction={() => {}}
            icon={<Building2 className="h-8 w-8 text-muted-foreground" />}
          />
        ) : (
          <>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Address</TableHead>
                  <TableHead>Manager</TableHead>
                  <TableHead>Rooms</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="w-24">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {hostels.map((h) => (
                  <TableRow key={h.id}>
                    <TableCell className="font-medium">{h.name}</TableCell>
                    <TableCell className="text-muted-foreground">{h.address}</TableCell>
                    <TableCell>{h.manager_name}</TableCell>
                    <TableCell>
                      {h.occupied_rooms}/{h.total_rooms}
                    </TableCell>
                    <TableCell>
                      <StatusBadge status={h.status} />
                    </TableCell>
                    <TableCell>
                      <div className="flex gap-1">
                        <Button variant="ghost" size="icon">
                          <Pencil className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => setDeleteId(h.id)}
                        >
                          <Trash2 className="h-4 w-4 text-destructive" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
            <PaginationControls
              currentPage={page}
              totalPages={totalPages}
              onPageChange={setPage}
            />
          </>
        )}
      </Card>

      <ConfirmDialog
        open={!!deleteId}
        onOpenChange={() => setDeleteId(null)}
        title="Delete Hostel"
        description="Are you sure? This action cannot be undone."
        confirmLabel="Delete"
        onConfirm={handleDelete}
        destructive
      />
    </div>
  );
}
