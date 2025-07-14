import React, { useEffect, useState } from "react";
import "../App.css";
import "./style.css";
import Sidebar from "../Component/sidebar";
import Navbar from "../Component/navbar";
import CreateTransaction from "./createTransaction";
import {
  FaSearch, FaPlus, FaEdit, FaTrash, FaEye, FaUser, FaCheckCircle, FaRegCheckCircle,
} from "react-icons/fa";
import { CiCircleRemove } from "react-icons/ci";
import {
  getAllTransactions,
  updateTransactionById,
  deleteTransactionById,
} from "../Api/userApi";

const LIMIT_OPTIONS = [10, 25, 50];

const TransactionPage = () => {
  const [transactions, setTransactions] = useState([]);
  const [filteredTransactions, setFilteredTransactions] = useState([]);
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [limit, setLimit] = useState(LIMIT_OPTIONS[0]);

  const [showPopup, setShowPopup] = useState(false);
  const [viewTransaction, setViewTransaction] = useState(null);
  const [editTransaction, setEditTransaction] = useState(null);
  const [editFormData, setEditFormData] = useState({
    date: "",
    amount: "",
    type: "",
    transaction_type: "",
    account_id: "",
  });
  const [deleteTransaction, setDeleteTransaction] = useState(null);
  const [showDeletePopup, setShowDeletePopup] = useState(false);

  // Fetch all transactions
  const fetchTransactions = async () => {
    try {
      const res = await getAllTransactions();
      setTransactions(res?.data || []);
      setFilteredTransactions(res?.data || []);
    } catch (error) {
      setTransactions([]);
      setFilteredTransactions([]);
      console.error("Failed to fetch transactions:", error);
    }
  };

  useEffect(() => { fetchTransactions(); }, []);

  useEffect(() => {
    if (search.trim() === "") setFilteredTransactions(transactions);
    else setFilteredTransactions(
      transactions.filter(t =>
        (t.date && String(t.date).toLowerCase().includes(search.toLowerCase())) ||
        (t.amount && String(t.amount).toLowerCase().includes(search.toLowerCase())) ||
        (t.type && t.type.toLowerCase().includes(search.toLowerCase())) ||
        (t.transaction_type && t.transaction_type.toLowerCase().includes(search.toLowerCase())) ||
        (t.account_id && String(t.account_id).toLowerCase().includes(search.toLowerCase()))
      )
    );
    setCurrentPage(1);
  }, [search, transactions]);

  // Pagination logic
  const total = filteredTransactions.length;
  const totalPages = Math.ceil(total / limit) || 1;
  const paginatedTransactions = filteredTransactions.slice((currentPage - 1) * limit, currentPage * limit);

  // Dummy summary values
  const recent = transactions.slice(-12).length;
  const archived = 0;

  return (
    <>
      <Navbar />
      <Sidebar />
      <div className="user-management-container">
        <div className="header-section">
          <h2>Transaction Management</h2>
        </div>

        {/* Summary Cards */}
        <div className="summary-cards">
          <div className="card total">
            <FaUser className="icon" />
            <div><div>Total</div><strong>{transactions.length}</strong></div>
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
            <FaPlus /> Add Transaction
          </button>
          <div className="user-search-box">
            <FaSearch />
            <input
              type="text"
              placeholder="Search by date, amount, type, etc."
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
                <th>Date</th>
                <th>Amount</th>
                <th>Type</th>
                <th>Transaction Type</th>
                <th>Account ID</th>
                <th>Created At</th>
                <th>Updated At</th>
                <th style={{ textAlign: "center" }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {paginatedTransactions && paginatedTransactions.length > 0 ? (
                paginatedTransactions.map((txn, idx) => (
                  <tr key={txn.id}>
                    <td>{(currentPage - 1) * limit + idx + 1}</td>
                    <td>{txn.date}</td>
                    <td>{txn.amount}</td>
                    <td>{txn.type}</td>
                    <td>{txn.transaction_type}</td>
                    <td>{txn.account_id}</td>
                    <td>{txn.createdAt}</td>
                    <td>{txn.updatedAt}</td>
                    <td className="actions" style={{ textAlign: "center" }}>
                      <FaEye onClick={() => setViewTransaction(txn)} className="icon" />
                      <FaEdit onClick={() => {
                        setEditTransaction(txn);
                        setEditFormData({
                          date: txn.date,
                          amount: txn.amount,
                          type: txn.type,
                          transaction_type: txn.transaction_type,
                          account_id: txn.account_id,
                        });
                      }} className="icon" />
                      <FaTrash onClick={() => setDeleteTransaction(txn)} className="icon" />
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="9" style={{ textAlign: "center", color: "red" }}>
                    No transactions found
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
      {viewTransaction && (
        <div className="popup-overlay-create">
          <div className="popup-content-box">
            <button onClick={() => setViewTransaction(null)} className="popup-close-icon">
              <CiCircleRemove />
            </button>
            <h3><FaEye /> Transaction Details</h3>
            <p><strong>Date:</strong> {viewTransaction.date}</p>
            <p><strong>Amount:</strong> {viewTransaction.amount}</p>
            <p><strong>Type:</strong> {viewTransaction.type}</p>
            <p><strong>Transaction Type:</strong> {viewTransaction.transaction_type}</p>
            <p><strong>Account ID:</strong> {viewTransaction.account_id}</p>
            <p><strong>Created At:</strong> {viewTransaction.createdAt}</p>
            <p><strong>Updated At:</strong> {viewTransaction.updatedAt}</p>
          </div>
        </div>
      )}

      {/* Edit Modal */}
      {editTransaction && (
        <div className="popup-overlay-create">
          <div className="popup-content-box">
            <button onClick={() => setEditTransaction(null)} className="popup-close-icon">
              <CiCircleRemove />
            </button>
            <h3><FaEdit /> Edit Transaction</h3>
            <form className="popup-form" onSubmit={async e => {
              e.preventDefault();
              try {
                await updateTransactionById(editTransaction.id, editFormData);
                setEditTransaction(null);
                fetchTransactions();
              } catch {
                alert("Failed to update.");
              }
            }}>
              <label>Date</label>
              <input
                type="date"
                value={editFormData.date}
                onChange={e => setEditFormData({ ...editFormData, date: e.target.value })}
                required
              />
              <label>Amount</label>
              <input
                type="number"
                value={editFormData.amount}
                onChange={e => setEditFormData({ ...editFormData, amount: e.target.value })}
                required
              />
              <label>Type</label>
              <input
                type="text"
                value={editFormData.type}
                onChange={e => setEditFormData({ ...editFormData, type: e.target.value })}
                required
              />
              <label>Transaction Type</label>
              <input
                type="text"
                value={editFormData.transaction_type}
                onChange={e => setEditFormData({ ...editFormData, transaction_type: e.target.value })}
              />
              <label>Account ID</label>
              <input
                type="text"
                value={editFormData.account_id}
                onChange={e => setEditFormData({ ...editFormData, account_id: e.target.value })}
              />
              <button type="submit" className="popup-submit-btn">Save Changes</button>
            </form>
          </div>
        </div>
      )}

      {/* Delete Modal */}
      {deleteTransaction && (
        <div className="popup-overlay-create">
          <div className="popup-content-box">
            <button onClick={() => setDeleteTransaction(null)} className="popup-close-icon">✖</button>
            <h3><FaTrash /> Confirm Delete</h3>
            <p>Are you sure you want to delete this transaction?</p>
            <div className="modal-btn-row">
              <button onClick={() => setDeleteTransaction(null)} className="cancel-btn">Cancel</button>
              <button
                onClick={async () => {
                  try {
                    await deleteTransactionById(deleteTransaction.id);
                    setShowDeletePopup(true);
                    setDeleteTransaction(null);
                    fetchTransactions();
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
      {showPopup && (
        <div className="popup-overlay-create" onClick={() => setShowPopup(false)}>
          <div className="popup-content-box" onClick={e => e.stopPropagation()}>
            <button className="popup-close-icon" onClick={() => setShowPopup(false)}>
              <CiCircleRemove />
            </button>
            <CreateTransaction
              onUserCreated={() => {
                setShowPopup(false);
                fetchTransactions();
              }}
            />
          </div>
        </div>
      )}
    </>
  );
};

export default TransactionPage;
