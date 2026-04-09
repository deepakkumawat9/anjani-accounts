import React, { useState } from "react";
import { FaPlus, FaRegCheckCircle, FaSortAmountDown } from "react-icons/fa";
import { MdOutlineDateRange, MdDescription, MdAccountBox } from "react-icons/md";
import { CiCircleRemove } from "react-icons/ci";
import { IdCard } from "lucide-react";
import { createJournalEntry } from "../Api/userApi"; // ✅ centralized API call

const CreateJournalEntry = ({ onUserCreated }) => {
  const initialState = {
    entry_date: "",
    description: "",
    debit_account_id: "",
    credit_account_id: "",
    amount: "",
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
      const formattedData = {
        ...data,
        debit_account_id: parseInt(data.debit_account_id),
        credit_account_id: parseInt(data.credit_account_id),
        amount: parseFloat(data.amount),
      };

      await createJournalEntry(formattedData); // ✅ uses userApi method
      setShowPopup(true);
      setData(initialState);
      onUserCreated?.();
    } catch (error) {
      console.error("Error creating journal entry:", error.message);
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
              Add New Journal Entry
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
              <div>
                <label>Entry Date</label>
                <div style={{ position: "relative" }}>
                  <MdOutlineDateRange style={{ position: "absolute", top: "10px", left: "10px" }} />
                  <input
                    type="date"
                    name="entry_date"
                    value={data.entry_date}
                    onChange={handleChange}
                    required
                    style={{ paddingLeft: "36px" }}
                  />
                </div>
              </div>

              <div>
                <label>Account Name</label>
                <div style={{ position: "relative" }}>
                  <MdDescription style={{ position: "absolute", top: "10px", left: "10px" }} />
                  <input
                    type="text"
                    name="account_name"
                    value={data.account_name}
                    onChange={handleChange}
                    placeholder="Enter account name"
                    required
                    style={{ paddingLeft: "36px" }}
                  />
                </div>
              </div>
              <div>
                <label>Description</label>
                <div style={{ position: "relative" }}>
                  <MdDescription style={{ position: "absolute", top: "10px", left: "10px" }} />
                  <input
                    type="text"
                    name="description"
                    value={data.description}
                    onChange={handleChange}
                    placeholder="Enter description"
                    required
                    style={{ paddingLeft: "36px" }}
                  />
                </div>
              </div>

              <div>
                <label>Debit Account ID</label>
                <div style={{ position: "relative" }}>
                  <IdCard style={{ position: "absolute", top: "10px", left: "10px" }} />
                  <input
                    type="text"
                    name="debit_account_id"
                    value={data.debit_account_id}
                    onChange={handleChange}
                    placeholder="Enter debit account ID"
                    required
                    style={{ paddingLeft: "36px" }}
                  />
                </div>
              </div>

              <div>
                <label>Credit Account ID</label>
                <div style={{ position: "relative" }}>
                  <MdAccountBox style={{ position: "absolute", top: "10px", left: "10px" }} />
                  <input
                    type="text"
                    name="credit_account_id"
                    value={data.credit_account_id}
                    onChange={handleChange}
                    placeholder="Enter credit account ID"
                    required
                    style={{ paddingLeft: "36px" }}
                  />
                </div>
              </div>

              <div>
                <label>Amount</label>
                <div style={{ position: "relative" }}>
                  <FaSortAmountDown style={{ position: "absolute", top: "10px", left: "10px" }} />
                  <input
                    type="number"
                    name="amount"
                    value={data.amount}
                    onChange={handleChange}
                    placeholder="Enter amount"
                    required
                    style={{ paddingLeft: "36px" }}
                  />
                </div>
              </div>
              <div>
                <label>Reference</label>
                <div style={{ position: "relative" }}>
                  <FaSortAmountDown style={{ position: "absolute", top: "10px", left: "10px" }} />
                  <input
                    type="number"
                    name="reference"
                    value={data.reference}
                    onChange={handleChange}
                    placeholder="Enter reference"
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

      {showPopup && (
        <div className="popup-overlay-create">
          <div
            className="popup-content-box"
            style={{ textAlign: "center", maxWidth: "400px" }}
          >
            <FaRegCheckCircle style={{ color: "green", fontSize: "40px" }} />
            <h3>Journal Entry Created</h3>
            <p>Journal entry has been added successfully.</p>
            <button className="popup-submit-btn" onClick={() => setShowPopup(false)}>
              Close
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default CreateJournalEntry;
