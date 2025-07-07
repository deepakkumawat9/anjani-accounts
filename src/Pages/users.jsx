import React, { useEffect, useState } from "react";
import axios from "axios";
import "../App.css";
import "./style.css";
import Sidebar from "../Component/sidebar";
import CreateCustometr from "./createCustomer";
import { FaSearch, FaPlus, FaEdit, FaTrash, FaEye, FaUser, FaCheckCircle } from "react-icons/fa";
import { CiCircleRemove } from "react-icons/ci";
import { MdEmail } from "react-icons/md";
import { BiUser } from "react-icons/bi";
import { FiType } from "react-icons/fi";
import { MdAutoDelete } from "react-icons/md";
import { FaRegCheckCircle } from "react-icons/fa";

const UserPage = () => {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [filteredUsers, setFilteredUsers] = useState([]);

  const [showPopup, setShowPopup] = useState(false);
  const [viewUser, setViewUser] = useState(null);
  const [editUser, setEditUser] = useState(null);
  const [editFormData, setEditFormData] = useState({ email: "", username: "" });
  const [deleteUser, setDeleteUser] = useState(null);
  const [showDeletePopup, setShowDeletePopup] = useState(false);

  const getAllUsers = async () => {
    try {
      const res = await axios.get("http://localhost:3008/account/api/v1/user/details");
      console.log("API Response:", res.data); // 🔍 Add this to inspect structure

      if (res.status === 200) {
        setUsers(res.data.data);             // 👈 Check if .data is correct key
        setFilteredUsers(res.data.data);
      }
    } catch (error) {
      console.error("Failed to fetch users:", error);
    }
  };


  useEffect(() => {
    getAllUsers();
  }, []);

  const handleSearch = () => {
    if (search.trim() === "") {
      setFilteredUsers(users);
      return;
    }

    const result = users.filter(
      user =>
        user.username.toLowerCase().includes(search.toLowerCase()) ||
        user.email.toLowerCase().includes(search.toLowerCase())
    );
    setFilteredUsers(result);
  };


  const total = users.length;
  const active = users.filter(user => user.status === "Active").length;
  const inactive = total - active;

  return (
    <>
      <Sidebar />

      <div className="user-management-container">
        <div className="header-section">
          <h2>User Management</h2>
          {/* <button className="add-user-btn" onClick={() => setShowPopup(true)}>
            <FaPlus /> Add User
          </button> */}
        </div>

        <div className="summary-cards">
          <div className="card total">
            <FaUser className="icon" />
            <div><div>Total</div><strong>{total}</strong></div>
          </div>
          <div className="card active">
            <FaCheckCircle className="icon" />
            <div><div>Active</div><strong>{active}</strong></div>
          </div>
          <div className="card inactive">
            <FaUser className="icon" />
            <div><div>Inactive</div><strong>{inactive}</strong></div>
          </div>
        </div>

        <div className="search-bar">
          <FaSearch />
          <input
            type="text"
            placeholder="Search by name or email"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
          <button className="search-btn" onClick={handleSearch}>Search</button>
        </div>


        <table className="user-table">
          <thead>
            <tr>
              <th>S.No</th>
              <th>UserName</th>
              <th>Email</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredUsers && filteredUsers.length > 0 ? (
              filteredUsers.map((user, idx) => (
                <tr key={user.id}>
                  <td>{idx + 1}</td>
                  <td>{user.username}</td>
                  <td>{user.email}</td>
                  <td className="actions">
                    <FaEye onClick={() => setViewUser(user)} className="icon" />
                    <FaEdit onClick={() => {
                      setEditUser(user);
                      setEditFormData({ email: user.email, username: user.username });
                    }} className="icon" />
                    <FaTrash onClick={() => setDeleteUser(user)} className="icon" />
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="4" style={{ textAlign: "center", color: "red" }}>
                  No users found
                </td>
              </tr>
            )}
          </tbody>

        </table>
      </div>


      {/* View Modal */}
      {viewUser && (
        <div className="popup-overlay-create">
          <div className="popup-content-box">
            <button onClick={() => setViewUser(null)} className="popup-close-icon">
              <CiCircleRemove />
            </button>
            <h3><FaEye /> User Details</h3>
            <p><MdEmail /> <strong>Email:</strong> {viewUser.email}</p>
            <p><BiUser /> <strong>Username:</strong> {viewUser.username}</p>
          </div>
        </div>
      )}

      {/* Edit Modal */}
      {editUser && (
        <div className="popup-overlay-create">
          <div className="popup-content-box">
            <button onClick={() => setEditUser(null)} className="popup-close-icon">
              <CiCircleRemove />
            </button>
            <h3><FaEdit /> Edit User</h3>
            <form className="popup-form" onSubmit={async e => {
              e.preventDefault();
              try {
                await axios.put(`http://localhost:3008/account/api/v1/common?table=user&id=${editUser.id}`, editFormData);


                setEditUser(null);
                getAllUsers();
              } catch {
                alert("Failed to update.");
              }
            }}>
              <label>Email</label>
              <div style={{ position: "relative", marginBottom: "15px" }}>

                <input
                  type="email"
                  value={editFormData.email}
                  onChange={e => setEditFormData({ ...editFormData, email: e.target.value })}
                  required
                />
              </div>

              <label>Username</label>
              <div style={{ position: "relative" }}>

                <input
                  type="text"
                  value={editFormData.username}
                  onChange={e => setEditFormData({ ...editFormData, username: e.target.value })}
                  required
                />
              </div>

              <button type="submit" className="popup-submit-btn">Save Changes</button>
            </form>
          </div>
        </div>
      )}

      {/* Delete Modal */}
      {deleteUser && (
        <div className="popup-overlay-create">
          <div className="popup-content-box">
            <button onClick={() => setDeleteUser(null)} className="popup-close-icon">✖</button>
            <h3><MdAutoDelete /> Confirm Delete</h3>
            <p>Are you sure you want to delete <strong>{deleteUser.username}</strong>?</p>
            <div className="modal-btn-row">
              <button onClick={() => setDeleteUser(null)} className="cancel-btn">Cancel</button>
              <button
                onClick={async () => {
                  try {
                    await axios.delete(`http://localhost:3008/account/api/v1/common?table=user&id=${deleteUser.id}`);
                    setShowDeletePopup(true);
                    setDeleteUser(null);
                    getAllUsers();
                  } catch {
                    alert("Failed to delete.");
                  }
                }}
                className="delete-confirm"
              >
                Yes, Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Success Popup */}
      {showDeletePopup && (
        <div className="popup-overlay-create">
          <div className="popup-content-box" style={{ textAlign: "center" }}>
            <FaRegCheckCircle style={{ color: "green", fontSize: "40px" }} />
            <h3>Successfully Deleted</h3>
            <button className="popup-submit-btn" onClick={() => setShowDeletePopup(false)}>Close</button>
          </div>
        </div>
      )}

      {/* Add User Modal */}
      {showPopup && (
        <div className="popup-overlay-create" onClick={() => setShowPopup(false)}>
          <div className="popup-content-box" onClick={e => e.stopPropagation()}>
            <button onClick={() => setShowPopup(false)} className="popup-close-icon">
              <CiCircleRemove />
            </button>
            <CreateCustometr
              onUserCreated={() => {
                setShowPopup(false);
                getAllUsers();
              }}
            />
          </div>
        </div>
      )}

    </>
  );
};

export default UserPage;
