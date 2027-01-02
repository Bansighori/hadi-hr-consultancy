
import React, { useContext } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  Outlet
} from "react-router-dom";

import { AuthContext } from "./context/AuthContext";

// Public pages
import Home from "./pages/public/Home";
import About from "./pages/public/About";
import ServicesPage from "./pages/public/Services";
import Sectors from "./pages/public/Sectors";
import Careers from "./pages/public/Careers";
import JobDetails from "./pages/public/JobDetails";
import JobApplication from "./pages/public/JobApplication";
import Contact from "./pages/public/Contact";
import ForEmployees from "./pages/public/ForEmployees";
import ForEmployers from "./pages/public/ForEmployers";
import ForgotPassword from "./pages/admin/ForgotPassword";
import ResetPassword from "./pages/admin/ResetPassword";
import {
  PrivacyPolicy,
  TermsAndConditions
} from "./pages/public/LegalPages";
import ScrollToTop from "./components/ScrollToTop";
import ServiceDetails from "./pages/public/ServiceDetails";



// Admin pages
import Login from "./pages/admin/Login";
import Dashboard from "./pages/admin/Dashboard";
import AdminLayout from "./layouts/AdminLayout";

import EmployeeEnquiries from "./pages/admin/EmployeeEnquiries";
import AddEmployeeEnquiry from "./pages/admin/AddEmployeeEnquiry";
import EmployeeEnquiryDetails from "./pages/admin/EmployeeEnquiryDetails";

import EmployerEnquiries from "./pages/admin/EmployerEnquiries";
import AddEmployerEnquiry from "./pages/admin/AddEmployerEnquiry";
import EmployerEnquiryDetails from "./pages/admin/EmployerEnquiryDetails";

import Jobs from "./pages/admin/Jobs";
import AddJob from "./pages/admin/AddJob";
import EditJob from "./pages/admin/EditJob";

import Candidates from "./pages/admin/Candidates";
import AddCandidate from "./pages/admin/AddCandidate";
import EditCandidate from "./pages/admin/EditCandidate";

import Applications from "./pages/admin/Applications";
import AddApplication from "./pages/admin/AddApplication";

import Staff from "./pages/admin/Staff";
import AddStaff from "./pages/admin/AddStaff";
import EditStaff from "./pages/admin/EditStaff";

import Reports from "./pages/admin/Reports";
import Services from "./pages/admin/Services";
import AddService from "./pages/admin/AddService";
import EditService from "./pages/admin/EditService";
import AdminSettings from "./pages/admin/AdminSettings";

// Loading screen
function LoadingScreen() {
  return (
    <div className="app-loading">
      <div className="loading-spinner" />
      <p>Loading HADI-AL-RUHYA MANAGEMENT CONSULTANCY...</p>
    </div>
  );
}

// Protect admin routes
function ProtectedRoute() {
  const { isAuthenticated, loading } = useContext(AuthContext);

  if (loading) {
    return <LoadingScreen />;
  }

  return isAuthenticated
    ? <Outlet />
    : <Navigate to="/admin/login" replace />;
}

function AppRoutes() {
  const { isAuthenticated, loading } = useContext(AuthContext);

  return (
    <Routes>

      {/* PUBLIC WEBSITE */}
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/services" element={<ServicesPage />} />
      <Route path="/services/:id" element={<ServiceDetails />} /> 
      <Route path="/sectors" element={<Sectors />} />
      <Route path="/careers" element={<Careers />} />
      <Route path="/jobs/:id" element={<JobDetails />} />
      <Route
  path="/jobs/:id/apply"
  element={<JobApplication />}
/>
<Route path="/contact" element={<Contact />} />
<Route path="/for-employees" element={<ForEmployees />} />
<Route path="/for-employers" element={<ForEmployers />} />
<Route
  path="/privacy-policy"
  element={<PrivacyPolicy />}
/>

<Route
  path="/terms-and-conditions"
  element={<TermsAndConditions />}
/>

      {/* ADMIN LOGIN */}
      <Route
        path="/admin/login"
        element={
          loading ? (
            <LoadingScreen />
          ) : isAuthenticated ? (
            <Navigate to="/admin/dashboard" replace />
          ) : (
            <Login />
          )
        }
      />
      {/* ADMIN PASSWORD RECOVERY - PUBLIC ROUTES */}

<Route
  path="/admin/forgot-password"
  element={<ForgotPassword />}
/>

<Route
  path="/admin/reset-password"
  element={<ResetPassword />}
/>

      {/* PROTECTED ADMIN PANEL */}
      <Route element={<ProtectedRoute />}>
        <Route path="/admin" element={<AdminLayout />}>

          <Route
            index
            element={<Navigate to="dashboard" replace />}
          />

          <Route path="dashboard" element={<Dashboard />} />

          {/* EMPLOYEE ENQUIRIES */}
          <Route
            path="employee-enquiries"
            element={<EmployeeEnquiries />}
          />

          <Route
            path="employee-enquiries/add"
            element={<AddEmployeeEnquiry />}
          />

          <Route
            path="employee-enquiries/:id"
            element={<EmployeeEnquiryDetails />}
          />

          {/* EMPLOYER ENQUIRIES */}
          <Route
            path="employer-enquiries"
            element={<EmployerEnquiries />}
          />

          <Route
            path="employer-enquiries/add"
            element={<AddEmployerEnquiry />}
          />

          <Route
            path="employer-enquiries/:id"
            element={<EmployerEnquiryDetails />}
          />

          {/* JOB MANAGEMENT */}
          <Route path="jobs" element={<Jobs />} />
          <Route path="jobs/add" element={<AddJob />} />
          <Route path="jobs/edit/:id" element={<EditJob />} />

          {/* CANDIDATE MANAGEMENT */}
          <Route path="candidates" element={<Candidates />} />
          <Route path="candidates/add" element={<AddCandidate />} />
          <Route path="candidates/edit/:id" element={<EditCandidate />} />

          {/* APPLICATIONS */}
          <Route path="applications" element={<Applications />} />
          <Route path="applications/add" element={<AddApplication />} />

          {/* STAFF */}
          <Route path="staff" element={<Staff />} />
          <Route path="staff/add" element={<AddStaff />} />
          <Route path="staff/:id" element={<EditStaff />} />

          {/* REPORTS */}
          <Route path="reports" element={<Reports />} />

          {/* SERVICES */}
          <Route path="services" element={<Services />} />
          <Route path="services/add" element={<AddService />} />
          <Route path="services/edit/:id" element={<EditService />} />

          {/* SETTINGS */}
          <Route path="settings" element={<AdminSettings />} />

        </Route>
      </Route>

      {/* UNKNOWN ROUTES */}
      <Route
        path="*"
        element={<Navigate to="/" replace />}
      />

    </Routes>
  );
}

function App() {
  return (
    <BrowserRouter>
    <ScrollToTop />

      <AppRoutes />
    </BrowserRouter>
  );
}

export default App;
