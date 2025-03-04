import axios from "axios";
import React, { useState } from "react";
import { FaRegCheckCircle, FaSortAmountDown, FaUser } from "react-icons/fa";
import { MdEmail, MdOutlineDateRange, MdPayment } from "react-icons/md";
import { PiInvoiceBold } from "react-icons/pi";
import { TbPasswordUser } from "react-icons/tb";

const CreatePayment = () => {
  const InisitalState = {
    payment_date: "",
    payment_amount: "",
    payment_method: "",
    invoice_id: "",
    createdAt:"",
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
        "http://localhost:3008/account/API/V1/common?table=payment",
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
        Add New Payment <FaUser className="input-icon" />
      </h2>
      <form className="Main-form" onSubmit={handelSubmit}>
      <label className="input-lable">Payment_Date</label>
        <div className="input-groups">
          <MdOutlineDateRange className="input-icon" />
          <input
            type="date"
            name="payment_date"
            value={data.payment_date}
            placeholder="Enter your payment_date ..."
            onChange={handelChange}
            required
          />
        </div>
        <label className="input-lable">Payment_Amount</label>
        <div className="input-groups">
          <FaSortAmountDown className="input-icon" />
          <input
            type="text"
            name="payment_amount"
            value={data.payment_amount}
            placeholder="Enter your payment_amount ..."
            onChange={handelChange}
            required
          />
        </div>
        <label className="input-lable">Payment_Method</label>
        <div className="input-groups">
          <MdPayment className="input-icon" />
          <input
            type="text"
            name="payment_method"
            value={data.payment_method}
            placeholder="Enter your payment_method ..."
            onChange={handelChange}
            required
          />
        </div>
        <label className="input-lable">Invoice_Id</label>
        <div className="input-groups">
          <PiInvoiceBold className="input-icon" />
          <input
            type="text"
            name="invoice_id"
            value={data.invoice_id}
            placeholder="Enter your invoice_id ..."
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
            <p>User Payment created is successful.</p>
            <button onClick={() => setShowPopup(false)}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default CreatePayment;
