import axios from "axios";
import React, { useEffect, useState } from "react";
import { FaStreetView } from "react-icons/fa";
import { IoIosCloseCircleOutline } from "react-icons/io";
import { MdDriveFileRenameOutline, MdEmail, MdOutlineDateRange } from "react-icons/md";
import { Link, useParams } from "react-router-dom";

const InvioceView = () => {
  const { id } = useParams();
  const [formData, setFormData] = useState();
  console.log(formData, "formData");

  const getById = async (id) => {
    try {
      const response = await axios.get(
        `http://localhost:3008/account/API/V1/common?table=invoice&id=${id}`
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
        <Link to="/invoices" className="cancle-btn"><IoIosCloseCircleOutline /></Link>
      </div>
      <h2 className="Main-title">
        View Page <FaStreetView className="input-icon" />
      </h2>
      <form className="Main-form">
        <label className="input-lable">Invoice_Number</label>
        <div className="input-groups">
          <MdDriveFileRenameOutline className="input-icon" />
          <input
            type="text"
            name="invioce_number"
            value={formData?.data.invioce_number}
            disabled
          />
        </div>
        <label className="input-lable">Date_Issued</label>
        <div className="input-groups">
          <MdOutlineDateRange className="input-icon" />
          <input
            type="date"
            name="date_issued"
            value={formData?.data.date_issued}
            disabled
          />
        </div>
        <label className="input-lable">Due_Date</label>
        <div className="input-groups">
          <MdEmail className="input-icon" />
          <input
            type="date"
            name="due_date"
            value={formData?.data.due_date}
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
        <label className="input-lable">Status</label>
        <div className="input-groups">
          <MdEmail className="input-icon" />
          <input
            type="text"
            name="status"
            value={formData?.data.status}
            disabled
          />
        </div>
        <label className="input-lable">Customer_Id</label>
        <div className="input-groups">
          <MdEmail className="input-icon" />
          <input
            type="text"
            name="customer_id"
            value={formData?.data.customer_id}
            disabled
          />
        </div>
      </form>
    </div>
  );
};

export default InvioceView;
