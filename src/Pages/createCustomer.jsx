import React, { useState } from "react";
import { FaPlus, FaRegCheckCircle } from "react-icons/fa";
import { MdDriveFileRenameOutline, MdEmail, MdPhone } from "react-icons/md";
import { CiCircleRemove } from "react-icons/ci";
import { createCustomer } from "../Api/userApi";

const CreateCustometr = ({ onUserCreated }) => {
  const initialState = {
    name: "",
    email: "",
    phone: "",
    gst_number: "",
    employee_id: "",
    billing_address: "",
    shipping_address: "",
    description: "",
  };

  const [data, setData] = useState(initialState);
  const [showPopup, setShowPopup] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setData({ ...data, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await createCustomer(data);
      setShowPopup(true);
      setData(initialState);
      onUserCreated?.();
    } catch (err) {
      console.error("Error creating customer:", err.message);
    }
  };

  return (
    <>
      <div className="popup-overlay-create" onClick={() => onUserCreated?.()}>
        <div
          className="popup-content-box"
          style={{
            backgroundColor: "#f3f3f3",
            padding: 0,
            maxWidth: "850px",
            width: "100%",
            borderRadius: "10px",
            overflow: "hidden",
            position: "relative",
          }}
          onClick={(e) => e.stopPropagation()}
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
              <FaPlus style={{ marginRight: "8px" }} />
              Add New Customer
            </h3>
            <button
              onClick={() => onUserCreated?.()}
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
            onSubmit={handleSubmit}
            style={{
              padding: "30px",
              backgroundColor: "#f3f3f3",
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: "20px",
            }}
          >
            {/* Name */}
            <div style={{ gridColumn: "span 1" }}>
              <label>Name</label>
              <div style={{ position: "relative" }}>
                <MdDriveFileRenameOutline style={{ position: "absolute", top: "10px", left: "10px" }} />
                <input
                  type="text"
                  name="name"
                  value={data.name}
                  placeholder="Enter name"
                  onChange={handleChange}
                  required
                  style={{ paddingLeft: "36px", width: "100%" }}
                />
              </div>
            </div>

            {/* Email */}
            <div style={{ gridColumn: "span 1" }}>
              <label>Email</label>
              <div style={{ position: "relative" }}>
                <MdEmail style={{ position: "absolute", top: "10px", left: "10px" }} />
                <input
                  type="email"
                  name="email"
                  value={data.email}
                  placeholder="Enter email"
                  onChange={handleChange}
                  required
                  style={{ paddingLeft: "36px", width: "100%" }}
                />
              </div>
            </div>

            {/* Phone */}
            <div style={{ gridColumn: "span 1" }}>
              <label>Phone</label>
              <div style={{ position: "relative" }}>
                <MdPhone style={{ position: "absolute", top: "10px", left: "10px" }} />
                <input
                  type="text"
                  name="phone"
                  value={data.phone}
                  placeholder="Enter phone number"
                  onChange={handleChange}
                  required
                  style={{ paddingLeft: "36px", width: "100%" }}
                />
              </div>
            </div>

            {/* GST Number */}
            <div>
              <label>GST Number</label>
              <input
                type="text"
                name="gst_number"
                value={data.gst_number}
                placeholder="Enter GST Number"
                onChange={handleChange}
                required
              />
            </div>

            {/* Employee ID */}
            <div>
              <label>Employee ID</label>
              <input
                type="text"
                name="employee_id"
                value={data.employee_id}
                placeholder="Enter Employee ID"
                onChange={handleChange}
                required
              />
            </div>
            <div>
              <label>City</label>
              <input
                type="text"
                name="city"
                value={data.city}
                placeholder="Enter City"
                onChange={handleChange}
                required
              />
            </div>

            {/* Billing + Shipping Grid (2 Columns) */}
            <div style={{ gridColumn: "span 3", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
              {/* Billing Address */}
              <div>
                <label>Billing Address</label>
                <textarea
                  name="billing_address"
                  value={data.billing_address}
                  placeholder="Enter Billing Address"
                  onChange={handleChange}
                  rows="2"
                  required
                  className="popup-input"
                />
              </div>

              {/* Shipping Address */}
              <div>
                <label>Shipping Address</label>
                <textarea
                  name="shipping_address"
                  value={data.shipping_address}
                  placeholder="Enter Shipping Address"
                  onChange={handleChange}
                  rows="2"
                  required
                  className="popup-input"
                />
              </div>
            </div>



            {/* Description */}
            <div style={{ gridColumn: "span 3" }}>
              <label>Description</label>
              <textarea
                name="description"
                value={data.description}
                placeholder="Optional description or notes"
                onChange={handleChange}
                rows="3"
                className="popup-input"
              />
            </div>

            {/* Submit */}
            <div style={{ gridColumn: "span 3", textAlign: "center" }}>
              <button type="submit" className="popup-submit-btn" style={{ marginTop: "20px" }}>
                Submit
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Success Modal */}
      {showPopup && (
        <div className="popup-overlay-create">
          <div className="popup-content-box" style={{ textAlign: "center", maxWidth: "400px" }}>
            <FaRegCheckCircle style={{ color: "green", fontSize: "40px" }} />
            <h3>Customer Created</h3>
            <p>Customer has been added successfully.</p>
            <button className="popup-submit-btn" onClick={() => setShowPopup(false)}>
              Close
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default CreateCustometr;
