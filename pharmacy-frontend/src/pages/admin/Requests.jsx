import { useEffect, useState } from "react";
import API from "../../api/api";

function Requests() {
  const [requests, setRequests] = useState([]);
const [loading, setLoading] = useState(false);
  const fetchRequests = () => {
     setLoading(true);
    API.get("/admin/requests")
      .then(res => setRequests(res.data)).finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  const approve = async (id) => {
    await API.post(`/admin/approve/${id}`);
     alert("Approved successfully ✅");
    fetchRequests();
  };

  const reject = async (id) => {
    await API.post(`/admin/reject/${id}`);
    alert("Rejected ❌");
    fetchRequests();
  };

  return (
    <div>
      <h2>Registration Requests</h2>
{loading ? <p>Loading...</p> : (
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {requests.map(r => (
            <tr key={r.id}>
              <td>{r.name}</td>
              <td>{r.email}</td>
              <td>{r.status}</td>
              <td>
                <button  className="action-btn approve" onClick={() => approve(r.id)}>Approve</button>
                <button className="action-btn reject" onClick={() => reject(r.id)}>Reject</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>)}
    </div>
  );
}

export default Requests;