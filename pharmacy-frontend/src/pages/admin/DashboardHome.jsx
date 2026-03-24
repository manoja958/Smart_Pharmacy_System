import { useEffect, useState } from "react";
import API from "../../api/api";

function DashboardHome() {
  const [requests, setRequests] = useState([]);
  const [users, setUsers] = useState([]);

  useEffect(() => {
    API.get("/admin/requests").then(res => setRequests(res.data));
    API.get("/admin/users").then(res => setUsers(res.data));
  }, []);

  return (
    <div>
      <h2>Admin Dashboard</h2>

      <div className="cards">
        <div className="card">Total Requests: {requests.length}</div>
        <div className="card">Total Users: {users.length}</div>
      </div>
    </div>
  );
}

export default DashboardHome;