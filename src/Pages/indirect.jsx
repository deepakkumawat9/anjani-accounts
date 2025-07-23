import React, { useEffect, useState } from "react";
import "../App.css";
import "./style.css";
import Sidebar from "../Component/sidebar";
import Navbar from "../Component/navbar";
import CreateIndirect from "./createIndirect";
import {
  FaSearch, FaPlus, FaEdit, FaTrash, FaEye, FaReceipt, FaCheckCircle, FaRegCheckCircle,
} from "react-icons/fa";
import { CiCircleRemove } from "react-icons/ci";
import { getAllIndirects, updateIndirectById, deleteIndirectById } from "../Api/userApi";

const LIMIT_OPTIONS = [10, 25, 50];

const IndirectPage = () => {
  const [indirects, setIndirects] = useState([]);
  const [filteredIndirects, setFilteredIndirects] = useState([]);
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [limit, setLimit] = useState(LIMIT_OPTIONS[0]);

  const [showPopup, setShowPopup] = useState(false);
  const [viewIndirect, setViewIndirect] = useState(null);
  const [editIndirect, setEditIndirect] = useState(null);
  const [editFormData, setEditFormData] = useState({
    amount: "",
    transaction_date: ""
  });
  const [deleteIndirect, setDeleteIndirect] = useState(null);
  const [showDeletePopup, setShowDeletePopup] = useState(false);

  const fetchIndirects = async () => {
    try {
      const res = await getAllIndirects(currentPage, limit);
      setIndirects(res?.data || []);
      setFilteredIndirects(res?.data || []);
    } catch (error) {
      console.error("API Error:", error.response?.data || error.message);
      setIndirects([]);
      setFilteredIndirects([]);
    }
  };

  useEffect(() => { fetchIndirects(); }, [currentPage, limit]);

  useEffect(() => {
    if (search.trim() === "") setFilteredIndirects(indirects);
    else setFilteredIndirects(
      indirects.filter(i =>
        i.amount?.toString().includes(search) ||
        i.transaction_date?.toLowerCase().includes(search.toLowerCase())
      )
    );
    setCurrentPage(1);
  }, [search, indirects]);

  const total = filteredIndirects.length;
  const totalPages = Math.ceil(total / limit) || 1;
  const paginatedIndirects = filteredIndirects.slice((currentPage - 1) * limit, currentPage * limit);

  return (
    <>
      <Navbar />
      <Sidebar />
      <div className="user-management-container">
        <div className="header-section">
          <h2>Indirect Expense Management</h2>
        </div>

        <div className="summary-cards">
          <div className="card total"><FaReceipt className="icon" />
            <div><div>Total</div><strong>{indirects.length}</strong></div>
          </div>
          <div className="card active"><FaCheckCircle className="icon" />
            <div><div>Recent</div><strong>{indirects.slice(-10).length}</strong></div>
          </div>
          <div className="card inactive"><FaReceipt className="icon" />
            <div><div>Archived</div><strong>0</strong></div>
          </div>
        </div>

        <div className="user-topbar-row">
          <button className="add-user-btn" onClick={() => setShowPopup(true)}>
            <FaPlus /> Add Indirect
          </button>
          <div className="user-search-box">
            <FaSearch />
            <input
              type="text"
              placeholder="Search by amount or date"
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

        <div className="table-wrapper" style={{ background: "#f9fbfd", borderRadius: 12, boxShadow: "0 1px 10px #e9eefa" }}>
          <table className="user-table">
            <thead>
              <tr style={{ background: "#fff" }}>
                <th>S.No</th>
                <th>Amount</th>
                <th>Date</th>
                <th style={{ textAlign: "center" }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {paginatedIndirects.length > 0 ? (
                paginatedIndirects.map((indirect, idx) => (
                  <tr key={indirect.id}>
                    <td>{(currentPage - 1) * limit + idx + 1}</td>
                    <td>{indirect.amount}</td>
                    <td>{indirect.transaction_date}</td>
                    <td className="actions" style={{ textAlign: "center" }}>
                      <FaEye onClick={() => setViewIndirect(indirect)} className="icon" />
                      <FaEdit onClick={() => {
                        setEditIndirect(indirect);
                        setEditFormData({
                          amount: indirect.amount,
                          transaction_date: indirect.transaction_date
                        });
                      }} className="icon" />
                      <FaTrash onClick={() => setDeleteIndirect(indirect)} className="icon" />
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="4" style={{ textAlign: "center", color: "red" }}>No results found</td>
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

      {/* View Modal */}
      {viewIndirect && (
        <div className="popup-overlay-create">
          <div className="popup-content-box">
            <button onClick={() => setViewIndirect(null)} className="popup-close-icon"><CiCircleRemove /></button>
            <h3><FaEye /> Indirect Expense Details</h3>
            <p><strong>Amount:</strong> {viewIndirect.amount}</p>
            <p><strong>Date:</strong> {viewIndirect.transaction_date}</p>
          </div>
        </div>
      )}

      {/* Edit Modal */}
      {editIndirect && (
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
                Edit Indirect
              </h3>
              <button
                onClick={() => setEditIndirect(null)}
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
                  await updateIndirectById(editIndirect.id, editFormData);
                  setEditIndirect(null);
                  fetchIndirects();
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
                  <label>Amount</label>
                  <input
                    type="number"
                    value={editFormData.amount}
                    onChange={e => setEditFormData({ ...editFormData, amount: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <label>Date</label>
                  <input
                    type="date"
                    value={editFormData.transaction_date}
                    onChange={e => setEditFormData({ ...editFormData, transaction_date: e.target.value })}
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
      {deleteIndirect && (
        <div className="popup-overlay-create">
          <div className="popup-content-box">
            <button onClick={() => setDeleteIndirect(null)} className="popup-close-icon"><CiCircleRemove /></button>
            <h3><FaTrash /> Confirm Delete</h3>
            <p>Are you sure you want to delete this indirect entry?</p>
            <div className="modal-btn-row">
              <button onClick={() => setDeleteIndirect(null)} className="cancel-btn">Cancel</button>
              <button onClick={async () => {
                try {
                  await deleteIndirectById(deleteIndirect.id);
                  setShowDeletePopup(true);
                  setDeleteIndirect(null);
                  fetchIndirects();
                } catch {
                  alert("Failed to delete.");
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
            <button className="popup-close-icon" onClick={() => setShowPopup(false)}><CiCircleRemove /></button>
            <CreateIndirect onUserCreated={() => {
              setShowPopup(false);
              fetchIndirects();
            }} />
          </div>
        </div>
      )}
    </>
  );
};

export default IndirectPage;
