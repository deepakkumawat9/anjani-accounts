// LedgerPage.jsx
import React, { useEffect, useState } from "react";
import Sidebar from "../Component/sidebar";
import Navbar from "../Component/navbar";
import "../App.css";
import "./style.css";
import { FaPlus, FaSearch, FaEdit, FaEye, FaTrash, FaRegCheckCircle, FaUser, FaCheckCircle } from "react-icons/fa";
import { CiCircleRemove } from "react-icons/ci";
import { getAllLedgers } from "../Api/userApi";
import CreateLedger from "../Pages/createLedger";

const LIMIT_OPTIONS = [10, 25, 50];

const LedgerPage = () => {
  const [ledgers, setLedgers] = useState([]);
  const [filteredLedgers, setFilteredLedgers] = useState([]);
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [limit, setLimit] = useState(LIMIT_OPTIONS[0]);

  const [showPopup, setShowPopup] = useState(false);
  const [viewLedger, setViewLedger] = useState(null);
  const [editLedger, setEditLedger] = useState(null);
  const [editFormData, setEditFormData] = useState({ account_id: "", amount: "", balance: "" });
  const [deleteLedger, setDeleteLedger] = useState(null);
  const [showDeletePopup, setShowDeletePopup] = useState(false);

  const fetchLedgers = async () => {
    try {
      const res = await getAllLedgers();
      setLedgers(res?.data || []);
      setFilteredLedgers(res?.data || []);
    } catch (error) {
      setLedgers([]);
      setFilteredLedgers([]);
      console.error("Failed to fetch ledgers:", error);
    }
  };

  useEffect(() => {
    fetchLedgers();
  }, []);

  useEffect(() => {
    if (!search.trim()) {
      setFilteredLedgers(ledgers);
    } else {
      setFilteredLedgers(
        ledgers.filter(l =>
          l.account_id?.toString().includes(search) ||
          l.amount?.toString().includes(search) ||
          l.balance?.toString().includes(search)
        )
      );
    }
    setCurrentPage(1);
  }, [search, ledgers]);

  const total = filteredLedgers.length;
  const totalPages = Math.ceil(total / limit) || 1;
  const paginatedLedgers = filteredLedgers.slice((currentPage - 1) * limit, currentPage * limit);

  return (
    <>
      <Navbar />
      <Sidebar />

      <div className="user-management-container">
        <div className="header-section">
          <h2>Ledger Management</h2>
        </div>

        <div className="summary-cards">
          <div className="card total">
            <FaUser className="icon" />
            <div><div>Total</div><strong>{ledgers.length}</strong></div>
          </div>
          <div className="card active">
            <FaCheckCircle className="icon" />
            <div><div>Recent</div><strong>{ledgers.slice(-12).length}</strong></div>
          </div>
          <div className="card inactive">
            <FaUser className="icon" />
            <div><div>Archived</div><strong>0</strong></div>
          </div>
        </div>

        <div className="user-topbar-row">
          <button className="add-user-btn" onClick={() => setShowPopup(true)}>
            <FaPlus /> Add Ledger
          </button>
          <div className="user-search-box">
            <FaSearch />
            <input
              type="text"
              placeholder="Search by ID, amount, balance"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <select
            className="user-limit-select"
            value={limit}
            onChange={(e) => {
              setLimit(Number(e.target.value));
              setCurrentPage(1);
            }}>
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
                <th>Account ID</th>
                <th>Amount</th>
                <th>Balance</th>
                <th style={{ textAlign: "center" }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {paginatedLedgers.length > 0 ? (
                paginatedLedgers.map((l, idx) => (
                  <tr key={l.id}>
                    <td>{(currentPage - 1) * limit + idx + 1}</td>
                    <td>{l.account_id}</td>
                    <td>{l.amount}</td>
                    <td>{l.balance}</td>
                    <td className="actions" style={{ textAlign: "center" }}>
                      <FaEye onClick={() => setViewLedger(l)} className="icon" />
                      <FaEdit onClick={() => {
                        setEditLedger(l);
                        setEditFormData({ ...l });
                      }} className="icon" />
                      <FaTrash onClick={() => setDeleteLedger(l)} className="icon" />
                    </td>
                  </tr>
                ))
              ) : (
                <tr><td colSpan="5" style={{ textAlign: "center", color: "red" }}>No ledgers found</td></tr>
              )}
            </tbody>
          </table>

          <div style={{ display: "flex", justifyContent: "flex-end", marginTop: 20, gap: 10 }}>
            <button onClick={() => setCurrentPage(p => Math.max(p - 1, 1))} disabled={currentPage === 1}>Prev</button>
            <span>Page {currentPage} of {totalPages}</span>
            <button onClick={() => setCurrentPage(p => Math.min(p + 1, totalPages))} disabled={currentPage === totalPages}>Next</button>
          </div>
        </div>
      </div>

      {/* View Modal */}
      {viewLedger && (
        <div className="popup-overlay-create">
          <div className="popup-content-box">
            <button onClick={() => setViewLedger(null)} className="popup-close-icon">
              <CiCircleRemove />
            </button>
            <h3><FaEye /> Ledger Details</h3>
            <p><strong>Account ID:</strong> {viewLedger.account_id}</p>
            <p><strong>Amount:</strong> {viewLedger.amount}</p>
            <p><strong>Balance:</strong> {viewLedger.balance}</p>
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
            <CreateLedger
              onUserCreated={() => {
                setShowPopup(false);
                fetchLedgers();
              }}
            />
          </div>
        </div>
      )}
    </>
  );
};

export default LedgerPage;
