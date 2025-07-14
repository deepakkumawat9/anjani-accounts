import axios from "axios";
import React, { useEffect, useState } from "react";
import { FaStreetView } from "react-icons/fa";
import { IoIosCloseCircleOutline } from "react-icons/io";
import { MdDriveFileRenameOutline, MdEmail, MdOutlineDateRange } from "react-icons/md";
import { Link, useParams } from "react-router-dom";

const TransactionView = () => {
  const { id } = useParams();
  const [formData, setFormData] = useState();
  console.log(formData, "formData");

  const getById = async (id) => {
    try {
      const response = await axios.get(
        `http://localhost:3008/account/API/V1/common?table=transaction&id=${id}`
      );
      console.log(response.data, "Fetched User by ID");
      setFormData(response.data);
    } catch (error) {
      console.log(error.message);
    }
  };

  useEffect(() => {
    if (id) {
      getById(id);
    }
  }, [id]);

  return (
    <div className="View-container-create">
      <div className="View-cancle-btn ">
        <Link to="/transaction" className="cancle-btn"><IoIosCloseCircleOutline /></Link>
      </div>
      <h2 className="Main-title">
        View Page <FaStreetView className="input-icon" />
      </h2>
      <form className="Main-form">
        <label className="input-lable">Date</label>
        <div className="input-groups">
          <MdOutlineDateRange className="input-icon" />
          <input
            type="date"
            name="date"
            value={formData?.data.date}
            disabled
          />
        </div>
        <label className="input-lable">Amount</label>
        <div className="input-groups">
          <MdEmail className="input-icon" />
          <input
            type="text"
            name="amount"
            value={formData?.data.amount}
            disabled
          />
        </div>
        <label className="input-lable">Type</label>
        <div className="input-groups">
          <MdEmail className="input-icon" />
          <input
            type="text"
            name="type"
            value={formData?.data.type}
            disabled
          />
        </div>
        <label className="input-lable">Transaction_Type</label>
        <div className="input-groups">
          <MdEmail className="input-icon" />
          <input
            type="text"
            name="transaction_type"
            value={formData?.data.transaction_type}
            disabled
          />
        </div>
        <label className="input-lable">Account_Id</label>
        <div className="input-groups">
          <MdEmail className="input-icon" />
          <input
            type="text"
            name="account_id"
            value={formData?.data.account_id}
            disabled
          />
        </div>
      </form>
    </div>
  );
};

export default TransactionView;
