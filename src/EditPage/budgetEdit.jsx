import axios from "axios";
import React, { useEffect, useState } from "react";
import {
  FaBalanceScale,
  FaRegCheckCircle,
  FaTimesCircle,
  FaUserEdit,
} from "react-icons/fa";
import { FiType } from "react-icons/fi";
import { MdDriveFileRenameOutline, MdEmail } from "react-icons/md";
import { useParams } from "react-router-dom";

const BudgetEdit = () => {
  const { id } = useParams();
  const [formData, setFormData] = useState({
    category: "",
    amount: "",
    year: "",
  });
  const [originalData, setOriginalData] = useState({});
  const [showPopup, setShowPopup] = useState(false);
  const [popupMessage, setPopupMessage] = useState("");

  const getUserDetails = async () => {
    try {
      const response = await axios.get(
        `http://localhost:3008/account/API/V1/common?table=budget&id=${id}`
      );

      if (response.data && response.data.data) {
        setFormData({
          category: response.data.data.category || "",
          amount: response.data.data.amount || "",
          year: response.data.data.year || "",
        });
        setOriginalData({
            category: response.data.data.category || "",
            amount: response.data.data.amount || "",
            year: response.data.data.year || "",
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
        `http://localhost:3008/account/API/V1/common?table=budget&id=${id}`,
        formData
      );

      setPopupMessage("User updation is successful.");
      setShowPopup(true);

      setTimeout(() => {
        getUserDetails();
      }, 500);

      setTimeout(() => {
        setShowPopup(false);
      }, 3000);
    } catch (error) {
      console.error("Error updating user:", error);
      setPopupMessage("Error updating user. Please try again.");
      setShowPopup(true);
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
        <label className="input-lable">Category</label>
        <div className="input-groups">
          <MdDriveFileRenameOutline className="input-icon" />
          <input
            type="text"
            name="category"
            value={formData.category}
            onChange={handleChange}
            required
          />
        </div>
        <label className="input-lable">Amount</label>
        <div className="input-groups">
          <FiType className="input-icon" />
          <input
            type="text"
            name="amount"
            value={formData.amount}
            onChange={handleChange}
            required
          />
        </div>
        <label className="input-lable">Year</label>
        <div className="input-groups">
          <FaBalanceScale className="input-icon" />
          <input
            type="text"
            name="year"
            value={formData.year}
            onChange={handleChange}
            required
          />
        </div>
        <button type="submit" className="Submit-btn">
          Update
        </button>
      </form>
      {showPopup && (
        <div className="popup-overlay-create">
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

export default BudgetEdit;
