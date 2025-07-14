import axios from "axios";
import React, { useEffect, useState } from "react";
import { FaRegCheckCircle, FaTimesCircle, FaUserEdit } from "react-icons/fa";
import { MdDateRange, MdDriveFileRenameOutline, MdEmail } from "react-icons/md";
import { useParams } from "react-router-dom";

const PaymentEdit = () => {
  const { id } = useParams();
  const [formData, setFormData] = useState({
    payment_date: "",
    payment_amount: "",
    payment_method: "",
    invoice_id: "",
  });
  const [originalData, setOriginalData] = useState({});
  const [showPopup, setShowPopup] = useState(false);
  const [popupMessage, setPopupMessage] = useState("");

  const getUserDetails = async () => {
    try {
      const response = await axios.get(
        `http://localhost:3008/account/API/V1/common?table=payment&id=${id}`
      );

      if (response.data && response.data.data) {
        setFormData({
          payment_date: response.data.data.payment_date || "",
          payment_amount: response.data.data.payment_amount || "",
          payment_method: response.data.data.payment_method || "",
          invoice_id: response.data.data.invoice_id || "",
        });
        setOriginalData({
            payment_date: response.data.data.payment_date || "",
            payment_amount: response.data.data.payment_amount || "",
            payment_method: response.data.data.payment_method || "",
            invoice_id: response.data.data.invoice_id || "",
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
        `http://localhost:3008/account/API/V1/common?table=payment&id=${id}`,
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
        <label className="input-lable">Payment_Date</label>
        <div className="input-groups">
          <MdDateRange className="input-icon" />
          <input
            type="date"
            name="payment_date"
            value={formData.payment_date}
            onChange={handleChange}
            required
          />
        </div>
        <label className="input-lable">Payment_Method</label>
        <div className="input-groups">
          <MdEmail className="input-icon" />
          <input
            type="text"
            name="payment_method"
            value={formData.payment_method}
            onChange={handleChange}
            required
          />
        </div>
        <label className="input-lable">Invoice_Id</label>
        <div className="input-groups">
          <MdEmail className="input-icon" />
          <input
            type="text"
            name="invoice_id"
            value={formData.invoice_id}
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

export default PaymentEdit;
