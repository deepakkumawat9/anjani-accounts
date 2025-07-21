import React, { useEffect, useState } from "react";
import Sidebar from "../Component/sidebar";
import Navbar from "../Component/navbar";
import CreateAsset from "./createAsset";
import {
  FaSearch, FaEye, FaEdit, FaTrash, FaUser, FaCheckCircle, FaRegCheckCircle
} from "react-icons/fa";
import { CiCircleRemove } from "react-icons/ci";
import { MdAutoDelete } from "react-icons/md";
import {
  getAllAssets,
  updateAssetById,
  deleteAssetById
} from "../Api/userApi";
import "../App.css";
import "./style.css";

const LIMIT_OPTIONS = [10, 25, 50];

const AssetPage = () => {
  const [assets, setAssets] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [limit, setLimit] = useState(LIMIT_OPTIONS[0]);

  const [showPopup, setShowPopup] = useState(false);
  const [viewItem, setViewItem] = useState(null);
  const [editItem, setEditItem] = useState(null);
  const [editFormData, setEditFormData] = useState({
    name: "",
    type: "",
    value: "",
    purchase_date: "",
    description: ""
  });
  const [deleteItem, setDeleteItem] = useState(null);
  const [showDeletePopup, setShowDeletePopup] = useState(false);

  const fetchAssets = async () => {
    try {
      const res = await getAllAssets(1, 100);
      setAssets(res?.data || []);
      setFiltered(res?.data || []);
    } catch (err) {
      console.error("Failed to fetch assets:", err);
    }
  };

  useEffect(() => { fetchAssets(); }, []);

  useEffect(() => {
    if (!search.trim()) return setFiltered(assets);
    setFiltered(
      assets.filter(asset =>
        Object.values(asset).some(val =>
          String(val).toLowerCase().includes(search.toLowerCase())
        )
      )
    );
    setCurrentPage(1);
  }, [search, assets]);

  const total = filtered.length;
  const totalPages = Math.ceil(total / limit);
  const paginated = filtered.slice((currentPage - 1) * limit, currentPage * limit);
  const totalValue = assets.reduce((sum, a) => sum + Number(a.value || 0), 0);

  return (
    <>
      <Navbar />
      <Sidebar />
      <div className="user-management-container">
        <div className="header-section"><h2>Asset Management</h2></div>

        <div className="summary-cards">
          <div className="card total"><FaUser className="icon" /><div><div>Total</div><strong>{assets.length}</strong></div></div>
          <div className="card active"><FaCheckCircle className="icon" /><div><div>Total Value</div><strong>₹{totalValue}</strong></div></div>
          <div className="card inactive"><FaUser className="icon" /><div><div>Recently Purchased</div><strong>-</strong></div></div>
        </div>

        <div className="user-topbar-row">
          <button className="add-user-btn" onClick={() => setShowPopup(true)}>+ Add Asset</button>
          <div className="user-search-box">
            <FaSearch />
            <input type="text" placeholder="Search asset..." value={search} onChange={e => setSearch(e.target.value)} />
          </div>
          <select className="user-limit-select" value={limit} onChange={e => { setLimit(Number(e.target.value)); setCurrentPage(1); }}>
            {LIMIT_OPTIONS.map(l => <option key={l} value={l}>Show {l}</option>)}
          </select>
        </div>

        <div className="table-wrapper">
          <table className="user-table">
            <thead>
              <tr><th>S.No</th><th>Name</th><th>Type</th><th>Value</th><th>Purchase Date</th><th>Description</th><th>Actions</th></tr>
            </thead>
            <tbody>
              {paginated.length > 0 ? paginated.map((a, i) => (
                <tr key={a.id}>
                  <td>{(currentPage - 1) * limit + i + 1}</td>
                  <td>{a.name}</td>
                  <td>{a.type}</td>
                  <td>{a.value}</td>
                  <td>{a.purchase_date}</td>
                  <td>{a.description}</td>
                  <td className="actions">
                    <FaEye className="icon" onClick={() => setViewItem(a)} />
                    <FaEdit className="icon" onClick={() => { setEditItem(a); setEditFormData({ ...a }); }} />
                    <FaTrash className="icon" onClick={() => setDeleteItem(a)} />
                  </td>
                </tr>
              )) : <tr><td colSpan="7" style={{ textAlign: "center", color: "red" }}>No data found</td></tr>}
            </tbody>
          </table>
        </div>

        <div className="pagination">
          <button disabled={currentPage === 1} onClick={() => setCurrentPage(p => p - 1)}>Prev</button>
          <span>Page {currentPage} of {totalPages}</span>
          <button disabled={currentPage === totalPages} onClick={() => setCurrentPage(p => p + 1)}>Next</button>
        </div>
      </div>

      {viewItem && (
        <div className="popup-overlay-create">
          <div className="popup-content-box">
            <button onClick={() => setViewItem(null)} className="popup-close-icon"><CiCircleRemove /></button>
            <h3><FaEye /> Asset Details</h3>
            <p><strong>Name:</strong> {viewItem.name}</p>
            <p><strong>Type:</strong> {viewItem.type}</p>
            <p><strong>Value:</strong> {viewItem.value}</p>
            <p><strong>Purchase Date:</strong> {viewItem.purchase_date}</p>
            <p><strong>Description:</strong> {viewItem.description}</p>
          </div>
        </div>
      )}

      {editItem && (
        <div className="popup-overlay-create">
          <div className="popup-content-box">
            <div className="popup-header">
              <h3><FaEdit /> Edit Asset</h3>
              <button onClick={() => setEditItem(null)} className="popup-close-icon"><CiCircleRemove /></button>
            </div>
            <form className="popup-form" onSubmit={async e => {
              e.preventDefault();
              try {
                await updateAssetById(editItem.id, editFormData);
                setEditItem(null);
                fetchAssets();
              } catch {
                alert("Update failed");
              }
            }}>
              {Object.keys(editFormData).map(field => (
                <div key={field}>
                  <label>{field.toUpperCase()}</label>
                  <input
                    type={field === "value" ? "number" : field.includes("date") ? "date" : "text"}
                    value={editFormData[field] || ""}
                    onChange={e => setEditFormData({ ...editFormData, [field]: e.target.value })}
                    required
                  />
                </div>
              ))}
              <button type="submit" className="popup-submit-btn">Save Changes</button>
            </form>
          </div>
        </div>
      )}

      {deleteItem && (
        <div className="popup-overlay-create">
          <div className="popup-content-box">
            <h3><MdAutoDelete /> Confirm Delete</h3>
            <p>Are you sure you want to delete <strong>{deleteItem.name}</strong>?</p>
            <div className="modal-btn-row">
              <button onClick={() => setDeleteItem(null)} className="cancel-btn">Cancel</button>
              <button className="delete-confirm" onClick={async () => {
                try {
                  await deleteAssetById(deleteItem.id);
                  fetchAssets();
                  setDeleteItem(null);
                  setShowDeletePopup(true);
                } catch {
                  alert("Failed to delete.");
                }
              }}>Yes, Delete</button>
            </div>
          </div>
        </div>
      )}

      {showDeletePopup && (
        <div className="popup-overlay-create">
          <div className="popup-content-box" style={{ textAlign: "center" }}>
            <FaRegCheckCircle style={{ color: "green", fontSize: 40 }} />
            <h3>Successfully Deleted</h3>
            <button className="popup-submit-btn" onClick={() => setShowDeletePopup(false)}>Close</button>
          </div>
        </div>
      )}

      {showPopup && (
        <div className="popup-overlay-create" onClick={() => setShowPopup(false)}>
          <div className="popup-content-box" onClick={e => e.stopPropagation()}>
            <button onClick={() => setShowPopup(false)} className="popup-close-icon"><CiCircleRemove /></button>
            <CreateAsset onUserCreated={async () => { await fetchAssets(); setShowPopup(false); }} />
          </div>
        </div>
      )}
    </>
  );
};

export default AssetPage;
