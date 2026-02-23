import { useState, useEffect } from "react";
import { paymentService, type Payment } from "@/services/payments";
import { LoadingState } from "@/components/shared/LoadingState";
import { EmptyState } from "@/components/shared/EmptyState";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { TableFilters } from "@/components/shared/TableFilters";
import { PaginationControls } from "@/components/shared/PaginationControls";
import { Card } from "@/components/ui/card";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";
import { CreditCard } from "lucide-react";

export default function PaymentsPage() {
  const [payments, setPayments] = useState<Payment[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    setLoading(true);
    const params: Record<string, string | number> = { page, search };
    if (statusFilter !== "all") params.status = statusFilter;
    paymentService
      .list(params)
      .then((res) => {
        setPayments(res.data.results);
        setTotalPages(Math.ceil(res.data.count / 10));
      })
      .catch(() => setPayments([]))
      .finally(() => setLoading(false));
  }, [page, search, statusFilter]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Payments</h1>
        <p className="text-sm text-muted-foreground">Track all payment transactions</p>
      </div>

      <Card className="border-border">
        <div className="p-4">
          <TableFilters
            searchPlaceholder="Search payments..."
            searchValue={search}
            onSearchChange={setSearch}
            filters={[
              {
                label: "Status",
                value: statusFilter,
                onChange: setStatusFilter,
                options: [
                  { label: "Pending", value: "pending" },
                  { label: "Completed", value: "completed" },
                  { label: "Failed", value: "failed" },
                  { label: "Refunded", value: "refunded" },
                ],
              },
            ]}
          />
        </div>

        {loading ? (
          <LoadingState />
        ) : payments.length === 0 ? (
          <EmptyState
            title="No payments found"
            description="Payment records will appear here."
            icon={<CreditCard className="h-8 w-8 text-muted-foreground" />}
          />
        ) : (
          <>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Reference</TableHead>
                  <TableHead>Student</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Method</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {payments.map((p) => (
                  <TableRow key={p.id}>
                    <TableCell className="font-mono text-xs">{p.reference}</TableCell>
                    <TableCell className="font-medium">{p.student_name}</TableCell>
                    <TableCell>${p.amount}</TableCell>
                    <TableCell className="capitalize">{p.method.replace("_", " ")}</TableCell>
                    <TableCell className="text-muted-foreground">{p.created_at}</TableCell>
                    <TableCell><StatusBadge status={p.status} /></TableCell>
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
