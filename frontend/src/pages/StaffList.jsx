import { useEffect, useState } from "react";
import { getAllStaff, deleteStaff } from "../api/staffApi";

export default function StaffList() {
  const [staffList, setStaffList] = useState([]);
  const [loading, setLoading]     = useState(true);
  const [error, setError]         = useState(null);

  useEffect(() => {
    fetchStaff();
  }, []);

  const fetchStaff = async () => {
    try {
      setLoading(true);
      const res = await getAllStaff();   // GET http://localhost:5000/staff
      setStaffList(res.data);
    } catch (err) {
      setError("Failed to fetch staff data");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete?")) return;
    try {
      await deleteStaff(id);
      fetchStaff(); // refresh list
    } catch (err) {
      console.error("Delete failed:", err);
    }
  };

  if (loading) return <p>Loading staff...</p>;
  if (error)   return <p style={{ color: "red" }}>{error}</p>;
  if (staffList.length === 0) return <p>No staff found.</p>;

  return (
    <div>
      <h2>All Staff ({staffList.length})</h2>

      <table border="1" cellPadding="10" style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead style={{ backgroundColor: "#f0f0f0" }}>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Role</th>
            <th>Username</th>
            {/* <th>Actions</th> */}
          </tr>
        </thead>
        <tbody>
          {staffList.map((staff) => (
            <tr key={staff.st_id}>
              <td>{staff.st_id}</td>
              <td>{staff.name}</td>
              <td>{staff.email}</td>
              <td>{staff.phone}</td>
              <td>{staff.role}</td>
              <td>{staff.username}</td>
              
                {/* <button onClick={() => handleDelete(staff.st_id)}
                  style={{ color: "white", background: "red", border: "none", padding: "5px 10px", cursor: "pointer" }}>
                  Delete
                </button> */}
             
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}