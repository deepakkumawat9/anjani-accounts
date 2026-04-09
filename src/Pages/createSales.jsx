import React, { useState } from "react";
import { FaPlus, FaRegCheckCircle } from "react-icons/fa";
import { MdDriveFileRenameOutline } from "react-icons/md";
import { GiPriceTag } from "react-icons/gi";
import { MdProductionQuantityLimits } from "react-icons/md";
import { BiSolidCalendarEdit } from "react-icons/bi";
import { CiCircleRemove } from "react-icons/ci";
import { createSale } from "../Api/userApi"; // ✅ Use centralized API

const CreateSale = ({ onUserCreated }) => {
  const initialState = {
    productId: "",
    customerId: "",
    quantity: "",
    price: "",
    createdBy: "",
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
        productId: parseInt(data.productId),
        customerId: parseInt(data.customerId),
        quantity: parseInt(data.quantity),
        price: parseFloat(data.price),
        createdBy: parseInt(data.createdBy),
      };

      await createSale(formattedData); // ✅ use centralized method
      setShowPopup(true);
      setData(initialState);
      onUserCreated?.();
    } catch (error) {
      console.error("Error creating sale:", error.message);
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
              Add New Sale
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
                <label>Product ID</label>
                <div style={{ position: "relative" }}>
                  <MdDriveFileRenameOutline style={{ position: "absolute", top: "10px", left: "10px" }} />
                  <input
                    type="number"
                    name="productId"
                    value={data.productId}
                    onChange={handleChange}
                    placeholder="Enter product ID"
                    required
                    style={{ paddingLeft: "36px" }}
                  />
                </div>
              </div>

              <div>
                <label>Customer ID</label>
                <div style={{ position: "relative" }}>
                  <BiSolidCalendarEdit style={{ position: "absolute", top: "10px", left: "10px" }} />
                  <input
                    type="number"
                    name="customerId"
                    value={data.customerId}
                    onChange={handleChange}
                    placeholder="Enter customer ID"
                    required
                    style={{ paddingLeft: "36px" }}
                  />
                </div>
              </div>

              <div>
                <label>Quantity</label>
                <div style={{ position: "relative" }}>
                  <MdProductionQuantityLimits style={{ position: "absolute", top: "10px", left: "10px" }} />
                  <input
                    type="number"
                    name="quantity"
                    value={data.quantity}
                    onChange={handleChange}
                    placeholder="Enter quantity"
                    required
                    style={{ paddingLeft: "36px" }}
                  />
                </div>
              </div>

              <div>
                <label>Price</label>
                <div style={{ position: "relative" }}>
                  <GiPriceTag style={{ position: "absolute", top: "10px", left: "10px" }} />
                  <input
                    type="number"
                    name="price"
                    value={data.price}
                    onChange={handleChange}
                    placeholder="Enter price"
                    required
                    style={{ paddingLeft: "36px" }}
                  />
                </div>
              </div>
              <div>
                <label>Discount</label>
                <div style={{ position: "relative" }}>
                  <GiPriceTag style={{ position: "absolute", top: "10px", left: "10px" }} />
                  <input
                    type="number"
                    name="discount"
                    value={data.discount}
                    onChange={handleChange}
                    placeholder="Enter discount"
                    required
                    style={{ paddingLeft: "36px" }}
                  />
                </div>
              </div>

              <div>
                <label>Created By (User ID)</label>
                <div style={{ position: "relative" }}>
                  <MdDriveFileRenameOutline style={{ position: "absolute", top: "10px", left: "10px" }} />
                  <input
                    type="number"
                    name="createdBy"
                    value={data.createdBy}
                    onChange={handleChange}
                    placeholder="Enter creator user ID"
                    required
                    style={{ paddingLeft: "36px" }}
                  />
                </div>
              </div>

              <div>
                <label>Address</label>
                <div style={{ position: "relative" }}>
                  <MdDriveFileRenameOutline style={{ position: "absolute", top: "10px", left: "10px" }} />
                  <input
                    type="text"
                    name="address"
                    value={data.address}
                    onChange={handleChange}
                    placeholder="Enter address"
                    required
                    style={{ paddingLeft: "36px" }}
                  />
                </div>
              </div>
              <div>
                <label>Description</label>
                <div style={{ position: "relative" }}>
                  <MdDriveFileRenameOutline style={{ position: "absolute", top: "10px", left: "10px" }} />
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
            <h3>Sale Created</h3>
            <p>Sale has been added successfully.</p>
            <button className="popup-submit-btn" onClick={() => setShowPopup(false)}>
              Close
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default CreateSale;
