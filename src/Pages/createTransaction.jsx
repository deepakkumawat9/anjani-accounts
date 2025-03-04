import axios from "axios";
import React, { useEffect, useState } from "react";
import { BsType } from "react-icons/bs";
import { FaRegCheckCircle, FaSortAmountDown, FaUser } from "react-icons/fa";
import { MdDriveFileRenameOutline, MdEmail, MdOutlineDateRange } from "react-icons/md";
import { PiMoney } from "react-icons/pi";
import { RiAccountBox2Fill } from "react-icons/ri";
import { SiTypeform } from "react-icons/si";
import { TbPasswordUser, TbTransactionBitcoin } from "react-icons/tb";

const CreateTransaction = () => {
  const InisitalState = {
    date: "",
    amount: "",
    type: "",
    transaction_type: "",
    account_id: "",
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
        "http://localhost:3008/account/API/V1/common?table=transaction",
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
        Add New Transaction <FaUser className="input-icon" />
      </h2>
      <form className="Main-form" onSubmit={handelSubmit}>
      <label className="input-lable">Date</label>
        <div className="input-groups">
          <MdOutlineDateRange className="input-icon" />
          <input
            type="date"
            name="date"
            value={data.date}
            placeholder="Enter your date ..."
            onChange={handelChange}
            required
          />
        </div>
        <label className="input-lable">Amount</label>
        <div className="input-groups">
          <PiMoney className="input-icon" />
          <input
            type="text"
            name="amount"
            value={data.amount}
            placeholder="Enter your amount ..."
            onChange={handelChange}
            required
          />
        </div>
        <label className="input-lable">Type</label>
        <div className="input-groups">
          <SiTypeform className="input-icon" />
          <input
            type="text"
            name="type"
            value={data.type}
            placeholder="Enter your type ..."
            onChange={handelChange}
            required
          />
        </div>
        <label className="input-lable">Transaction_Type</label>
        <div className="input-groups">
          <TbTransactionBitcoin className="input-icon" />
          <input
            type="text"
            name="transaction_type"
            value={data.transaction_type}
            placeholder="Enter your transaction_type ..."
            onChange={handelChange}
            required
          />
        </div>
        <label className="input-lable">Account_ID</label>
        <div className="input-groups">
          <RiAccountBox2Fill className="input-icon" />
          <input
            type="text"
            name="account_id"
            value={data.account_id}
            placeholder="Enter your account_id ..."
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
            <p>User Transcation is successful.</p>
            <button onClick={() => setShowPopup(false)}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default CreateTransaction;
