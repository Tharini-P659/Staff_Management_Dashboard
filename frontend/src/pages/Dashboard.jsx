import React, { useEffect, useState } from "react";
import { getAllStaff } from "../api/staffApi";

function Dashboard() {
  const [staffCount, setStaffCount] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStaff = async () => {
      try {
        const response = await getAllStaff();

        // response.data contains array
        setStaffCount(response.data.length);

      } catch (error) {
        console.error("Error fetching staff:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchStaff();
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Dashboard</h2>

      {loading ? (
        <p>Loading...</p>
      ) : (
        <div style={{
          background: "#f0f0f0",
          padding: "20px",
          width: "200px",
          borderRadius: "10px"
        }}>
          <h3>Total Staff</h3>
          <p style={{ fontSize: "28px", fontWeight: "bold" }}>
            {staffCount}
          </p>
        </div>
      )}
    </div>
  );
}

export default Dashboard;