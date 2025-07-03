import axios from "axios";
import { NotebookTabs } from "lucide-react";
import React, { useState } from "react";
import {
  FaAddressBook,
  FaRegCheckCircle,
  FaSortAmountDown,
} from "react-icons/fa";
import { FcCustomerSupport } from "react-icons/fc";
import { GoNumber } from "react-icons/go";
import { GrStatusCritical } from "react-icons/gr";
import {
  MdDateRange,
  MdDriveFileRenameOutline,
  MdEmail,
} from "react-icons/md";

const CreateClient = () => {
  const initialState = {
    name: "",
    email: "",
    phone: "",
    address: "",
    loan_amount: "",
    loan_status: "",
    last_payment_date: "",
    notes: "",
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
      const response = await axios.post(
        "http://localhost:3008/account/API/V1/common?table=client",
        data
      );
      if (response.status === 201) {
        setShowPopup(true);
        setTimeout(() => {
          setShowPopup(false);
          setData(initialState);  // reset form
          window.history.back(); // go back or close modal logic here
        }, 2500);
      }
    } catch (error) {
      console.log(error.message);
    }
  };

  const iconStyle = {
    position: "absolute",
    top: "50%",
    left: "12px",
    transform: "translateY(-50%)",
    color: "#777",
    fontSize: "18px",
    pointerEvents: "none",
  };


  const inputStyle = {
    padding: "14px 14px 14px 40px",
    width: "100%",
    borderRadius: "8px",
    border: "1px solid #ccc",
    fontSize: "15px",
    minHeight: "50px",
    boxSizing: "border-box",
  };


  return (
    <div className="popup-overlay-create">
      <div
        className="popup-content-create"
        style={{
          width: "90vw",
          maxWidth: "1000px",
          background: "#fff",
          padding: "30px",
          borderRadius: "10px",
          position: "relative",
          boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
          overflowX: "auto",
        }}
      >
        <button
          onClick={() => window.history.back()} // Optional close logic
          className="popup-close-create"
          style={{
            position: "absolute",
            top: "10px",
            right: "10px",
            fontSize: "24px",
            background: "transparent",
            border: "none",
            color: "red",
          }}
        >
          ✖
        </button>

        <h3 style={{ textAlign: "center", marginBottom: "20px" }}>
          Add New Client <FcCustomerSupport />
        </h3>

        <form onSubmit={handleSubmit}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(4, 1fr)",
              gap: "20px",
              marginBottom: "20px",
            }}
          >
            {Object.entries(data).map(([key, value]) => (
              <div key={key}>
                <label>{key.replaceAll("_", " ").toUpperCase()}</label>
                <input
                  type={key === "last_payment_date" ? "date" : "text"}
                  name={key}
                  value={value}
                  placeholder={`Enter ${key.replaceAll("_", " ")}`}
                  onChange={handleChange}
                  style={{
                    padding: "10px",
                    width: "100%",
                    borderRadius: "6px",
                    border: "1px solid #ccc",
                    marginTop: "5px",
                  }}
                  required={key !== "notes"} // only notes optional
                />
              </div>
            ))}
          </div>

          <button
            type="submit"
            style={{
              width: "100%",
              padding: "10px",
              backgroundColor: "#007bff",
              color: "#fff",
              border: "none",
              borderRadius: "6px",
            }}
          >
            Submit
          </button>
        </form>
      </div>

      {showPopup && (
        <div className="popup-overlay-create">
          <div
            className="popup-content-create"
            style={{
              textAlign: "center",
              padding: "30px",
              background: "#fff",
              borderRadius: "8px",
              maxWidth: "400px",
              margin: "auto",
            }}
          >
            <FaRegCheckCircle style={{ color: "green", fontSize: "40px" }} />
            <h3>Success</h3>
            <p>Client Created successfully.</p>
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

export default CreateClient;
