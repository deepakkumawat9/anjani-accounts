import axios from "axios";
import { IdCard } from "lucide-react";
import React, {  useState } from "react";
import { FaRegCheckCircle, FaSortAmountDown, FaUser } from "react-icons/fa";
import {  MdAccountBox, MdDescription, MdEmail, MdOutlineDateRange } from "react-icons/md";
import { TbPasswordUser } from "react-icons/tb";

const CreateJournalEntry = () => {
  const InisitalState = {
    entry_date: "",
    description: "",
    debit_account_id: "",
    credit_account_id:"",
    amount:"",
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
        "http://localhost:3008/account/API/V1/common?table=journalEntry",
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
        Add New journal <FaUser className="input-icon" />
      </h2>
      <form className="Main-form" onSubmit={handelSubmit}>
      <label className="input-lable">Entry_Date</label>
        <div className="input-groups">
          <MdOutlineDateRange className="input-icon" />
          <input
            type="date"
            name="entry_date"
            value={data.entry_date}
            placeholder="Enter your entry_date ..."
            onChange={handelChange}
            required
          />
        </div>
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
        <label className="input-lable">Debit_Account_Id</label>
        <div className="input-groups">
          <IdCard className="input-icon" />
          <input
            type="text"
            name="debit_account_id"
            value={data.debit_account_id}
            placeholder="Enter your debit_account_id ..."
            onChange={handelChange}
            required
          />
        </div>
        <label className="input-lable">Credit_Account_Id</label>
        <div className="input-groups">
          <MdAccountBox className="input-icon" />
          <input
            type="text"
            name="credit_account_id"
            value={data.credit_account_id}
            placeholder="Enter your credit_account_id ..."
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
            placeholder="Enter your Amount ..."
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
            <p>User Journal Entry is successful.</p>
            <button onClick={() => setShowPopup(false)}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default CreateJournalEntry;
