// import { useState } from "react";
// import API from "../api/api";

// function RegisterRequest() {
//   const [name, setName] = useState("");
//   const [email, setEmail] = useState("");

//   const submit = async () => {
//     await API.post("/auth/request-registration", { name, email });
//     alert("Request Sent");
//   };

//   return (
//     <div>
//       <h2>Register Request</h2>

//       <input placeholder="Name" onChange={(e) => setName(e.target.value)} />
//       <br /><br />

//       <input placeholder="Email" onChange={(e) => setEmail(e.target.value)} />
//       <br /><br />

//       <button onClick={submit}>Submit</button>
//     </div>
//   );
// }

// export default RegisterRequest;
import { useState } from "react";
import API from "../api/api";
import { useNavigate } from "react-router-dom";

function RegisterRequest() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const navigate = useNavigate();

  const submit = async () => {
    try {
      await API.post("/auth/request-registration", { name, email });

      alert("Request Sent Successfully");

      setName("");
      setEmail("");

      navigate("/");
    } catch (err) {
      alert(err.response?.data || "Error");
    }
  };

  return (
    <div className="auth-page">
      <div className="login-card">
        <h2>User Registration</h2>

        <input
          className="input-field"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          className="input-field"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <button className="login-btn" onClick={submit}>
          Submit Request
        </button>

        <div className="links">
          <p onClick={() => navigate("/")}>Back to Login</p>
        </div>
      </div>
    </div>
  );
}

export default RegisterRequest;