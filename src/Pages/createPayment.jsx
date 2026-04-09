import React, { useState } from "react";
import { FaPlus, FaRegCheckCircle } from "react-icons/fa";
import { MdOutlineDateRange, MdPayment } from "react-icons/md";
import { PiInvoiceBold } from "react-icons/pi";
import { FaSortAmountDown } from "react-icons/fa";
import { CiCircleRemove } from "react-icons/ci";
import { BsPersonFill, BsBank, BsFileEarmarkText } from "react-icons/bs";
import { createPayment } from "../Api/userApi";

const CreatePayment = ({ onUserCreated }) => {
  const initialState = {
    customer_id: "",
    invoice_id: "",
    account_id: "",
    payment_date: "",
    payment_amount: "",
    payment_method: "",
    transaction_id: "",
    note: "",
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
      await createPayment(data);
      setShowPopup(true);
      setData(initialState);
      onUserCreated?.();
    } catch (error) {
      console.error("Error creating payment:", error.message);
    }
  };

  return (
    <>
      <div className="popup-overlay-create" onClick={() => onUserCreated?.()}>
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
              Add New Payment
            </h3>
            <button
              onClick={() => onUserCreated?.()}
              className="popup-close-icon"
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
              {/* Field list with icons left-aligned inside inputs */}
              {[
                {
                  label: "Customer ID",
                  name: "customer_id",
                  type: "text",
                  icon: <BsPersonFill />,
                },
                {
                  label: "Invoice ID",
                  name: "invoice_id",
                  type: "text",
                  icon: <PiInvoiceBold />,
                },
                {
                  label: "Account ID",
                  name: "account_id",
                  type: "text",
                  icon: <BsBank />,
                },
                {
                  label: "Payment Date",
                  name: "payment_date",
                  type: "date",
                  icon: <MdOutlineDateRange />,
                },
                {
                  label: "Payment Amount",
                  name: "payment_amount",
                  type: "number",
                  icon: <FaSortAmountDown />,
                },
                {
                  label: "Payment Method",
                  name: "payment_method",
                  type: "text",
                  icon: <MdPayment />,
                },
                {
                  label: "Transaction ID",
                  name: "transaction_id",
                  type: "text",
                  icon: <BsFileEarmarkText />,
                },
                {
                  label: "Note",
                  name: "note",
                  type: "text",
                  icon: <BsFileEarmarkText />,
                  required: false,
                },
                {
                  label: "Status",
                  name: "status",
                  type: "text",
                  icon: <BsFileEarmarkText />,
                  required: false,
                },
              ].map(({ label, name, type, icon, required = true }) => (
                <div key={name}>
                  <label>{label}</label>
                  <div style={{ position: "relative" }}>
                    <span
                      style={{
                        position: "absolute",
                        top: "50%",
                        left: "12px",
                        transform: "translateY(-50%)",
                        color: "#555",
                      }}
                    >
                      {/* {icon} */}
                    </span>
                    <input
                      type={type}
                      name={name}
                      value={data[name]}
                      onChange={handleChange}
                      placeholder={`Enter ${label}`}
                      required={required}
                      style={{
                        paddingLeft: "40px",
                        width: "100%",
                        padding: "10px",
                        borderRadius: "6px",
                        border: "1px solid #ccc",
                        marginTop: "5px",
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

      {/* Success Modal */}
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
