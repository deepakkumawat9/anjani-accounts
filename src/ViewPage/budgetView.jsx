import axios from "axios";
import React, { useEffect, useState } from "react";
import { FaBalanceScale, FaStreetView } from "react-icons/fa";
import { FiType } from "react-icons/fi";
import { IoIosCloseCircleOutline } from "react-icons/io";
import { MdDriveFileRenameOutline, MdEmail } from "react-icons/md";
import { Link, useParams } from "react-router-dom";

const BudgetView = () => {
  const { id } = useParams();
  const [formData, setFormData] = useState();
  console.log(formData, "formData");

  const getById = async (id) => {
    try {
      const response = await axios.get(
        `http://localhost:3008/account/API/V1/common?table=budget&id=${id}`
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
        <Link to="/budget" className="cancle-btn">
          <IoIosCloseCircleOutline />
        </Link>
      </div>
      <h2 className="Main-title">
        View Page <FaStreetView className="input-icon" />
      </h2>
      <form className="Main-form">
        <label className="input-lable">Category</label>
        <div className="input-groups">
          <MdDriveFileRenameOutline className="input-icon" />
          <input type="text" name="category" value={formData?.data.category} disabled />
        </div>
        <label className="input-lable">Amount</label>
        <div className="input-groups">
          <FiType className="input-icon" />
          <input type="text" name="amount" value={formData?.data.amount} disabled />
        </div>
        <label className="input-lable">Year</label>
        <div className="input-groups">
          <FaBalanceScale className="input-icon" />
          <input
            type="date"
            name="year"
            value={formData?.data.year}
            disabled
          />
        </div>
      </form>
    </div>
  );
};

export default BudgetView;
