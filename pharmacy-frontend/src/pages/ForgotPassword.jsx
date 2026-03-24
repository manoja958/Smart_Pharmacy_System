// import { useState } from "react";
// import API from "../api/api";

// function ForgotPassword() {
//   const [email, setEmail] = useState("");

//   const sendOtp = async () => {
//     await API.post(`/auth/forgot-password?email=${email}`);
//     alert("OTP Sent");
//   };

//   return (
//   <div className="container">
//       {/* <h2>Forgot Password</h2> */}

//       <input placeholder="Email" onChange={(e) => setEmail(e.target.value)} />
//       <br /><br />

//       <button onClick={sendOtp}>Send OTP</button>
//     </div>
//   );
// }

// export default ForgotPassword;
import { useState } from "react";
import API from "../api/api";
import { useNavigate } from "react-router-dom";

function ForgotPassword() {
  const [email, setEmail] = useState("");
  const navigate = useNavigate();
const [msg, setMsg] = useState("");
  const sendOtp = async () => {
    try {
      await API.post(`/auth/forgot-password?email=${email}`);

     alert("OTP sent to email");
setMsg("OTP sent to your email");
      navigate("/reset");
    } catch (err) {
      alert(err.response?.data || "Error");
    }
  };

  return (
    <div className="auth-page">
      <div className="login-card">
        <h2>Forgot Password</h2>

        <input
          className="input-field"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <button className="login-btn" onClick={sendOtp}>
          Send OTP
        </button>
<p>{msg}</p>
        <div className="links">
          <p onClick={() => navigate("/")}>Back to Login</p>
        </div>
      </div>
    </div>
  );
}

export default ForgotPassword;