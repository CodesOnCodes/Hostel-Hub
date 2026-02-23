import { useState, useEffect } from "react";
import { complaintService, type Complaint } from "@/services/complaints";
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
import { Plus, MessageSquareWarning } from "lucide-react";

export default function ComplaintsPage() {
  const [complaints, setComplaints] = useState<Complaint[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [priorityFilter, setPriorityFilter] = useState("all");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    setLoading(true);
    const params: Record<string, string | number> = { page, search };
    if (statusFilter !== "all") params.status = statusFilter;
    if (priorityFilter !== "all") params.priority = priorityFilter;
    complaintService
      .list(params)
      .then((res) => {
        setComplaints(res.data.results);
        setTotalPages(Math.ceil(res.data.count / 10));
      })
      .catch(() => setComplaints([]))
      .finally(() => setLoading(false));
  }, [page, search, statusFilter, priorityFilter]);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Complaints</h1>
          <p className="text-sm text-muted-foreground">Track and resolve student complaints</p>
        </div>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          New Complaint
        </Button>
      </div>

      <Card className="border-border">
        <div className="p-4">
          <TableFilters
            searchPlaceholder="Search complaints..."
            searchValue={search}
            onSearchChange={setSearch}
            filters={[
              {
                label: "Status",
                value: statusFilter,
                onChange: setStatusFilter,
                options: [
                  { label: "Open", value: "open" },
                  { label: "In Progress", value: "in_progress" },
                  { label: "Resolved", value: "resolved" },
                  { label: "Closed", value: "closed" },
                ],
              },
              {
                label: "Priority",
                value: priorityFilter,
                onChange: setPriorityFilter,
                options: [
                  { label: "Low", value: "low" },
                  { label: "Medium", value: "medium" },
                  { label: "High", value: "high" },
                  { label: "Urgent", value: "urgent" },
                ],
              },
            ]}
          />
        </div>

        {loading ? (
          <LoadingState />
        ) : complaints.length === 0 ? (
          <EmptyState
            title="No complaints found"
            description="All complaints will be listed here."
            icon={<MessageSquareWarning className="h-8 w-8 text-muted-foreground" />}
          />
        ) : (
          <>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Subject</TableHead>
                  <TableHead>Student</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead>Priority</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {complaints.map((c) => (
                  <TableRow key={c.id}>
                    <TableCell className="font-medium">{c.subject}</TableCell>
                    <TableCell>{c.student_name}</TableCell>
                    <TableCell className="capitalize">{c.category}</TableCell>
                    <TableCell><StatusBadge status={c.priority} /></TableCell>
                    <TableCell className="text-muted-foreground">{c.created_at}</TableCell>
                    <TableCell><StatusBadge status={c.status} /></TableCell>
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
