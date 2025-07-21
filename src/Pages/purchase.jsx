import React, { useEffect, useState } from "react";
import "../App.css";
import "./style.css";
import Sidebar from "../Component/sidebar";
import Navbar from "../Component/navbar";
import CreatePurchase from "./createPurchase";
import {
  FaSearch, FaPlus, FaEdit, FaTrash, FaEye, FaBoxOpen, FaCheckCircle, FaRegCheckCircle,
} from "react-icons/fa";
import { CiCircleRemove } from "react-icons/ci";
import { getAllPurchases, updatePurchaseById, deletePurchaseById } from "../Api/userApi";

const LIMIT_OPTIONS = [10, 25, 50];

const PurchasePage = () => {
  const [purchases, setPurchases] = useState([]);
  const [filteredPurchases, setFilteredPurchases] = useState([]);
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [limit, setLimit] = useState(LIMIT_OPTIONS[0]);

  const [showPopup, setShowPopup] = useState(false);
  const [viewPurchase, setViewPurchase] = useState(null);
  const [editPurchase, setEditPurchase] = useState(null);
  const [editFormData, setEditFormData] = useState({ productName: "", quantity: "", price: "" });
  const [deletePurchase, setDeletePurchase] = useState(null);
  const [showDeletePopup, setShowDeletePopup] = useState(false);

  const fetchPurchases = async () => {
    try {
      const res = await getAllPurchases(currentPage, limit);
      setPurchases(res?.data || []);
      setFilteredPurchases(res?.data || []);
    } catch (error) {
      console.error("API Error:", error.response?.data || error.message);
      setPurchases([]);
      setFilteredPurchases([]);
    }
  };

  useEffect(() => { fetchPurchases(); }, [currentPage, limit]);

  useEffect(() => {
    if (search.trim() === "") setFilteredPurchases(purchases);
    else setFilteredPurchases(
      purchases.filter(p =>
        p.productName?.toLowerCase().includes(search.toLowerCase()) ||
        p.quantity?.toString().includes(search) ||
        p.price?.toString().includes(search)
      )
    );
    setCurrentPage(1);
  }, [search, purchases]);

  const total = filteredPurchases.length;
  const totalPages = Math.ceil(total / limit) || 1;
  const paginatedPurchases = filteredPurchases.slice((currentPage - 1) * limit, currentPage * limit);

  return (
    <>
      <Navbar />
      <Sidebar />
      <div className="user-management-container">
        <div className="header-section">
          <h2>Purchase Management</h2>
        </div>

        <div className="summary-cards">
          <div className="card total"><FaBoxOpen className="icon" />
            <div><div>Total</div><strong>{purchases.length}</strong></div>
          </div>
          <div className="card active"><FaCheckCircle className="icon" />
            <div><div>Recent</div><strong>{purchases.slice(-10).length}</strong></div>
          </div>
          <div className="card inactive"><FaBoxOpen className="icon" />
            <div><div>Archived</div><strong>0</strong></div>
          </div>
        </div>

        <div className="user-topbar-row">
          <button className="add-user-btn" onClick={() => setShowPopup(true)}>
            <FaPlus /> Add Purchase
          </button>
          <div className="user-search-box">
            <FaSearch />
            <input
              type="text"
              placeholder="Search by product, quantity, price"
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
                <th>Product</th>
                <th>Quantity</th>
                <th>Price</th>
                <th style={{ textAlign: "center" }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {paginatedPurchases.length > 0 ? (
                paginatedPurchases.map((purchase, idx) => (
                  <tr key={purchase.id}>
                    <td>{(currentPage - 1) * limit + idx + 1}</td>
                    <td>{purchase.productName}</td>
                    <td>{purchase.quantity}</td>
                    <td>{purchase.price}</td>
                    <td className="actions" style={{ textAlign: "center" }}>
                      <FaEye onClick={() => setViewPurchase(purchase)} className="icon" />
                      <FaEdit onClick={() => {
                        setEditPurchase(purchase);
                        setEditFormData({
                          productName: purchase.productName,
                          quantity: purchase.quantity,
                          price: purchase.price,
                        });
                      }} className="icon" />
                      <FaTrash onClick={() => setDeletePurchase(purchase)} className="icon" />
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" style={{ textAlign: "center", color: "red" }}>No results found</td>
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
      {viewPurchase && (
        <div className="popup-overlay-create">
          <div className="popup-content-box">
            <button onClick={() => setViewPurchase(null)} className="popup-close-icon"><CiCircleRemove /></button>
            <h3><FaEye /> Purchase Details</h3>
            <p><strong>Product:</strong> {viewPurchase.productName}</p>
            <p><strong>Quantity:</strong> {viewPurchase.quantity}</p>
            <p><strong>Price:</strong> {viewPurchase.price}</p>
          </div>
        </div>
      )}

      {/* Edit Modal */}
      {editPurchase && (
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
                Edit Purchase
              </h3>
              <button
                onClick={() => setEditPurchase(null)}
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
                  await updatePurchaseById(editPurchase.id, editFormData);
                  setEditPurchase(null);
                  fetchPurchases();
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
                  <label>Product</label>
                  <input
                    type="text"
                    value={editFormData.productName}
                    onChange={e => setEditFormData({ ...editFormData, productName: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <label>Quantity</label>
                  <input
                    type="number"
                    value={editFormData.quantity}
                    onChange={e => setEditFormData({ ...editFormData, quantity: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <label>Price</label>
                  <input
                    type="number"
                    value={editFormData.price}
                    onChange={e => setEditFormData({ ...editFormData, price: e.target.value })}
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
      {deletePurchase && (
        <div className="popup-overlay-create">
          <div className="popup-content-box">
            <button onClick={() => setDeletePurchase(null)} className="popup-close-icon"><CiCircleRemove /></button>
            <h3><FaTrash /> Confirm Delete</h3>
            <p>Are you sure you want to delete <strong>{deletePurchase.productName}</strong>?</p>
            <div className="modal-btn-row">
              <button onClick={() => setDeletePurchase(null)} className="cancel-btn">Cancel</button>
              <button onClick={async () => {
                try {
                  await deletePurchaseById(deletePurchase.id);
                  setShowDeletePopup(true);
                  setDeletePurchase(null);
                  fetchPurchases();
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
            <CreatePurchase onUserCreated={() => {
              setShowPopup(false);
              fetchPurchases();
            }} />
          </div>
        </div>
      )}
    </>
  );
};

export default PurchasePage;
