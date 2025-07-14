import axios from "axios";
import React, { useEffect, useState } from "react";
import { FaStreetView } from "react-icons/fa";
import { IoIosCloseCircleOutline } from "react-icons/io";
import { MdDataExploration, MdDriveFileRenameOutline, MdEmail } from "react-icons/md";
import { Link, useParams } from "react-router-dom";

const VoucherView = () => {
  const { id } = useParams();
  const [formData, setFormData] = useState();
  console.log(formData, "formData");

  const getById = async (id) => {
    try {
      const response = await axios.get(
        `http://localhost:3008/account/API/V1/common?table=voucher&id=${id}`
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
        <Link to="/voucher" className="cancle-btn"><IoIosCloseCircleOutline /></Link>
      </div>
      <h2 className="Main-title">
        View Page <FaStreetView className="input-icon" />
      </h2>
      <form className="Main-form" >
        <label className="input-lable">Code</label>
        <div className="input-groups">
          <MdDriveFileRenameOutline className="input-icon" />
          <input
            type="text"
            name="code"
            value={formData?.data.code}
            disabled
          />
        </div>
        <label className="input-lable">Discount</label>
        <div className="input-groups">
          <MdEmail className="input-icon" />
          <input
            type="text"
            name="discount"
            value={formData?.data.discount}
            disabled

          />
        </div>
        <label className="input-lable">Expiry Date</label>
        <div className="input-groups">
        <MdDataExploration className="input-icon" />
          <input
            type="date"
            name="expiryDate"
            value={formData?.data.expiryDate}
            disabled

          />
        </div>
      </form>
    </div>
  );
};

export default VoucherView;
