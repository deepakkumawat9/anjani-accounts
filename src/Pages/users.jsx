import React, { useEffect, useState } from "react";
import "../App.css";
import "./style.css";
import Sidebar from "../Component/sidebar";
import CreateCustometr from "./createCustomer";
import {
  FaSearch, FaPlus, FaEdit, FaTrash, FaEye, FaUser, FaCheckCircle, FaRegCheckCircle
} from "react-icons/fa";
import { CiCircleRemove } from "react-icons/ci";
import { MdEmail, MdAutoDelete } from "react-icons/md";
import { BiUser } from "react-icons/bi";
import {
  getAllUsers,
  updateUserById,
  deleteUserById,
} from "../Api/userApi";
import Navbar from "../Component/navbar";

const LIMIT_OPTIONS = [10, 25, 50];

const UserPage = () => {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [filteredUsers, setFilteredUsers] = useState([]);

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const [limit, setLimit] = useState(LIMIT_OPTIONS[0]);

  // Modal state
  const [showPopup, setShowPopup] = useState(false);
  const [viewUser, setViewUser] = useState(null);
  const [editUser, setEditUser] = useState(null);
  const [editFormData, setEditFormData] = useState({ email: "", username: "" });
  const [deleteUser, setDeleteUser] = useState(null);
  const [showDeletePopup, setShowDeletePopup] = useState(false);

  // Fetch users from centralized API
  const fetchUsers = async () => {
    try {
      const res = await getAllUsers(currentPage, limit);
      setUsers(res.data || []);
      setFilteredUsers(res.data || []);
    } catch (error) {
      setUsers([]);
      setFilteredUsers([]);
      console.error("Failed to fetch users:", error);
    }
  };

  // Fetch on load and whenever pagination/limit changes
  useEffect(() => {
    fetchUsers();
    // eslint-disable-next-line
  }, [currentPage, limit]);

  // Search effect
  useEffect(() => {
    if (search.trim() === "") {
      setFilteredUsers(users);
    } else {
      setFilteredUsers(
        users.filter(
          user =>
            (user.username && user.username.toLowerCase().includes(search.toLowerCase())) ||
            (user.email && user.email.toLowerCase().includes(search.toLowerCase()))
        )
      );
    }
    setCurrentPage(1); // Reset to first page on search
  }, [search, users]);

  // Local pagination on filtered data
  const total = filteredUsers.length;
  const totalPages = Math.ceil(total / limit) || 1;
  const paginatedUsers = filteredUsers.slice((currentPage - 1) * limit, currentPage * limit);

  const active = users.filter(user => user.status === "Active").length;
  const inactive = users.length - active;

  return (
    <>
      <Navbar />
      <Sidebar />
      <div className="user-management-container">
        {/* Top Summary Cards */}
        <div className="header-section">
          <h2>User Management</h2>
        </div>

        <div className="summary-cards">
          <div className="card total">
            <FaUser className="icon" />
            <div><div>Total</div><strong>{users.length}</strong></div>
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
        <div className="user-topbar-row">
          <button className="add-user-btn" onClick={() => setShowPopup(true)}>
            <FaPlus /> Add User
          </button>
          <div className="user-search-box">
            <FaSearch />
            <input
              type="text"
              placeholder="Search by name or email"
              value={search}
              onChange={e => setSearch(e.target.value)}
            />

          </div>
          <select
            className="user-limit-select"
            value={limit}
            onChange={e => { setLimit(Number(e.target.value)); setCurrentPage(1); }}>
            {LIMIT_OPTIONS.map(l => (
              <option value={l} key={l}>Show {l}</option>
            ))}
          </select>
        </div>

        {/* Table */}
        <div className="table-wrapper" style={{ background: "#f9fbfd", borderRadius: 12, boxShadow: "0 1px 10px #e9eefa" }}>
          <table className="user-table">
            <thead>
              <tr style={{ background: "#fff" }}>
                <th>S.No</th>
                <th>UserName</th>
                <th>Email</th>
                <th style={{ textAlign: "center" }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {paginatedUsers && paginatedUsers.length > 0 ? (
                paginatedUsers.map((user, idx) => (
                  <tr key={user.id}>
                    <td>{(currentPage - 1) * limit + idx + 1}</td>
                    <td>{user.username}</td>
                    <td>{user.email}</td>
                    <td className="actions" style={{ textAlign: "center" }}>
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

        {/* Pagination Controls */}
        <div style={{ display: "flex", justifyContent: "flex-end", marginTop: 20, alignItems: "center", gap: 10 }}>
          <button
            onClick={() => setCurrentPage(page => Math.max(1, page - 1))}
            disabled={currentPage === 1}
            style={{ padding: "7px 18px", borderRadius: 8, border: "none", background: "#eaf2fe", fontWeight: 600, color: "#3b82f6", cursor: currentPage === 1 ? "not-allowed" : "pointer" }}
          >Prev</button>
          <span style={{ fontWeight: 500, fontSize: 15 }}>
            Page {currentPage} of {totalPages}
          </span>
          <button
            onClick={() => setCurrentPage(page => Math.min(totalPages, page + 1))}
            disabled={currentPage === totalPages || totalPages === 0}
            style={{ padding: "7px 18px", borderRadius: 8, border: "none", background: "#eaf2fe", fontWeight: 600, color: "#3b82f6", cursor: (currentPage === totalPages || totalPages === 0) ? "not-allowed" : "pointer" }}
          >Next</button>
        </div>
      </div >

      {/* View Modal */}
      {
        viewUser && (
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
        )
      }

      {/* Edit Modal */}
      {editUser && (
        <div className="popup-overlay-create">
          <div
            className="popup-content-box"
            style={{
              backgroundColor: "#f3f3f3",
              padding: "0",
              maxWidth: "600px",
              width: "100%",
              borderRadius: "10px",
              overflow: "hidden",
              position: "relative",
            }}
          >
            {/* Header */}
            <div
              style={{
                background: "#fff",
                padding: "15px 20px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <h3 style={{ margin: 0 }}>
                <FaEdit style={{ marginRight: "8px" }} />
                Edit User
              </h3>
              <button
                onClick={() => setEditUser(null)}
                className="popup-close-icon"
                style={{
                  background: "transparent",
                  border: "none",
                  fontSize: "20px",
                  color: "red",
                  cursor: "pointer",
                }}
              >
                <CiCircleRemove />
              </button>
            </div>

            {/* Form */}
            <form
              className="popup-form"
              onSubmit={async e => {
                e.preventDefault();
                try {
                  await updateUserById(editUser.id, editFormData);
                  setEditUser(null);
                  fetchUsers();
                } catch {
                  alert("Failed to update.");
                }
              }}
              style={{ padding: "30px", backgroundColor: "#f3f3f3" }}
            >
              <label>Email</label>
              <input
                type="email"
                value={editFormData.email}
                onChange={e => setEditFormData({ ...editFormData, email: e.target.value })}
                required
                style={{ marginBottom: "15px" }}
              />

              <label>Username</label>
              <input
                type="text"
                value={editFormData.username}
                onChange={e => setEditFormData({ ...editFormData, username: e.target.value })}
                required
                style={{ marginBottom: "15px" }}
              />

              <button type="submit" className="popup-submit-btn" style={{ marginTop: "20px" }}>
                Save Changes
              </button>
            </form>
          </div>
        </div>
      )}


      {/* Delete Modal */}
      {
        deleteUser && (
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
                      await deleteUserById(deleteUser.id);
                      setShowDeletePopup(true);
                      setDeleteUser(null);
                      fetchUsers();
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
        )
      }

      {/* Success Popup */}
      {
        showDeletePopup && (
          <div className="popup-overlay-create">
            <div className="popup-content-box" style={{ textAlign: "center" }}>
              <FaRegCheckCircle style={{ color: "green", fontSize: "40px" }} />
              <h3>Successfully Deleted</h3>
              <button className="popup-submit-btn" onClick={() => setShowDeletePopup(false)}>Close</button>
            </div>
          </div>
        )
      }

      {/* Add User Modal */}
      {
        showPopup && (
          <div className="popup-overlay-create" onClick={() => setShowPopup(false)}>
            <div className="popup-content-box" onClick={e => e.stopPropagation()}>
              <button onClick={() => setShowPopup(false)} className="popup-close-icon">
                <CiCircleRemove />
              </button>
              <CreateCustometr
                onUserCreated={() => {
                  setShowPopup(false);
                  fetchUsers();
                }}
              />
            </div>
          </div>
        )
      }
    </>
  );
};

export default UserPage;
