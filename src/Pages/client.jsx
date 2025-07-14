import React, { useEffect, useState } from "react";
import "../App.css";
import "./style.css";
import Sidebar from "../Component/sidebar";
import CreateClient from "./createClient";
import {
  FaSearch, FaPlus, FaEdit, FaTrash, FaEye, FaUser, FaCheckCircle, FaRegCheckCircle,
} from "react-icons/fa";
import { CiCircleRemove } from "react-icons/ci";
import { MdEmail, MdAutoDelete } from "react-icons/md";
import { BiUser } from "react-icons/bi";
import {
  getAllClients,
  updateClientById,
  deleteClientById,
} from "../Api/userApi";
import Navbar from "../Component/navbar";


const LIMIT_OPTIONS = [10, 25, 50];

const ClientPage = () => {
  const [clients, setClients] = useState([]);
  const [filteredClients, setFilteredClients] = useState([]);
  const [search, setSearch] = useState("");

  const [currentPage, setCurrentPage] = useState(1);
  const [limit, setLimit] = useState(LIMIT_OPTIONS[0]);

  const [showPopup, setShowPopup] = useState(false);
  const [viewClient, setViewClient] = useState(null);
  const [editClient, setEditClient] = useState(null);
  const [editFormData, setEditFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    loan_amount: "",
    loan_status: "",
    last_payment_date: "",
    notes: "",
  });
  const [deleteClient, setDeleteClient] = useState(null);
  const [showDeletePopup, setShowDeletePopup] = useState(false);

  // Fetch all clients
  const fetchClients = async () => {
    try {
      const res = await getAllClients();
      setClients(res?.data || []);
      setFilteredClients(res?.data || []);
    } catch (error) {
      setClients([]);
      setFilteredClients([]);
      console.error("Failed to fetch clients:", error);
    }
  };

  useEffect(() => {
    fetchClients();
  }, []);

  useEffect(() => {
    if (search.trim() === "") {
      setFilteredClients(clients);
    } else {
      setFilteredClients(
        clients.filter(
          c =>
            (c.name && c.name.toLowerCase().includes(search.toLowerCase())) ||
            (c.email && c.email.toLowerCase().includes(search.toLowerCase())) ||
            (c.phone && c.phone.toLowerCase().includes(search.toLowerCase())) ||
            (c.address && c.address.toLowerCase().includes(search.toLowerCase())) ||
            (c.loan_status && c.loan_status.toLowerCase().includes(search.toLowerCase()))
        )
      );
    }
    setCurrentPage(1);
  }, [search, clients]);

  // Pagination logic
  const total = filteredClients.length;
  const totalPages = Math.ceil(total / limit) || 1;
  const paginatedClients = filteredClients.slice((currentPage - 1) * limit, currentPage * limit);

  // Dummy values for summary (customize as needed)
  const recent = clients.slice(-12).length;
  const archived = 0;

  return (
    <><Navbar />
      <Sidebar />
      <div className="user-management-container">
        <div className="header-section">
          <h2>Client Management</h2>
        </div>

        <div className="summary-cards">
          <div className="card total">
            <FaUser className="icon" />
            <div><div>Total</div><strong>{clients.length}</strong></div>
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
            <FaPlus /> Add Client
          </button>
          <div className="user-search-box">
            <FaSearch />
            <input
              type="text"
              placeholder="Search by name, email, phone, etc."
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
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Address</th>
                <th>Loan Amount</th>
                <th>Status</th>
                <th style={{ textAlign: "center" }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {paginatedClients && paginatedClients.length > 0 ? (
                paginatedClients.map((client, idx) => (
                  <tr key={client.id}>
                    <td>{(currentPage - 1) * limit + idx + 1}</td>
                    <td>{client.name}</td>
                    <td>{client.email}</td>
                    <td>{client.phone}</td>
                    <td>{client.address}</td>
                    <td>{client.loan_amount}</td>
                    <td>{client.loan_status}</td>
                    <td className="actions" style={{ textAlign: "center" }}>
                      <FaEye onClick={() => setViewClient(client)} className="icon" />
                      <FaEdit onClick={() => {
                        setEditClient(client);
                        setEditFormData({ ...client });
                      }} className="icon" />
                      <FaTrash onClick={() => setDeleteClient(client)} className="icon" />
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="8" style={{ textAlign: "center", color: "red" }}>
                    No clients found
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
      {viewClient && (
        <div className="popup-overlay-create">
          <div className="popup-content-box">
            <button onClick={() => setViewClient(null)} className="popup-close-icon">
              <CiCircleRemove />
            </button>
            <h3><FaEye /> Client Details</h3>
            <p><BiUser /> <strong>Name:</strong> {viewClient.name}</p>
            <p><MdEmail /> <strong>Email:</strong> {viewClient.email}</p>
            <p><strong>Phone:</strong> {viewClient.phone}</p>
            <p><strong>Address:</strong> {viewClient.address}</p>
            <p><strong>Loan Amount:</strong> {viewClient.loan_amount}</p>
            <p><strong>Status:</strong> {viewClient.loan_status}</p>
            <p><strong>Last Payment:</strong> {viewClient.last_payment_date}</p>
            <p><strong>Notes:</strong> {viewClient.notes}</p>
          </div>
        </div>
      )}

      {/* Edit Modal */}
      {editClient && (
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
                Edit Client
              </h3>
              <button
                onClick={() => setEditClient(null)}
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
                  await updateClientById(editClient.id, editFormData);
                  setEditClient(null);
                  fetchClients();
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
                  <label>Name</label>
                  <input
                    type="text"
                    value={editFormData.name}
                    onChange={e => setEditFormData({ ...editFormData, name: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <label>Email</label>
                  <input
                    type="email"
                    value={editFormData.email}
                    onChange={e => setEditFormData({ ...editFormData, email: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <label>Phone</label>
                  <input
                    type="text"
                    value={editFormData.phone}
                    onChange={e => setEditFormData({ ...editFormData, phone: e.target.value })}
                  />
                </div>
                <div>
                  <label>Address</label>
                  <input
                    type="text"
                    value={editFormData.address}
                    onChange={e => setEditFormData({ ...editFormData, address: e.target.value })}
                  />
                </div>
                <div>
                  <label>Loan Amount</label>
                  <input
                    type="number"
                    value={editFormData.loan_amount}
                    onChange={e => setEditFormData({ ...editFormData, loan_amount: e.target.value })}
                  />
                </div>
                <div>
                  <label>Status</label>
                  <input
                    type="text"
                    value={editFormData.loan_status}
                    onChange={e => setEditFormData({ ...editFormData, loan_status: e.target.value })}
                  />
                </div>
                <div>
                  <label>Last Payment Date</label>
                  <input
                    type="date"
                    value={editFormData.last_payment_date}
                    onChange={e => setEditFormData({ ...editFormData, last_payment_date: e.target.value })}
                  />
                </div>
                <div>
                  <label>Notes</label>
                  <input
                    type="text"
                    value={editFormData.notes}
                    onChange={e => setEditFormData({ ...editFormData, notes: e.target.value })}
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
      {deleteClient && (
        <div className="popup-overlay-create">
          <div className="popup-content-box">
            <button onClick={() => setDeleteClient(null)} className="popup-close-icon">✖</button>
            <h3><MdAutoDelete /> Confirm Delete</h3>
            <p>Are you sure you want to delete <strong>{deleteClient.name}</strong>?</p>
            <div className="modal-btn-row">
              <button onClick={() => setDeleteClient(null)} className="cancel-btn">Cancel</button>
              <button
                onClick={async () => {
                  try {
                    await deleteClientById(deleteClient.id);
                    setShowDeletePopup(true);
                    setDeleteClient(null);
                    fetchClients();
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

      {/* Add Client Modal */}
      {showPopup && (
        <div className="popup-overlay-create" onClick={() => setShowPopup(false)}>
          <div className="popup-content-box" onClick={e => e.stopPropagation()}>
            <button className="popup-close-icon" onClick={() => setShowPopup(false)}>
              <CiCircleRemove />
            </button>
            <CreateClient
              onUserCreated={() => {
                setShowPopup(false);
                fetchClients();
              }}
            />
          </div>
        </div>
      )}
    </>
  );
};

export default ClientPage;
