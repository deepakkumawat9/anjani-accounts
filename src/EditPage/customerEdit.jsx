import axios from "axios";
import React, { useEffect, useState } from "react";
import {
  FaRegCheckCircle,
  FaTimesCircle,
  FaUserEdit,
} from "react-icons/fa";
import {
  MdDriveFileRenameOutline,
  MdEmail,
} from "react-icons/md";
import { TbFileDescription } from "react-icons/tb";
import { IoIosCloseCircleOutline } from "react-icons/io";
import { useParams, Link } from "react-router-dom";

const CustomerEdit = () => {
  const { id } = useParams();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    description: "",
  });
  const [originalData, setOriginalData] = useState({});
  const [showPopup, setShowPopup] = useState(false);
  const [popupMessage, setPopupMessage] = useState("");

  const getUserDetails = async () => {
    try {
      const response = await axios.get(
        `http://localhost:3008/account/API/V1/common?table=customer&id=${id}`
      );

      if (response.data && response.data.data) {
        setFormData({
          name: response.data.data.name || "",
          email: response.data.data.email || "",
          description: response.data.data.description || "",
        });
        setOriginalData({
          name: response.data.data.name || "",
          email: response.data.data.email || "",
          description: response.data.data.description || "",
        });
      }
    } catch (error) {
      console.error("Error fetching customer data:", error);
    }
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (JSON.stringify(formData) === JSON.stringify(originalData)) {
      setPopupMessage("No changes were made. Please update at least one field.");
      setShowPopup(true);
      return;
    }

    try {
      await axios.put(
        `http://localhost:3008/account/API/V1/common?table=customer&id=${id}`,
        formData
      );
      setPopupMessage("Customer updated successfully.");
      setShowPopup(true);
    } catch (error) {
      console.error("Error updating customer:", error);
      setPopupMessage("Error updating customer. Please try again.");
      setShowPopup(true);
    }
  };

  useEffect(() => {
    if (id) {
      getUserDetails();
    }
  }, [id]);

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
      {/* Cancel Button */}
      <Link
        to="/customer"
        className="cancle-btn"
        style={{
          position: "absolute",
          top: "10px",
          right: "10px",
          fontSize: "30px",
          color: "#ff4d4f",
          textDecoration: "none",
          cursor: "pointer",
        }}
        title="Close"
      >
        <IoIosCloseCircleOutline />
      </Link>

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
        Edit Customer <FaUserEdit />
      </h2>

      <form className="Main-form" onSubmit={handleSubmit}>
        <label className="input-lable">Name</label>
        <div className="input-groups" style={{ position: "relative", marginBottom: "20px" }}>
          <MdDriveFileRenameOutline
            className="input-icon"
            style={{
              position: "absolute",
              top: "12px",
              left: "10px",
              color: "#555",
            }}
          />
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            style={{
              padding: "10px 10px 10px 35px",
              width: "100%",
              borderRadius: "6px",
              border: "1px solid #ccc",
              background: "#fff",
            }}
          />
        </div>

        <label className="input-lable">Email</label>
        <div className="input-groups" style={{ position: "relative", marginBottom: "20px" }}>
          <MdEmail
            className="input-icon"
            style={{
              position: "absolute",
              top: "12px",
              left: "10px",
              color: "#555",
            }}
          />
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            style={{
              padding: "10px 10px 10px 35px",
              width: "100%",
              borderRadius: "6px",
              border: "1px solid #ccc",
              background: "#fff",
            }}
          />
        </div>

        <label className="input-lable">Description</label>
        <div className="input-groups" style={{ position: "relative", marginBottom: "20px" }}>
          <TbFileDescription
            className="input-icon"
            style={{
              position: "absolute",
              top: "12px",
              left: "10px",
              color: "#555",
            }}
          />
          <input
            type="text"
            name="description"
            value={formData.description}
            onChange={handleChange}
            required
            style={{
              padding: "10px 10px 10px 35px",
              width: "100%",
              borderRadius: "6px",
              border: "1px solid #ccc",
              background: "#fff",
            }}
          />
        </div>

        <button
          type="submit"
          className="Submit-btn"
          style={{
            padding: "10px 30px",
            backgroundColor: "#007bff",
            color: "#fff",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
            fontWeight: "bold",
            marginTop: "20px",
            alignSelf: "center",
            display: "block",
            marginLeft: "auto",
            marginRight: "auto",
            minWidth: "150px",
          }}
        >
          Update
        </button>
      </form>

      {showPopup && (
        <div
          className="popup-overlay-create"
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100vw",
            height: "100vh",
            background: "rgba(0,0,0,0.5)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 999,
          }}
        >
          <div
            className="popup-content"
            style={{
              background: "#fff",
              padding: "30px",
              borderRadius: "10px",
              width: "400px",
              textAlign: "center",
              boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
              position: "relative",
            }}
          >
            {popupMessage.includes("successful") ? (
              <FaRegCheckCircle
                className="popup-icon success-icon"
                style={{ fontSize: "40px", color: "green" }}
              />
            ) : (
              <FaTimesCircle
                className="popup-icon error-icon"
                style={{ fontSize: "40px", color: "red" }}
              />
            )}
            <h3 style={{ marginTop: "15px" }}>
              {popupMessage.includes("successful") ? "Success" : "Notice"}
            </h3>
            <p>{popupMessage}</p>
            <button
              onClick={() => setShowPopup(false)}
              style={{
                marginTop: "15px",
                padding: "8px 16px",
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

export default CustomerEdit;
