import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider, useAuth } from "@/context/AuthContext";
import { AppProvider } from "@/context/AppContext";
import ProtectedRoute from "@/components/layout/ProtectedRoute";

// Public pages
import Landing from "./pages/Landing";
import About from "./pages/About";
import Login from "./pages/Login";
import Register from "./pages/Register";
import NotFound from "./pages/NotFound";

// Doctor pages
import DoctorDashboard from "./pages/doctor/DoctorDashboard";
import DoctorPatients from "./pages/doctor/DoctorPatients";
import PatientDetail from "./pages/doctor/PatientDetail";
import DoctorAppointments from "./pages/doctor/DoctorAppointments";
import DoctorProfile from "./pages/doctor/DoctorProfile";

// Patient pages
import PatientDashboard from "./pages/patient/PatientDashboard";
import PatientRecovery from "./pages/patient/PatientRecovery";
import PatientRecords from "./pages/patient/PatientRecords";
import PatientAppointments from "./pages/patient/PatientAppointments";
import PatientRehabilitation from "./pages/patient/PatientRehabilitation";
import PatientCommunity from "./pages/patient/PatientCommunity";
import PatientProfile from "./pages/patient/PatientProfile";

// Rehab pages
import RehabDashboard from "./pages/rehab/RehabDashboard";
import RehabPatients from "./pages/rehab/RehabPatients";
import RehabProgramDetail from "./pages/rehab/RehabProgramDetail";
import RehabProfile from "./pages/rehab/RehabProfile";
// Admin pages
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminRegister from "./pages/admin/AdminRegister";

const AuthRedirect = () => {
  const { user, isAuthenticated, isLoading } = useAuth();
  if (isLoading) return null;
  if (isAuthenticated && user) {
    const path = user.role === 'doctor' ? '/doctor'
      : user.role === 'patient' ? '/patient'
      : user.role === 'admin' ? '/admin'
      : '/rehab';
    return <Navigate to={path} replace />;
  }
  return <Landing />;
};

const App = () => (
  <AuthProvider>
    <AppProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<AuthRedirect />} />
            <Route path="/about" element={<About />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            {/* Doctor Routes */}
            <Route path="/doctor" element={<ProtectedRoute allowedRoles={['doctor']}><DoctorDashboard /></ProtectedRoute>} />
            <Route path="/doctor/patients" element={<ProtectedRoute allowedRoles={['doctor']}><DoctorPatients /></ProtectedRoute>} />
            <Route path="/doctor/patients/:id" element={<ProtectedRoute allowedRoles={['doctor']}><PatientDetail /></ProtectedRoute>} />
            <Route path="/doctor/appointments" element={<ProtectedRoute allowedRoles={['doctor']}><DoctorAppointments /></ProtectedRoute>} />
            <Route path="/doctor/profile" element={<ProtectedRoute allowedRoles={['doctor']}><DoctorProfile /></ProtectedRoute>} />

            {/* Patient Routes */}
            <Route path="/patient" element={<ProtectedRoute allowedRoles={['patient']}><PatientDashboard /></ProtectedRoute>} />
            <Route path="/patient/recovery" element={<ProtectedRoute allowedRoles={['patient']}><PatientRecovery /></ProtectedRoute>} />
            <Route path="/patient/records" element={<ProtectedRoute allowedRoles={['patient']}><PatientRecords /></ProtectedRoute>} />
            <Route path="/patient/appointments" element={<ProtectedRoute allowedRoles={['patient']}><PatientAppointments /></ProtectedRoute>} />
            <Route path="/patient/rehabilitation" element={<ProtectedRoute allowedRoles={['patient']}><PatientRehabilitation /></ProtectedRoute>} />
            <Route path="/patient/community" element={<ProtectedRoute allowedRoles={['patient']}><PatientCommunity /></ProtectedRoute>} />
            <Route path="/patient/profile" element={<ProtectedRoute allowedRoles={['patient']}><PatientProfile /></ProtectedRoute>} />

            {/* Rehab Routes */}
            <Route path="/rehab" element={<ProtectedRoute allowedRoles={['rehab']}><RehabDashboard /></ProtectedRoute>} />
            <Route path="/rehab/patients" element={<ProtectedRoute allowedRoles={['rehab']}><RehabPatients /></ProtectedRoute>} />
            <Route path="/rehab/programs/:id" element={<ProtectedRoute allowedRoles={['rehab']}><RehabProgramDetail /></ProtectedRoute>} />
            <Route path="/rehab/programs" element={<ProtectedRoute allowedRoles={['rehab']}><RehabPatients /></ProtectedRoute>} />
            <Route path="/rehab/profile" element={<ProtectedRoute allowedRoles={['rehab']}><RehabProfile /></ProtectedRoute>} />

            {/* Admin Routes */}
            <Route path="/admin" element={<ProtectedRoute allowedRoles={['admin']}><AdminDashboard /></ProtectedRoute>} />
            <Route path="/admin/register" element={<AdminRegister />} />

            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </AppProvider>
  </AuthProvider>
);

export default App;
