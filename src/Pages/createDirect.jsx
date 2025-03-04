import axios from "axios";
import React, { useEffect, useState } from "react";
import { BiCategory } from "react-icons/bi";
import { FaRegCheckCircle, FaUser } from "react-icons/fa";
import { FaMoneyBill1Wave } from "react-icons/fa6";

import {  MdOutlineDateRange, MdOutlineProductionQuantityLimits } from "react-icons/md";
import { TbFileDescription, } from "react-icons/tb";

const CreateDirect = () => {
  const InisitalState = {
    amount: "",
    transaction_date: "",
    description: "",
    category: "",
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
        "http://localhost:3008/account/API/V1/common?table=Direct ",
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
        Add New Product <MdOutlineProductionQuantityLimits className="input-icon" />
      </h2>
      <form className="Main-form" onSubmit={handelSubmit}>
        <label className="input-lable">Amount</label>
        <div className="input-groups">
        <FaMoneyBill1Wave className="input-icon" />
          <input
            type="text"
            name="amount"
            value={data.amount}
            placeholder="Enter your amount ..."
            onChange={handelChange}
            required
          />
        </div>
        <label className="input-lable">Transaction_Date</label>
        <div className="input-groups">
          <MdOutlineDateRange className="input-icon" />
          <input
            type="date"
            name="transaction_date"
            value={data.transaction_date}
            placeholder="Enter your transaction_date ..."
            onChange={handelChange}
            required
          />
        </div>
        <label className="input-lable">Description</label>
        <div className="input-groups">
          <TbFileDescription className="input-icon" />
          <input
            type="text"
            name="description"
            value={data.description}
            placeholder="Enter your description ..."
            onChange={handelChange}
            required
          />
        </div>
        <label className="input-lable">Category</label>
        <div className="input-groups">
        <BiCategory className="input-icon" />
          <input
            type="text"
            name="category"
            value={data.category}
            placeholder="Enter your category ..."
            onChange={handelChange}
            required
          />
        </div>
        <button className="create-submit-btn">Submit</button>
      </form>
      {showPopup && (
        <div className="popup-overlay">
          <div className="popup-content">
            <FaRegCheckCircle className="popup-icon" />
            <h3>Success</h3>
            <p>User registration is successful.</p>
            <button onClick={() => setShowPopup(false)}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default CreateDirect;
