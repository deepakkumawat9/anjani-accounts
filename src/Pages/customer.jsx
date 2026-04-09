import React, { useEffect, useState } from "react";
import "../App.css";
import "./style.css";
import Sidebar from "../Component/sidebar";
import CreateCustometr from "./createCustomer";
import {
  FaSearch, FaPlus, FaEdit, FaTrash, FaEye, FaUser, FaCheckCircle, FaRegCheckCircle
} from "react-icons/fa";
import { CiCircleRemove } from "react-icons/ci";
import { MdEmail, MdAutoDelete } from "react-icons/md";
import { BiUser } from "react-icons/bi";
import {
  getAllCustomers,
  updateCustomerById,
  deleteCustomerById,
} from "../Api/userApi";
import Navbar from "../Component/navbar";


const LIMIT_OPTIONS = [10, 25, 50];

const CustomerPage = () => {
  const [customers, setCustomers] = useState([]);
  const [filteredCustomers, setFilteredCustomers] = useState([]);
  const [search, setSearch] = useState("");

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const [limit, setLimit] = useState(LIMIT_OPTIONS[0]);

  // Modals
  const [showPopup, setShowPopup] = useState(false);
  const [viewCustomer, setViewCustomer] = useState(null);
  const [editCustomer, setEditCustomer] = useState(null);
  const [editFormData, setEditFormData] = useState({ name: "", email: "", phone: "" });
  const [deleteCustomer, setDeleteCustomer] = useState(null);
  const [showDeletePopup, setShowDeletePopup] = useState(false);

  const fetchCustomers = async () => {
    try {
      const res = await getAllCustomers();
      // The API returns {data: [...]}, use res.data
      setCustomers(res?.data || []);
      setFilteredCustomers(res?.data || []);
    } catch (error) {
      setCustomers([]);
      setFilteredCustomers([]);
      console.error("Failed to fetch customers:", error);
    }
  };

  useEffect(() => {
    fetchCustomers();
  }, []);

  // Search effect
  useEffect(() => {
    if (search.trim() === "") {
      setFilteredCustomers(customers);
    } else {
      setFilteredCustomers(
        customers.filter(
          c =>
            (c.name && c.name.toLowerCase().includes(search.toLowerCase())) ||
            (c.email && c.email.toLowerCase().includes(search.toLowerCase())) ||
            (c.phone && c.phone.toLowerCase().includes(search.toLowerCase()))
        )
      );
    }
    setCurrentPage(1); // Reset to first page on search
  }, [search, customers]);

  // Pagination logic (local slice)
  const total = filteredCustomers.length;
  const totalPages = Math.ceil(total / limit) || 1;
  const paginatedCustomers = filteredCustomers.slice((currentPage - 1) * limit, currentPage * limit);

  // Dummy logic for Recent and Archived - adjust as per your backend fields
  const recent = customers.slice(-12).length;
  const archived = 0;

  return (
    <>
      <Navbar />
      <Sidebar />
      <div className="user-management-container">
        {/* Header */}
        <div className="header-section">
          <h2>Customer Management</h2>
        </div>

        {/* Summary Cards */}
        <div className="summary-cards">
          <div className="card total">
            <FaUser className="icon" />
            <div><div>Total</div><strong>{customers.length}</strong></div>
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
            <FaPlus /> Add Customer
          </button>
          <div className="user-search-box">
            <FaSearch />
            <input
              type="text"
              placeholder="Search by name, email, or phone"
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
                <th>GST Number</th>
                <th>Employee ID</th>
                <th>Billing Address</th>
                <th style={{ textAlign: "center" }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {paginatedCustomers && paginatedCustomers.length > 0 ? (
                paginatedCustomers.map((customer, idx) => (
                  <tr key={customer.id}>
                    <td>{(currentPage - 1) * limit + idx + 1}</td>
                    <td>{customer.name}</td>
                    <td>{customer.email}</td>
                    <td>{customer.phone}</td>
                    <td className="actions" style={{ textAlign: "center" }}>
                      <FaEye onClick={() => setViewCustomer(customer)} className="icon" />
                      <FaEdit onClick={() => {
                        setEditCustomer(customer);
                        setEditFormData({
                          name: customer.name,
                          email: customer.email,
                          phone: customer.phone,
                        });
                      }} className="icon" />
                      <FaTrash onClick={() => setDeleteCustomer(customer)} className="icon" />
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" style={{ textAlign: "center", color: "red" }}>
                    No customers found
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
      </div >

      {/* View Modal */}
      {viewCustomer && (
        <div className="popup-overlay-create">
          <div className="popup-content-box">
            <button onClick={() => setViewCustomer(null)} className="popup-close-icon">
              <CiCircleRemove />
            </button>
            <h3><FaEye /> Customer Details</h3>
            <p><BiUser /> <strong>Name:</strong> {viewCustomer.name}</p>
            <p><MdEmail /> <strong>Email:</strong> {viewCustomer.email}</p>
            <p><strong>Phone:</strong> {viewCustomer.phone}</p>
          </div>
        </div>
      )}

      {editCustomer && (
        <div className="popup-overlay-create">
          <div className="popup-content-box"
            style={{
              backgroundColor: "#f3f3f3",
              padding: "0",
              maxWidth: "600px",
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
                <FaEdit style={{ marginRight: "8px", marginTop: "-7px" }} />
                Edit Customer
              </h3>
              <button
                onClick={() => setEditCustomer(null)}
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
                  await updateCustomerById(editCustomer.id, editFormData);
                  setEditCustomer(null);
                  fetchCustomers();
                } catch {
                  alert("Failed to update.");
                }
              }}
              style={{ padding: "30px", backgroundColor: "#f3f3f3" }}
            >
              <label>Name</label>
              <input
                type="text"
                value={editFormData.name}
                onChange={e => setEditFormData({ ...editFormData, name: e.target.value })}
                required
                style={{ marginBottom: "15px" }}
              />

              <label>Email</label>
              <input
                type="email"
                value={editFormData.email}
                onChange={e => setEditFormData({ ...editFormData, email: e.target.value })}
                required
                style={{ marginBottom: "15px" }}
              />

              <label>Phone</label>
              <input
                type="text"
                value={editFormData.phone}
                onChange={e => setEditFormData({ ...editFormData, phone: e.target.value })}
                style={{ marginBottom: "15px" }}
              />

              <button type="submit" className="popup-submit-btn" style={{ marginTop: "20px" }}>
                Save Changes
              </button>
            </form>
          </div>
        </div>
      )}



      {/* Delete Modal */}
      {deleteCustomer && (
        <div className="popup-overlay-create">
          <div className="popup-content-box">
            <button onClick={() => setDeleteCustomer(null)} className="popup-close-icon">✖</button>
            <h3><MdAutoDelete /> Confirm Delete</h3>
            <p>Are you sure you want to delete <strong>{deleteCustomer.name}</strong>?</p>
            <div className="modal-btn-row">
              <button onClick={() => setDeleteCustomer(null)} className="cancel-btn">Cancel</button>
              <button
                onClick={async () => {
                  try {
                    await deleteCustomerById(deleteCustomer.id);
                    setShowDeletePopup(true);
                    setDeleteCustomer(null);
                    fetchCustomers();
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

      {/* Add Customer Modal */}
      {showPopup && (
        <div className="popup-overlay-create" onClick={() => setShowPopup(false)}>
          <div className="popup-content-box" onClick={e => e.stopPropagation()}>
            <button className="popup-close-icon" onClick={() => setShowPopup(false)}>
              <CiCircleRemove />
            </button>
            <CreateCustometr
              onUserCreated={() => {
                setShowPopup(false);
                fetchCustomers();
              }}
            />
          </div>
        </div>
      )}
    </>
  );
};

export default CustomerPage;
