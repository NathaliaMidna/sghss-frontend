import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { Toaster } from "@/app/components/ui/sonner";
import { LoginPage } from "@/app/components/login-page";
import { PatientDashboard } from "@/app/components/patient-dashboard";
import { AppointmentScheduling } from "@/app/components/appointment-scheduling";
import { TeleconsultationView } from "@/app/components/teleconsultation-view";
import { AppointmentsList } from "@/app/components/appointments-list";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route
          path="/dashboard"
          element={<PatientDashboard />}
        />
        <Route
          path="/agendar"
          element={<AppointmentScheduling />}
        />
        <Route
          path="/teleconsulta"
          element={<TeleconsultationView />}
        />
        <Route
          path="/consultas"
          element={<AppointmentsList />}
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <Toaster />
    </BrowserRouter>
  );
}