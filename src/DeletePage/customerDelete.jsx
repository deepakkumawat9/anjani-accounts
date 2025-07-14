import axios from "axios";
import React, { useState } from "react";
import { FaRegCheckCircle } from "react-icons/fa";
import { MdAutoDelete } from "react-icons/md";
import { useParams, useNavigate } from "react-router-dom";

const CustomerDelete = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [showPopup, setShowPopup] = useState(false);

  const handleDelete = async () => {
    try {
      const response = await axios.delete(
        `http://localhost:3008/account/API/V1/common?table=customer&id=${id}`
      );

      if (response.status === 200 || response.status === 204) {
        setShowPopup(true);
      }
    } catch (error) {
      console.error("Error deleting customer:", error.message);
    }
  };

  const handleClosePopup = () => {
    setShowPopup(false);
    setTimeout(() => {
      navigate("/customer");
    }, 200);
  };

  return (
    <div
      className="View-container-create"
      style={{
        background: "#f9f9f9",
        padding: "40px",
        borderRadius: "10px",
        maxWidth: "500px",
        margin: "50px auto",
        boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
        position: "relative",
      }}
    >
      <h2
        className="Main-title"
        style={{
          textAlign: "center",
          marginBottom: "30px",
          fontWeight: "bold",
          fontSize: "24px",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          gap: "10px",
        }}
      >
        Confirm Delete <MdAutoDelete />
      </h2>

      <p style={{ textAlign: "center", marginBottom: "20px" }}>
        Are you sure you want to delete this customer? <br />
        <strong>This action cannot be undone.</strong>
      </p>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "20px",
          marginTop: "20px",
        }}
      >
        <button
          onClick={() => navigate("/customer")}
          style={{
            padding: "10px 20px",
            backgroundColor: "#6c757d",
            color: "#fff",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
          }}
        >
          Cancel
        </button>

        <button
          onClick={handleDelete}
          style={{
            padding: "10px 20px",
            backgroundColor: "#dc3545",
            color: "#fff",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
          }}
        >
          Yes, Delete
        </button>
      </div>

      {showPopup && (
        <div
          className="popup-overlay-create"
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100vw",
            height: "100vh",
            background: "rgba(0, 0, 0, 0.5)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 999,
          }}
        >
          <div
            className="popup-content-create"
            style={{
              background: "#fff",
              padding: "30px",
              borderRadius: "10px",
              width: "400px",
              textAlign: "center",
              boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
            }}
          >
            <FaRegCheckCircle
              style={{ fontSize: "40px", color: "green", marginBottom: "10px" }}
            />
            <h3>Successfully Deleted</h3>
            <p>The customer was deleted successfully.</p>
            <button
              onClick={handleClosePopup}
              style={{
                marginTop: "15px",
                padding: "10px 20px",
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

export default CustomerDelete;
