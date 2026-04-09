import React, { useState } from "react";
import { FaPlus, FaRegCheckCircle } from "react-icons/fa";
import { CiCircleRemove } from "react-icons/ci";
import { MdDriveFileRenameOutline } from "react-icons/md";
import { FiType } from "react-icons/fi";
import { FaScaleBalanced, FaNoteSticky  } from "react-icons/fa6";
import { CiBank } from "react-icons/ci";
import { GrStatusInfo } from "react-icons/gr";
import { createAccount } from "../Api/userApi";
const CreateAccount = ({ onUserCreated }) => {
  const initialState = {
    name: "",
    type: "",
    balance: "",
    user_id: "",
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
      const payload = {
        ...data,
        balance: parseFloat(data.balance),
        user_id: parseInt(data.user_id),
      };

      await createAccount(payload);
      setShowPopup(true);
      setData(initialState);
      onUserCreated?.();
    } catch (error) {
      console.error("Error creating account:", error.message);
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
            maxWidth: "700px",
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
              Add New Account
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
                <label>Name</label>
                <div style={{ position: "relative" }}>
                  <MdDriveFileRenameOutline style={{ position: "absolute", top: "13px", left: "10px" }} />
                  <input
                    type="text"
                    name="name"
                    value={data.name}
                    onChange={handleChange}
                    placeholder="Enter name"
                    required
                    style={{ paddingLeft: "36px" }}
                  />
                </div>
              </div>

              <div>
                <label>Type</label>
                <div style={{ position: "relative" }}>
                  <FiType style={{ position: "absolute", top: "13px", left: "10px" }} />
                  <input
                    type="text"
                    name="type"
                    value={data.type}
                    onChange={handleChange}
                    placeholder="Enter type"
                    required
                    style={{ paddingLeft: "36px" }}
                  />
                </div>
              </div>

              <div>
                <label>Bank</label>
                <div style={{ position: "relative" }}>
                  <CiBank style={{ position: "absolute", top: "13px", left: "10px" }} />
                  <input
                    type="text"
                    name="bank"
                    value={data.bank}
                    onChange={handleChange}
                    placeholder="Enter bank"
                    required
                    style={{ paddingLeft: "36px" }}
                  />
                </div>
              </div>

              <div>
                <label>Balance</label>
                <div style={{ position: "relative" }}>
                  <FaScaleBalanced style={{ position: "absolute", top: "13px", left: "10px" }} />
                  <input
                    type="number"
                    name="balance"
                    value={data.balance}
                    onChange={handleChange}
                    placeholder="Enter balance"
                    required
                    style={{ paddingLeft: "36px" }}
                  />
                </div>
              </div>
              <div>
                <label>Status</label>
                <div style={{ position: "relative" }}>
                  <GrStatusInfo style={{ position: "absolute", top: "13px", left: "10px" }} />
                  <input
                    type="number"
                    name="status"
                    value={data.status}
                    onChange={handleChange}
                    placeholder="Enter status"
                    required
                    style={{ paddingLeft: "36px" }}
                  />
                </div>
              </div>
              <div>
                <label>Notes</label>
                <div style={{ position: "relative" }}>
                  <FaNoteSticky  style={{ position: "absolute", top: "13px", left: "10px" }} />
                  <input
                    type="number"
                    name="notes"
                    value={data.notes}
                    onChange={handleChange}
                    placeholder="Enter notes"
                    required
                    style={{ paddingLeft: "36px" }}
                  />
                </div>
              </div>

              {/* <div>
                <label>User ID</label>
                <input
                  type="number"
                  name="user_id"
                  value={data.user_id}
                  onChange={handleChange}
                  placeholder="Enter user ID"
                  required
                />
              </div> */}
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
            <h3>Account Created</h3>
            <p>Account has been added successfully.</p>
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

export default CreateAccount;
