import React, { useEffect, useState } from "react";
import "../App.css";
import "./style.css";
import Sidebar from "../Component/sidebar";
import Navbar from "../Component/navbar";
import CreateDirect from "./createDirect";
import {
  FaSearch, FaPlus, FaEdit, FaTrash, FaEye, FaMoneyBill, FaCheckCircle, FaRegCheckCircle,
} from "react-icons/fa";
import { CiCircleRemove } from "react-icons/ci";
import { getAllDirects, updateDirectById, deleteDirectById } from "../Api/userApi";

const LIMIT_OPTIONS = [10, 25, 50];

const DirectPage = () => {
  const [directs, setDirects] = useState([]);
  const [filteredDirects, setFilteredDirects] = useState([]);
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [limit, setLimit] = useState(LIMIT_OPTIONS[0]);

  const [showPopup, setShowPopup] = useState(false);
  const [viewDirect, setViewDirect] = useState(null);
  const [editDirect, setEditDirect] = useState(null);
  const [editFormData, setEditFormData] = useState({
    amount: "",
    transaction_date: "",
    description: "",
    category: "",
  });
  const [deleteDirect, setDeleteDirect] = useState(null);
  const [showDeletePopup, setShowDeletePopup] = useState(false);

  const fetchDirects = async () => {
    try {
      const res = await getAllDirects(currentPage, limit);
      setDirects(res?.data || []);
      setFilteredDirects(res?.data || []);
    } catch (error) {
      console.error("API Error:", error.response?.data || error.message);
      setDirects([]);
      setFilteredDirects([]);
    }
  };

  useEffect(() => { fetchDirects(); }, [currentPage, limit]);

  useEffect(() => {
    if (search.trim() === "") setFilteredDirects(directs);
    else setFilteredDirects(
      directs.filter(d =>
        d.amount?.toString().includes(search) ||
        d.transaction_date?.toLowerCase().includes(search.toLowerCase()) ||
        d.description?.toLowerCase().includes(search.toLowerCase()) ||
        d.category?.toLowerCase().includes(search.toLowerCase())
      )
    );
    setCurrentPage(1);
  }, [search, directs]);

  const total = filteredDirects.length;
  const totalPages = Math.ceil(total / limit) || 1;
  const paginatedDirects = filteredDirects.slice((currentPage - 1) * limit, currentPage * limit);

  return (
    <>
      <Navbar />
      <Sidebar />
      <div className="user-management-container">
        <div className="header-section">
          <h2>Direct Expense Management</h2>
        </div>

        <div className="summary-cards">
          <div className="card total"><FaMoneyBill className="icon" />
            <div><div>Total</div><strong>{directs.length}</strong></div>
          </div>
          <div className="card active"><FaCheckCircle className="icon" />
            <div><div>Recent</div><strong>{directs.slice(-10).length}</strong></div>
          </div>
          <div className="card inactive"><FaMoneyBill className="icon" />
            <div><div>Archived</div><strong>0</strong></div>
          </div>
        </div>

        <div className="user-topbar-row">
          <button className="add-user-btn" onClick={() => setShowPopup(true)}>
            <FaPlus /> Add Direct Expense
          </button>
          <div className="user-search-box">
            <FaSearch />
            <input
              type="text"
              placeholder="Search amount, date, description, category"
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
                <th>Description</th>
                <th>Category</th>
                <th style={{ textAlign: "center" }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {paginatedDirects.length > 0 ? (
                paginatedDirects.map((direct, idx) => (
                  <tr key={direct.id}>
                    <td>{(currentPage - 1) * limit + idx + 1}</td>
                    <td>{direct.amount}</td>
                    <td>{direct.transaction_date}</td>
                    <td>{direct.description}</td>
                    <td>{direct.category}</td>
                    <td className="actions" style={{ textAlign: "center" }}>
                      <FaEye onClick={() => setViewDirect(direct)} className="icon" />
                      <FaEdit onClick={() => {
                        setEditDirect(direct);
                        setEditFormData({
                          amount: direct.amount,
                          transaction_date: direct.transaction_date,
                          description: direct.description,
                          category: direct.category,
                        });
                      }} className="icon" />
                      <FaTrash onClick={() => setDeleteDirect(direct)} className="icon" />
                    </td>
                  </tr>
                ))
              ) : (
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

      {/* View Modal */}
      {viewDirect && (
        <div className="popup-overlay-create">
          <div className="popup-content-box">
            <button onClick={() => setViewDirect(null)} className="popup-close-icon"><CiCircleRemove /></button>
            <h3><FaEye /> Direct Expense Details</h3>
            <p><strong>Amount:</strong> {viewDirect.amount}</p>
            <p><strong>Date:</strong> {viewDirect.transaction_date}</p>
            <p><strong>Description:</strong> {viewDirect.description}</p>
            <p><strong>Category:</strong> {viewDirect.category}</p>
          </div>
        </div>
      )}

      {/* Edit Modal */}
      {editDirect && (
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
                Edit Direct Expense
              </h3>
              <button
                onClick={() => setEditDirect(null)}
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
                  await updateDirectById(editDirect.id, editFormData);
                  setEditDirect(null);
                  fetchDirects();
                } catch {
                  alert("Failed to update.");
                }
              }}
              style={{
                padding: "30px",
                backgroundColor: "#f3f3f3",
              }}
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
                  <label>Category</label>
                  <input
                    type="text"
                    value={editFormData.category}
                    onChange={e => setEditFormData({ ...editFormData, category: e.target.value })}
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
      {deleteDirect && (
        <div className="popup-overlay-create">
          <div className="popup-content-box">
            <button onClick={() => setDeleteDirect(null)} className="popup-close-icon"><CiCircleRemove /></button>
            <h3><FaTrash /> Confirm Delete</h3>
            <p>Are you sure you want to delete this entry?</p>
            <div className="modal-btn-row">
              <button onClick={() => setDeleteDirect(null)} className="cancel-btn">Cancel</button>
              <button onClick={async () => {
                try {
                  await deleteDirectById(deleteDirect.id);
                  setShowDeletePopup(true);
                  setDeleteDirect(null);
                  fetchDirects();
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
            <CreateDirect onUserCreated={() => {
              setShowPopup(false);
              fetchDirects();
            }} />
          </div>
        </div>
      )}
    </>
  );
};

export default DirectPage;
