import React, { useEffect, useState } from "react";
import axios from "axios";
import "../App.css";
import "./style.css";
import Sidebar from "../Component/sidebar";
import CreateCustometr from "./createCustomer";
import { FaSearch, FaPlus, FaEdit, FaTrash, FaEye, FaUser, FaCheckCircle, FaRegCheckCircle } from "react-icons/fa";
import { CiCircleRemove } from "react-icons/ci";
import { MdEmail, MdAutoDelete } from "react-icons/md";
import { BiUser } from "react-icons/bi";

const CustomerPage = () => {
  const [customers, setCustomers] = useState([]);
  const [filteredCustomers, setFilteredCustomers] = useState([]);
  const [search, setSearch] = useState("");

  const [showPopup, setShowPopup] = useState(false);
  const [viewCustomer, setViewCustomer] = useState(null);
  const [editCustomer, setEditCustomer] = useState(null);
  const [editFormData, setEditFormData] = useState({ name: "", email: "", phone: "" });
  const [deleteCustomer, setDeleteCustomer] = useState(null);
  const [showDeletePopup, setShowDeletePopup] = useState(false);

  const getAllCustomers = async () => {
    try {
      const res = await axios.get("http://localhost:3008/account/api/v1/customer/details?page=1&limit=100");
      if (res.status === 200) {
        setCustomers(res.data.data || []);
        setFilteredCustomers(res.data.data || []);
      }
    } catch (error) {
      console.error("Failed to fetch customers:", error);
    }
  };

  useEffect(() => {
    getAllCustomers();
  }, []);

  const handleSearch = () => {
    const result = customers.filter(
      c =>
        c.name.toLowerCase().includes(search.toLowerCase()) ||
        c.email.toLowerCase().includes(search.toLowerCase()) ||
        c.phone.toLowerCase().includes(search.toLowerCase())
    );
    setFilteredCustomers(result);
  };

  return (
    <>
      <Sidebar />
      <div className="user-management-container">
        <div className="header-section">
          <h2>Customer Management</h2>
          <button className="add-user-btn" onClick={() => setShowPopup(true)}>
            <FaPlus /> Add Customer
          </button>
        </div>

        <div className="summary-cards">
          <div className="card total">
            <FaUser className="icon" />
            <div><div>Total</div><strong>{customers.length}</strong></div>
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
            placeholder="Search by name, email, or phone"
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
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredCustomers.length > 0 ? (
              filteredCustomers.map((customer, idx) => (
                <tr key={customer.id}>
                  <td>{idx + 1}</td>
                  <td>{customer.name}</td>
                  <td>{customer.email}</td>
                  <td>{customer.phone}</td>
                  <td className="actions">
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

      {/* Edit Modal */}
      {editCustomer && (
        <div className="popup-overlay-create">
          <div className="popup-content-box">
            <button onClick={() => setEditCustomer(null)} className="popup-close-icon">
              <CiCircleRemove />
            </button>
            <h3><FaEdit /> Edit Customer</h3>
            <form className="popup-form" onSubmit={async e => {
              e.preventDefault();
              try {
                await axios.put(`http://localhost:3008/account/api/v1/common?table=customer&id=${editCustomer.id}`, editFormData);
                setEditCustomer(null);
                getAllCustomers();
              } catch {
                alert("Failed to update.");
              }
            }}>
              <label>Name</label>
              <input
                type="text"
                value={editFormData.name}
                onChange={e => setEditFormData({ ...editFormData, name: e.target.value })}
                required
              />
              <label>Email</label>
              <input
                type="email"
                value={editFormData.email}
                onChange={e => setEditFormData({ ...editFormData, email: e.target.value })}
                required
              />
              <label>Phone</label>
              <input
                type="text"
                value={editFormData.phone}
                onChange={e => setEditFormData({ ...editFormData, phone: e.target.value })}
              />
              <button type="submit" className="popup-submit-btn">Save Changes</button>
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
                    await axios.delete(`http://localhost:3008/account/api/v1/customer/${deleteCustomer.id}`);
                    setShowDeletePopup(true);
                    setDeleteCustomer(null);
                    getAllCustomers();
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
            <CreateCustometr
              onUserCreated={() => {
                setShowPopup(false);
                getAllCustomers();
              }}
            />
          </div>
        </div>
      )}
    </>
  );
};

export default CustomerPage;
