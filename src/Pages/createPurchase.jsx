import axios from "axios";
import React, { useState } from "react";
import { FaRegCheckCircle, FaUser } from "react-icons/fa";
import { IoPricetag } from "react-icons/io5";

import { MdDriveFileRenameOutline, MdEmail, MdProductionQuantityLimits } from "react-icons/md";
import { TbPasswordUser } from "react-icons/tb";

const CreatePurchase = () => {
  const InisitalState = {
    productName: "",
    quantity: "",
    price: "",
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
        "http://localhost:3008/account/API/V1/common?table=purchase",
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
          <IoPricetag className="input-icon" />
          <input
            type="text"
            name="price"
            value={data.price}
            placeholder="Enter your price ..."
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
            <p>User Purchase is successful.</p>
            <button onClick={() => setShowPopup(false)}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default CreatePurchase;
