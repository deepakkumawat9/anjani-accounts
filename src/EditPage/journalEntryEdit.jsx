import axios from "axios";
import React, { useEffect, useState } from "react";
import { FaRegCheckCircle, FaTimesCircle, FaUserEdit } from "react-icons/fa";
import { FaMoneyBill1Wave } from "react-icons/fa6";
import { MdDateRange, MdDescription, MdDriveFileRenameOutline, MdEmail } from "react-icons/md";
import { useParams } from "react-router-dom";

const JournalEntryEdit = () => {
  const { id } = useParams();
  const [formData, setFormData] = useState({
    entry_date: "",
    description: "",
    debit_account_id: "",
    credit_account_id: "",
    amount: "",
  });
  const [originalData, setOriginalData] = useState({});
  const [showPopup, setShowPopup] = useState(false);
  const [popupMessage, setPopupMessage] = useState("");

  const getUserDetails = async () => {
    try {
      const response = await axios.get(
        `http://localhost:3008/account/API/V1/common?table=journalEntry&id=${id}`
      );

      if (response.data && response.data.data) {
        setFormData({
          entry_date: response.data.data.entry_date || "",
          description: response.data.data.description || "",
          debit_account_id: response.data.data.debit_account_id || "",
          credit_account_id: response.data.data.credit_account_id || "",
          amount: response.data.data.amount || "",
        });
        setOriginalData({
            entry_date: response.data.data.entry_date || "",
            description: response.data.data.description || "",
            debit_account_id: response.data.data.debit_account_id || "",
            credit_account_id: response.data.data.credit_account_id || "",
            amount: response.data.data.amount || "",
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
        `http://localhost:3008/account/API/V1/common?table=journalEntry&id=${id}`,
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
        <label className="input-lable">Entry_Date</label>
        <div className="input-groups">
          <MdDateRange className="input-icon" />
          <input
            type="date"
            name="entry_date"
            value={formData.entry_date}
            onChange={handleChange}
            required
          />
        </div>
        <label className="input-lable">Description</label>
        <div className="input-groups">
          <MdDescription className="input-icon" />
          <input
            type="text"
            name="description"
            value={formData.description}
            onChange={handleChange}
            required
          />
        </div>
        <label className="input-lable">Debit_Account_Id</label>
        <div className="input-groups">
          <MdDriveFileRenameOutline className="input-icon" />
          <input
            type="text"
            name="debit_account_id"
            value={formData.debit_account_id}
            onChange={handleChange}
            required
          />
        </div>
        <label className="input-lable">Credit_Account_Id</label>
        <div className="input-groups">
          <MdEmail className="input-icon" />
          <input
            type="text"
            name="credit_account_id"
            value={formData.credit_account_id}
            onChange={handleChange}
            required
          />
        </div>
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

export default JournalEntryEdit;
