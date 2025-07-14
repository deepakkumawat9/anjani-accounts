import React, { useEffect, useState } from "react";
import "../App.css";
import "./style.css";
import Sidebar from "../Component/sidebar";
import Navbar from "../Component/navbar";
import CreateSale from "./createSales";
import {
  FaSearch, FaPlus, FaEdit, FaTrash, FaEye, FaUser, FaCheckCircle, FaRegCheckCircle,
} from "react-icons/fa";
import { CiCircleRemove } from "react-icons/ci";
import {
  getAllSales,
  updateSaleById,
  deleteSaleById,
} from "../Api/userApi";

const LIMIT_OPTIONS = [10, 25, 50];

const SalesPage = () => {
  const [sales, setSales] = useState([]);
  const [filteredSales, setFilteredSales] = useState([]);
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [limit, setLimit] = useState(LIMIT_OPTIONS[0]);

  const [showPopup, setShowPopup] = useState(false);
  const [viewSale, setViewSale] = useState(null);
  const [editSale, setEditSale] = useState(null);
  const [editFormData, setEditFormData] = useState({
    productName: "",
    quantity: "",
    price: "",
    totalAmount: "",
    saleDate: "",
  });
  const [deleteSale, setDeleteSale] = useState(null);
  const [showDeletePopup, setShowDeletePopup] = useState(false);

  // Fetch all sales
  const fetchSales = async () => {
    try {
      const res = await getAllSales();
      setSales(res?.data || []);
      setFilteredSales(res?.data || []);
    } catch (error) {
      setSales([]);
      setFilteredSales([]);
      console.error("Failed to fetch sales:", error);
    }
  };

  useEffect(() => { fetchSales(); }, []);

  useEffect(() => {
    if (search.trim() === "") setFilteredSales(sales);
    else setFilteredSales(
      sales.filter(sale =>
        (sale.productName && sale.productName.toLowerCase().includes(search.toLowerCase())) ||
        (sale.quantity && String(sale.quantity).toLowerCase().includes(search.toLowerCase())) ||
        (sale.price && String(sale.price).toLowerCase().includes(search.toLowerCase())) ||
        (sale.totalAmount && String(sale.totalAmount).toLowerCase().includes(search.toLowerCase())) ||
        (sale.saleDate && String(sale.saleDate).toLowerCase().includes(search.toLowerCase()))
      )
    );
    setCurrentPage(1);
  }, [search, sales]);

  // Pagination logic
  const total = filteredSales.length;
  const totalPages = Math.ceil(total / limit) || 1;
  const paginatedSales = filteredSales.slice((currentPage - 1) * limit, currentPage * limit);

  // Dummy summary values
  const recent = sales.slice(-12).length;
  const archived = 0;

  return (
    <>
      <Navbar />
      <Sidebar />
      <div className="user-management-container">
        <div className="header-section">
          <h2>Sales Management</h2>
        </div>

        {/* Summary Cards */}
        <div className="summary-cards">
          <div className="card total">
            <FaUser className="icon" />
            <div><div>Total</div><strong>{sales.length}</strong></div>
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
            <FaPlus /> Add Sales
          </button>
          <div className="user-search-box">
            <FaSearch />
            <input
              type="text"
              placeholder="Search by product, quantity, price, date..."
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
                <th>Product Name</th>
                <th>Quantity</th>
                <th>Price</th>
                <th>Total Amount</th>
                <th>Sale Date</th>
                <th style={{ textAlign: "center" }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {paginatedSales && paginatedSales.length > 0 ? (
                paginatedSales.map((sale, idx) => (
                  <tr key={sale.id}>
                    <td>{(currentPage - 1) * limit + idx + 1}</td>
                    <td>{sale.productName}</td>
                    <td>{sale.quantity}</td>
                    <td>{sale.price}</td>
                    <td>{sale.totalAmount}</td>
                    <td>{sale.saleDate}</td>
                    <td className="actions" style={{ textAlign: "center" }}>
                      <FaEye onClick={() => setViewSale(sale)} className="icon" />
                      <FaEdit onClick={() => {
                        setEditSale(sale);
                        setEditFormData({
                          productName: sale.productName,
                          quantity: sale.quantity,
                          price: sale.price,
                          totalAmount: sale.totalAmount,
                          saleDate: sale.saleDate,
                        });
                      }} className="icon" />
                      <FaTrash onClick={() => setDeleteSale(sale)} className="icon" />
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="7" style={{ textAlign: "center", color: "red" }}>
                    No sales found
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
      {viewSale && (
        <div className="popup-overlay-create">
          <div className="popup-content-box">
            <button onClick={() => setViewSale(null)} className="popup-close-icon">
              <CiCircleRemove />
            </button>
            <h3><FaEye /> Sale Details</h3>
            <p><strong>Product:</strong> {viewSale.productName}</p>
            <p><strong>Quantity:</strong> {viewSale.quantity}</p>
            <p><strong>Price:</strong> {viewSale.price}</p>
            <p><strong>Total Amount:</strong> {viewSale.totalAmount}</p>
            <p><strong>Sale Date:</strong> {viewSale.saleDate}</p>
          </div>
        </div>
      )}

      {/* Edit Modal */}
      {editSale && (
        <div className="popup-overlay-create">
          <div className="popup-content-box">
            <button onClick={() => setEditSale(null)} className="popup-close-icon">
              <CiCircleRemove />
            </button>
            <h3><FaEdit /> Edit Sale</h3>
            <form className="popup-form" onSubmit={async e => {
              e.preventDefault();
              try {
                await updateSaleById(editSale.id, editFormData);
                setEditSale(null);
                fetchSales();
              } catch {
                alert("Failed to update sale.");
              }
            }}>
              <label>Product Name</label>
              <input
                type="text"
                value={editFormData.productName}
                onChange={e => setEditFormData({ ...editFormData, productName: e.target.value })}
                required
              />
              <label>Quantity</label>
              <input
                type="number"
                value={editFormData.quantity}
                onChange={e => setEditFormData({ ...editFormData, quantity: e.target.value })}
                required
              />
              <label>Price</label>
              <input
                type="number"
                value={editFormData.price}
                onChange={e => setEditFormData({ ...editFormData, price: e.target.value })}
                required
              />
              <label>Total Amount</label>
              <input
                type="number"
                value={editFormData.totalAmount}
                onChange={e => setEditFormData({ ...editFormData, totalAmount: e.target.value })}
                required
              />
              <label>Sale Date</label>
              <input
                type="date"
                value={editFormData.saleDate}
                onChange={e => setEditFormData({ ...editFormData, saleDate: e.target.value })}
                required
              />
              <button type="submit" className="popup-submit-btn">Save Changes</button>
            </form>
          </div>
        </div>
      )}

      {/* Delete Modal */}
      {deleteSale && (
        <div className="popup-overlay-create">
          <div className="popup-content-box">
            <button onClick={() => setDeleteSale(null)} className="popup-close-icon">✖</button>
            <h3><FaTrash /> Confirm Delete</h3>
            <p>Are you sure you want to delete <strong>{deleteSale.productName}</strong>?</p>
            <div className="modal-btn-row">
              <button onClick={() => setDeleteSale(null)} className="cancel-btn">Cancel</button>
              <button
                onClick={async () => {
                  try {
                    await deleteSaleById(deleteSale.id);
                    setShowDeletePopup(true);
                    setDeleteSale(null);
                    fetchSales();
                  } catch {
                    alert("Failed to delete sale.");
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

      {/* Add Sale Modal */}
      {showPopup && (
        <div className="popup-overlay-create" onClick={() => setShowPopup(false)}>
          <div className="popup-content-box" onClick={e => e.stopPropagation()}>
            <button className="popup-close-icon" onClick={() => setShowPopup(false)}>
              <CiCircleRemove />
            </button>
            <CreateSale
              onUserCreated={() => {
                setShowPopup(false);
                fetchSales();
              }}
            />
          </div>
        </div>
      )}
    </>
  );
};

export default SalesPage;
