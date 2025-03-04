import axios from "axios";
import React, { useEffect, useState } from "react";
import { FaRegCheckCircle, FaTimesCircle, FaUserEdit } from "react-icons/fa";
import { FaMoneyBill1Wave } from "react-icons/fa6";
import { FcCustomerSupport } from "react-icons/fc";
import { ImDatabase } from "react-icons/im";
import { MdDateRange, MdDriveFileRenameOutline, MdEmail, MdOutlineDateRange } from "react-icons/md";
import { SiStatuspage } from "react-icons/si";
import { TbStatusChange } from "react-icons/tb";
import { useParams } from "react-router-dom";

const InvoiceEdit = () => {
  const { id } = useParams();
  const [formData, setFormData] = useState({
    invoice_number: "",
    date_issued: "",
    due_date: "",
    amount:"",
    status:"",
    customer_id:"",

  });
  const [originalData, setOriginalData] = useState({});
  const [showPopup, setShowPopup] = useState(false);
  const [popupMessage, setPopupMessage] = useState("");

  const getUserDetails = async () => {
    try {
      const response = await axios.get(
        `http://localhost:3008/account/API/V1/common?table=invoice&id=${id}`
      );

      if (response.data && response.data.data) {
        setFormData({
          invoice_number: response.data.data.invoice_number || "",
          date_issued: response.data.data.date_issued || "",
          due_date: response.data.data.due_date || "",
          amount: response.data.data.amount || "",
          status: response.data.data.status || "",
          customer_id: response.data.data.customer_id || "",
        });
        setOriginalData({
            invoice_number: response.data.data.invoice_number || "",
            date_issued: response.data.data.date_issued || "",
            due_date: response.data.data.due_date || "",
            amount: response.data.data.amount || "",
            status: response.data.data.status || "",
            customer_id: response.data.data.customer_id || "",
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
        `http://localhost:3008/account/API/V1/common?table=invoice&id=${id}`,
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
        <label className="input-lable">Invoice_Number</label>
        <div className="input-groups">
          <MdDriveFileRenameOutline className="input-icon" />
          <input
            type="text"
            name="invoice_number"
            value={formData.invoice_number}
            onChange={handleChange}
            required
          />
        </div>
        <label className="input-lable">Date_Issued</label>
        <div className="input-groups">
          <MdOutlineDateRange className="input-icon" />
          <input
            type="date"
            name="date_issued"
            value={formData.date_issued}
            onChange={handleChange}
            required
          />
        </div>
        <label className="input-lable">Due_Date</label>
        <div className="input-groups">
          <MdDateRange className="input-icon" />
          <input
            type="date"
            name="due_date"
            value={formData.due_date}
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
        <label className="input-lable">Status</label>
        <div className="input-groups">
          <TbStatusChange className="input-icon" />
          <input
            type="text"
            name="status"
            value={formData.status}
            onChange={handleChange}
            required
          />
        </div>
        <label className="input-lable">Customer_Id</label>
        <div className="input-groups">
          <FcCustomerSupport className="input-icon" />
          <input
            type="text"
            name="customer_id"
            value={formData.customer_id}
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

export default InvoiceEdit;
