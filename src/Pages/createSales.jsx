import axios from "axios";
import { Scale3D } from "lucide-react";
import React, { useEffect, useState } from "react";
import { BiSolidCalendarEdit } from "react-icons/bi";
import { FaRegCheckCircle, FaUser } from "react-icons/fa";
import { GiPriceTag } from "react-icons/gi";
import { ImSortAmountAsc } from "react-icons/im";

import { MdDriveFileRenameOutline, MdEmail, MdOutlineDateRange, MdProductionQuantityLimits } from "react-icons/md";
import { TbPasswordUser } from "react-icons/tb";

const CreateSale = () => {
  const InisitalState = {
    productName: "",
    quantity: "",
    price: "",
    totalAmount: "",
    saleDate: "",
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
        "http://localhost:3008/account/API/V1/common?table=sale ",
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
        Add New Product <FaUser className="input-icon" />
      </h2>
      <form className="Main-form" onSubmit={handelSubmit}>
        <label className="input-lable">ProductName</label>
        <div className="input-groups">
          <MdDriveFileRenameOutline className="input-icon" />
          <input
            type="text"
            name="productName"
            value={data.productName}
            placeholder="Enter your productName ..."
            onChange={handelChange}
            required
          />
        </div>
        <label className="input-lable">Quantity</label>
        <div className="input-groups">
          <MdProductionQuantityLimits className="input-icon" />
          <input
            type="text"
            name="quantity"
            value={data.quantity}
            placeholder="Enter your quantity ..."
            onChange={handelChange}
            required
          />
        </div>
        <label className="input-lable">Price</label>
        <div className="input-groups">
          <GiPriceTag className="input-icon" />
          <input
            type="text"
            name="password"
            value={data.password}
            placeholder="Enter your password ..."
            onChange={handelChange}
            required
          />
        </div>
        <label className="input-lable">TotalAmount</label>
        <div className="input-groups">
          <ImSortAmountAsc className="input-icon" />
          <input
            type="text"
            name="totalAmount"
            value={data.totalAmount}
            placeholder="Enter your totalAmount ..."
            onChange={handelChange}
            required
          />
        </div>
        <label className="input-lable">SaleDate</label>
        <div className="input-groups">
          <BiSolidCalendarEdit className="input-icon" />
          <input
            type="date"
            name="saleDate"
            value={data.saleDate}
            placeholder="Enter your saleDate ..."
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
            <p>User Sale creation is successful.</p>
            <button onClick={() => setShowPopup(false)}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default CreateSale;
