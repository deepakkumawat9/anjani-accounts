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
        onUserCreated?.();
      }
    } catch (error) {
      console.error("Error creating client:", error.message);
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
            maxWidth: "1000px",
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
              Add New Client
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

            <button
              type="submit"
              className="popup-submit-btn"
              style={{ marginTop: "30px" }}
            >
              Submit
            </button>
          </form>
        </div>
      </div>

      {showPopup && (
        <div className="popup-overlay-create">
          <div
            className="popup-content-box"
            style={{ textAlign: "center", maxWidth: "400px" }}
          >
            <FaRegCheckCircle style={{ color: "green", fontSize: "40px" }} />
            <h3>Client Created</h3>
            <p>Client has been added successfully.</p>
            <button
              className="popup-submit-btn"
              onClick={() => setShowPopup(false)}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default CreateClient;
