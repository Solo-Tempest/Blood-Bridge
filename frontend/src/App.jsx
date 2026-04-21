import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import { AuthProvider } from './auth/AuthContext'
import ProtectedRoute from './components/ProtectedRoute'
import RoleRoute from './components/RoleRoute'

// Public pages
import Home from './pages/Home'
import Login from './pages/Login'
import DonorRegister from './pages/register/DonorRegister'
import HospitalRegister from './pages/register/HospitalRegister'

// Donor pages
import DonorDashboard from './pages/donor/Dashboard'
import DonorProfile from './pages/donor/Profile'
import DonorNotifications from './pages/donor/Notifications'
import DonorHistory from './pages/donor/History'
import DonorBadges from './pages/donor/Badges'

// Hospital pages
import HospitalDashboard from './pages/hospital/Dashboard'
import NewRequest from './pages/hospital/NewRequest'
import HospitalRequests from './pages/hospital/Requests'
import HospitalInventory from './pages/hospital/Inventory'
import HospitalProfile from './pages/hospital/Profile'

// Admin pages
import AdminDashboard from './pages/admin/Dashboard'
import AdminApprovals from './pages/admin/Approvals'
import AdminDonors from './pages/admin/Donors'
import AdminRequests from './pages/admin/Requests'
import AdminLogs from './pages/admin/Logs'
import AdminForecasting from './pages/admin/Forecasting'

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Toaster position="top-right" />
        <Routes>

          {/* Public routes */}
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register/donor" element={<DonorRegister />} />
          <Route path="/register/hospital" element={<HospitalRegister />} />

          {/* Donor routes */}
          <Route path="/donor/dashboard" element={
            <ProtectedRoute><RoleRoute role="DONOR"><DonorDashboard /></RoleRoute></ProtectedRoute>
          } />
          <Route path="/donor/profile" element={
            <ProtectedRoute><RoleRoute role="DONOR"><DonorProfile /></RoleRoute></ProtectedRoute>
          } />
          <Route path="/donor/notifications" element={
            <ProtectedRoute><RoleRoute role="DONOR"><DonorNotifications /></RoleRoute></ProtectedRoute>
          } />
          <Route path="/donor/history" element={
            <ProtectedRoute><RoleRoute role="DONOR"><DonorHistory /></RoleRoute></ProtectedRoute>
          } />
          <Route path="/donor/badges" element={
            <ProtectedRoute><RoleRoute role="DONOR"><DonorBadges /></RoleRoute></ProtectedRoute>
          } />

          {/* Hospital routes */}
          <Route path="/hospital/dashboard" element={
            <ProtectedRoute><RoleRoute role="HOSPITAL"><HospitalDashboard /></RoleRoute></ProtectedRoute>
          } />
          <Route path="/hospital/request/new" element={
            <ProtectedRoute><RoleRoute role="HOSPITAL"><NewRequest /></RoleRoute></ProtectedRoute>
          } />
          <Route path="/hospital/requests" element={
            <ProtectedRoute><RoleRoute role="HOSPITAL"><HospitalRequests /></RoleRoute></ProtectedRoute>
          } />
          <Route path="/hospital/inventory" element={
            <ProtectedRoute><RoleRoute role="HOSPITAL"><HospitalInventory /></RoleRoute></ProtectedRoute>
          } />
          <Route path="/hospital/profile" element={
            <ProtectedRoute><RoleRoute role="HOSPITAL"><HospitalProfile /></RoleRoute></ProtectedRoute>
          } />

          {/* Admin routes */}
          <Route path="/admin/dashboard" element={
            <ProtectedRoute><RoleRoute role="ADMIN"><AdminDashboard /></RoleRoute></ProtectedRoute>
          } />
          <Route path="/admin/approvals" element={
            <ProtectedRoute><RoleRoute role="ADMIN"><AdminApprovals /></RoleRoute></ProtectedRoute>
          } />
          <Route path="/admin/donors" element={
            <ProtectedRoute><RoleRoute role="ADMIN"><AdminDonors /></RoleRoute></ProtectedRoute>
          } />
          <Route path="/admin/requests" element={
            <ProtectedRoute><RoleRoute role="ADMIN"><AdminRequests /></RoleRoute></ProtectedRoute>
          } />
          <Route path="/admin/logs" element={
            <ProtectedRoute><RoleRoute role="ADMIN"><AdminLogs /></RoleRoute></ProtectedRoute>
          } />
          <Route path="/admin/forecasting" element={
            <ProtectedRoute><RoleRoute role="ADMIN"><AdminForecasting /></RoleRoute></ProtectedRoute>
          } />

        </Routes>
      </BrowserRouter>
    </AuthProvider>
  )
}
