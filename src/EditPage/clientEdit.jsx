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

const ClientEdit = () => {
  const { id } = useParams();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address:"",
    loan_amount:"",
    loan_status:"",
    last_payment_date:"",
    notes:"",
  });
  const [originalData, setOriginalData] = useState({});
  const [showPopup, setShowPopup] = useState(false);
  const [popupMessage, setPopupMessage] = useState("");

  const getUserDetails = async () => {
    try {
      const response = await axios.get(
        `http://localhost:3008/account/API/V1/common?table=client&id=${id}`
      );

      if (response.data && response.data.data) {
        setFormData({
          name: response.data.data.name || "",
          email: response.data.data.email || "",
          phone: response.data.data.phone || "",
          address: response.data.data.address || "",
          loan_amount: response.data.data.loan_amount || "",
          loan_status: response.data.data.loan_status || "",
          last_payment_date: response.data.data.last_payment_date || "",
          notes: response.data.data.notes || "",
        });
        setOriginalData({
            name: response.data.data.name || "",
            email: response.data.data.email || "",
            phone: response.data.data.phone || "",
            address: response.data.data.address || "",
            loan_amount: response.data.data.loan_amount || "",
            loan_status: response.data.data.loan_status || "",
            last_payment_date: response.data.data.last_payment_date || "",
            notes: response.data.data.notes || "",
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
        `http://localhost:3008/account/API/V1/common?table=client&id=${id}`,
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
        <label className="input-lable">Name</label>
        <div className="input-groups">
          <MdDriveFileRenameOutline className="input-icon" />
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>
        <label className="input-lable">Email</label>
        <div className="input-groups">
          <MdOutlineDateRange className="input-icon" />
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>
        <label className="input-lable">Phone</label>
        <div className="input-groups">
          <MdDateRange className="input-icon" />
          <input
            type="number"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            required
          />
        </div>
        <label className="input-lable">Address</label>
        <div className="input-groups">
          <FaMoneyBill1Wave className="input-icon" />
          <input
            type="text"
            name="address"
            value={formData.address}
            onChange={handleChange}
            required
          />
        </div>
        <label className="input-lable">Loan_Amount</label>
        <div className="input-groups">
          <TbStatusChange className="input-icon" />
          <input
            type="text"
            name="loan_amount"
            value={formData.loan_amount}
            onChange={handleChange}
            required
          />
        </div>
        <label className="input-lable">Loan_Status</label>
        <div className="input-groups">
          <FcCustomerSupport className="input-icon" />
          <input
            type="text"
            name="loan_status"
            value={formData.loan_status}
            onChange={handleChange}
            required
          />
        </div>
        <label className="input-lable">Last_Payment_Date</label>
        <div className="input-groups">
          <FcCustomerSupport className="input-icon" />
          <input
            type="date"
            name="last_payment_date"
            value={formData.last_payment_date}
            onChange={handleChange}
            required
          />
        </div>
        <label className="input-lable">Notes</label>
        <div className="input-groups">
          <FcCustomerSupport className="input-icon" />
          <input
            type="text"
            name="notes"
            value={formData.notes}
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

export default ClientEdit;
