
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";
import Layout from "./components/Layout";
import AdminLogin from "./pages/AdminLogin";
import StaffLogin from "./pages/StaffLogin";
import Dashboard from "./pages/Dashboard";
import AddStaff from "./pages/AddStaff";
import StaffList from "./pages/StaffList";
import ImageMarking from "./pages/ImageMarking";

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<AdminLogin />} />
          <Route path="/staff-login" element={<StaffLogin />} />

          <Route path="/dashboard" element={
            <ProtectedRoute role="admin">
              <Layout><Dashboard/></Layout>
            </ProtectedRoute>
          }/>

          <Route path="/add-staff" element={
            <ProtectedRoute role="admin">
              <Layout><AddStaff/></Layout>
            </ProtectedRoute>
          }/>

          <Route path="/staff-list" element={
            <ProtectedRoute>
              <Layout><StaffList/></Layout>
            </ProtectedRoute>
          }/>

          <Route path="/image-marking" element={
            <ProtectedRoute role="staff">
              <Layout><ImageMarking/></Layout>
            </ProtectedRoute>
          }/>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
