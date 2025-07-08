import axios from "axios";
import React, { useState } from "react";
import { FaPlus, FaRegCheckCircle, FaSortAmountDown } from "react-icons/fa";
import { MdOutlineDateRange, MdPayment } from "react-icons/md";
import { PiInvoiceBold } from "react-icons/pi";
import { CiCircleRemove } from "react-icons/ci";

const CreatePayment = ({ onUserCreated }) => {
  const initialState = {
    payment_date: "",
    payment_amount: "",
    payment_method: "",
    invoice_id: "",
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
        "http://localhost:3008/account/API/V1/common?table=payment",
        data
      );
      if (response.status === 201 || response.status === 200) {
        setShowPopup(true);
        setData(initialState);
        onUserCreated?.();
      }
    } catch (error) {
      console.error("Error creating payment:", error.message);
    }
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
            maxWidth: "800px",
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
              Add New Payment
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
            className="popup-form"
            style={{ padding: "30px", backgroundColor: "#f3f3f3" }}
          >
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(3, 1fr)",
                gap: "20px",
              }}
            >
              <div>
                <label>Payment Date</label>
                <div style={{ position: "relative" }}>
                  <MdOutlineDateRange style={{ position: "absolute", top: "10px", left: "10px" }} />
                  <input
                    type="date"
                    name="payment_date"
                    value={data.payment_date}
                    onChange={handleChange}
                    required
                    style={{ paddingLeft: "36px" }}
                  />
                </div>
              </div>

              <div>
                <label>Payment Amount</label>
                <div style={{ position: "relative" }}>
                  <FaSortAmountDown style={{ position: "absolute", top: "10px", left: "10px" }} />
                  <input
                    type="number"
                    name="payment_amount"
                    value={data.payment_amount}
                    onChange={handleChange}
                    placeholder="Enter amount"
                    required
                    style={{ paddingLeft: "36px" }}
                  />
                </div>
              </div>

              <div>
                <label>Payment Method</label>
                <div style={{ position: "relative" }}>
                  <MdPayment style={{ position: "absolute", top: "10px", left: "10px" }} />
                  <input
                    type="text"
                    name="payment_method"
                    value={data.payment_method}
                    onChange={handleChange}
                    placeholder="Enter method"
                    required
                    style={{ paddingLeft: "36px" }}
                  />
                </div>
              </div>

              <div>
                <label>Invoice ID</label>
                <div style={{ position: "relative" }}>
                  <PiInvoiceBold style={{ position: "absolute", top: "10px", left: "10px" }} />
                  <input
                    type="number"
                    name="invoice_id"
                    value={data.invoice_id}
                    onChange={handleChange}
                    placeholder="Enter invoice ID"
                    required
                    style={{ paddingLeft: "36px" }}
                  />
                </div>
              </div>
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
          <div className="popup-content-box" style={{ textAlign: "center", maxWidth: "400px" }}>
            <FaRegCheckCircle style={{ color: "green", fontSize: "40px" }} />
            <h3>Payment Created</h3>
            <p>Payment has been added successfully.</p>
            <button className="popup-submit-btn" onClick={() => setShowPopup(false)}>
              Close
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default CreatePayment;
