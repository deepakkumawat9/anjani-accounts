import axios from "axios";
import React, { useEffect, useState } from "react";
import { BiUser } from "react-icons/bi";
import { FaStreetView } from "react-icons/fa";
import { IoIosCloseCircleOutline } from "react-icons/io";
import { MdEmail } from "react-icons/md";
import { Link, useParams } from "react-router-dom";

const UsersView = () => {
  const { id } = useParams();
  const [formData, setFormData] = useState(null);

  const getById = async (id) => {
    try {
      const response = await axios.get(
        `http://localhost:3008/account/API/V1/common?table=user&id=${id}`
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
        position: "relative" // key for positioning child button
      }}
    >
      {/* Cancel Button - Top Right */}
      <Link
        to="/users"
        className="cancle-btn"
        style={{
          position: "absolute",
          top: "10px",
          right: "10px",
          fontSize: "30px",
          color: "#ff4d4f",
          textDecoration: "none",
          cursor: "pointer"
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
          gap: "10px"
        }}
      >
        User Details <FaStreetView />
      </h2>

      <form className="Main-form">
        <label className="input-lable">Email</label>
        <div className="input-groups" style={{ position: "relative", marginBottom: "20px" }}>
          <MdEmail className="input-icon" style={{ position: "absolute", top: "12px", left: "10px", color: "#555" }} />
          <input
            type="email"
            name="email"
            value={formData?.data?.email || ""}
            disabled
            style={{
              padding: "10px 10px 10px 35px",
              width: "100%",
              borderRadius: "6px",
              // border: "1px solid #ccc",
              background: "#f1f1f1"
            }}
          />
        </div>

        <label className="input-lable">User Name</label>
        <div className="input-groups" style={{ position: "relative", marginBottom: "20px" }}>
          <BiUser className="input-icon" style={{ position: "absolute", top: "12px", left: "10px", color: "#555" }} />
          <input
            type="text"
            name="username"
            value={formData?.data?.username || ""}
            disabled
            style={{
              padding: "10px 10px 10px 35px",
              width: "100%",
              borderRadius: "6px",
              // border: "1px solid #ccc",
              background: "#f1f1f1"
            }}
          />
        </div>
      </form>
    </div>
  );
};

export default UsersView;
