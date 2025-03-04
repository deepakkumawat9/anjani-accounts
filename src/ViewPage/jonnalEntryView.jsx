import axios from "axios";
import React, { useEffect, useState } from "react";
import { FaStreetView } from "react-icons/fa";
import { IoIosCloseCircleOutline } from "react-icons/io";
import { MdDriveFileRenameOutline, MdEmail, MdOutlineDateRange } from "react-icons/md";
import { Link, useParams } from "react-router-dom";

const JounalEntryView = () => {
  const { id } = useParams();
  const [formData, setFormData] = useState();
  console.log(formData, "formData");

  const getById = async (id) => {
    try {
      const response = await axios.get(
        `http://localhost:3008/account/API/V1/common?table=journalEntry&id=${id}`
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
        <Link to="/journalEntry" className="cancle-btn"><IoIosCloseCircleOutline /></Link>
      </div>
      <h2 className="Main-title">
        View Page <FaStreetView className="input-icon" />
      </h2>
      <form className="Main-form">
        <label className="input-lable">Entry_Date</label>
        <div className="input-groups">
          <MdOutlineDateRange className="input-icon" />
          <input
            type="date"
            name="entry_date"
            value={formData?.data.entry_date}
            disabled
          />
        </div>
        <label className="input-lable">Description</label>
        <div className="input-groups">
          <MdEmail className="input-icon" />
          <input
            type="text"
            name="description"
            value={formData?.data.description}
            disabled
          />
        </div>
        <label className="input-lable">Debit_Account_Id</label>
        <div className="input-groups">
          <MdEmail className="input-icon" />
          <input
            type="text"
            name="debit_account_id"
            value={formData?.data.debit_account_id}
            disabled
          />
        </div>
        <label className="input-lable">Credit_Account_Id</label>
        <div className="input-groups">
          <MdEmail className="input-icon" />
          <input
            type="text"
            name="credit_account_id"
            value={formData?.data.credit_account_id}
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
      </form>
    </div>
  );
};

export default JounalEntryView;
