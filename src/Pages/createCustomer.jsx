import axios from "axios";
import React, { useEffect, useState } from "react";
import { FaRegCheckCircle, FaUser } from "react-icons/fa";
import { FcCustomerSupport } from "react-icons/fc";

import { MdDescription, MdDriveFileRenameOutline, MdEmail } from "react-icons/md";
import { TbPasswordUser } from "react-icons/tb";

const CreateCustometr = () => {
  const InisitalState = {
    name: "",
    email: "",
    description: "",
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
        "http://localhost:3008/account/API/V1/common?table=customer ",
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
        Add New Customer <FcCustomerSupport className="input-icon" />
      </h2>
      <form className="Main-form" onSubmit={handelSubmit}>
        <label className="input-lable">Name</label>
        <div className="input-groups">
          <MdDriveFileRenameOutline className="input-icon" />
          <input
            type="text"
            name="name"
            value={data.name}
            placeholder="Enter your name ..."
            onChange={handelChange}
            required
          />
        </div>
        <label className="input-lable">Email</label>
        <div className="input-groups">
          <MdEmail className="input-icon" />
          <input
            type="email"
            name="email"
            value={data.email}
            placeholder="Enter your email ..."
            onChange={handelChange}
            required
          />
        </div>
        <label className="input-lable">Description</label>
        <div className="input-groups">
        <MdDescription className="input-icon" />
          <input
            type="text"
            name="description"
            value={data.description}
            placeholder="Enter your description ..."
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
            <p>Customer Created is successful.</p>
            <button onClick={() => setShowPopup(false)}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default CreateCustometr;
