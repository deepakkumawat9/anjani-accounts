import axios from "axios";
import { CodeIcon } from "lucide-react";
import React, { useEffect, useState } from "react";
import { CiDiscount1 } from "react-icons/ci";
import { FaRegCheckCircle, FaUser } from "react-icons/fa";
import { FcCustomerSupport } from "react-icons/fc";

import { MdDataExploration, MdDriveFileRenameOutline, MdEmail } from "react-icons/md";
import { TbFileDescription} from "react-icons/tb";

const CreateVoucher = () => {
  const InisitalState = {
    code: "",
    discount: "",
    expiryDate: "",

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
        "http://localhost:3008/account/API/V1/common?table=voucher ",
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
        Add New Report <FcCustomerSupport className="input-icon" />
      </h2>
 <form className="Main-form" onSubmit={handelSubmit}>
        <label className="input-lable">Code</label>
        <div className="input-groups">
          <CodeIcon className="input-icon" />
          <input
            type="text"
            name="code"
            value={data.code}
            onChange={handelChange}
            required
          />
        </div>
        <label className="input-lable">Discount</label>
        <div className="input-groups">
          <CiDiscount1 className="input-icon" />
          <input
            type="text"
            name="discount"
            value={data.discount}
            onChange={handelChange}
            required
          />
        </div>
        <label className="input-lable">Expiry Date</label>
        <div className="input-groups">
        <expiryDate className="input-icon" />
          <input
            type="date"
            name="expiryDate"
            value={data.expiryDate}
            onChange={handelChange}
            required
          />
        </div>
 
        <button type="submit" className="Submit-btn">
         Submit
        </button>
      </form>
      {showPopup && (
        <div className="popup-overlay">
          <div className="popup-content">
            <FaRegCheckCircle className="popup-icon" />
            <h3>Success</h3>
            <p>Voucher Created is successfully.</p>
            <button onClick={() => setShowPopup(false)}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default CreateVoucher;
