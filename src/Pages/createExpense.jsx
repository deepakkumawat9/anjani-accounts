import axios from "axios";
import React, { useEffect, useState } from "react";
import { BiCategory } from "react-icons/bi";
import { FaRegCheckCircle, FaUser } from "react-icons/fa";
import { FaMoneyBill1Wave } from "react-icons/fa6";
import { GiExpense } from "react-icons/gi";

import { MdDescription, MdDriveFileRenameOutline, MdEmail, MdOutlineDateRange } from "react-icons/md";
import { SiDatefns } from "react-icons/si";
import { TbPasswordUser } from "react-icons/tb";

const CreateExpense = ({ onUserCreated }) => {
  const InisitalState = {
    description: "",
    amount: "",
    date_incurred: "",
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
        "http://localhost:3008/account/API/V1/common?table=Expense",
        data
      );
      if (response.status === 201) {
        setShowPopup(true);
        setTimeout(() => {
          setShowPopup(false);
          if (onUserCreated) onUserCreated();
        }, 1000);
      }
    } catch (error) {
      console.log(error.message);
    }
  };


  return (
    <div className="sale-container-create">
      <h2 className="Main-title">
        Add New Expense <GiExpense className="input-icon" />
      </h2>
      <form className="Main-form" onSubmit={handelSubmit}>
        <label className="input-lable">Description</label>
        <div className="input-groups">
          <MdDescription className="input-icon" />
          <input
            type="text"
            name="description"
            value={data.description}
            placeholder="Enter your description ..."
            onChange={handelChange}
            required
          />
        </div>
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
        <label className="input-lable">Date_Incurred</label>
        <div className="input-groups">
          <MdOutlineDateRange className="input-icon" />
          <input
            type="date"
            name="date_incurred"
            value={data.date_incurred}
            placeholder="Enter your date_incurred ..."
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
        <label className="input-lable">SaleDate</label>
        <div className="input-groups">
          <SiDatefns className="input-icon" />
          <input
            type="date"
            name="saleDate"
            value={data.saleDate}
            placeholder="Enter your saleDate ..."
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

export default CreateExpense;
