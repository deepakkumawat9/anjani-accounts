import axios from "axios";
import React, { useState } from "react";
import { FaPlus, FaRegCheckCircle } from "react-icons/fa";
import { CiCircleRemove } from "react-icons/ci";

const CreateClient = ({ onUserCreated }) => {
  const initialState = {
    name: "",
    email: "",
    phone: "",
    address: "",
    loan_amount: "",
    loan_status: "",
    last_payment_date: "",
    notes: "",
  };

  const [data, setData] = useState(initialState);
  const [showPopup, setShowPopup] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setData({ ...data, [name]: value });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      const response = await axios.post(
        "http://localhost:3008/account/API/V1/common?table=client",
        data
      );
      if (response.status === 201 || response.status === 200) {
        setShowPopup(true);
        setData(initialState);
        onUserCreated?.(); // refresh table if needed
      }
    } catch (error) {
      console.error("Error creating client:", error.message);
    }
  };

  return (
    <>

      <button
        onClick={() => onUserCreated?.()}
        className="popup-close-icon"
      >
        <CiCircleRemove />
      </button>
      <h3><FaPlus /> Add New Client</h3>
      <form className="popup-form" onSubmit={handleSubmit}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "20px",
          }}
        >
          {Object.entries(data).map(([key, value]) => (
            <div key={key}>
              <label>{key.replaceAll("_", " ").toUpperCase()}</label>
              <input
                type={key === "last_payment_date" ? "date" : "text"}
                name={key}
                value={value}
                placeholder={`Enter ${key.replaceAll("_", " ")}`}
                onChange={handleChange}
                required={key !== "notes"}
                style={{
                  padding: "10px",
                  width: "100%",
                  borderRadius: "6px",
                  border: "1px solid #ccc",
                  marginTop: "5px",
                }}
              />
            </div>
          ))}
        </div>
        <button type="submit" className="popup-submit-btn">Submit</button>
      </form>


      {showPopup && (
        <div className="popup-overlay-create">
          <div className="popup-content-box" style={{ textAlign: "center", maxWidth: "400px" }}>
            <FaRegCheckCircle style={{ color: "green", fontSize: "40px" }} />
            <h3>Client Created</h3>
            <p>Client has been added successfully.</p>
            <button className="popup-submit-btn" onClick={() => setShowPopup(false)}>Close</button>
          </div>
        </div>
      )}
    </>
  );
};

export default CreateClient;
