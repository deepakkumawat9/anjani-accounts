import axios from "axios";
import React, { useEffect, useState } from "react";
import { FaRegCheckCircle, FaSortAmountDown, FaUser } from "react-icons/fa";
import { FcCustomerSupport } from "react-icons/fc";
import { GrStatusCritical } from "react-icons/gr";
import { MdDriveFileRenameOutline, MdEmail, MdOutlineDateRange } from "react-icons/md";
import { PiInvoiceBold } from "react-icons/pi";
import { TbPasswordUser } from "react-icons/tb";

const CreateInvoice = () => {
  const InisitalState = {
    invoice_number: "",
    date_issued: "",
    due_date: "",
    amount:"",
    status:"",
    createdAt:"",
    customer_id:"",
    updatedAt:""
  };
  const [data, setData] = useState(InisitalState);
  console.log(data, "data");
  const [showPopup, setShowPopup] = useState(false);

  const handelChange = (event) => {
    const { name, value } = event.target;
    setData({
      ...data,
      [name]: value,
    });
  };

  const handelSubmit = async (event) => {
    event.preventDefault();
    try {
      const response = await axios.post(
        "http://localhost:3008/account/API/V1/common?table=invoice",
        data
      );
      console.log(response, "response");
      if (response.status === 201) {
        setShowPopup(true);
      }
    } catch (error) {
      console.log(error.message);
    }
  };


  return (
    <div className="sale-container-create">
      <h2 className="Main-title">
        Add New invoice <FaUser className="input-icon" />
      </h2>
      <form className="Main-form" onSubmit={handelSubmit}>
      <label className="input-lable">Invoice_Number</label>
        <div className="input-groups">
          <PiInvoiceBold className="input-icon" />
          <input
            type="text"
            name="invoice_number"
            value={data.invoice_number}
            placeholder="Enter your invoice_number ..."
            onChange={handelChange}
            required
          />
        </div>
        <label className="input-lable">Date_Issued</label>
        <div className="input-groups">
          <MdOutlineDateRange className="input-icon" />
          <input
            type="text"
            name="date_issued"
            value={data.date_issued}
            placeholder="Enter your date_issued ..."
            onChange={handelChange}
            required
          />
        </div>
        <label className="input-lable">Due_Date</label>
        <div className="input-groups">
          <MdOutlineDateRange className="input-icon" />
          <input
            type="text"
            name="due_date"
            value={data.due_date}
            placeholder="Enter your due_date ..."
            onChange={handelChange}
            required
          />
        </div>
        <label className="input-lable">Amount</label>
        <div className="input-groups">
          <FaSortAmountDown className="input-icon" />
          <input
            type="text"
            name="amount"
            value={data.amount}
            placeholder="Enter your amount ..."
            onChange={handelChange}
            required
          />
        </div>
        <label className="input-lable">Status</label>
        <div className="input-groups">
          <GrStatusCritical className="input-icon" />
          <input
            type="text"
            name="status"
            value={data.status}
            placeholder="Enter your status ..."
            onChange={handelChange}
            required
          />
        </div>
        <label className="input-lable">Customer_Id</label>
        <div className="input-groups">
          <FcCustomerSupport className="input-icon" />
          <input
            type="text"
            name="customer_id"
            value={data.customer_id}
            placeholder="Enter your customer_id ..."
            onChange={handelChange}
            required
          />
        </div>
        <button className="create-submit-btn">Submit</button>
      </form>
      {showPopup && (
        <div className="popup-overlay">
          <div className="popup-content">
            <FaRegCheckCircle className="popup-icon"/>
            <h3>Success</h3>
            <p>User Invoice created is successful.</p>
            <button onClick={() => setShowPopup(false)}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default CreateInvoice;
