import axios from "axios";
import React, { useEffect, useState } from "react";
import { BiCategory } from "react-icons/bi";
import { FaRegCheckCircle, FaTimesCircle, FaUserEdit } from "react-icons/fa";
import { FaMoneyBill1Wave } from "react-icons/fa6";
import { MdDriveFileRenameOutline, MdEmail, MdOutlineDateRange } from "react-icons/md";
import { TbFileDescription } from "react-icons/tb";
import { useParams } from "react-router-dom";

const DirectEdit = () => {
  const { id } = useParams();
  const [formData, setFormData] = useState({
    amount: "",
    transaction_date: "",
    description: "",
    category: "",
  });
  const [originalData, setOriginalData] = useState({});
  const [showPopup, setShowPopup] = useState(false);
  const [popupMessage, setPopupMessage] = useState("");

  const getUserDetails = async () => {
    try {
      const response = await axios.get(
        `http://localhost:3008/account/API/V1/common?table=direct&id=${id}`
      );

      if (response.data && response.data.data) {
        setFormData({
          amount: response.data.data.amount || "",
          transaction_date: response.data.data.transaction_date || "",
          description: response.data.data.description || "",
          category: response.data.data.category || "",
        });
        setOriginalData({
            amount: response.data.data.amount || "",
            transaction_date: response.data.data.transaction_date || "",
            description: response.data.data.description || "",
            category: response.data.data.category || "",
        });
      }
    } catch (error) {
      console.error("Error fetching user data:", error);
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
      setPopupMessage(
        "No changes were made. Please update at least one field."
      );
      setShowPopup(true);
      return;
    }
    try {
      await axios.put(
        `http://localhost:3008/account/API/V1/common?table=direct&id=${id}`,
        formData
      );
      getUserDetails();
      setPopupMessage("User updation is successful.");
      setShowPopup(true);
    } catch (error) {
      console.error("Error updating user:", error);
    }
  };

  useEffect(() => {
    if (id) {
      getUserDetails();
    }
  }, [id]);

  return (
    <div className="View-container-create">
      <h2 className="Main-title">
        Edit Page
        <FaUserEdit className="input-icon-edit " />
      </h2>
      <form className="Main-form" onSubmit={handleSubmit}>
        <label className="input-lable">Amount</label>
        <div className="input-groups">
        <FaMoneyBill1Wave className="input-icon" />
          <input
            type="text"
            name="amount"
            value={formData.amount}
            onChange={handleChange}
            required
          />
        </div>
        <label className="input-lable">Transaction_Date</label>
        <div className="input-groups">
        <MdOutlineDateRange className="input-icon" />
          <input
            type="date"
            name="transaction_date"
            value={formData.transaction_date}
            onChange={handleChange}
            required
          />
        </div>
        <label className="input-lable">Description</label>
        <div className="input-groups">
          <TbFileDescription className="input-icon" />
          <input
            type="text"
            name="description"
            value={formData.description}
            onChange={handleChange}
            required
          />
        </div>
        <label className="input-lable">Category</label>
        <div className="input-groups">
        <BiCategory className="input-icon" />
          <input
            type="text"
            name="category"
            value={formData.category}
            onChange={handleChange}
            required
          />
        </div>
        <button type="submit" className="Submit-btn">
          Update
        </button>
      </form>
      {showPopup && (
        <div className="popup-overlay">
          <div className="popup-content">
            {popupMessage.includes("successful") ? (
              <FaRegCheckCircle className="popup-icon success-icon" />
            ) : (
              <FaTimesCircle className="popup-icon error-icon" />
            )}
            <h3>
              {popupMessage.includes("successful") ? "Success" : "Notice"}
            </h3>
            <p>{popupMessage}</p>
            <button onClick={() => setShowPopup(false)}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default DirectEdit;
