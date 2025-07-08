import axios from "axios";
import React, { useState } from "react";
import { FaPlus, FaRegCheckCircle } from "react-icons/fa";
import { MdDriveFileRenameOutline, MdEmail, MdPhone } from "react-icons/md";
import { CiCircleRemove } from "react-icons/ci";

const CreateCustometr = ({ onUserCreated }) => {
  const initialState = {
    name: "",
    email: "",
    phone: "",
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
      const res = await axios.post("http://localhost:3008/account/api/v1/customer", data);
      if (res.status === 201 || res.status === 200) {
        setShowPopup(true);
        setData(initialState);
        onUserCreated?.();
      }
    } catch (err) {
      console.error("Error creating customer:", err.message);
    }
  };

  return (
    <>
      <div
        className="popup-overlay-create"
        onClick={() => onUserCreated?.()}
      >
        <div
          className="popup-content-box"
          style={{
            backgroundColor: "#f3f3f3",
            padding: "0",
            maxWidth: "600px",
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
            style={{ padding: "30px", backgroundColor: "#f3f3f3" }}
          >
            <label>Name</label>
            <div style={{ position: "relative", marginBottom: "15px" }}>
              <MdDriveFileRenameOutline style={{ position: "absolute", top: "10px", left: "10px" }} />
              <input
                type="text"
                name="name"
                value={data.name}
                placeholder="Enter name"
                onChange={handleChange}
                required
                style={{ paddingLeft: "36px" }}
              />
            </div>

            <label>Email</label>
            <div style={{ position: "relative", marginBottom: "15px" }}>
              <MdEmail style={{ position: "absolute", top: "10px", left: "10px" }} />
              <input
                type="email"
                name="email"
                value={data.email}
                placeholder="Enter email"
                onChange={handleChange}
                required
                style={{ paddingLeft: "36px" }}
              />
            </div>

            <label>Phone</label>
            <div style={{ position: "relative", marginBottom: "15px" }}>
              <MdPhone style={{ position: "absolute", top: "10px", left: "10px" }} />
              <input
                type="text"
                name="phone"
                value={data.phone}
                placeholder="Enter phone number"
                onChange={handleChange}
                required
                style={{ paddingLeft: "36px" }}
              />
            </div>

            <button type="submit" className="popup-submit-btn" style={{ marginTop: "20px" }}>
              Submit
            </button>
          </form>
        </div>
      </div>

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
