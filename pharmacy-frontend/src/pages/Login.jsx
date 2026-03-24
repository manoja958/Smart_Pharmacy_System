// import { useState } from "react";
// import API from "../api/api";
// import { useNavigate } from "react-router-dom";

// function Login() {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const navigate = useNavigate();

//   const handleLogin = async () => {
//     try {
//       const res = await API.post("/auth/login", { email, password });

//       localStorage.setItem("token", res.data.token);
//       localStorage.setItem("role", res.data.role);

//       if (res.data.role === "ADMIN") {
//         navigate("/admin");
//       } else {
//         navigate("/employee");
//       }
//     } catch (err) {
//       alert(err.response?.data?.message || "Login failed");
//     }
//   };

//   return (
//     <div className="container" style={{ textAlign: "center", marginTop: "100px" }}>
//       <h2>Login</h2>

//       <input placeholder="Email" onChange={(e) => setEmail(e.target.value)} />
//       <br /><br />

//       <input type="password" placeholder="Password" onChange={(e) => setPassword(e.target.value)} />
//       <br /><br />

//       <button onClick={handleLogin}>Login</button>
//     </div>
//   );
// }

// export default Login;
import { useState } from "react";
import API from "../api/api";
import { useNavigate } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
//   const handleLogin = async () => {
//       console.log("Email:", email);
//   console.log("Password:", password);

//   try {
//     const res = await API.post("/auth/login", { email, password });

//     // ✅ store token + role
//     localStorage.setItem("token", res.data.token);
//     localStorage.setItem("role", res.data.role);

//     alert("Login Success");

//     // ✅ redirect based on role
//     if (res.data.role === "ADMIN") {
//       navigate("/admin");
//     } else {
//       navigate("/employee");
//     }

//   } catch (err) {
//   console.log("FULL ERROR:", err);
//   console.log("RESPONSE:", err.response);

//   alert(JSON.stringify(err.response?.data));
// }
// };
const handleLogin = async () => {

  console.log("Sending:", email, password);

  try {
    const res = await API.post("/auth/login", { email, password });

    console.log("Response:", res.data);

    localStorage.setItem("token", res.data.token);
    localStorage.setItem("role", res.data.role);

    alert("Login Success");
setEmail("");
setPassword("");
    if (res.data.role === "ADMIN") {
      navigate("/admin");
    } else {
      navigate("/employee");
    }

  } catch (err) {
    console.log("ERROR:", err.response);
    alert(
      err.response?.data?.message ||
      err.response?.data ||
      "Login failed"
    );
  }
};
//  const handleLogin = async () => {
//   try {
//     const res = await API.post("/auth/login", { email, password });

//     localStorage.setItem("token", res.data.token);

//     alert("Login Success");
//   } catch (err) {
//     alert(
//       err.response?.data?.message ||
//       err.response?.data ||
//       "Login failed"
//     );
//   }
// };

  return (
    <div className="auth-page">
      <div className="login-card">
        <h2>Pharmacy System Login</h2>
        {/* <select
          className="input-field"
          value={role}
          onChange={(e) => setRole(e.target.value)}
        >
          <option>User Login</option>
          <option>Admin Login</option>
        </select> */}
        <input
          className="input-field"
          placeholder="Email"
            value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          className="input-field"
          type="password"
          placeholder="Password"
            value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button className="login-btn" onClick={handleLogin}>
          Login
        </button>

        <div className="links">
          <p onClick={() => navigate("/forgot")}>Forgot Password?</p>
          <p onClick={() => navigate("/register")}>Request Account</p>
        </div>
      </div>
    </div>
  );
}

export default Login;
// import { useState } from "react";
// import API from "../api/api";
// import { useNavigate } from "react-router-dom";

// function Login() {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const navigate = useNavigate();

//   const handleLogin = async () => {
//     try {
//       const res = await API.post("/auth/login", { email, password });

//       localStorage.setItem("token", res.data.token);
//       localStorage.setItem("role", res.data.role);

//       if (res.data.role === "ADMIN") {
//         navigate("/admin");
//       } else {
//         navigate("/employee");
//       }
//     } catch (err) {
//       alert(err.response?.data?.message);
//     }
//   };

//   return (
//     <div className="auth-page">
//       <div className="login-card">
//         <h2>Pharmacy System Login</h2>

//         <input
//           className="input-field"
//           placeholder="Email"
//           onChange={(e) => setEmail(e.target.value)}
//         />

//         <input
//           className="input-field"
//           type="password"
//           placeholder="Password"
//           onChange={(e) => setPassword(e.target.value)}
//         />

//         <button className="login-btn" onClick={handleLogin}>
//           Login
//         </button>
//       </div>
//     </div>
//   );
// }

// export default Login;