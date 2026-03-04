import { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

const Layout = ({ children }) => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <div style={{ display: "flex" }}>
      <div style={{ width: "220px", background: "#eee", padding: "15px" }}>
        <h3>Menu</h3>

        {user?.role === "admin" && (
          <>
            <Link to="/dashboard">Dashboard</Link><br/>
            <Link to="/add-staff">Add Staff</Link><br/>
            <Link to="/staff-list">Staff List</Link><br/>
          </>
        )}

        {user?.role !== "admin" && (  // ✅ Staff only sees these
          <>
            <Link to="/staff-list">Staff List</Link><br/>
            <Link to="/image-marking">Car Image</Link><br/>
          </>
        )}

      </div>
      <div style={{ flex: 1, padding: "20px" }}>
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <h2>Staff Management Dashboard</h2>
          <div>
            {user?.name} |
            <button onClick={handleLogout}>Logout</button>
          </div>
        </div>
        {children}
      </div>
    </div>
  );
};

export default Layout;