import React, { useEffect, useState } from "react";
import axios from "axios";
import "../App.css";
import "./style.css";
import Sidebar from "../Component/sidebar";
import CreateClient from "./createClient";
import {
  FaSearch,
  FaPlus,
  FaEdit,
  FaTrash,
  FaEye,
  FaUser,
  FaCheckCircle,
  FaRegCheckCircle,
} from "react-icons/fa";
import { CiCircleRemove } from "react-icons/ci";
import { MdEmail, MdAutoDelete } from "react-icons/md";
import { BiUser } from "react-icons/bi";

const ClientPage = () => {
  const [clients, setClients] = useState([]);
  const [filteredClients, setFilteredClients] = useState([]);
  const [search, setSearch] = useState("");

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

  const getAllClients = async () => {
    try {
      const res = await axios.get("http://localhost:3008/account/API/V1/common/details?table=client");
      if (res.status === 200) {
        setClients(res.data.data || []);
        setFilteredClients(res.data.data || []);
      }
    } catch (error) {
      console.error("Failed to fetch clients:", error);
    }
  };

  useEffect(() => {
    getAllClients();
  }, []);

  const handleSearch = () => {
    const result = clients.filter(
      c =>
        c.name?.toLowerCase().includes(search.toLowerCase()) ||
        c.email?.toLowerCase().includes(search.toLowerCase()) ||
        c.phone?.toLowerCase().includes(search.toLowerCase()) ||
        c.address?.toLowerCase().includes(search.toLowerCase())
    );
    setFilteredClients(result);
  };

  return (
    <>
      <Sidebar />
      <div className="user-management-container">
        <div className="header-section">
          <h2>Client Management</h2>
          <button className="add-user-btn" onClick={() => setShowPopup(true)}>
            <FaPlus /> Add Client
          </button>
        </div>

        <div className="summary-cards">
          <div className="card total">
            <FaUser className="icon" />
            <div><div>Total</div><strong>{clients.length}</strong></div>
          </div>
          <div className="card active">
            <FaCheckCircle className="icon" />
            <div><div>Recent</div><strong>12</strong></div>
          </div>
          <div className="card inactive">
            <FaUser className="icon" />
            <div><div>Archived</div><strong>0</strong></div>
          </div>
        </div>

        <div className="search-bar">
          <FaSearch />
          <input
            type="text"
            placeholder="Search by name, email, phone, etc."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
          <button className="search-btn" onClick={handleSearch}>Search</button>
        </div>

        <table className="user-table">
          <thead>
            <tr>
              <th>S.No</th>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Loan Amount</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredClients.length > 0 ? (
              filteredClients.map((client, idx) => (
                <tr key={client.id}>
                  <td>{idx + 1}</td>
                  <td>{client.name}</td>
                  <td>{client.email}</td>
                  <td>{client.phone}</td>
                  <td>{client.loan_amount}</td>
                  <td>{client.loan_status}</td>
                  <td className="actions">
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
                <td colSpan="7" style={{ textAlign: "center", color: "red" }}>
                  No clients found
                </td>
              </tr>
            )}
          </tbody>
        </table>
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
            <p><strong>Loan:</strong> {viewClient.loan_amount}</p>
            <p><strong>Status:</strong> {viewClient.loan_status}</p>
            <p><strong>Notes:</strong> {viewClient.notes}</p>
          </div>
        </div>
      )}

      {/* Edit Modal */}
      {editClient && (
        <div className="popup-overlay-create">
          <div className="popup-content-box">
            <button onClick={() => setEditClient(null)} className="popup-close-icon">
              <CiCircleRemove />
            </button>
            <h3><FaEdit /> Edit Client</h3>
            <form className="popup-form" onSubmit={async e => {
              e.preventDefault();
              try {
                await axios.put(`http://localhost:3008/account/API/V1/common?table=client&id=${editClient.id}`, editFormData);
                setEditClient(null);
                getAllClients();
              } catch {
                alert("Failed to update.");
              }
            }}>
              {Object.keys(editFormData).map(key => (
                <div key={key}>
                  <label>{key.replace(/_/g, " ").toUpperCase()}</label>
                  <input
                    type="text"
                    value={editFormData[key]}
                    onChange={e => setEditFormData({ ...editFormData, [key]: e.target.value })}
                  />
                </div>
              ))}
              <button type="submit" className="popup-submit-btn">Save Changes</button>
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
                    await axios.delete(`http://localhost:3008/account/API/V1/common?table=client&id=${deleteClient.id}`);
                    setShowDeletePopup(true);
                    setDeleteClient(null);
                    getAllClients();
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
                getAllClients();
              }}
            />
          </div>
        </div>
      )}
    </>
  );
};

export default ClientPage;
