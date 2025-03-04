import axios from "axios";
import React, { useEffect, useState } from "react";
import { FaStreetView } from "react-icons/fa";
import { FaMoneyBill1Wave } from "react-icons/fa6";
import { IoIosCloseCircleOutline } from "react-icons/io";
import { MdDriveFileRenameOutline, MdEmail, MdOutlineDateRange } from "react-icons/md";
import { Link, useParams } from "react-router-dom";

const IndirectView = () => {
  const { id } = useParams();
  const [formData, setFormData] = useState();
  console.log(formData, "formData");

  const getById = async (id) => {
    try {
      const response = await axios.get(
        `http://localhost:3008/account/API/V1/common?table=Indirect&id=${id}`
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
        <Link to="/indirect" className="cancle-btn">
          <IoIosCloseCircleOutline />
        </Link>
      </div>
      <h2 className="Main-title">
        View Page <FaStreetView className="input-icon" />
      </h2>
      <form className="Main-form">
        <label className="input-lable">Amount</label>
        <div className="input-groups">
          <FaMoneyBill1Wave className="input-icon" />
          <input
            type="text"
            name="amount"
            value={formData?.data.amount}
            disabled
          />
        </div>
        <label className="input-lable">Transaction_Date</label>
        <div className="input-groups">
          <MdOutlineDateRange className="input-icon" />
          <input
            type="date"
            name="transaction_date"
            value={formData?.data.transaction_date}
            disabled
          />
        </div>
      </form>
    </div>
  );
};

export default IndirectView;
