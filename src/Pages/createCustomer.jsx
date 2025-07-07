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
        onUserCreated?.(); // refresh list
      }
    } catch (err) {
      console.error("Error creating customer:", err.message);
    }
  };

  return (
    <>
      {/* Form Section */}
      <form className="popup-form" onSubmit={handleSubmit}>
        <h3><FaPlus /> Add New Customer</h3>

        <label>Name</label>
        <div style={{ position: "relative", marginBottom: "10px" }}>
          <MdDriveFileRenameOutline className="input-icon" style={{ position: "absolute", top: "2px", left: "1px" }} />
          <input
            style={{ paddingLeft: "36px" }}
            type="text"
            name="name"
            value={data.name}
            placeholder="Enter name"
            onChange={handleChange}
            required
          />
        </div>

        <label>Email</label>
        <div style={{ position: "relative", marginBottom: "10px" }}>
          <MdEmail className="input-icon" style={{ position: "absolute", top: "2px", left: "1px" }} />
          <input
            style={{ paddingLeft: "36px" }}
            type="email"
            name="email"
            value={data.email}
            placeholder="Enter email"
            onChange={handleChange}
            required
          />
        </div>

        <label>Phone</label>
        <div style={{ position: "relative", marginBottom: "10px" }}>
          <MdPhone className="input-icon" style={{ position: "absolute", top: "2px", left: "1px" }} />
          <input
            style={{ paddingLeft: "36px" }}
            type="text"
            name="phone"
            value={data.phone}
            placeholder="Enter phone number"
            onChange={handleChange}
            required
          />
        </div>

        <button type="submit" className="popup-submit-btn">Submit</button>
      </form>

      {/* Success Popup */}
      {showPopup && (
        <div className="popup-overlay-create">
          <div className="popup-content-box" style={{ textAlign: "center" }}>
            <FaRegCheckCircle style={{ color: "green", fontSize: "40px" }} />
            <h3>Customer Created</h3>
            <p>Customer has been added successfully.</p>
            <button className="popup-submit-btn" onClick={() => setShowPopup(false)}>Close</button>
          </div>
        </div>
      )}
    </>
  );
};

export default CreateCustometr;
