import React, { useState } from "react";
import { FaPlus, FaRegCheckCircle } from "react-icons/fa";
import { CiCircleRemove } from "react-icons/ci";
import { createPurchase } from "../Api/userApi"; // central API structure (optional)

const CreatePurchase = ({ onUserCreated }) => {
  const initialState = {
    productId: "",
    quantity: "",
    price: "",
    createdBy: "",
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
      const formattedData = {
        productId: parseInt(data.productId),
        quantity: parseInt(data.quantity),
        price: parseFloat(data.price),
        createdBy: parseInt(data.createdBy),
      };

      const response = await fetch("http://localhost:3008/account/api/v1/purchase/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formattedData),
      });

      if (response.ok) {
        setShowPopup(true);
        setData(initialState);
        onUserCreated?.();
      }
    } catch (error) {
      console.error("Error creating purchase:", error.message);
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
              Add New Purchase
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
              {[
                { label: "Product ID", name: "productId", type: "number" },
                { label: "Quantity", name: "quantity", type: "number" },
                { label: "Price", name: "price", type: "number" },
                { label: "Discount", name: "discount", type: "number" },
                { label: "Created By (User ID)", name: "createdBy", type: "number" },
                { label: "Address", name: "address", type: "text" },
                { label: "Description", name: "description", type: "text" },
              ].map(({ label, name, type }) => (
                <div key={name}>
                  <label>{label}</label>
                  <input
                    type={type}
                    name={name}
                    value={data[name]}
                    onChange={handleChange}
                    placeholder={`Enter ${label}`}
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

            <button type="submit" className="popup-submit-btn" style={{ marginTop: "30px" }}>
              Submit
            </button>
          </form>
        </div>
      </div>

      {showPopup && (
        <div className="popup-overlay-create">
          <div className="popup-content-box" style={{ textAlign: "center", maxWidth: "400px" }}>
            <FaRegCheckCircle style={{ color: "green", fontSize: "40px" }} />
            <h3>Purchase Created</h3>
            <p>Purchase has been added successfully.</p>
            <button className="popup-submit-btn" onClick={() => setShowPopup(false)}>
              Close
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default CreatePurchase;
