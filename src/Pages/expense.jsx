import React, { useEffect, useState } from "react";
import "../App.css";
import "./style.css";
import Sidebar from "../Component/sidebar";
import Navbar from "../Component/navbar";
import CreateExpense from "./createExpense";
import { FaSearch, FaPlus, FaEdit, FaTrash, FaEye, FaRegCheckCircle, FaCheckCircle, FaMoneyBill } from "react-icons/fa";
import { CiCircleRemove } from "react-icons/ci";
import axios from "axios";

const LIMIT_OPTIONS = [10, 25, 50];

const ExpensePage = () => {
  const [expenses, setExpenses] = useState([]);
  const [filteredExpenses, setFilteredExpenses] = useState([]);
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [limit, setLimit] = useState(LIMIT_OPTIONS[0]);

  const [showPopup, setShowPopup] = useState(false);
  const [viewExpense, setViewExpense] = useState(null);
  const [editExpense, setEditExpense] = useState(null);
  const [editFormData, setEditFormData] = useState({
    description: "",
    amount: "",
    date_incurred: "",
    category: "",
  });
  const [deleteExpense, setDeleteExpense] = useState(null);
  const [showDeletePopup, setShowDeletePopup] = useState(false);

  const fetchExpenses = async () => {
    try {
      const res = await axios.get(`http://localhost:3008/account/API/V1/common/details?table=Expense`);
      setExpenses(res?.data?.data || []);
      setFilteredExpenses(res?.data?.data || []);
    } catch (err) {
      setExpenses([]);
      setFilteredExpenses([]);
    }
  };

  useEffect(() => { fetchExpenses(); }, []);

  useEffect(() => {
    if (search.trim() === "") setFilteredExpenses(expenses);
    else setFilteredExpenses(
      expenses.filter(exp =>
        exp.description?.toLowerCase().includes(search.toLowerCase()) ||
        exp.category?.toLowerCase().includes(search.toLowerCase()) ||
        exp.amount?.toString().includes(search) ||
        exp.date_incurred?.toLowerCase().includes(search.toLowerCase())
      )
    );
    setCurrentPage(1);
  }, [search, expenses]);

  const total = filteredExpenses.length;
  const totalPages = Math.ceil(total / limit) || 1;
  const paginatedExpenses = filteredExpenses.slice((currentPage - 1) * limit, currentPage * limit);

  return (
    <>
      <Navbar />
      <Sidebar />
      <div className="user-management-container">
        <div className="header-section">
          <h2>Expense Management</h2>
        </div>

        <div className="summary-cards">
          <div className="card total"><FaMoneyBill className="icon" />
            <div><div>Total</div><strong>{expenses.length}</strong></div>
          </div>
          <div className="card active"><FaCheckCircle className="icon" />
            <div><div>Recent</div><strong>{expenses.slice(-10).length}</strong></div>
          </div>
          <div className="card inactive"><FaMoneyBill className="icon" />
            <div><div>Archived</div><strong>0</strong></div>
          </div>
        </div>

        <div className="user-topbar-row">
          <button className="add-user-btn" onClick={() => setShowPopup(true)}>
            <FaPlus /> Add Expense
          </button>
          <div className="user-search-box">
            <FaSearch />
            <input
              type="text"
              placeholder="Search by description, category, amount..."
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

        <div className="table-wrapper">
          <table className="user-table">
            <thead>
              <tr>
                <th>S.No</th>
                <th>Description</th>
                <th>Amount</th>
                <th>Date</th>
                <th>Category</th>
                <th style={{ textAlign: "center" }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {paginatedExpenses.map((exp, idx) => (
                <tr key={exp.id}>
                  <td>{(currentPage - 1) * limit + idx + 1}</td>
                  <td>{exp.description}</td>
                  <td>{exp.amount}</td>
                  <td>{exp.date_incurred}</td>
                  <td>{exp.category}</td>
                  <td className="actions">
                    <FaEye onClick={() => setViewExpense(exp)} className="icon" />
                    <FaEdit onClick={() => {
                      setEditExpense(exp);
                      setEditFormData({ ...exp });
                    }} className="icon" />
                    <FaTrash onClick={() => setDeleteExpense(exp)} className="icon" />
                  </td>
                </tr>
              ))}
              {paginatedExpenses.length === 0 && (
                <tr>
                  <td colSpan="6" style={{ textAlign: "center", color: "red" }}>No results found</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div style={{ display: "flex", justifyContent: "flex-end", marginTop: 20, gap: 10 }}>
          <button onClick={() => setCurrentPage(p => Math.max(1, p - 1))} disabled={currentPage === 1}
            style={{ padding: "7px 18px", borderRadius: 8, background: "#eaf2fe", fontWeight: 600, color: "#3b82f6" }}>
            Prev
          </button>
          <span style={{ fontWeight: 500 }}>Page {currentPage} of {totalPages}</span>
          <button onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
            disabled={currentPage === totalPages || totalPages === 0}
            style={{ padding: "7px 18px", borderRadius: 8, background: "#eaf2fe", fontWeight: 600, color: "#3b82f6" }}>
            Next
          </button>
        </div>
      </div>

      {/* View Popup */}
      {viewExpense && (
        <div className="popup-overlay-create">
          <div className="popup-content-box">
            <button onClick={() => setViewExpense(null)} className="popup-close-icon"><CiCircleRemove /></button>
            <h3><FaEye /> Expense Details</h3>
            <p><strong>Description:</strong> {viewExpense.description}</p>
            <p><strong>Amount:</strong> {viewExpense.amount}</p>
            <p><strong>Date:</strong> {viewExpense.date_incurred}</p>
            <p><strong>Category:</strong> {viewExpense.category}</p>
          </div>
        </div>
      )}

      {/* Edit Popup */}
      {editExpense && (
        <div className="popup-overlay-create">
          <div className="popup-content-box">
            <button onClick={() => setEditExpense(null)} className="popup-close-icon"><CiCircleRemove /></button>
            <h3><FaEdit /> Edit Expense</h3>
            <form className="popup-form" onSubmit={async e => {
              e.preventDefault();
              try {
                await axios.put(`http://localhost:3008/account/API/V1/common?table=Expense&id=${editExpense.id}`, editFormData);
                setEditExpense(null);
                fetchExpenses();
              } catch {
                alert("Failed to update expense");
              }
            }}>
              <label>Description</label>
              <input type="text" value={editFormData.description}
                onChange={e => setEditFormData({ ...editFormData, description: e.target.value })} required />
              <label>Amount</label>
              <input type="number" value={editFormData.amount}
                onChange={e => setEditFormData({ ...editFormData, amount: e.target.value })} required />
              <label>Date</label>
              <input type="date" value={editFormData.date_incurred}
                onChange={e => setEditFormData({ ...editFormData, date_incurred: e.target.value })} required />
              <label>Category</label>
              <input type="text" value={editFormData.category}
                onChange={e => setEditFormData({ ...editFormData, category: e.target.value })} required />
              <button type="submit" className="popup-submit-btn">Save Changes</button>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation */}
      {deleteExpense && (
        <div className="popup-overlay-create">
          <div className="popup-content-box">
            <button onClick={() => setDeleteExpense(null)} className="popup-close-icon"><CiCircleRemove /></button>
            <h3><FaTrash /> Confirm Delete</h3>
            <p>Are you sure you want to delete <strong>{deleteExpense.description}</strong>?</p>
            <div className="modal-btn-row">
              <button onClick={() => setDeleteExpense(null)} className="cancel-btn">Cancel</button>
              <button onClick={async () => {
                try {
                  await axios.delete(`http://localhost:3008/account/API/V1/common?table=Expense&id=${deleteExpense.id}`);
                  setShowDeletePopup(true);
                  setDeleteExpense(null);
                  fetchExpenses();
                } catch {
                  alert("Failed to delete expense");
                }
              }} className="delete-confirm">Yes, Delete</button>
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

      {/* Add Modal */}
      {showPopup && (
        <div className="popup-overlay-create" onClick={() => setShowPopup(false)}>
          <div className="popup-content-box" onClick={e => e.stopPropagation()}>
            <button className="popup-close-icon" onClick={() => setShowPopup(false)}>
              <CiCircleRemove />
            </button>
            <CreateExpense
              onUserCreated={() => {
                setShowPopup(false);
                fetchExpenses();
              }}
            />
          </div>
        </div>
      )}
    </>
  );
};

export default ExpensePage;
