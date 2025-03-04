import axios from "axios";
import React, { useEffect, useState } from "react";
import { FaBalanceScale, FaRegCheckCircle, FaTimesCircle, FaUserEdit } from "react-icons/fa";
import { FaMoneyBill1Wave } from "react-icons/fa6";
import { MdDriveFileRenameOutline, MdEmail } from "react-icons/md";
import { useParams } from "react-router-dom";

const LedgerEdit = () => {
  const { id } = useParams();
  const [formData, setFormData] = useState({
    amount: "",
    balance: "",
    account_id: "",
  });
  const [originalData, setOriginalData] = useState({});
  const [showPopup, setShowPopup] = useState(false);
  const [popupMessage, setPopupMessage] = useState("");

  const getUserDetails = async () => {
    try {
      const response = await axios.get(
        `http://localhost:3008/account/API/V1/common/details?table=ledger`
      );

      if (response.data && response.data.data) {
        setFormData({
          amount: response.data.data.amount || "",
          balance: response.data.data.balance || "",
          account_id: response.data.data.account_id || "",
        });
        setOriginalData({
          amount: response.data.data.amount || "",
          balance: response.data.data.balance || "",
          account_id: response.data.data.account_id || "",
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
        `http://localhost:3008/account/API/V1/common?table=ledger&id=${id}`,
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
        <label className="input-lable">Balance</label>
        <div className="input-groups">
          <FaBalanceScale className="input-icon" />
          <input
            type="text"
            name="balance"
            value={formData.balance}
            onChange={handleChange}
            required
          />
        </div>
        <label className="input-lable">Account_Id</label>
        <div className="input-groups">
          <MdDriveFileRenameOutline className="input-icon" />
          <input
            type="text"
            name="account_id"
            value={formData.account_id}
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

export default LedgerEdit;
