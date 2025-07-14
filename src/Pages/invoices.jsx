import React, { useEffect, useState } from "react";
import "../App.css";
import "./style.css";
import Sidebar from "../Component/sidebar";
import Navbar from "../Component/navbar";
import CreateInvoice from "./createInvoices";
import {
  FaSearch, FaPlus, FaEdit, FaTrash, FaEye, FaUser, FaCheckCircle, FaRegCheckCircle
} from "react-icons/fa";
import { CiCircleRemove } from "react-icons/ci";
import {
  getAllInvoices,
  updateInvoiceById,
  deleteInvoiceById,
} from "../Api/userApi";

const LIMIT_OPTIONS = [10, 25, 50];

const InvoicePage = () => {
  const [invoices, setInvoices] = useState([]);
  const [filteredInvoices, setFilteredInvoices] = useState([]);
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [limit, setLimit] = useState(LIMIT_OPTIONS[0]);

  const [showPopup, setShowPopup] = useState(false);
  const [viewInvoice, setViewInvoice] = useState(null);
  const [editInvoice, setEditInvoice] = useState(null);
  const [editFormData, setEditFormData] = useState({
    invoice_number: "",
    date_issued: "",
    due_date: "",
    amount: "",
    status: "",
    customer_id: "",
  });
  const [deleteInvoice, setDeleteInvoice] = useState(null);
  const [showDeletePopup, setShowDeletePopup] = useState(false);

  // Fetch all invoices
  const fetchInvoices = async () => {
    try {
      const res = await getAllInvoices();
      setInvoices(res?.data || []);
      setFilteredInvoices(res?.data || []);
    } catch (error) {
      setInvoices([]);
      setFilteredInvoices([]);
      console.error("Failed to fetch invoices:", error);
    }
  };

  useEffect(() => { fetchInvoices(); }, []);

  useEffect(() => {
    if (search.trim() === "") setFilteredInvoices(invoices);
    else setFilteredInvoices(
      invoices.filter(inv =>
        (inv.invoice_number && inv.invoice_number.toLowerCase().includes(search.toLowerCase())) ||
        (inv.date_issued && inv.date_issued.toLowerCase().includes(search.toLowerCase())) ||
        (inv.due_date && inv.due_date.toLowerCase().includes(search.toLowerCase())) ||
        (inv.amount && String(inv.amount).toLowerCase().includes(search.toLowerCase())) ||
        (inv.status && inv.status.toLowerCase().includes(search.toLowerCase())) ||
        (inv.customer_id && String(inv.customer_id).toLowerCase().includes(search.toLowerCase()))
      )
    );
    setCurrentPage(1);
  }, [search, invoices]);

  // Pagination logic
  const total = filteredInvoices.length;
  const totalPages = Math.ceil(total / limit) || 1;
  const paginatedInvoices = filteredInvoices.slice((currentPage - 1) * limit, currentPage * limit);

  // Dummy summary values
  const recent = invoices.slice(-12).length;
  const archived = 0;

  return (
    <>
      <Navbar />
      <Sidebar />
      <div className="user-management-container">
        <div className="header-section">
          <h2>Invoice Management</h2>
        </div>

        {/* Summary Cards */}
        <div className="summary-cards">
          <div className="card total">
            <FaUser className="icon" />
            <div><div>Total</div><strong>{invoices.length}</strong></div>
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
            <FaPlus /> Add Invoice
          </button>
          <div className="user-search-box">
            <FaSearch />
            <input
              type="text"
              placeholder="Search by invoice number, date, status, etc."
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
                <th>Invoice Number</th>
                <th>Date Issued</th>
                <th>Due Date</th>
                <th>Amount</th>
                <th>Status</th>
                <th>Customer ID</th>
                <th>Created At</th>
                <th>Updated At</th>
                <th style={{ textAlign: "center" }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {paginatedInvoices && paginatedInvoices.length > 0 ? (
                paginatedInvoices.map((inv, idx) => (
                  <tr key={inv.id}>
                    <td>{(currentPage - 1) * limit + idx + 1}</td>
                    <td>{inv.invoice_number}</td>
                    <td>{inv.date_issued}</td>
                    <td>{inv.due_date}</td>
                    <td>{inv.amount}</td>
                    <td>{inv.status}</td>
                    <td>{inv.customer_id}</td>
                    <td>{inv.createdAt}</td>
                    <td>{inv.updatedAt}</td>
                    <td className="actions" style={{ textAlign: "center" }}>
                      <FaEye onClick={() => setViewInvoice(inv)} className="icon" />
                      <FaEdit onClick={() => {
                        setEditInvoice(inv);
                        setEditFormData({
                          invoice_number: inv.invoice_number,
                          date_issued: inv.date_issued,
                          due_date: inv.due_date,
                          amount: inv.amount,
                          status: inv.status,
                          customer_id: inv.customer_id,
                        });
                      }} className="icon" />
                      <FaTrash onClick={() => setDeleteInvoice(inv)} className="icon" />
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="10" style={{ textAlign: "center", color: "red" }}>
                    No invoices found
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
      {viewInvoice && (
        <div className="popup-overlay-create">
          <div className="popup-content-box">
            <button onClick={() => setViewInvoice(null)} className="popup-close-icon">
              <CiCircleRemove />
            </button>
            <h3><FaEye /> Invoice Details</h3>
            <p><strong>Invoice Number:</strong> {viewInvoice.invoice_number}</p>
            <p><strong>Date Issued:</strong> {viewInvoice.date_issued}</p>
            <p><strong>Due Date:</strong> {viewInvoice.due_date}</p>
            <p><strong>Amount:</strong> {viewInvoice.amount}</p>
            <p><strong>Status:</strong> {viewInvoice.status}</p>
            <p><strong>Customer ID:</strong> {viewInvoice.customer_id}</p>
            <p><strong>Created At:</strong> {viewInvoice.createdAt}</p>
            <p><strong>Updated At:</strong> {viewInvoice.updatedAt}</p>
          </div>
        </div>
      )}

      {/* Edit Modal */}
      {editInvoice && (
        <div className="popup-overlay-create">
          <div className="popup-content-box">
            <button onClick={() => setEditInvoice(null)} className="popup-close-icon">
              <CiCircleRemove />
            </button>
            <h3><FaEdit /> Edit Invoice</h3>
            <form className="popup-form" onSubmit={async e => {
              e.preventDefault();
              try {
                await updateInvoiceById(editInvoice.id, editFormData);
                setEditInvoice(null);
                fetchInvoices();
              } catch {
                alert("Failed to update.");
              }
            }}>
              <label>Invoice Number</label>
              <input
                type="text"
                value={editFormData.invoice_number}
                onChange={e => setEditFormData({ ...editFormData, invoice_number: e.target.value })}
                required
              />
              <label>Date Issued</label>
              <input
                type="date"
                value={editFormData.date_issued}
                onChange={e => setEditFormData({ ...editFormData, date_issued: e.target.value })}
                required
              />
              <label>Due Date</label>
              <input
                type="date"
                value={editFormData.due_date}
                onChange={e => setEditFormData({ ...editFormData, due_date: e.target.value })}
                required
              />
              <label>Amount</label>
              <input
                type="number"
                value={editFormData.amount}
                onChange={e => setEditFormData({ ...editFormData, amount: e.target.value })}
                required
              />
              <label>Status</label>
              <input
                type="text"
                value={editFormData.status}
                onChange={e => setEditFormData({ ...editFormData, status: e.target.value })}
                required
              />
              <label>Customer ID</label>
              <input
                type="text"
                value={editFormData.customer_id}
                onChange={e => setEditFormData({ ...editFormData, customer_id: e.target.value })}
                required
              />
              <button type="submit" className="popup-submit-btn">Save Changes</button>
            </form>
          </div>
        </div>
      )}

      {/* Delete Modal */}
      {deleteInvoice && (
        <div className="popup-overlay-create">
          <div className="popup-content-box">
            <button onClick={() => setDeleteInvoice(null)} className="popup-close-icon">✖</button>
            <h3><FaTrash /> Confirm Delete</h3>
            <p>Are you sure you want to delete invoice <strong>{deleteInvoice.invoice_number}</strong>?</p>
            <div className="modal-btn-row">
              <button onClick={() => setDeleteInvoice(null)} className="cancel-btn">Cancel</button>
              <button
                onClick={async () => {
                  try {
                    await deleteInvoiceById(deleteInvoice.id);
                    setShowDeletePopup(true);
                    setDeleteInvoice(null);
                    fetchInvoices();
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

      {/* Add Invoice Modal */}
      {showPopup && (
        <div className="popup-overlay-create" onClick={() => setShowPopup(false)}>
          <div className="popup-content-box" onClick={e => e.stopPropagation()}>
            <button className="popup-close-icon" onClick={() => setShowPopup(false)}>
              <CiCircleRemove />
            </button>
            <CreateInvoice
              onUserCreated={() => {
                setShowPopup(false);
                fetchInvoices();
              }}
            />
          </div>
        </div>
      )}
    </>
  );
};

export default InvoicePage;
