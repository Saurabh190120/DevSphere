import React, { useState, useEffect } from "react";
import axios from "axios";
 import "../mycss/Admin.css"
 import { useNavigate } from "react-router-dom";
const Admin = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate=useNavigate();
  useEffect(() => {
    axios
      .get("http://127.0.0.1:8000/") // API
      .then((response) => {
        setUsers(response.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching data", err);
        setError("Failed to fetch data");
        setLoading(false);
      });
  }, []);

  const handleDelete = (id) => {
    alert(`Delete user with ID: ${id}`);
    axios.delete(`http://127.0.0.1:8000/${id}/`)

  };

  const handleEdit = (id) => {
    alert(`Edit user with ID: ${id}`);
    // navigate(`/edit/${id}`)
  };

  const handleCreate = () => {
   
    navigate("/adminadd")
  };

  if (loading) return <h2 className="center">Loading...</h2>;
  if (error) return <h2 className="center">{error}</h2>;

  return (
    <div className="admin-container">
      <h1 className="title">User Management</h1>

      <button className="create-btn" onClick={handleCreate}>+ Create User</button>

      {users.length === 0 ? (
        <h2 className="center">No Data Found</h2>
      ) : (
        <table className="user-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>NAME</th>
              <th>ACTIONS</th>
            </tr>
          </thead>

          <tbody>
            {users.map((user) => (
              <tr key={user.id}>
                <td>{user.id}</td>
                <td>{user.name}</td>
                <td>
                  <button className="edit-btn" onClick={() => handleEdit(user.id)}>
                    Edit
                  </button>
                  <button className="delete-btn" onClick={() => handleDelete(user.id)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default Admin;
