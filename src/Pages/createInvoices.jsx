import React, { useState } from "react";
import axios from "axios";
import { FaPlus, FaRegCheckCircle } from "react-icons/fa";
import { CiCircleRemove } from "react-icons/ci";
import {
  MdOutlineRequestQuote,
  MdAttachMoney,
  MdCalendarToday,
  MdDateRange,
} from "react-icons/md";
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
      if (res.status === 201 || res.status === 200) {
        setShowPopup(true);
        setFormData(initialState);
        if (onUserCreated) onUserCreated();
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
    <>
      <div className="popup-overlay-create" onClick={() => onUserCreated?.()}>
        <div
          className="popup-content-box"
          onClick={(e) => e.stopPropagation()}
          style={{
            backgroundColor: "#f3f3f3",
            padding: "0",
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
              <FaPlus style={{ marginRight: "8px" }} />
              Add New Invoice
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
            onSubmit={handleSubmit}
            style={{ padding: "30px", backgroundColor: "#f3f3f3" }}
            className="popup-form"
          >
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(3, 1fr)",
                gap: "20px",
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
                      type={
                        key.includes("date")
                          ? "date"
                          : key === "amount" || key === "customer_id"
                            ? "number"
                            : "text"
                      }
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
              className="popup-submit-btn"
              style={{ marginTop: "30px" }}
            >
              Submit
            </button>
          </form>
        </div>
      </div>

      {/* Success Popup */}
      {showPopup && (
        <div className="popup-overlay-create">
          <div
            className="popup-content-box"
            style={{ textAlign: "center", maxWidth: "400px" }}
          >
            <FaRegCheckCircle style={{ color: "green", fontSize: "40px" }} />
            <h3>Invoice Created</h3>
            <p>Invoice has been added successfully.</p>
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

export default CreateInvoice;
