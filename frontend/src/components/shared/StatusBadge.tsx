import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

type StatusVariant = "success" | "warning" | "destructive" | "info" | "default";

const variantMap: Record<string, StatusVariant> = {
  active: "success",
  confirmed: "success",
  completed: "success",
  resolved: "success",
  checked_in: "success",
  available: "success",
  pending: "warning",
  in_progress: "warning",
  reserved: "warning",
  open: "info",
  inactive: "default",
  cancelled: "destructive",
  failed: "destructive",
  closed: "default",
  full: "default",
  maintenance: "warning",
  checked_out: "default",
  refunded: "info",
  occupied: "info",
};

const variantStyles: Record<StatusVariant, string> = {
  success: "bg-success/10 text-success border-success/20",
  warning: "bg-warning/10 text-warning border-warning/20",
  destructive: "bg-destructive/10 text-destructive border-destructive/20",
  info: "bg-info/10 text-info border-info/20",
  default: "bg-muted text-muted-foreground border-border",
};

interface StatusBadgeProps {
  status: string;
  className?: string;
}

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const variant = variantMap[status] || "default";
  return (
    <Badge
      variant="outline"
      className={cn("text-xs font-medium capitalize", variantStyles[variant], className)}
    >
      {status.replace(/_/g, " ")}
    </Badge>
  );
}
