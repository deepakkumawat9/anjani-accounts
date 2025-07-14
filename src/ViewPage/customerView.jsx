import axios from "axios";
import React, { useEffect, useState } from "react";
import { FaStreetView } from "react-icons/fa";
import { IoIosCloseCircleOutline } from "react-icons/io";
import { MdDriveFileRenameOutline, MdEmail } from "react-icons/md";
import { TbFileDescription } from "react-icons/tb";
import { Link, useParams } from "react-router-dom";

const CustomerView = () => {
  const { id } = useParams();
  const [formData, setFormData] = useState(null);

  const getById = async (id) => {
    try {
      const response = await axios.get(
        `http://localhost:3008/account/API/V1/common?table=customer&id=${id}`
      );
      setFormData(response.data);
    } catch (error) {
      console.log(error.message);
    }
  };

  useEffect(() => {
    if (id) {
      getById(id);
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

      {/* Title */}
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
        Customer Details <FaStreetView />
      </h2>

      {/* Form */}
      <form className="Main-form">
        <label className="input-lable">Name</label>
        <div
          className="input-groups"
          style={{ position: "relative", marginBottom: "20px" }}
        >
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
            value={formData?.data?.name || ""}
            disabled
            style={{
              padding: "10px 10px 10px 35px",
              width: "100%",
              borderRadius: "6px",
              background: "#f1f1f1",
            }}
          />
        </div>

        <label className="input-lable">Email</label>
        <div
          className="input-groups"
          style={{ position: "relative", marginBottom: "20px" }}
        >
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
            value={formData?.data?.email || ""}
            disabled
            style={{
              padding: "10px 10px 10px 35px",
              width: "100%",
              borderRadius: "6px",
              background: "#f1f1f1",
            }}
          />
        </div>

        <label className="input-lable">Description</label>
        <div
          className="input-groups"
          style={{ position: "relative", marginBottom: "20px" }}
        >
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
            value={formData?.data?.description || ""}
            disabled
            style={{
              padding: "10px 10px 10px 35px",
              width: "100%",
              borderRadius: "6px",
              background: "#f1f1f1",
            }}
          />
        </div>
      </form>
    </div>
  );
};

export default CustomerView;
