import { useEffect, useState } from "react";
import API from "../../api/api";

function History() {
  const [history, setHistory] = useState([]);

  useEffect(() => {
    API.get("/admin/login-history")
      .then(res => setHistory(res.data));
  }, []);

  return (
    <div>
      <h2>Login History</h2>

      <table>
        <thead>
          <tr>
            <th>Email</th>
            <th>Login Time</th>
            <th>Logout Time</th>
          </tr>
        </thead>

        <tbody>
          {history.map(h => (
            <tr key={h.id}>
              <td>{h.email}</td>
              <td>{h.loginTime}</td>
              <td>{h.logoutTime || "Active"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default History;