import axios from "axios";
import { NotebookTabs } from "lucide-react";
import React, { useEffect, useState } from "react";
import { FaAddressBook, FaRegCheckCircle, FaSortAmountDown, FaUser } from "react-icons/fa";
import { FcCustomerSupport } from "react-icons/fc";
import { GoNumber } from "react-icons/go";
import { GrStatusCritical } from "react-icons/gr";

import { MdDateRange, MdDescription, MdDriveFileRenameOutline, MdEmail } from "react-icons/md";

const CreateClient = () => {
  const InisitalState = {
    name: "",
    email: "",
    phone: "",
    address: "",
    loan_amount: "",
    loan_status: "",
    last_payment_date: "",
    notes: "",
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
        "http://localhost:3008/account/API/V1/common?table=client ",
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
        Add New Client <FcCustomerSupport className="input-icon" />
      </h2>
      <form className="Main-form" onSubmit={handelSubmit}>
        <label className="input-lable">Name</label>
        <div className="input-groups">
          <MdDriveFileRenameOutline className="input-icon" />
          <input
            type="text"
            name="name"
            value={data.name}
            placeholder="Enter your name ..."
            onChange={handelChange}
            required
          />
        </div>
        <label className="input-lable">Email</label>
        <div className="input-groups">
          <MdEmail className="input-icon" />
          <input
            type="email"
            name="email"
            value={data.email}
            placeholder="Enter your email ..."
            onChange={handelChange}
            required
          />
        </div>
        <label className="input-lable">Phone</label>
        <div className="input-groups">
        <GoNumber className="input-icon" />
          <input
            type="number"
            name="phone"
            value={data.phone}
            placeholder="Enter your phone ..."
            onChange={handelChange}
            required
          />
        </div>
        <label className="input-lable">Address</label>
        <div className="input-groups">
        <FaAddressBook className="input-icon" />
          <input
            type="text"
            name="address"
            value={data.address}
            placeholder="Enter your address ..."
            onChange={handelChange}
            required
          />
        </div>
        <label className="input-lable">Loan_Amount</label>
        <div className="input-groups">
        <FaSortAmountDown className="input-icon" />
          <input
            type="text"
            name="loan_amount"
            value={data.loan_amount}
            placeholder="Enter your loan_amount ..."
            onChange={handelChange}
            required
          />
        </div>
        <label className="input-lable">Loan_Status</label>
        <div className="input-groups">
        <GrStatusCritical className="input-icon" />
          <input
            type="text"
            name="loan_status"
            value={data.loan_status}
            placeholder="Enter your loan_status ..."
            onChange={handelChange}
            required
          />
        </div>
        <label className="input-lable">Last_Payment_Date</label>
        <div className="input-groups">
        <MdDateRange className="input-icon" />
          <input
            type="date"
            name="last_payment_date"
            value={data.last_payment_date}
            placeholder="Enter your last_payment_date ..."
            onChange={handelChange}
            required
          />
        </div>
        <label className="input-lable">Notes</label>
        <div className="input-groups">
        <NotebookTabs className="input-icon" />
          <input
            type="text"
            name="notes"
            value={data.notes}
            placeholder="Enter your notes ..."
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
            <p>Client Created is successful.</p>
            <button onClick={() => setShowPopup(false)}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default CreateClient;
