// import { useEffect, useState } from "react";
// import API from "../../api/api";

// function Users() {
//   const [users, setUsers] = useState([]);

//   const fetchUsers = () => {
//     API.get("/admin/users")
//       .then(res => setUsers(res.data));
//   };

//   useEffect(() => {
//     fetchUsers();
//   }, []);

//   return (
//     <div>
//       <h2>Users</h2>

//       <table>
//         <thead>
//           <tr>
//             <th>Name</th>
//             <th>Email</th>
//             <th>Role</th>
//             <th>Status</th>
//             <th>Actions</th>
//           </tr>
//         </thead>

//         <tbody>
//           {users.map(u => (
//             <tr key={u.id}>
//               <td>{u.name}</td>
//               <td>{u.email}</td>
//               <td>{u.role}</td>
//               <td>{u.status}</td>

//               <td>
//                 <button onClick={() => API.post(`/admin/lock/${u.id}`)}>Lock</button>
//                 <button onClick={() => API.post(`/admin/unlock/${u.id}`)}>Unlock</button>
//                 <button onClick={() => API.delete(`/admin/delete/${u.id}`)}>Delete</button>
//               </td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </div>
//   );
// }

// // export default Users;



import { useEffect, useState } from "react";
import API from "../../api/api";

function Users() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("ALL");
  const [statusFilter, setStatusFilter] = useState("ALL");

  const fetchUsers = () => {
    API.get("/admin/users")
      .then(res => setUsers(res.data))
      .catch(err => console.log(err));
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // 🔍 FILTER LOGIC
  const filteredUsers = users.filter(u => {
    return (
      (u.name?.toLowerCase().includes(search.toLowerCase()) ||
        u.email?.toLowerCase().includes(search.toLowerCase())) &&
      (roleFilter === "ALL" || u.role === roleFilter) &&
      (statusFilter === "ALL" || u.status === statusFilter)
    );
  });

  return (
    <div>
      <h2>Users</h2>

      {/* 🔥 SEARCH + FILTER */}
      <div className="filters-container">

        <input
          className="filter-input"
          placeholder="Search name or email..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          className="filter-select"
          onChange={(e) => setRoleFilter(e.target.value)}
        >
          <option value="ALL">All Roles</option>
          <option value="ADMIN">ADMIN</option>
          <option value="EMPLOYEE">EMPLOYEE</option>
        </select>

        <select
          className="filter-select"
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="ALL">All Status</option>
          <option value="ACTIVE">ACTIVE</option>
          <option value="LOCKED">LOCKED</option>
        </select>

      </div>

      {/* TABLE */}
      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredUsers.map(u => (
              <tr key={u.id}>
                <td>{u.name}</td>
                <td>{u.email}</td>
                <td>{u.role}</td>
                <td>{u.status}</td>
<td>
  {u.role !== "ADMIN" && (
    <>
      {u.status === "ACTIVE" ? (
        <button
          className="lock-btn"
          onClick={async () => {
            await API.post(`/admin/lock/${u.id}`);
            fetchUsers();
          }}
        >
          Lock
        </button>
      ) : (
        <button
          className="unlock-btn"
          onClick={async () => {
            await API.post(`/admin/unlock/${u.id}`);
            fetchUsers();
          }}
        >
          Unlock
        </button>
      )}

      <button
        className="delete-btn"
        onClick={async () => {
          await API.delete(`/admin/delete/${u.id}`);
          fetchUsers();
        }}
      >
        Delete
      </button>
    </>
  )}

  {u.role === "ADMIN" && (
    <span style={{ color: "gray" }}>Protected</span>
  )}
</td>
                {/* <td>
                  {u.status === "ACTIVE" ? (
                    <button
                      className="lock-btn"
                      onClick={async () => {
                        await API.post(`/admin/lock/${u.id}`);
                        fetchUsers();
                      }}
                    >
                      Lock
                    </button>
                  ) : (
                    <button
                      className="unlock-btn"
                      onClick={async () => {
                        await API.post(`/admin/unlock/${u.id}`);
                        fetchUsers();
                      }}
                    >
                      Unlock
                    </button>
                  )}

                  <button
                    className="delete-btn"
                    onClick={async () => {
                      if (window.confirm("Delete user?")) {
                        await API.delete(`/admin/delete/${u.id}`);
                        fetchUsers();
                      }
                    }}
                  >
                    Delete
                  </button>
                </td> */}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

    </div>
  );
}

export default Users;





// import { useEffect, useState } from "react";
// import API from "../../api/api";

// function Users() {
//   const [users, setUsers] = useState([]);
//   const [search, setSearch] = useState("");
//   const [roleFilter, setRoleFilter] = useState("ALL");
//   const [statusFilter, setStatusFilter] = useState("ALL");

//   const fetchUsers = () => {
//     API.get("/admin/users")
//       .then(res => setUsers(res.data));
//   };

//   useEffect(() => {
//     fetchUsers();
//   }, []);

//   // 🔍 FILTER LOGIC
//   const filteredUsers = users.filter(u => {
//     return (
//       (u.name.toLowerCase().includes(search.toLowerCase()) ||
//         u.email.toLowerCase().includes(search.toLowerCase())) &&

//       (roleFilter === "ALL" || u.role === roleFilter) &&
//       (statusFilter === "ALL" || u.status === statusFilter)
//     );
//   });

//   return (
//     <div>
//       <h2>Users</h2>

//       {/* 🔍 SEARCH + FILTER UI */}
//       <div className="search-input">

//         <input 
//         className="search-input"
//           placeholder="Search by name or email"
//           value={search}
//           onChange={(e) => setSearch(e.target.value)}
//         />

//         <select onChange={(e) => setRoleFilter(e.target.value)}>
//           <option value="ALL">All Roles</option>
//           <option value="ADMIN">ADMIN</option>
//           <option value="EMPLOYEE">EMPLOYEE</option>
//         </select>

//         <select  onChange={(e) => setStatusFilter(e.target.value)}>
//           <option value="ALL">All Status</option>
//           <option value="ACTIVE">ACTIVE</option>
//           <option value="LOCKED">LOCKED</option>
//         </select>

//       </div>

//       {/* TABLE */}
//       <table>
//         <thead>
//           <tr>
//             <th>Name</th>
//             <th>Email</th>
//             <th>Role</th>
//             <th>Status</th>
//             <th>Actions</th>
//           </tr>
//         </thead>

//         <tbody>
//           {filteredUsers.map(u => (
//             <tr key={u.id}>
//               <td>{u.name}</td>
//               <td>{u.email}</td>
//               <td>{u.role}</td>
//               <td>{u.status}</td>

//               <td>
//                 <td>
//   {u.status === "ACTIVE" ? (
//     <button className="action-btn lock" onClick={() => {
//       API.post(`/admin/lock/${u.id}`);
//       fetchUsers();
//     }}>
//       Lock
//     </button>
//   ) : (
//     <button className="action-btn unlock" onClick={() => {
//       API.post(`/admin/unlock/${u.id}`);
//       fetchUsers();
//     }}>
//       Unlock
//     </button>
//   )}

//   <button className="action-btn delete" onClick={() => {
//     API.delete(`/admin/delete/${u.id}`);
//     fetchUsers();
//   }}>
//     Delete
//   </button>
// </td>
//               </td>
//             </tr>
//           ))}
//         </tbody>
//       </table>

//     </div>
//   );
// }

// export default Users;