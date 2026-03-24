// import { useState } from "react";
// import API from "../api/api";

// function ResetPassword() {
//   const [email, setEmail] = useState("");
//   const [otp, setOtp] = useState("");
//   const [password, setPassword] = useState("");

//   const reset = async () => {
//     await API.post("/auth/reset-password", {
//       email,
//       otp,
//       newPassword: password
//     });
//     alert("Password Updated");
//   };

//   return (
//     <div className="container">
//       <h2>Reset Password</h2>

//       <input placeholder="Email" onChange={(e) => setEmail(e.target.value)} />
//       <br /><br />

//       <input placeholder="OTP" onChange={(e) => setOtp(e.target.value)} />
//       <br /><br />

//       <input placeholder="New Password" onChange={(e) => setPassword(e.target.value)} />
//       <br /><br />

//       <button onClick={reset}>Reset</button>
//     </div>
//   );
// }

// export default ResetPassword;
import { useState } from "react";
import API from "../api/api";
import { useNavigate } from "react-router-dom";

function ResetPassword() {
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const reset = async () => {
    try {
      await API.post("/auth/reset-password", {
        email,
        otp,
        newPassword: password
      });

      alert("Password updated successfully");

      navigate("/");
    } catch (err) {
      console.log(err.response?.data);
      alert(
        
  err.response?.data?.message ||
  err.response?.data ||
  "Something went wrong"
);
    }
  };

  return (
    <div className="auth-page">
      <div className="login-card">
        <h2>Reset Password</h2>

        <input
          className="input-field"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          className="input-field"
          placeholder="OTP"
          value={otp}
          onChange={(e) => setOtp(e.target.value)}
        />

        <input
          className="input-field"
          type="password"
          placeholder="New Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button className="login-btn" onClick={reset}>
          Reset Password
        </button>
      </div>
    </div>
  );
}

export default ResetPassword;