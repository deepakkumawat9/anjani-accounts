import React, { useState } from "react";
import { FaPlus, FaRegCheckCircle } from "react-icons/fa";
import { CiCircleRemove } from "react-icons/ci";
import { MdOutlineDateRange } from "react-icons/md";
import { RiAccountBox2Fill } from "react-icons/ri";
import { SiTypeform } from "react-icons/si";
import { TbTransactionBitcoin } from "react-icons/tb";
import { PiMoney } from "react-icons/pi";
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
      <div
        style={{
          backgroundColor: "#f9f9f9",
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

        {/* Form Section */}
        <form
          className="popup-form"
          onSubmit={handleSubmit}
          style={{ padding: "30px", backgroundColor: "#f9f9f9" }}
        >
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: "20px",
            }}
          >
            <div>
              <label>User ID</label>
              <input
                type="number"
                name="user_id"
                value={data.user_id}
                placeholder="Enter user ID"
                onChange={handleChange}
                required
              />
            </div>

            <div>
              <label>Account ID</label>
              <div style={{ position: "relative" }}>
                <RiAccountBox2Fill style={{ position: "absolute", top: "10px", left: "10px" }} />
                <input
                  type="number"
                  name="account_id"
                  value={data.account_id}
                  placeholder="Enter account ID"
                  onChange={handleChange}
                  required
                  style={{ paddingLeft: "36px" }}
                />
              </div>
            </div>

            <div>
              <label>Date</label>
              <div style={{ position: "relative" }}>
                <MdOutlineDateRange style={{ position: "absolute", top: "10px", left: "10px" }} />
                <input
                  type="date"
                  name="date"
                  value={data.date}
                  onChange={handleChange}
                  required
                  style={{ paddingLeft: "36px" }}
                />
              </div>
            </div>

            <div>
              <label>Amount</label>
              <div style={{ position: "relative" }}>
                <PiMoney style={{ position: "absolute", top: "10px", left: "10px" }} />
                <input
                  type="number"
                  name="amount"
                  value={data.amount}
                  placeholder="Enter amount"
                  onChange={handleChange}
                  required
                  style={{ paddingLeft: "36px" }}
                />
              </div>
            </div>

            <div>
              <label>Type</label>
              <div style={{ position: "relative" }}>
                <SiTypeform style={{ position: "absolute", top: "10px", left: "10px" }} />
                <input
                  type="text"
                  name="type"
                  value={data.type}
                  placeholder="credit / debit"
                  onChange={handleChange}
                  required
                  style={{ paddingLeft: "36px" }}
                />
              </div>
            </div>

            <div>
              <label>Transaction Type</label>
              <div style={{ position: "relative" }}>
                <TbTransactionBitcoin style={{ position: "absolute", top: "10px", left: "10px" }} />
                <input
                  type="text"
                  name="transaction_type"
                  value={data.transaction_type}
                  placeholder="e.g. Salary Payment"
                  onChange={handleChange}
                  required
                  style={{ paddingLeft: "36px" }}
                />
              </div>
            </div>
          </div>

          <button type="submit" className="popup-submit-btn" style={{ marginTop: "30px" }}>
            Submit
          </button>
        </form>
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
