import axios from "axios";
import React, { useEffect, useState } from "react";
import { FaRegCheckCircle, FaUser } from "react-icons/fa";
import { FaScaleBalanced } from "react-icons/fa6";
import { FiType } from "react-icons/fi";
import { MdDriveFileRenameOutline, MdEmail } from "react-icons/md";
import { TbPasswordUser } from "react-icons/tb";

const CreateAccount = () => {
  const InisitalState = {
    name: "",
    type: "",
    balence: "",
    createdAt:"",
    updatedAt:""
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
        "http://localhost:3008/account/API/V1/common?table=account",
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
        <label className="input-lable">Type</label>
        <div className="input-groups">
        <FiType className="input-icon" />
          <input
            type="text"
            name="type"
            value={data.type}
            placeholder="Enter your type ..."
            onChange={handelChange}
            required
          />
        </div>
        <label className="input-lable">Balence</label>
        <div className="input-groups">
        <FaScaleBalanced className="input-icon" />
          <input
            type="text"
            name="balence"
            value={data.balence}
            placeholder="Enter your balence ..."
            onChange={handelChange}
            required
          />
        </div>
        <button className="create-submit-btn">Submit</button>
      </form>
      {showPopup && (
        <div className="popup-overlay">
          <div className="popup-content">
            <FaRegCheckCircle className="popup-icon"/>
            <h3>Success</h3>
            <p>User Account created is successful.</p>
            <button onClick={() => setShowPopup(false)}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default CreateAccount;
