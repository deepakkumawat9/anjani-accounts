import React, { useState } from "react";
import { FaPlus, FaRegCheckCircle } from "react-icons/fa";
import { CiCircleRemove } from "react-icons/ci";
import { createTransaction } from "../Api/userApi";

const CreateTransaction = ({ onUserCreated }) => {
  const initialState = {
    user_id: "",
    account_id: "",
    date: "",
    amount: "",
    type: "",
    transaction_type: "",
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
      const payload = {
        ...data,
        user_id: parseInt(data.user_id),
        account_id: parseInt(data.account_id),
        amount: parseFloat(data.amount),
      };

      await createTransaction(payload);
      setShowPopup(true);
      setData(initialState);
      onUserCreated?.();
    } catch (error) {
      console.error("Error creating transaction:", error.message);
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
            maxWidth: "1000px",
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
              Add New Transaction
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
              {[
                { label: "User ID", name: "user_id", type: "number" },
                { label: "From Account", name: "from_account_id", type: "number" },
                { label: "To Account", name: "to_account_id", type: "number" },
                { label: "Date", name: "date", type: "date" },
                { label: "Amount", name: "amount", type: "number" },
                { label: "Payment Mode", name: "type", type: "text", placeholder: "credit / debit / Cash / UPI" },
                { label: "Transaction Type", name: "transaction_type", type: "text", placeholder: "e.g. Salary Payment" },
                { label: "Status", name: "status", type: "text", placeholder: "e.g. Completed / Pending" },
              ].map(({ label, name, type, placeholder }) => (
                <div key={name}>
                  <label>{label}</label>
                  <input
                    type={type}
                    name={name}
                    value={data[name]}
                    onChange={handleChange}
                    placeholder={placeholder || `Enter ${label}`}
                    required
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
          <div className="popup-content-box" style={{ textAlign: "center", maxWidth: "400px" }}>
            <FaRegCheckCircle style={{ color: "green", fontSize: "40px" }} />
            <h3>Transaction Created</h3>
            <p>Transaction has been added successfully.</p>
            <button className="popup-submit-btn" onClick={() => setShowPopup(false)}>
              Close
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default CreateTransaction;
