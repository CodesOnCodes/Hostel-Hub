import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import { DashboardLayout } from "@/components/layout/DashboardLayout";

import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import LoginPage from "./pages/auth/LoginPage";
import RegisterPage from "./pages/auth/RegisterPage";
import AdminDashboard from "./pages/dashboard/AdminDashboard";
import ManagerDashboard from "./pages/dashboard/ManagerDashboard";
import StudentDashboard from "./pages/dashboard/StudentDashboard";
import HostelsPage from "./pages/hostels/HostelsPage";
import RoomsPage from "./pages/hostels/RoomsPage";
import BookingsPage from "./pages/bookings/BookingsPage";
import PaymentsPage from "./pages/payments/PaymentsPage";
import ComplaintsPage from "./pages/complaints/ComplaintsPage";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <AuthProvider>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />

            {/* Admin routes */}
            <Route
              element={
                <ProtectedRoute allowedRoles={["admin"]}>
                  <DashboardLayout />
                </ProtectedRoute>
              }
            >
              <Route path="/admin" element={<AdminDashboard />} />
              <Route path="/admin/hostels" element={<HostelsPage />} />
              <Route path="/admin/rooms" element={<RoomsPage />} />
              <Route path="/admin/bookings" element={<BookingsPage />} />
              <Route path="/admin/payments" element={<PaymentsPage />} />
              <Route path="/admin/complaints" element={<ComplaintsPage />} />
            </Route>

            {/* Manager routes */}
            <Route
              element={
                <ProtectedRoute allowedRoles={["manager"]}>
                  <DashboardLayout />
                </ProtectedRoute>
              }
            >
              <Route path="/manager" element={<ManagerDashboard />} />
              <Route path="/manager/rooms" element={<RoomsPage />} />
              <Route path="/manager/bookings" element={<BookingsPage />} />
              <Route path="/manager/complaints" element={<ComplaintsPage />} />
            </Route>

            {/* Student routes */}
            <Route
              element={
                <ProtectedRoute allowedRoles={["student"]}>
                  <DashboardLayout />
                </ProtectedRoute>
              }
            >
              <Route path="/student" element={<StudentDashboard />} />
              <Route path="/student/bookings" element={<BookingsPage />} />
              <Route path="/student/payments" element={<PaymentsPage />} />
              <Route path="/student/complaints" element={<ComplaintsPage />} />
            </Route>

            <Route path="*" element={<NotFound />} />
          </Routes>
        </AuthProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
