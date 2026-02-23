import { NavLink, useLocation } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  Building2,
  BedDouble,
  CalendarCheck,
  CreditCard,
  MessageSquareWarning,
  ChevronLeft,
  GraduationCap,
} from "lucide-react";
import { Button } from "@/components/ui/button";

interface AppSidebarProps {
  open: boolean;
  onToggle: () => void;
}

const adminLinks = [
  { to: "/admin", label: "Dashboard", icon: LayoutDashboard, end: true },
  { to: "/admin/hostels", label: "Hostels", icon: Building2 },
  { to: "/admin/rooms", label: "Rooms & Beds", icon: BedDouble },
  { to: "/admin/bookings", label: "Bookings", icon: CalendarCheck },
  { to: "/admin/payments", label: "Payments", icon: CreditCard },
  { to: "/admin/complaints", label: "Complaints", icon: MessageSquareWarning },
];

const managerLinks = [
  { to: "/manager", label: "Dashboard", icon: LayoutDashboard, end: true },
  { to: "/manager/rooms", label: "Rooms & Beds", icon: BedDouble },
  { to: "/manager/bookings", label: "Bookings", icon: CalendarCheck },
  { to: "/manager/complaints", label: "Complaints", icon: MessageSquareWarning },
];

const studentLinks = [
  { to: "/student", label: "Dashboard", icon: LayoutDashboard, end: true },
  { to: "/student/bookings", label: "My Bookings", icon: CalendarCheck },
  { to: "/student/payments", label: "Payments", icon: CreditCard },
  { to: "/student/complaints", label: "Complaints", icon: MessageSquareWarning },
];

export function AppSidebar({ open, onToggle }: AppSidebarProps) {
  const { user } = useAuth();
  const location = useLocation();

  const links =
    user?.role === "admin"
      ? adminLinks
      : user?.role === "manager"
      ? managerLinks
      : studentLinks;

  const roleLabel =
    user?.role === "admin"
      ? "Administrator"
      : user?.role === "manager"
      ? "Manager"
      : "Student";

  return (
    <aside
      className={cn(
        "sticky top-0 z-40 flex h-screen flex-col border-r border-border bg-card transition-all duration-200",
        open ? "w-60" : "w-0 -ml-px overflow-hidden lg:w-16"
      )}
    >
      {/* Logo */}
      <div className="flex h-14 items-center justify-between border-b border-border px-4">
        {open && (
          <div className="flex items-center gap-2">
            <GraduationCap className="h-6 w-6 text-primary" />
            <span className="text-sm font-bold text-foreground">HostelHub</span>
          </div>
        )}
        <Button
          variant="ghost"
          size="icon"
          onClick={onToggle}
          className="hidden lg:flex"
        >
          <ChevronLeft
            className={cn(
              "h-4 w-4 transition-transform",
              !open && "rotate-180"
            )}
          />
        </Button>
      </div>

      {/* Role badge */}
      {open && (
        <div className="border-b border-border px-4 py-3">
          <span className="inline-block rounded-md bg-primary/10 px-2 py-0.5 text-xs font-medium text-primary">
            {roleLabel}
          </span>
        </div>
      )}

      {/* Nav links */}
      <nav className="flex-1 space-y-1 overflow-auto px-2 py-3">
        {links.map((link) => {
          const isActive = link.end
            ? location.pathname === link.to
            : location.pathname.startsWith(link.to);

          return (
            <NavLink
              key={link.to}
              to={link.to}
              className={cn(
                "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors",
                isActive
                  ? "bg-primary/10 text-primary"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              )}
            >
              <link.icon className="h-4 w-4 shrink-0" />
              {open && <span>{link.label}</span>}
            </NavLink>
          );
        })}
      </nav>
    </aside>
  );
}
