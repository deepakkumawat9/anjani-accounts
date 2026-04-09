import React, { useEffect, useState } from "react";
import "../App.css";
import "./style.css";
import Sidebar from "../Component/sidebar";
import CreateCustometr from "./createCustomer";
import {
  FaSearch, FaEdit, FaTrash, FaEye, FaUser, FaCheckCircle, FaRegCheckCircle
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
  const [currentPage, setCurrentPage] = useState(1);
  const [limit, setLimit] = useState(LIMIT_OPTIONS[0]);
  const [viewUser, setViewUser] = useState(null);
  const [editUser, setEditUser] = useState(null);
  const [editFormData, setEditFormData] = useState({ email: "", username: "" });
  const [deleteUser, setDeleteUser] = useState(null);
  const [showPopup, setShowPopup] = useState(false);
  const [showDeletePopup, setShowDeletePopup] = useState(false);

  const fetchUsers = async () => {
    try {
      const res = await getAllUsers(1, 100); // Always fetch all for accurate local pagination
      setUsers(res.data || []);
    } catch (error) {
      console.error("Failed to fetch users:", error);
      setUsers([]);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const filteredUsers = search.trim()
    ? users.filter(user =>
      user.username?.toLowerCase().includes(search.toLowerCase()) ||
      user.email?.toLowerCase().includes(search.toLowerCase())
    )
    : users;

  const total = filteredUsers.length;
  const totalPages = Math.ceil(total / limit) || 1;
  const paginatedUsers = filteredUsers.slice((currentPage - 1) * limit, currentPage * limit);
  const active = users.filter(u => u.status === "Active").length;
  const inactive = users.length - active;

  const resetToFirstPage = () => setCurrentPage(1);

  console.log('paginatedUsers ', paginatedUsers);

  return (
    <>
      <Navbar />
      <Sidebar />

      <div className="user-management-container">
        <div className="header-section"><h2>User Management</h2></div>

        {/* Summary */}
        <div className="summary-cards">
          <div className="card total"><FaUser className="icon" /><div><div>Total</div><strong>{users.length}</strong></div></div>
          <div className="card active"><FaCheckCircle className="icon" /><div><div>Active</div><strong>{active}</strong></div></div>
          <div className="card inactive"><FaUser className="icon" /><div><div>Inactive</div><strong>{inactive}</strong></div></div>
        </div>

        {/* Search + Limit */}
        <div className="user-topbar-row">
          <select className="user-limit-select" value={limit} onChange={e => { setLimit(Number(e.target.value)); resetToFirstPage(); }}>
            {LIMIT_OPTIONS.map(l => <option value={l} key={l}>Show {l}</option>)}
          </select>
          <div className="user-search-box">
            <FaSearch />
            <input
              type="text"
              placeholder="Search by name or email"
              value={search}
              onChange={e => { setSearch(e.target.value); resetToFirstPage(); }}
            />
          </div>
        </div>

        {/* Table */}
        <div className="table-wrapper">
          <table className="user-table">
            <thead>
              <tr><th>S.No</th><th>UserName</th><th>Email</th><th>Phone</th><th>Role</th><th>Status</th><th>Actions</th></tr>
            </thead>
            <tbody>
              {paginatedUsers.length > 0 ? (
                paginatedUsers.map((user, idx) => (
                  <tr key={user.id}>
                    <td>{(currentPage - 1) * limit + idx + 1}</td>
                    <td>{user.username}</td>
                    <td>{user.email}</td>
                    <td>{user.phone}</td>
                    <td>{user.role}</td>
                    <td>{user.status}</td>
                    <td className="actions">
                      <FaEye onClick={() => setViewUser(user)} className="icon" />
                      <FaEdit onClick={() => { setEditUser(user); setEditFormData({ email: user.email, username: user.username }); }} className="icon" />
                      <FaTrash onClick={() => setDeleteUser(user)} className="icon" />
                    </td>
                  </tr>
                ))
              ) : (
                <tr><td colSpan="4" style={{ textAlign: "center", color: "red" }}>No users found</td></tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="pagination">
          <button disabled={currentPage === 1} onClick={() => setCurrentPage(p => p - 1)}>Prev</button>
          <span>Page {currentPage} of {totalPages}</span>
          <button disabled={currentPage === totalPages} onClick={() => setCurrentPage(p => p + 1)}>Next</button>
        </div>
      </div>

      {/* View Modal */}
      {viewUser && (
        <div className="popup-overlay-create">
          <div className="popup-content-box">
            <button onClick={() => setViewUser(null)} className="popup-close-icon"><CiCircleRemove /></button>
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
            <div className="popup-header"><h3><FaEdit /> Edit User</h3>
              <button onClick={() => setEditUser(null)} className="popup-close-icon"><CiCircleRemove /></button>
            </div>
            <form className="popup-form" onSubmit={async e => {
              e.preventDefault();
              try {
                await updateUserById(editUser.id, editFormData);
                await fetchUsers();
                setEditUser(null);
              } catch {
                alert("Failed to update.");
              }
            }}>
              <label>Email</label>
              <input type="email" value={editFormData.email} onChange={e => setEditFormData({ ...editFormData, email: e.target.value })} required />
              <label>Username</label>
              <input type="text" value={editFormData.username} onChange={e => setEditFormData({ ...editFormData, username: e.target.value })} required />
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
              <button className="delete-confirm" onClick={async () => {
                try {
                  await deleteUserById(deleteUser.id);
                  setDeleteUser(null);
                  await fetchUsers();
                  setShowDeletePopup(true);
                } catch {
                  alert("Failed to delete.");
                }
              }}>Yes, Delete</button>
            </div>
          </div>
        </div>
      )}

      {/* Success Popup */}
      {showDeletePopup && (
        <div className="popup-overlay-create">
          <div className="popup-content-box" style={{ textAlign: "center" }}>
            <FaRegCheckCircle style={{ color: "green", fontSize: 40 }} />
            <h3>Successfully Deleted</h3>
            <button className="popup-submit-btn" onClick={() => setShowDeletePopup(false)}>Close</button>
          </div>
        </div>
      )}

      {/* Create Modal */}
      {showPopup && (
        <div className="popup-overlay-create" onClick={() => setShowPopup(false)}>
          <div className="popup-content-box" onClick={e => e.stopPropagation()}>
            <button onClick={() => setShowPopup(false)} className="popup-close-icon"><CiCircleRemove /></button>
            <CreateCustometr onUserCreated={async () => {
              await fetchUsers();
              setShowPopup(false);
            }} />
          </div>
        </div>
      )}
    </>
  );
};

export default UserPage;
