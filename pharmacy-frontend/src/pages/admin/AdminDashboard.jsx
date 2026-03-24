
// import { useEffect, useState } from "react";
// import API from "../api/api";
// import { useNavigate } from "react-router-dom";

// function AdminDashboard() {
//   const [requests, setRequests] = useState([]);
//   const navigate = useNavigate();

//   // 🔹 Fetch requests
//   const fetchRequests = () => {
//     API.get("/admin/requests")
//       .then(res => setRequests(res.data))
//       .catch(err => console.log(err));
//   };

//   useEffect(() => {
//     fetchRequests();
//   }, []);

//   // 🔹 Approve
//   const approve = async (id) => {
//     await API.post(`/admin/approve/${id}`);
//     fetchRequests(); // refresh
//   };

//   // 🔹 Reject
//   const reject = async (id) => {
//     await API.post(`/admin/reject/${id}`);
//     fetchRequests(); // refresh
//   };

//   // 🔹 Logout
//   const logout = () => {
//     localStorage.clear();
//     navigate("/");
//   };

//   return (
//     <div className="admin-layout">

//       {/* SIDEBAR */}
//       <div className="sidebar">
//         <h2>Pharmacy</h2>

//         <p>Dashboard</p>
//         <p>Requests</p>
//         <p>Users</p>

//         <button onClick={logout}>Logout</button>
//       </div>

//       {/* MAIN CONTENT */}
//       <div className="main-content">
//         <h2>Registration Requests</h2>

//         <table>
//           <thead>
//             <tr>
//               <th>Name</th>
//               <th>Email</th>
//               <th>Status</th>
//               <th>Action</th>
//             </tr>
//           </thead>

//           <tbody>
//             {requests.map((r) => (
//               <tr key={r.id}>
//                 <td>{r.name}</td>
//                 <td>{r.email}</td>
//                 <td>{r.status}</td>
//                 <td>
//                   <button onClick={() => approve(r.id)}>Approve</button>
//                   <button onClick={() => reject(r.id)}>Reject</button>
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>

//       </div>
//     </div>
//   );
// }

// export default AdminDashboard;
import { useState } from "react";
import { useNavigate } from "react-router-dom";

import DashboardHome from "./DashboardHome";
import Requests from "./Requests";
import Users from "./Users";
import History from "./History";

function AdminDashboard() {
  const [active, setActive] = useState("dashboard");
  const navigate = useNavigate();

  const logout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <div className="admin-layout">

      {/* SIDEBAR */}
      <div className="sidebar">
        <h2>Pharmacy</h2>

        <p onClick={() => setActive("dashboard")}>Dashboard</p>
        <p onClick={() => setActive("requests")}>Requests</p>
        <p onClick={() => setActive("users")}>Users</p>
        <p onClick={() => setActive("history")}>Login History</p>

        <button onClick={logout}>Logout</button>
      </div>

      {/* MAIN */}
      <div className="main-content">

        {active === "dashboard" && <DashboardHome />}
        {active === "requests" && <Requests />}
        {active === "users" && <Users />}
        {active === "history" && <History />}

      </div>
    </div>
  );
}

export default AdminDashboard;