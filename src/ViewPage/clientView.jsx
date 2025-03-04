import axios from "axios";
import React, { useEffect, useState } from "react";
import { FaBalanceScale, FaStreetView } from "react-icons/fa";
import { FiType } from "react-icons/fi";
import { IoIosCloseCircleOutline } from "react-icons/io";
import { MdDriveFileRenameOutline, MdEmail } from "react-icons/md";
import { Link, useParams } from "react-router-dom";

const ClientView = () => {
  const { id } = useParams();
  const [formData, setFormData] = useState();
  console.log(formData, "formData");

  const getById = async (id) => {
    try {
      const response = await axios.get(
        `http://localhost:3008/account/API/V1/common?table=client&id=${id}`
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
        <Link to="/client" className="cancle-btn">
          <IoIosCloseCircleOutline />
        </Link>
      </div>
      <h2 className="Main-title">
        View Page <FaStreetView className="input-icon" />
      </h2>
      <form className="Main-form">
        <label className="input-lable">Name</label>
        <div className="input-groups">
          <MdDriveFileRenameOutline className="input-icon" />
          <input type="text" name="name" value={formData?.data.name} disabled />
        </div>
        <label className="input-lable">Email</label>
        <div className="input-groups">
          <FiType className="input-icon" />
          <input type="email" name="email" value={formData?.data.email} disabled />
        </div>
        <label className="input-lable">Phone</label>
        <div className="input-groups">
          <FaBalanceScale className="input-icon" />
          <input
            type="number"
            name="phone"
            value={formData?.data.phone}
            disabled
          />
        </div>
        <label className="input-lable">Address</label>
        <div className="input-groups">
          <FaBalanceScale className="input-icon" />
          <input
            type="text"
            name="address"
            value={formData?.data.address}
            disabled
          />
        </div>
        <label className="input-lable">Loan_Amount</label>
        <div className="input-groups">
          <FaBalanceScale className="input-icon" />
          <input
            type="text"
            name="loan_amount"
            value={formData?.data.loan_amount}
            disabled
          />
        </div>
        <label className="input-lable">Loan_Status</label>
        <div className="input-groups">
          <FaBalanceScale className="input-icon" />
          <input
            type="text"
            name="loan_status"
            value={formData?.data.loan_status}
            disabled
          />
        </div>
        <label className="input-lable">Last_Payment_Date</label>
        <div className="input-groups">
          <FaBalanceScale className="input-icon" />
          <input
            type="date"
            name="last_payment_date"
            value={formData?.data.last_payment_date}
            disabled
          />
        </div>
        <label className="input-lable">notes</label>
        <div className="input-groups">
          <FaBalanceScale className="input-icon" />
          <input
            type="text"
            name="notes"
            value={formData?.data.notes}
            disabled
          />
        </div>
      </form>
    </div>
  );
};

export default ClientView;
