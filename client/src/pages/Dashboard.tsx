import { useAuth } from "@/_core/hooks/useAuth";
import { useLocation } from "wouter";
import { useEffect } from "react";
import { Loader2 } from "lucide-react";
import DonorDashboard from "./dashboards/DonorDashboard";
import HospitalDashboard from "./dashboards/HospitalDashboard";
import PatientDashboard from "./dashboards/PatientDashboard";
import AdminDashboard from "./dashboards/AdminDashboard";

export default function Dashboard() {
  const { user, isAuthenticated, loading } = useAuth();
  const [, navigate] = useLocation();

  useEffect(() => {
    if (!loading && !isAuthenticated) {
      navigate("/");
    }
  }, [loading, isAuthenticated, navigate]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-white via-blue-50 to-red-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
        <Loader2 className="w-8 h-8 animate-spin text-red-600" />
      </div>
    );
  }

  if (!isAuthenticated || !user) {
    return null;
  }

  switch (user.role) {
    case "donor":
      return <DonorDashboard />;
    case "hospital":
      return <HospitalDashboard />;
    case "patient":
      return <PatientDashboard />;
    case "admin":
      return <AdminDashboard />;
    default:
      return (
        <div className="min-h-screen flex items-center justify-center">
          <p>Unknown role: {user.role}</p>
        </div>
      );
  }
}
