// import { useEffect, useState } from "react";
// import API from "../api/api";
// import { useNavigate } from "react-router-dom";

// function EmployeeDashboard() {
//   const [active, setActive] = useState("profile");
//   const [user, setUser] = useState({});
//   const [password, setPassword] = useState("");
//   const navigate = useNavigate();

//   // 🔹 Fetch Profile
//   const fetchProfile = () => {
//     API.get("/user/profile")
//       .then(res => setUser(res.data))
//       .catch(err => console.log(err));
//   };

//   useEffect(() => {
//     fetchProfile();
//   }, []);

//   // 🔹 Change Password
//   const changePassword = async () => {
//     try {
//       await API.post("/user/change-password", { password });

//       alert("Password updated successfully ✅");

//       setPassword("");
//     } catch (err) {
//       alert(err.response?.data || "Error");
//     }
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
//         <h2>Employee</h2>

//         <p onClick={() => setActive("profile")}>Profile</p>
//         <p onClick={() => setActive("password")}>Change Password</p>

//         <button onClick={logout}>Logout</button>
//       </div>


//     <div className="profile-text">

//         {/* PROFILE */}
//         {active === "profile" && (
//       <div className="content-center">

//      <div className="profile-card">
//       <h2>Welcome, {user.name} 👋</h2>

//       <p><span>Email:</span> {user.email}</p>
//       <p><span>Role:</span> {user.role}</p>
//       <p><span>Status:</span> {user.status}</p>
//      </div>

//       </div>
//           )}


//         {/* CHANGE PASSWORD */}
//         {active === "password" && (
//           <div>
//             <h2>Change Password</h2>

//             <div className="card" style={{ maxWidth: "300px" }}>
//               <input
//                 className="input-field"
//                 type="password"
//                 placeholder="New Password"
//                 value={password}
//                 onChange={(e) => setPassword(e.target.value)}
//               />

//               <button className="login-btn" onClick={changePassword}>
//                 Update Password
//               </button>
//             </div>
//           </div>
//         )}

//       </div>
//     </div>
//   );
// }

//  export default EmployeeDashboard;

import { useEffect, useState } from "react";
import API from "../api/api";
import { useNavigate } from "react-router-dom";

function EmployeeDashboard() {
  const [active, setActive] = useState("profile");
  const [user, setUser] = useState({});
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  // 🔹 Fetch Profile
  useEffect(() => {
    API.get("/user/profile")
      .then(res => setUser(res.data))
      .catch(err => console.log(err));
  }, []);

  // 🔹 Change Password
  const changePassword = async () => {
    try {
      await API.post("/user/change-password", { password });
      alert("Password updated successfully ✅");
      setPassword("");
    } catch (err) {
      alert(err.response?.data || "Error");
    }
  };

  // 🔹 Logout
  const logout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <div className="admin-layout">

      {/* SIDEBAR */}
      <div className="sidebar">
        <h2>Employee</h2>

        <p onClick={() => setActive("profile")}>Profile</p>
        <p onClick={() => setActive("password")}>Change Password</p>

        <button onClick={logout}>Logout</button>
      </div>

      {/* MAIN CONTENT */}
      <div className="main-content">

        {/* PROFILE */}
        {active === "profile" && (
          <div className="content-center">

            <div className="profile-card">
              <p>Welcome, {user.name} 👋</p>

              <p><span>Email:</span> {user.email}</p>
              <p><span>Role:</span> {user.role}</p>
              <p><span>Status:</span> {user.status}</p>
            </div>

          </div>
        )}

        {/* CHANGE PASSWORD */}
        {active === "password" && (
          <div className="content-center">

            <div className="profile-card">
              <h2>Change Password</h2>

              <input
                className="input-field"
                type="password"
                placeholder="New Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />

              <button className="login-btn" onClick={changePassword}>
                Update Password
              </button>
            </div>

          </div>
        )}

      </div>
    </div>
  );
}

export default EmployeeDashboard;


// import { useEffect, useState } from "react";
// import API from "../api/api";
// import { useNavigate } from "react-router-dom";

// function EmployeeDashboard() {
//   const [active, setActive] = useState("profile");
//   const [user, setUser] = useState({});
//   const [password, setPassword] = useState("");
//   const navigate = useNavigate();

//   useEffect(() => {
//     API.get("/user/profile")
//       .then(res => setUser(res.data))
//       .catch(err => console.log(err));
//   }, []);

//   const changePassword = async () => {
//     try {
//       await API.post("/user/change-password", { password });
//       alert("Password updated ✅");
//       setPassword("");
//     } catch (err) {
//       alert(err.response?.data || "Error");
//     }
//   };

//   const logout = () => {
//     localStorage.clear();
//     navigate("/");
//   };

//   return (
//     <div className="admin-layout">

//       {/* SIDEBAR */}
//       <div className="sidebar">
//         <h2>Employee</h2>

//         <p onClick={() => setActive("profile")}>Profile</p>
//         <p onClick={() => setActive("password")}>Change Password</p>

//         <button onClick={logout}>Logout</button>
//       </div>

//       {/* MAIN */}
//       <div className="main-content">

//         {/* PROFILE */}
//         {active === "profile" && (
//           <div className="profile-text">
//             <h2>Welcome, {user.name} 👋</h2>

//             <p>
//               <span>Email:</span> {user.email}
//             </p>

//             <p>
//               <span>Role:</span> {user.role}
//             </p>

//             <p>
//               <span>Status:</span> {user.status}
//             </p>
//           </div>
//         )}

//         {/* PASSWORD */}
//         {active === "password" && (
//           <div className="card">
//             <h2>Change Password</h2>

//             <input
//               className="input-field"
//               type="password"
//               placeholder="Enter new password"
//               value={password}
//               onChange={(e) => setPassword(e.target.value)}
//             />

//             <button className="login-btn" onClick={changePassword}>
//               Update Password
//             </button>
//           </div>
//         )}

//       </div>
//     </div>
//   );
// }

// export default EmployeeDashboard;