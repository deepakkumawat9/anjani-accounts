import React, { useState } from "react";
import axios from "axios";
import { FaRegCheckCircle } from "react-icons/fa";
import { CiCircleRemove } from "react-icons/ci";
import { MdOutlineRequestQuote, MdAttachMoney, MdCalendarToday, MdDateRange } from "react-icons/md";
import { TbReportMoney } from "react-icons/tb";

const CreateInvoice = ({ onUserCreated }) => {
  const initialState = {
    invoice_number: "",
    date_issued: "",
    due_date: "",
    amount: "",
    status: "",
    customer_id: "",
  };

  const [formData, setFormData] = useState(initialState);
  const [showPopup, setShowPopup] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(
        "http://localhost:3008/account/API/V1/common?table=invoice",
        formData
      );
      if (res.status === 201) {
        setShowPopup(true);
        setTimeout(() => {
          setShowPopup(false);
          setFormData(initialState);
          if (onUserCreated) onUserCreated();
        }, 2000);
      }
    } catch (error) {
      console.error("Error creating invoice:", error.message);
    }
  };

  const labelIcons = {
    invoice_number: <MdOutlineRequestQuote />,
    date_issued: <MdCalendarToday />,
    due_date: <MdDateRange />,
    amount: <MdAttachMoney />,
    status: <TbReportMoney />,
    customer_id: <MdOutlineRequestQuote />,
  };

  return (
    <div className="popup-overlay-create">
      <div
        className="popup-content-create"
        onClick={(e) => e.stopPropagation()}
        style={{
          width: "90vw",
          maxWidth: "900px",
          background: "#fff",
          padding: "30px",
          borderRadius: "10px",
          position: "relative",
          boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
          overflowX: "auto",
        }}
      >
        <button
          className="popup-close-create"
          onClick={() => {
            if (onUserCreated) onUserCreated(); // Close modal via parent
          }}
          style={{
            position: "absolute",
            top: "10px",
            right: "10px",
            fontSize: "24px",
            background: "transparent",
            border: "none",
            color: "red",
            cursor: "pointer",
          }}
        >
          <CiCircleRemove />
        </button>

        <h3 style={{ textAlign: "center", marginBottom: "20px" }}>
          Add New Invoice <MdOutlineRequestQuote />
        </h3>

        <form onSubmit={handleSubmit}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: "20px",
              marginBottom: "20px",
            }}
          >
            {Object.entries(formData).map(([key, value]) => (
              <div key={key}>
                <label>{key.replace(/_/g, " ").toUpperCase()}</label>
                <div style={{ position: "relative" }}>
                  <span
                    style={{
                      position: "absolute",
                      top: "50%",
                      left: "10px",
                      transform: "translateY(-50%)",
                      color: "#777",
                      fontSize: "18px",
                    }}
                  >
                    {labelIcons[key]}
                  </span>
                  <input
                    type={key.includes("date") ? "date" : key === "amount" || key === "customer_id" ? "number" : "text"}
                    name={key}
                    value={value}
                    onChange={handleChange}
                    required
                    style={{
                      padding: "12px 12px 12px 40px",
                      width: "100%",
                      borderRadius: "6px",
                      border: "1px solid #ccc",
                    }}
                  />
                </div>
              </div>
            ))}
          </div>

          <button
            type="submit"
            style={{
              width: "100%",
              padding: "12px",
              backgroundColor: "#007bff",
              color: "#fff",
              border: "none",
              borderRadius: "6px",
              fontWeight: "bold",
            }}
          >
            Submit
          </button>
        </form>
      </div>

      {/* Success Popup */}
      {showPopup && (
        <div className="popup-overlay-create">
          <div
            className="popup-content-create"
            style={{
              textAlign: "center",
              padding: "30px",
              background: "#fff",
              borderRadius: "8px",
              maxWidth: "400px",
              margin: "auto",
            }}
          >
            <FaRegCheckCircle style={{ color: "green", fontSize: "40px" }} />
            <h3>Success</h3>
            <p>Invoice Created Successfully</p>
            <button
              onClick={() => setShowPopup(false)}
              style={{
                marginTop: "15px",
                padding: "8px 16px",
                backgroundColor: "#007bff",
                color: "#fff",
                border: "none",
                borderRadius: "4px",
                cursor: "pointer",
              }}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default CreateInvoice;
