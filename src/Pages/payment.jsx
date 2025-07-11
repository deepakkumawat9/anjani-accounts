import React, { useEffect, useState } from "react";
import "../App.css";
import "./style.css";
import Sidebar from "../Component/sidebar";
import Navbar from "../Component/navbar";
import CreatePayment from "./createPayment";
import {
  FaSearch, FaPlus, FaEdit, FaTrash, FaEye, FaUser, FaCheckCircle, FaRegCheckCircle
} from "react-icons/fa";
import { CiCircleRemove } from "react-icons/ci";
import {
  getAllPayments,
  updatePaymentById,
  deletePaymentById,
} from "../Api/userApi";

const LIMIT_OPTIONS = [10, 25, 50];

const PaymentPage = () => {
  const [payments, setPayments] = useState([]);
  const [filteredPayments, setFilteredPayments] = useState([]);
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [limit, setLimit] = useState(LIMIT_OPTIONS[0]);

  const [showPopup, setShowPopup] = useState(false);
  const [viewPayment, setViewPayment] = useState(null);
  const [editPayment, setEditPayment] = useState(null);
  const [editFormData, setEditFormData] = useState({
    payment_date: "",
    payment_amount: "",
    payment_method: "",
    invoice_id: "",
  });
  const [deletePayment, setDeletePayment] = useState(null);
  const [showDeletePopup, setShowDeletePopup] = useState(false);

  // Fetch all payments
  const fetchPayments = async () => {
    try {
      const res = await getAllPayments();
      setPayments(res?.data || []);
      setFilteredPayments(res?.data || []);
    } catch (error) {
      setPayments([]);
      setFilteredPayments([]);
      console.error("Failed to fetch payments:", error);
    }
  };

  useEffect(() => { fetchPayments(); }, []);

  useEffect(() => {
    if (search.trim() === "") setFilteredPayments(payments);
    else setFilteredPayments(
      payments.filter(payment =>
        (payment.payment_date && String(payment.payment_date).toLowerCase().includes(search.toLowerCase())) ||
        (payment.payment_amount && String(payment.payment_amount).toLowerCase().includes(search.toLowerCase())) ||
        (payment.payment_method && payment.payment_method.toLowerCase().includes(search.toLowerCase())) ||
        (payment.invoice_id && String(payment.invoice_id).toLowerCase().includes(search.toLowerCase()))
      )
    );
    setCurrentPage(1);
  }, [search, payments]);

  // Pagination logic
  const total = filteredPayments.length;
  const totalPages = Math.ceil(total / limit) || 1;
  const paginatedPayments = filteredPayments.slice((currentPage - 1) * limit, currentPage * limit);

  // Dummy summary values
  const recent = payments.slice(-12).length;
  const archived = 0;

  return (
    <>
      <Navbar />
      <Sidebar />
      <div className="user-management-container">
        <div className="header-section">
          <h2>Payment Management</h2>
        </div>

        {/* Summary Cards */}
        <div className="summary-cards">
          <div className="card total">
            <FaUser className="icon" />
            <div><div>Total</div><strong>{payments.length}</strong></div>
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
            <FaPlus /> Add Payment
          </button>
          <div className="user-search-box">
            <FaSearch />
            <input
              type="text"
              placeholder="Search by date, amount, method, invoice..."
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
                <th>Payment Date</th>
                <th>Payment Amount</th>
                <th>Payment Method</th>
                <th>Invoice ID</th>
                <th>Created At</th>
                <th>Updated At</th>
                <th style={{ textAlign: "center" }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {paginatedPayments && paginatedPayments.length > 0 ? (
                paginatedPayments.map((payment, idx) => (
                  <tr key={payment.id}>
                    <td>{(currentPage - 1) * limit + idx + 1}</td>
                    <td>{payment.payment_date}</td>
                    <td>{payment.payment_amount}</td>
                    <td>{payment.payment_method}</td>
                    <td>{payment.invoice_id}</td>
                    <td>{payment.createdAt}</td>
                    <td>{payment.updatedAt}</td>
                    <td className="actions" style={{ textAlign: "center" }}>
                      <FaEye onClick={() => setViewPayment(payment)} className="icon" />
                      <FaEdit onClick={() => {
                        setEditPayment(payment);
                        setEditFormData({
                          payment_date: payment.payment_date,
                          payment_amount: payment.payment_amount,
                          payment_method: payment.payment_method,
                          invoice_id: payment.invoice_id,
                        });
                      }} className="icon" />
                      <FaTrash onClick={() => setDeletePayment(payment)} className="icon" />
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="8" style={{ textAlign: "center", color: "red" }}>
                    No payments found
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
      {viewPayment && (
        <div className="popup-overlay-create">
          <div className="popup-content-box">
            <button onClick={() => setViewPayment(null)} className="popup-close-icon">
              <CiCircleRemove />
            </button>
            <h3><FaEye /> Payment Details</h3>
            <p><strong>Date:</strong> {viewPayment.payment_date}</p>
            <p><strong>Amount:</strong> {viewPayment.payment_amount}</p>
            <p><strong>Method:</strong> {viewPayment.payment_method}</p>
            <p><strong>Invoice ID:</strong> {viewPayment.invoice_id}</p>
            <p><strong>Created At:</strong> {viewPayment.createdAt}</p>
            <p><strong>Updated At:</strong> {viewPayment.updatedAt}</p>
          </div>
        </div>
      )}

      {/* Edit Modal */}
      {editPayment && (
        <div className="popup-overlay-create">
          <div className="popup-content-box">
            <button onClick={() => setEditPayment(null)} className="popup-close-icon">
              <CiCircleRemove />
            </button>
            <h3><FaEdit /> Edit Payment</h3>
            <form className="popup-form" onSubmit={async e => {
              e.preventDefault();
              try {
                await updatePaymentById(editPayment.id, editFormData);
                setEditPayment(null);
                fetchPayments();
              } catch {
                alert("Failed to update.");
              }
            }}>
              <label>Payment Date</label>
              <input
                type="date"
                value={editFormData.payment_date}
                onChange={e => setEditFormData({ ...editFormData, payment_date: e.target.value })}
                required
              />
              <label>Payment Amount</label>
              <input
                type="number"
                value={editFormData.payment_amount}
                onChange={e => setEditFormData({ ...editFormData, payment_amount: e.target.value })}
                required
              />
              <label>Payment Method</label>
              <input
                type="text"
                value={editFormData.payment_method}
                onChange={e => setEditFormData({ ...editFormData, payment_method: e.target.value })}
                required
              />
              <label>Invoice ID</label>
              <input
                type="text"
                value={editFormData.invoice_id}
                onChange={e => setEditFormData({ ...editFormData, invoice_id: e.target.value })}
                required
              />
              <button type="submit" className="popup-submit-btn">Save Changes</button>
            </form>
          </div>
        </div>
      )}

      {/* Delete Modal */}
      {deletePayment && (
        <div className="popup-overlay-create">
          <div className="popup-content-box">
            <button onClick={() => setDeletePayment(null)} className="popup-close-icon">✖</button>
            <h3><FaTrash /> Confirm Delete</h3>
            <p>Are you sure you want to delete this payment?</p>
            <div className="modal-btn-row">
              <button onClick={() => setDeletePayment(null)} className="cancel-btn">Cancel</button>
              <button
                onClick={async () => {
                  try {
                    await deletePaymentById(deletePayment.id);
                    setShowDeletePopup(true);
                    setDeletePayment(null);
                    fetchPayments();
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

      {/* Add Payment Modal */}
      {showPopup && (
        <div className="popup-overlay-create" onClick={() => setShowPopup(false)}>
          <div className="popup-content-box" onClick={e => e.stopPropagation()}>
            <button className="popup-close-icon" onClick={() => setShowPopup(false)}>
              <CiCircleRemove />
            </button>
            <CreatePayment
              onUserCreated={() => {
                setShowPopup(false);
                fetchPayments();
              }}
            />
          </div>
        </div>
      )}
    </>
  );
};

export default PaymentPage;
