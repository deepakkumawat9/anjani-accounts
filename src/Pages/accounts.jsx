import React, { useEffect, useState } from "react";
import "../App.css";
import "./style.css";
import Sidebar from "../Component/sidebar";
import Navbar from "../Component/navbar";
import CreateAccount from "./createAccount";
import {
  FaSearch, FaPlus, FaEdit, FaTrash, FaEye, FaUser, FaCheckCircle, FaRegCheckCircle,
} from "react-icons/fa";
import { CiCircleRemove } from "react-icons/ci";
import { getAllAccounts, updateAccountById, deleteAccountById } from "../Api/userApi";

const LIMIT_OPTIONS = [10, 25, 50];

const AccountPage = () => {
  const [accounts, setAccounts] = useState([]);
  const [filteredAccounts, setFilteredAccounts] = useState([]);
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [limit, setLimit] = useState(LIMIT_OPTIONS[0]);

  const [showPopup, setShowPopup] = useState(false);
  const [viewAccount, setViewAccount] = useState(null);
  const [editAccount, setEditAccount] = useState(null);
  const [editFormData, setEditFormData] = useState({ name: "", type: "", balence: "" });
  const [deleteAccount, setDeleteAccount] = useState(null);
  const [showDeletePopup, setShowDeletePopup] = useState(false);

  // Fetch all accounts
  const fetchAccounts = async () => {
    try {
      const res = await getAllAccounts(currentPage, limit);
      setAccounts(res?.data || []);
      setFilteredAccounts(res?.data || []);
    } catch (error) {
      console.error("API Error:", error.response?.data || error.message);
      setAccounts([]);
      setFilteredAccounts([]);
    }
  };


  useEffect(() => { fetchAccounts(); }, [currentPage, limit]);


  useEffect(() => {
    if (search.trim() === "") setFilteredAccounts(accounts);
    else setFilteredAccounts(
      accounts.filter(a =>
        (a.name && a.name.toLowerCase().includes(search.toLowerCase())) ||
        (a.type && a.type.toLowerCase().includes(search.toLowerCase())) ||
        (a.balence && a.balence.toString().includes(search.toLowerCase()))
      )
    );
    setCurrentPage(1);
  }, [search, accounts]);

  // Pagination logic
  const total = filteredAccounts.length;
  const totalPages = Math.ceil(total / limit) || 1;
  const paginatedAccounts = filteredAccounts.slice((currentPage - 1) * limit, currentPage * limit);

  // Dummy summary values
  const recent = accounts.slice(-12).length;
  const archived = 0;

  return (
    <>
      <Navbar />
      <Sidebar />
      <div className="user-management-container">
        <div className="header-section">
          <h2>Account Management</h2>
        </div>

        {/* Summary Cards */}
        <div className="summary-cards">
          <div className="card total">
            <FaUser className="icon" />
            <div><div>Total</div><strong>{accounts.length}</strong></div>
          </div>
          <div className="card active">
            <FaCheckCircle className="icon" />
            <div><div>Recent</div><strong>{recent}</strong></div>
          </div>
          <div className="card inactive">
            <FaUser className="icon" />
            <div><div>Archived</div><strong>{archived}</strong></div>
          </div>
        </div>

        {/* Topbar Row: Add + Search + Limit */}
        <div className="user-topbar-row">
          <button className="add-user-btn" onClick={() => setShowPopup(true)}>
            <FaPlus /> Add Account
          </button>
          <div className="user-search-box">
            <FaSearch />
            <input
              type="text"
              placeholder="Search by name, type, balance"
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
                <th>Name</th>
                <th>Type</th>
                <th>Bank</th>
                <th>Status</th>
                <th>Balance</th>
                <th>CreatedAt</th>
                <th>UpdatedAt</th>
                <th style={{ textAlign: "center" }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {paginatedAccounts && paginatedAccounts.length > 0 ? (
                paginatedAccounts.map((account, idx) => (
                  <tr key={account.id}>
                    <td>{(currentPage - 1) * limit + idx + 1}</td>
                    <td>{account.name}</td>
                    <td>{account.type}</td>
                    <td>{account.bank}</td>
                    <td>{account.status}</td>
                    <td>{account.balence}</td>
                    <td>{account.createdAt}</td>
                    <td>{account.updatedAt}</td>
                    <td className="actions" style={{ textAlign: "center" }}>
                      <FaEye onClick={() => setViewAccount(account)} className="icon" />
                      <FaEdit onClick={() => {
                        setEditAccount(account);
                        setEditFormData({
                          name: account.name,
                          type: account.type,
                          balence: account.balence,
                        });
                      }} className="icon" />
                      <FaTrash onClick={() => setDeleteAccount(account)} className="icon" />
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="7" style={{ textAlign: "center", color: "red" }}>
                    No accounts found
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
      </div>

      {/* View Modal */}
      {viewAccount && (
        <div className="popup-overlay-create">
          <div className="popup-content-box">
            <button onClick={() => setViewAccount(null)} className="popup-close-icon">
              <CiCircleRemove />
            </button>
            <h3><FaEye /> Account Details</h3>
            <p><strong>Name:</strong> {viewAccount.name}</p>
            <p><strong>Type:</strong> {viewAccount.type}</p>
            <p><strong>Balance:</strong> {viewAccount.balence}</p>
            <p><strong>Created At:</strong> {viewAccount.createdAt}</p>
            <p><strong>Updated At:</strong> {viewAccount.updatedAt}</p>
          </div>
        </div>
      )}

      {/* Edit Modal */}
      {editAccount && (
        <div className="popup-overlay-create">
          <div
            className="popup-content-box"
            style={{
              backgroundColor: "#f3f3f3",
              padding: 0,
              maxWidth: "900px",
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
                Edit Account
              </h3>
              <button
                onClick={() => setEditAccount(null)}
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
                  await updateAccountById(editAccount.id, editFormData);
                  setEditAccount(null);
                  fetchAccounts();
                } catch {
                  alert("Failed to update.");
                }
              }}
              style={{ padding: "30px", backgroundColor: "#f3f3f3" }}
            >
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr 1fr",
                  gap: "20px",
                }}
              >
                <div>
                  <label>Name</label>
                  <input
                    type="text"
                    value={editFormData.name}
                    onChange={e => setEditFormData({ ...editFormData, name: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <label>Type</label>
                  <input
                    type="text"
                    value={editFormData.type}
                    onChange={e => setEditFormData({ ...editFormData, type: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <label>Balance</label>
                  <input
                    type="number"
                    value={editFormData.balence}
                    onChange={e => setEditFormData({ ...editFormData, balence: e.target.value })}
                    required
                  />
                </div>
              </div>

              <button
                type="submit"
                className="popup-submit-btn"
                style={{ marginTop: "30px" }}
              >
                Save Changes
              </button>
            </form>
          </div>
        </div>
      )}


      {/* Delete Modal */}
      {deleteAccount && (
        <div className="popup-overlay-create">
          <div className="popup-content-box">
            <button onClick={() => setDeleteAccount(null)} className="popup-close-icon">✖</button>
            <h3><FaTrash /> Confirm Delete</h3>
            <p>Are you sure you want to delete <strong>{deleteAccount.name}</strong>?</p>
            <div className="modal-btn-row">
              <button onClick={() => setDeleteAccount(null)} className="cancel-btn">Cancel</button>
              <button
                onClick={async () => {
                  try {
                    await deleteAccountById(deleteAccount.id);
                    setShowDeletePopup(true);
                    setDeleteAccount(null);
                    fetchAccounts();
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

      {/* Add Account Modal */}
      {showPopup && (
        <div className="popup-overlay-create" onClick={() => setShowPopup(false)}>
          <div className="popup-content-box" onClick={e => e.stopPropagation()}>
            <button className="popup-close-icon" onClick={() => setShowPopup(false)}>
              <CiCircleRemove />
            </button>
            <CreateAccount
              onUserCreated={() => {
                setShowPopup(false);
                fetchAccounts();
              }}
            />
          </div>
        </div>
      )}
    </>
  );
};

export default AccountPage;
