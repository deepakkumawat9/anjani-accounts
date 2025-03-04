import axios from "axios";
import React, { useEffect, useState } from "react";
import { FaBalanceScale, FaRegCheckCircle, FaSortAmountDown, FaUser } from "react-icons/fa";
import { GiEntryDoor } from "react-icons/gi";

import { MdDriveFileRenameOutline, MdEmail, MdOutlineAccountCircle, MdOutlineProductionQuantityLimits } from "react-icons/md";
import { TbPasswordUser } from "react-icons/tb";

const CreateLedger = () => {
  const InisitalState = {
    account_id: "",
    entry_id: "",
    amount: "",
    balance: "",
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
        "http://localhost:3008/account/API/V1/common?table=ledger ",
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
        <label className="input-lable">Account_Id</label>
        <div className="input-groups">
          <MdOutlineAccountCircle className="input-icon" />
          <input
            type="text"
            name="account_id"
            value={data.account_id}
            placeholder="Enter your account_id ..."
            onChange={handelChange}
            required
          />
        </div>
        <label className="input-lable">Entry_Id</label>
        <div className="input-groups">
          <GiEntryDoor className="input-icon" />
          <input
            type="text"
            name="entry_id"
            value={data.entry_id}
            placeholder="Enter your entry_id ..."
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
        <label className="input-lable">Balance</label>
        <div className="input-groups">
          <FaBalanceScale className="input-icon" />
          <input
            type="text"
            name="balance"
            value={data.balance}
            placeholder="Enter your balance ..."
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
            <p>User Ledger is successful.</p>
            <button onClick={() => setShowPopup(false)}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default CreateLedger;
