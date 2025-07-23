import React, { useEffect, useState } from "react";
import "../App.css";
import "./style.css";
import Sidebar from "../Component/sidebar";
import Navbar from "../Component/navbar";
import CreateJournalEntry from "./createJournalEntry";
import {
  FaSearch, FaPlus, FaEdit, FaTrash, FaEye, FaUser, FaCheckCircle, FaRegCheckCircle
} from "react-icons/fa";
import { CiCircleRemove } from "react-icons/ci";
import {
  getAllJournalEntries,
  updateJournalEntryById,
  deleteJournalEntryById,
} from "../Api/userApi";

const LIMIT_OPTIONS = [10, 25, 50];

const JournalEntryPage = () => {
  const [journalEntries, setJournalEntries] = useState([]);
  const [filteredEntries, setFilteredEntries] = useState([]);
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [limit, setLimit] = useState(LIMIT_OPTIONS[0]);

  const [showPopup, setShowPopup] = useState(false);
  const [viewEntry, setViewEntry] = useState(null);
  const [editEntry, setEditEntry] = useState(null);
  const [editFormData, setEditFormData] = useState({
    entry_date: "",
    description: "",
    debit_account_id: "",
    credit_account_id: "",
    amount: "",
  });
  const [deleteEntry, setDeleteEntry] = useState(null);
  const [showDeletePopup, setShowDeletePopup] = useState(false);

  // Fetch all journal entries
  const fetchJournalEntries = async () => {
    try {
      const res = await getAllJournalEntries();
      setJournalEntries(res?.data || []);
      setFilteredEntries(res?.data || []);
    } catch (error) {
      setJournalEntries([]);
      setFilteredEntries([]);
      console.error("Failed to fetch journal entries:", error);
    }
  };

  useEffect(() => { fetchJournalEntries(); }, []);

  useEffect(() => {
    if (search.trim() === "") setFilteredEntries(journalEntries);
    else setFilteredEntries(
      journalEntries.filter(entry =>
        (entry.entry_date && String(entry.entry_date).toLowerCase().includes(search.toLowerCase())) ||
        (entry.description && entry.description.toLowerCase().includes(search.toLowerCase())) ||
        (entry.debit_account_id && String(entry.debit_account_id).toLowerCase().includes(search.toLowerCase())) ||
        (entry.credit_account_id && String(entry.credit_account_id).toLowerCase().includes(search.toLowerCase())) ||
        (entry.amount && String(entry.amount).toLowerCase().includes(search.toLowerCase()))
      )
    );
    setCurrentPage(1);
  }, [search, journalEntries]);

  // Pagination logic
  const total = filteredEntries.length;
  const totalPages = Math.ceil(total / limit) || 1;
  const paginatedEntries = filteredEntries.slice((currentPage - 1) * limit, currentPage * limit);

  // Dummy summary values
  const recent = journalEntries.slice(-12).length;
  const archived = 0;

  return (
    <>
      <Navbar />
      <Sidebar />
      <div className="user-management-container">
        <div className="header-section">
          <h2>Journal Entry Management</h2>
        </div>

        {/* Summary Cards */}
        <div className="summary-cards">
          <div className="card total">
            <FaUser className="icon" />
            <div><div>Total</div><strong>{journalEntries.length}</strong></div>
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
            <FaPlus /> Add Journal Entry
          </button>
          <div className="user-search-box">
            <FaSearch />
            <input
              type="text"
              placeholder="Search by date, description, account, amount..."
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
                <th>Entry Date</th>
                <th>Description</th>
                <th>Debit Account</th>
                <th>Credit Account</th>
                <th>Amount</th>
                <th>Created At</th>
                <th>Updated At</th>
                <th style={{ textAlign: "center" }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {paginatedEntries && paginatedEntries.length > 0 ? (
                paginatedEntries.map((entry, idx) => (
                  <tr key={entry.id}>
                    <td>{(currentPage - 1) * limit + idx + 1}</td>
                    <td>{entry.entry_date}</td>
                    <td>{entry.description}</td>
                    <td>{entry.debit_account_id}</td>
                    <td>{entry.credit_account_id}</td>
                    <td>{entry.amount}</td>
                    <td>{entry.createdAt}</td>
                    <td>{entry.updatedAt}</td>
                    <td className="actions" style={{ textAlign: "center" }}>
                      <FaEye onClick={() => setViewEntry(entry)} className="icon" />
                      <FaEdit onClick={() => {
                        setEditEntry(entry);
                        setEditFormData({
                          entry_date: entry.entry_date,
                          description: entry.description,
                          debit_account_id: entry.debit_account_id,
                          credit_account_id: entry.credit_account_id,
                          amount: entry.amount,
                        });
                      }} className="icon" />
                      <FaTrash onClick={() => setDeleteEntry(entry)} className="icon" />
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="9" style={{ textAlign: "center", color: "red" }}>
                    No journal entries found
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
      {viewEntry && (
        <div className="popup-overlay-create">
          <div className="popup-content-box">
            <button onClick={() => setViewEntry(null)} className="popup-close-icon">
              <CiCircleRemove />
            </button>
            <h3><FaEye /> Journal Entry Details</h3>
            <p><strong>Entry Date:</strong> {viewEntry.entry_date}</p>
            <p><strong>Description:</strong> {viewEntry.description}</p>
            <p><strong>Debit Account:</strong> {viewEntry.debit_account_id}</p>
            <p><strong>Credit Account:</strong> {viewEntry.credit_account_id}</p>
            <p><strong>Amount:</strong> {viewEntry.amount}</p>
            <p><strong>Created At:</strong> {viewEntry.createdAt}</p>
            <p><strong>Updated At:</strong> {viewEntry.updatedAt}</p>
          </div>
        </div>
      )}

      {/* Edit Modal */}
      {editEntry && (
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
                Edit Journal Entry
              </h3>
              <button
                onClick={() => setEditEntry(null)}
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
                  await updateJournalEntryById(editEntry.id, editFormData);
                  setEditEntry(null);
                  fetchJournalEntries();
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
                  <label>Entry Date</label>
                  <input
                    type="date"
                    value={editFormData.entry_date}
                    onChange={e => setEditFormData({ ...editFormData, entry_date: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <label>Description</label>
                  <input
                    type="text"
                    value={editFormData.description}
                    onChange={e => setEditFormData({ ...editFormData, description: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <label>Debit Account ID</label>
                  <input
                    type="text"
                    value={editFormData.debit_account_id}
                    onChange={e => setEditFormData({ ...editFormData, debit_account_id: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <label>Credit Account ID</label>
                  <input
                    type="text"
                    value={editFormData.credit_account_id}
                    onChange={e => setEditFormData({ ...editFormData, credit_account_id: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <label>Amount</label>
                  <input
                    type="number"
                    value={editFormData.amount}
                    onChange={e => setEditFormData({ ...editFormData, amount: e.target.value })}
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
      {deleteEntry && (
        <div className="popup-overlay-create">
          <div className="popup-content-box">
            <button onClick={() => setDeleteEntry(null)} className="popup-close-icon">✖</button>
            <h3><FaTrash /> Confirm Delete</h3>
            <p>Are you sure you want to delete this journal entry?</p>
            <div className="modal-btn-row">
              <button onClick={() => setDeleteEntry(null)} className="cancel-btn">Cancel</button>
              <button
                onClick={async () => {
                  try {
                    await deleteJournalEntryById(deleteEntry.id);
                    setShowDeletePopup(true);
                    setDeleteEntry(null);
                    fetchJournalEntries();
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

      {/* Add Modal */}
      {showPopup && (
        <div className="popup-overlay-create" onClick={() => setShowPopup(false)}>
          <div className="popup-content-box" onClick={e => e.stopPropagation()}>
            <button className="popup-close-icon" onClick={() => setShowPopup(false)}>
              <CiCircleRemove />
            </button>
            <CreateJournalEntry
              onUserCreated={() => {
                setShowPopup(false);
                fetchJournalEntries();
              }}
            />
          </div>
        </div>
      )}
    </>
  );
};

export default JournalEntryPage;
